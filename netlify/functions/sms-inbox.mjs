import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";
import webpush from "web-push";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-mizan-key",
  "Content-Type": "application/json; charset=utf-8"
};

const TRANSFER_CUES = [
  "بين حساباتك", "حوالة بين حساباتك", "تحويل داخلي", "لحسابك", "حسابك الآخر",
  "من حسابك إلى حسابك", "من حسابك الى حسابك", "شحن محفظة", "تغذية المحفظة",
  "اضافة رصيد للمحفظة", "إضافة رصيد للمحفظة", "internal transfer", "own account", "between your accounts"
];

function hashKey(prefix, secret) {
  return prefix + "_" + crypto.createHash("sha256").update(String(secret)).digest("hex");
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: CORS_HEADERS });
}

function getRiyadhDayKey(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Riyadh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

function toWesternDigits(str) {
  return String(str || "")
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/٫/g, ".")
    .replace(/٬/g, ",");
}

// تنسيق الأرقام: 4 أو 115 للأعداد الصحيحة، و 72.79 أو 20.43 للكسور
function formatRiyal(num) {
  const n = Math.round((Number(num) || 0) * 100) / 100;
  if (Number.isInteger(n)) return n.toLocaleString("en-US");
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function quickAnalyzeSMS(rawText, sender = "", recentQueue = []) {
  const clean = toWesternDigits(String(rawText || "")).trim();
  const lower = clean.toLowerCase();

  // إزالة نص الرصيد حتى لا يلتبس مع مبلغ العملية
  const balMatch = clean.match(/(?:الرصيد(?:\s*المتاح|\s*الحالي)?|balance|avail\.?\s*bal)\s*[:\-]?\s*(?:sar|sr|ر\.س|ريال)?\s*[0-9,]+(?:\.[0-9]{1,2})?/i);
  const bodyNoBal = balMatch ? clean.replace(balMatch[0], " ") : clean;

  // استخراج المبلغ
  let amount = 0;
  const amountPatterns = [
    /(?:مبلغ|بمبلغ|قيمة|amount|sar|sr)\s*[:\-]?\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i,
    /([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)\s*(?:sar|ريال|ر\.س|sr)/i,
    /(?:شراء|خصم|إيداع|ايداع|حوالة|سحب|دفع|purchase|debit|credit)\D{0,18}([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i
  ];
  for (const rgx of amountPatterns) {
    const m = bodyNoBal.match(rgx);
    if (m && m[1]) {
      amount = parseFloat(m[1].replace(/,/g, ""));
      if (amount > 0) break;
    }
  }

  // استخراج اسم المحل / الجهة
  let merchant = "";
  const merchPatterns = [
    /(?:لدى|لـ|متجر|التاجر|merchant|at|pos)\s*[:\-]?\s*([^\n،,;|]{2,36})/i,
    /(?:من|from)\s*[:\-]?\s*([^\n،,;|]{2,36})/i,
    /(?:إلى|الى|to)\s*[:\-]?\s*([^\n،,;|]{2,36})/i
  ];
  for (const rgx of merchPatterns) {
    const m = bodyNoBal.match(rgx);
    if (m && m[1]) {
      const candidate = m[1]
        .replace(/\b(?:في|بتاريخ|الساعة|بطاقة|حساب|مبلغ|عبر|on|at|date|using|card|sar|ريال)\b.*$/i, "")
        .replace(/[\*\d]{4,}/g, "")
        .trim();
      if (candidate.length >= 2) {
        merchant = candidate;
        break;
      }
    }
  }
  if (!merchant) merchant = sender.trim() || "عملية بنكية";

  // تحديد النوع (مصروف / دخل / تحويل داخلي)
  const isIncomeCue = /(?:حوالة واردة|إيداع|ايداع|تم إضافة|تم اضافة|استلام|وارد|credit|deposited|received|incoming|refund|استرداد)/i.test(lower);
  const isExpenseCue = /(?:شراء|خصم|سحب|دفع|سداد|حوالة صادرة|نقاط البيع|مدى|apple pay|purchase|debit|spent|paid|pos|withdrawal)/i.test(lower);

  let type = "expense";
  if (isIncomeCue && !isExpenseCue) type = "income";
  if (isExpenseCue && !isIncomeCue) type = "expense";

  // كشف التحويل الداخلي من النص أو بتطابق مبلغين متعاكسين خلال 30 دقيقة
  const isExplicitTransfer = TRANSFER_CUES.some((cue) => lower.includes(cue));
  const nowMs = Date.now();
  const hasOppositeTwin = amount > 0 && recentQueue.some((q) => {
    const qTime = new Date(q.receivedAt || q.timestamp || 0).getTime();
    return Math.abs(nowMs - qTime) <= 30 * 60 * 1000 &&
      q.parsedAmount &&
      Math.abs(q.parsedAmount - amount) < 0.01 &&
      q.parsedType &&
      q.parsedType !== "transfer" &&
      q.parsedType !== type;
  });

  if (isExplicitTransfer || hasOppositeTwin) type = "transfer";

  return { amount, merchant, type };
}

function buildNotifications(parsed, budget) {
  const alerts = [];
  const amtText = formatRiyal(parsed.amount);
  const nowTag = Date.now();

  if (parsed.type === "transfer") {
    alerts.push({
      title: "حوّلت لحسابك وما طلع شي؟",
      body: "طبيعي، التحويل لنفسك ما ينحسب مصروف، جرّب بأي شراء وبتنضاف لحالها ",
      tag: `mizan-tr-${nowTag}`
    });
    return { alerts, updatedBudget: budget };
  }

  // تجهيز وتحديث ملخص الميزانية اليومي بتوقيت السعودية
  const todayKey = getRiyadhDayKey();
  let b = budget && typeof budget === "object" ? { ...budget } : null;

  if (b) {
    if (b.dayKey !== todayKey) {
      const nextDays = Math.max(1, (Number(b.daysLeft) || 1) - 1);
      const nextDaily = Math.max(0, (Number(b.spendablePool) || 0) / nextDays);
      b = {
        ...b,
        dayKey: todayKey,
        daysLeft: nextDays,
        spentToday: 0,
        dailyLimit: nextDaily,
        remainingToday: nextDaily,
        lowAlertSent: false,
        exceededAlertSent: false
      };
    }

    if (parsed.type === "expense") {
      b.spentToday = +((Number(b.spentToday) || 0) + parsed.amount).toFixed(2);
      b.spendablePool = +((Number(b.spendablePool) || 0) - parsed.amount).toFixed(2);
      b.remainingToday = +((Number(b.dailyLimit) || 0) - b.spentToday).toFixed(2);

      // إشعار العملية الأساسي: "30 ريال · ALDREES" / "باقي لك اليوم 20.43 ريال"
      const bodyLine = b.remainingToday >= 0
        ? `باقي لك اليوم ${formatRiyal(b.remainingToday)} ريال`
        : `تجاوزت حدّ اليوم بـ ${formatRiyal(Math.abs(b.remainingToday))} ريال`;

      alerts.push({
        title: `${amtText} ريال · ${parsed.merchant}`,
        body: bodyLine,
        tag: `mizan-exp-${nowTag}`
      });

      // إشعار ذكي ثانٍ عند الاقتراب من الحد اليومي (أقل من 25% أو أقل من 25 ريال)
      const nearThreshold = Math.max(25, (Number(b.dailyLimit) || 0) * 0.25);
      if (b.remainingToday > 0 && b.remainingToday <= nearThreshold && !b.lowAlertSent) {
        alerts.push({
          title: "اقتربت من حدّ اليوم",
          body: `متبقّي لك ${formatRiyal(b.remainingToday)} ريال لليوم`,
          tag: `mizan-low-${todayKey}`
        });
        b.lowAlertSent = true;
      } else if (b.remainingToday <= 0 && !b.exceededAlertSent) {
        alerts.push({
          title: "وصلت لحدّ اليوم",
          body: b.remainingToday === 0
            ? "انتهى حدّك اليومي بالكامل"
            : `تجاوزت حدّ اليوم بـ ${formatRiyal(Math.abs(b.remainingToday))} ريال`,
          tag: `mizan-over-${todayKey}`
        });
        b.exceededAlertSent = true;
      }
    } else if (parsed.type === "income") {
      const days = Math.max(1, Number(b.daysLeft) || 1);
      b.spendablePool = +((Number(b.spendablePool) || 0) + parsed.amount).toFixed(2);
      b.dailyLimit = +((Math.max(0, b.spendablePool) + (Number(b.spentToday) || 0)) / days).toFixed(2);
      b.remainingToday = +(b.dailyLimit - (Number(b.spentToday) || 0)).toFixed(2);
      if (b.remainingToday > Math.max(25, b.dailyLimit * 0.25)) {
        b.lowAlertSent = false;
        b.exceededAlertSent = false;
      }

      alerts.push({
        title: `+${amtText} ريال · ${parsed.merchant}`,
        body: `ارتفع حدّك! باقي لك اليوم ${formatRiyal(b.remainingToday)} ريال`,
        tag: `mizan-inc-${nowTag}`
      });
    }
  } else {
    // في حال لم يزامن التطبيق الميزانية بعد
    alerts.push({
      title: parsed.type === "income"
        ? `+${amtText} ريال · ${parsed.merchant}`
        : `${amtText} ريال · ${parsed.merchant}`,
      body: "تمت الإضافة تلقائياً في ميزان",
      tag: `mizan-tx-${nowTag}`
    });
  }

  return { alerts, updatedBudget: b };
}

async function sendWebPushAlerts(store, pushKey, alerts) {
  const pub = process.env.VAPID_PUBLIC_KEY;
  const priv = process.env.VAPID_PRIVATE_KEY;
  if (!pub || !priv || !alerts.length) return false;

  const sub = await store.get(pushKey, { type: "json" });
  if (!sub || !sub.endpoint) return false;

  webpush.setVapidDetails(process.env.VAPID_SUBJECT || "mailto:admin@mizan.app", pub, priv);
  let sentAny = false;

  for (const alert of alerts) {
    try {
      await webpush.sendNotification(sub, JSON.stringify({
        title: alert.title,
        body: alert.body,
        tag: alert.tag,
        url: "/?sync=1"
      }));
      sentAny = true;
    } catch (err) {
      if (err && (err.statusCode === 404 || err.statusCode === 410)) {
        await store.delete(pushKey);
        break;
      }
    }
  }
  return sentAny;
}

export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const url = new URL(req.url);

  if (req.method === "GET" && url.searchParams.get("vapid") === "1") {
    return jsonResponse({ ok: true, vapidPublicKey: process.env.VAPID_PUBLIC_KEY || "" });
  }

  const secretKey = (req.headers.get("x-mizan-key") || url.searchParams.get("key") || "").trim();
  if (!secretKey || secretKey.length < 16) {
    return jsonResponse({ ok: false, error: "Unauthorized: missing or short x-mizan-key" }, 401);
  }

  const store = getStore("mizan-ephemeral-inbox");
  const inboxKey = hashKey("inbox", secretKey);
  const pushKey = hashKey("push", secretKey);
  const budgetKey = hashKey("budget", secretKey);
  const vaultKey = hashKey("vault", secretKey);

  try {
    if (req.method === "POST") {
      const contentType = (req.headers.get("content-type") || "").toLowerCase();
      const rawBody = await req.text();
      let parsedBody = null;

      if (contentType.includes("application/json")) {
        try { parsedBody = JSON.parse(rawBody || "{}"); } catch { parsedBody = null; }
      }

      // 1) تفعيل إشعارات الخلفية Web Push
      if (parsedBody && parsedBody.action === "subscribe" && parsedBody.subscription) {
        await store.setJSON(pushKey, parsedBody.subscription);
        return jsonResponse({ ok: true, subscribed: true });
      }

      // 2) مزامنة ملخص الميزانية الرقمي فقط (لتحديث "باقي لك اليوم" بدقة بالخلفية)
      if (parsedBody && parsedBody.action === "sync-budget" && parsedBody.budget) {
        const prev = await store.get(budgetKey, { type: "json" });
        const incoming = parsedBody.budget;
        const sameDay = prev && prev.dayKey === incoming.dayKey;
        await store.setJSON(budgetKey, {
          dayKey: incoming.dayKey || getRiyadhDayKey(),
          dailyLimit: Number(incoming.dailyLimit) || 0,
          spentToday: Number(incoming.spentToday) || 0,
          remainingToday: Number(incoming.remainingToday) || 0,
          spendablePool: Number(incoming.spendablePool) || 0,
          daysLeft: Math.max(1, Number(incoming.daysLeft) || 1),
          lowAlertSent: sameDay ? Boolean(prev.lowAlertSent) : false,
          exceededAlertSent: sameDay ? Boolean(prev.exceededAlertSent) : false
        });
        return jsonResponse({ ok: true, synced: true });
      }

      // 3) إرسال إشعار تجريبي حقيقي لشاشة القفل
      if (parsedBody && parsedBody.action === "test-push") {
        const b = await store.get(budgetKey, { type: "json" });
        const rem = b ? formatRiyal(b.remainingToday) : "115";
        const sent = await sendWebPushAlerts(store, pushKey, [{
          title: "4 ريال · تجربة ميزان",
          body: `باقي لك اليوم ${rem} ريال`,
          tag: `mizan-test-${Date.now()}`
        }]);
        return jsonResponse({ ok: true, pushSent: sent });
      }
      // 3.5) حفظ النسخة الاحتياطية المشفّرة تلقائياً بعد كل عملية (Zero-Knowledge)
      if (parsedBody && parsedBody.action === "save-vault" && parsedBody.vault) {
        await store.setJSON(vaultKey, {
          vault: parsedBody.vault,
          updatedAt: new Date().toISOString()
        });
        return jsonResponse({ ok: true, saved: true });
      }

      // 4) استقبال إشعار / رسالة SMS جديدة من اختصار الآيفون
      let text = "";
      let sender = "";
      let timestamp = new Date().toISOString();

      if (parsedBody) {
        text = String(parsedBody.text || parsedBody.message || parsedBody.body || "").trim();
        sender = String(parsedBody.sender || parsedBody.bank || "").trim();
        if (parsedBody.timestamp) timestamp = String(parsedBody.timestamp);
      } else if (contentType.includes("application/x-www-form-urlencoded")) {
        const params = new URLSearchParams(rawBody);
        text = String(params.get("text") || params.get("message") || "").trim();
        sender = String(params.get("sender") || "").trim();
        if (params.get("timestamp")) timestamp = String(params.get("timestamp"));
      } else {
        text = rawBody.trim();
      }

      if (!text) {
        return jsonResponse({ ok: false, error: "Empty message text" }, 400);
      }

      let queue = [];
      const existing = await store.get(inboxKey, { type: "json" });
      if (Array.isArray(existing)) queue = existing;

      // تحليل سريع للرسالة لتجاهل الرسائل غير البنكية (مثل رموز OTP أو رسائل الأصدقاء)
      const analyzed = quickAnalyzeSMS(text, sender, queue);
      if (analyzed.amount <= 0) {
        return jsonResponse({ ok: true, ignored: true, reason: "Not a financial SMS" });
      }

      const currentBudget = await store.get(budgetKey, { type: "json" });
      const { alerts, updatedBudget } = buildNotifications(analyzed, currentBudget);

      if (updatedBudget) {
        await store.setJSON(budgetKey, updatedBudget);
      }

      const pushSent = await sendWebPushAlerts(store, pushKey, alerts);

      queue.push({
        id: crypto.randomUUID(),
        text: text.slice(0, 1500),
        sender: sender.slice(0, 100),
        timestamp,
        receivedAt: new Date().toISOString(),
        parsedAmount: analyzed.amount,
        parsedType: analyzed.type,
        pushSent
      });
      if (queue.length > 200) queue = queue.slice(-200);
      await store.setJSON(inboxKey, queue);

      return jsonResponse({
        ok: true,
        queued: queue.length,
        pushSent,
        notifications: alerts
      });
    }

    // سحب الرسائل أو استرجاع الخزنة المشفّرة
    if (req.method === "GET") {
      if (url.searchParams.get("vault") === "1") {
        const saved = await store.get(vaultKey, { type: "json" });
        return jsonResponse({
          ok: true,
          vault: saved ? saved.vault : null,
          updatedAt: saved ? saved.updatedAt : null
        });
      }
      const existing = await store.get(inboxKey, { type: "json" });
      const items = Array.isArray(existing) ? existing : [];
      if (items.length > 0) {
        await store.delete(inboxKey);
      }
      return jsonResponse({ ok: true, items, cleared: true });
    }

    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Internal error" }, 500);
  }
};