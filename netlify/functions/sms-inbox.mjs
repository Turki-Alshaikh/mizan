import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";
import webpush from "web-push";

const STORE_NAME = "mizan-inbox";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-mizan-key",
  "Content-Type": "application/json; charset=utf-8"
};

const DIGITAL_WALLETS = [
  { name: "برق Barq", patterns: ["barq", "برق"] },
  { name: "STC Bank / Pay", patterns: ["stcpay", "stc pay", "stc bank", "اس تي سي باي", "إس تي سي باي"] },
  { name: "Urpay", patterns: ["urpay", "يورباي"] },
  { name: "تيقو Tiqmo", patterns: ["tiqmo", "تيكمو", "تيقو"] },
  { name: "D360", patterns: ["d360"] },
  { name: "الإنماء باي", patterns: ["alinmapay", "alinma pay", "الإنماء باي", "الانماء باي"] }
];

const TRANSFER_CUES = [
  "بين حساباتك", "حوالة بين حساباتك", "تحويل داخلي", "لحسابك", "حسابك الآخر",
  "من حسابك إلى حسابك", "من حسابك الى حسابك", "شحن محفظة", "تغذية المحفظة",
  "اضافة رصيد للمحفظة", "إضافة رصيد للمحفظة", "internal transfer", "own account", "between your accounts"
];

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: CORS_HEADERS });
}

function hashKey(prefix, secretKey) {
  const digest = crypto.createHash("sha256").update(`${prefix}:${secretKey}`).digest("hex");
  return `${prefix}_${digest}`;
}

function cleanInvisibleChars(str) {
  return String(str || "").replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "");
}

function toWesternDigits(str) {
  return String(str || "")
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/٫/g, ".")
    .replace(/٬/g, ",");
}

function normalizeKey(str) {
  return cleanInvisibleChars(toWesternDigits(str))
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatRiyal(num) {
  const n = Math.round((Number(num) || 0) * 100) / 100;
  if (Number.isInteger(n)) return n.toLocaleString("en-US");
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getRiyadhDayKey() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Riyadh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

function isLikelyYear4(d) {
  const n = Number(d);
  return n >= 2020 && n <= 2035;
}

function detectTargetWallet(merchantName) {
  const norm = normalizeKey(merchantName);
  if (!norm) return null;
  for (const w of DIGITAL_WALLETS) {
    for (const p of w.patterns) {
      const np = normalizeKey(p);
      if (norm === np || norm.startsWith(np + " ") || norm.endsWith(" " + np) || norm.includes(" " + np + " ")) {
        return w.name;
      }
    }
  }
  return null;
}

function extractMerchant(text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const patterns = [
    /(?:^|\s)(?:لدى|متجر|التاجر|merchant)\s*[:\-]?\s*([^\n،,|]{2,50})/i,
    /(?:^|\s)لـ\s*[:\-]?\s*([^\n،,|]{2,50})/i,
    /(?:^|\s)(?:من|from)\s*[:\-]?\s*(?:\d{4}\s*;\s*)?([^\n،,|]{2,60})/i,
    /(?:^|\s)(?:إلى|الى|to)\s*[:\-]?\s*(?:\d{4}\s*;\s*)?([^\n،,|]{2,60})/i,
    /(?:^|\s)at\s+([^\n،,|]{2,50})/i
  ];

  for (const rgx of patterns) {
    for (const line of lines) {
      const m = line.match(rgx);
      if (m && m[1]) {
        const candidate = m[1]
          .split(";")[0]
          .replace(/\b(?:في|بتاريخ|الساعة|بطاقة|حساب|مبلغ|عبر|on|at|date|using|card)\b.*$/i, "")
          .replace(/^\*?\d{4}\s*$/, "")
          .replace(/\.+$/, "")
          .trim();
        if (candidate.length >= 2 && !/^[\d\s*#:\-\/.,]+$/.test(candidate)) {
          return candidate;
        }
      }
    }
  }
  return "";
}

function quickParseForPush(rawText, sender = "") {
  const clean = cleanInvisibleChars(toWesternDigits(String(rawText || ""))).trim();
  const lower = clean.toLowerCase();

  // تجاهل رموز OTP وإشعارات الاسترداد المعلّقة من الوسطاء (تُحسب من رسالة البنك الرسمية فقط)
  const isOtpOnly = /(?:رمز\s*(?:التحقق|تأكيد|مؤقت|سري)|كلمة\s*المرور|verification\s*code|one[\-\s]?time\s*password|\botp\b)/i.test(lower)
    && !/(?:شراء|خصم|إيداع|ايداع|حوالة|سحب|دفع|مبلغ|استرجاع|purchase|debit|credit|refund)/i.test(lower);
  const isIntermediaryRefund =
    /(?:تمت\s*معالجة\s*[إا]ستردادك|و[إا]عادته\s*[إا]لى\s*بطاقتك|سيظهر\s*المبلغ\s*في\s*حسابك\s*خلال|حسب\s*البنك\s*الخاص\s*بك|refund\s*(?:has\s*been\s*)?processed)/i.test(clean);
  const isOfficialBankRefund =
    /استرجاع\s*عملية/i.test(clean) && /(?:بطاقة\s*[:\-]|التاجر\s*[:\-]|عبر\s*[:\-]?\d{4})/i.test(clean);

  if (isOtpOnly || (isIntermediaryRefund && !isOfficialBankRefund)) {
    return { amount: 0, ignored: true };
  }

  let textWithoutBalance = clean;
  const balMatch = clean.match(
    /(?:الرصيد(?:\s*المتاح|\s*الحالي)?|رصيد(?:\s*المحفظة)?|balance|avail\.?\s*bal)\s*[:\-]?\s*(?:sar|sr|ر\.س|ريال)?\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i
  );
  if (balMatch && balMatch[0]) {
    textWithoutBalance = clean.replace(balMatch[0], " ");
  }

  let foreignAmount = "";
  const foreignMatch = textWithoutBalance.match(
    /([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)\s*(USD|EUR|GBP|AED|KWD|BHD|QAR|TRY|EGP)\b/i
  );
  if (foreignMatch) {
    foreignAmount = `${foreignMatch[1]} ${foreignMatch[2].toUpperCase()}`;
  }

  let amount = 0;
  const amountPatterns = [
    /\(\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)\s*(?:sar|sr|ريال|ر\.س)\s*\)/i,
    /\(\s*(?:sar|sr|ريال|ر\.س)\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)\s*\)/i,
    /(?:بـ?\s*[:\-]?\s*)?(?:sar\b|sr\b|ر\.س|ريال)\s*[:\-]?\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i,
    /([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)\s*(?:sar\b|sr\b|ريال|ر\.س)/i,
    /(?:مبلغ|بمبلغ|قيمة|amount)\s*[:\-]?\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i,
    /(?:شراء|خصم|إيداع|ايداع|حوالة|سحب|دفع|استرجاع|purchase|debit|credit|refund)\D{0,18}([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i
  ];
  for (const rgx of amountPatterns) {
    const m = textWithoutBalance.match(rgx);
    if (m && m[1]) {
      const val = parseFloat(m[1].replace(/,/g, ""));
      if (val > 0) { amount = val; break; }
    }
  }
  if (amount <= 0) return { amount: 0, ignored: true };

  let fromLast4 = "";
  let toLast4 = "";
  let cardLast4 = "";

  const cardMatch = textWithoutBalance.match(/(?:عبر|بطاقة|البطاقة)\s*[:\-]?\s*[*#xX]*(\d{4})(?:\s*;|\b)/i);
  if (cardMatch && cardMatch[1] && !isLikelyYear4(cardMatch[1])) cardLast4 = cardMatch[1];

  const fromMatch = textWithoutBalance.match(/(?:^|\s)(?:من|from)\s*[:\-]?\s*[*#xX]*(\d{4})(?:\s*;|\b)/i);
  if (fromMatch && fromMatch[1] && !isLikelyYear4(fromMatch[1])) fromLast4 = fromMatch[1];

  const toMatches = [...textWithoutBalance.matchAll(/(?:^|\s)(?:إلى|الى|لـ|ل\s*[:\-]|لحساب|to)\s*[:\-]?\s*[*#xX]*(\d{4})\b/gi)];
  for (const m of toMatches) {
    if (m[1] && !isLikelyYear4(m[1])) { toLast4 = m[1]; break; }
  }

  const isRefundCue = /(?:استرجاع\s*عملية|استرداد|عكس\s*عملية|إلغاء\s*عملية|الغاء\s*عملية|refund|reversal)/i.test(clean);
  const isWalletAddFunds = /^[إا]ضافة\s*[أا]موال/i.test(clean) && Boolean(cardLast4);
  const isIncomeCue = /(?:حوالة\s+(?:محلية\s+|داخلية\s+)?واردة|إيداع|ايداع|تم إضافة|تم اضافة|استلام|وارد|credit|deposited|received|incoming)/i.test(lower);
  const isExpenseCue = /(?:شراء|خصم|سحب|دفع|سداد|حوالة\s+صادرة|نقاط\s+البيع|نقاط\s+بيع|مدى|apple\s*pay|ابل\s*باي|purchase|debit|spent|paid|pos|withdrawal)/i.test(lower);

  let type = "expense";
  if (isRefundCue) type = "refund";
  else if (isWalletAddFunds) type = "transfer";
  else if (isIncomeCue && !isExpenseCue) type = "income";
  else if (isExpenseCue && !isIncomeCue) type = "expense";

  const merchant = extractMerchant(textWithoutBalance) || sender.trim() || "عملية بنكية";
  const detectedWallet = type === "expense" ? detectTargetWallet(merchant) : null;
  const isWalletPosSms = /(?:فيزا|مدى)\s*[0-9]+/.test(clean) && /رصيد\s*[0-9]+/.test(clean);
  const isWalletTopup = Boolean(isWalletAddFunds || (detectedWallet && !isWalletPosSms));
  const isExplicitTransfer = TRANSFER_CUES.some((cue) => lower.includes(cue));

  if (type !== "refund" && (isExplicitTransfer || isWalletTopup)) type = "transfer";

  return {
    amount,
    foreignAmount,
    type,
    merchant,
    isWalletTopup,
    detectedWallet: detectedWallet || (isWalletAddFunds ? DIGITAL_WALLETS[0].name : null),
    fromLast4,
    toLast4,
    cardLast4,
    ignored: false
  };
}

function configureVapid() {
  const pub = process.env.VAPID_PUBLIC_KEY;
  const priv = process.env.VAPID_PRIVATE_KEY;
  const subj = process.env.VAPID_SUBJECT || "mailto:admin@mizan.app";
  if (!pub || !priv) return false;
  webpush.setVapidDetails(subj, pub, priv);
  return true;
}

async function sendWebPushAlerts(store, pushKey, alerts) {
  if (!alerts || alerts.length === 0) return false;
  if (!configureVapid()) return false;

  const rawSubs = await store.get(pushKey, { type: "json" });
  const subs = Array.isArray(rawSubs) ? rawSubs : (rawSubs && rawSubs.endpoint ? [rawSubs] : []);
  if (subs.length === 0) return false;

  let anySent = false;
  const deadEndpoints = new Set();

  for (const alert of alerts) {
    const payload = JSON.stringify({
      title: alert.title,
      body: alert.body,
      tag: alert.tag || `mizan-${Date.now()}`,
      url: "/"
    });

    await Promise.all(
      subs.map(async (sub) => {
        if (!sub || !sub.endpoint || deadEndpoints.has(sub.endpoint)) return;
        try {
          await webpush.sendNotification(sub, payload, { TTL: 3600 });
          anySent = true;
        } catch (err) {
          const code = err && err.statusCode;
          if (code === 404 || code === 410 || code === 403) {
            deadEndpoints.add(sub.endpoint);
          }
        }
      })
    );
  }

  // تنظيف الاشتراكات المنتهية تلقائياً حتى لا تتراكم
  if (deadEndpoints.size > 0) {
    const alive = subs.filter((s) => s && s.endpoint && !deadEndpoints.has(s.endpoint));
    await store.setJSON(pushKey, alive);
  }

  return anySent;
}

async function buildAlertsAndUpdateBudget(store, budgetKey, recentKey, parsed) {
  const nowMs = Date.now();
  const recentRaw = await store.get(recentKey, { type: "json" });
  const recent = Array.isArray(recentRaw)
    ? recentRaw.filter((r) => nowMs - (r.ts || 0) <= 30 * 60 * 1000)
    : [];

  // اكتشاف الطرف الثاني لتحويل داخلي خلال 30 دقيقة (مثل: صادر من 1127 إلى 3653 ثم وارد لـ 3653 من 1127)
  let effectiveType = parsed.type;
  let reversedPreviousExpense = false;
  let reversedPreviousIncome = false;

  if (parsed.type !== "transfer" && parsed.type !== "refund") {
    const oppType = parsed.type === "income" ? "expense" : "income";
    const twinIdx = recent.findIndex((r) => {
      if (r.type !== oppType) return false;
      if (Math.abs(r.amount - parsed.amount) >= 0.01) return false;
      const crossMatch =
        (parsed.fromLast4 && parsed.toLast4 && (r.fromLast4 === parsed.fromLast4 || r.toLast4 === parsed.toLast4)) ||
        (parsed.fromLast4 && r.fromLast4 === parsed.fromLast4) ||
        (parsed.toLast4 && r.toLast4 === parsed.toLast4);
      return crossMatch || true;
    });

    if (twinIdx !== -1) {
      effectiveType = "transfer";
      if (recent[twinIdx].type === "expense") reversedPreviousExpense = true;
      if (recent[twinIdx].type === "income") reversedPreviousIncome = true;
      recent[twinIdx].type = "transfer";
    }
  } else {
    // منع إرسال إشعارين لنفس التحويل أو شحن المحفظة
    const dupTransfer = recent.some(
      (r) => r.type === "transfer" && Math.abs(r.amount - parsed.amount) < 0.01
    );
    if (dupTransfer) {
      await store.setJSON(recentKey, recent);
      return [];
    }
  }

  recent.push({
    ts: nowMs,
    type: effectiveType,
    amount: parsed.amount,
    fromLast4: parsed.fromLast4,
    toLast4: parsed.toLast4
  });
  await store.setJSON(recentKey, recent.slice(-15));

  // تحديث لقطة الميزانية اليومية في الخلفية ليكون الرقم المتبقي في الإشعار دقيقاً
  const todayKey = getRiyadhDayKey();
  let budget = await store.get(budgetKey, { type: "json" });
  if (budget) {
    if (budget.dayKey !== todayKey) {
      budget.dayKey = todayKey;
      budget.spentToday = 0;
      budget.remainingToday = Number(budget.dailyLimit) || 0;
    }

    const daysLeft = Math.max(1, Number(budget.daysLeft) || 1);
    let dailyLimit = Number(budget.dailyLimit) || 0;
    let spentToday = Number(budget.spentToday) || 0;
    let spendablePool = Number(budget.spendablePool) || 0;

    if (reversedPreviousExpense) {
      spentToday = Math.max(0, spentToday - parsed.amount);
      spendablePool += parsed.amount;
    } else if (reversedPreviousIncome) {
      spendablePool = Math.max(0, spendablePool - parsed.amount);
      dailyLimit = (spendablePool + spentToday) / daysLeft;
    }

    if (effectiveType === "expense") {
      spentToday = +(spentToday + parsed.amount).toFixed(2);
      spendablePool = Math.max(0, +(spendablePool - parsed.amount).toFixed(2));
    } else if (effectiveType === "refund") {
      spentToday = Math.max(0, +(spentToday - parsed.amount).toFixed(2));
      spendablePool = +(spendablePool + parsed.amount).toFixed(2);
    } else if (effectiveType === "income") {
      spendablePool = +(spendablePool + parsed.amount).toFixed(2);
      dailyLimit = +((spendablePool + spentToday) / daysLeft).toFixed(2);
    }

    const remainingToday = +(dailyLimit - spentToday).toFixed(2);
    budget = { ...budget, dayKey: todayKey, dailyLimit, spentToday, remainingToday, spendablePool, daysLeft };
    await store.setJSON(budgetKey, budget);
  }

  const amt = formatRiyal(parsed.amount);
  const alerts = [];

  if (effectiveType === "transfer") {
    if (parsed.isWalletTopup && parsed.detectedWallet) {
      alerts.push({
        title: `شحن ${parsed.detectedWallet} · ${amt} ريال`,
        body: "تحويل لمحفظتك — ما ينخصم من حدّك اليومي",
        tag: `mizan-topup-${nowMs}`
      });
    } else {
      alerts.push({
        title: `تحويل داخلي · ${amt} ريال`,
        body: "التحويل بين حساباتك ما ينخصم من حدّك اليومي",
        tag: `mizan-tr-${nowMs}`
      });
    }
    return alerts;
  }

  if (effectiveType === "refund") {
    const body = budget
      ? `رجع المبلغ لرصيدك — باقي لك اليوم ${formatRiyal(budget.remainingToday)} ريال`
      : "تم تسجيل الاسترجاع وإضافته للرصيد";
    alerts.push({
      title: `استرجاع +${amt} ريال · ${parsed.merchant}`,
      body,
      tag: `mizan-ref-${nowMs}`
    });
    return alerts;
  }

  if (effectiveType === "income") {
    const body = budget
      ? `ارتفع حدّك! باقي لك اليوم ${formatRiyal(budget.remainingToday)} ريال`
      : "تم تسجيل الإيداع في ميزان";
    alerts.push({
      title: `+${amt} ريال · ${parsed.merchant}`,
      body,
      tag: `mizan-inc-${nowMs}`
    });
    return alerts;
  }

  const foreignHint = parsed.foreignAmount ? ` (${parsed.foreignAmount})` : "";
  const remBody = budget
    ? (budget.remainingToday >= 0
      ? `باقي لك اليوم ${formatRiyal(budget.remainingToday)} ريال${foreignHint}`
      : `تجاوزت حدّ اليوم بـ ${formatRiyal(Math.abs(budget.remainingToday))} ريال${foreignHint}`)
    : `تم تسجيل العملية في ميزان${foreignHint}`;

  alerts.push({
    title: `${amt} ريال · ${parsed.merchant}`,
    body: remBody,
    tag: `mizan-exp-${nowMs}`
  });

  if (budget) {
    const nearThreshold = Math.max(25, budget.dailyLimit * 0.25);
    if (budget.remainingToday > 0 && budget.remainingToday <= nearThreshold) {
      alerts.push({
        title: "اقتربت من حدّ اليوم",
        body: `متبقّي لك ${formatRiyal(budget.remainingToday)} ريال لليوم`,
        tag: `mizan-low-${todayKey}`
      });
    }
  }

  return alerts;
}

export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const url = new URL(req.url);

  // إرجاع مفتاح VAPID العام لمتصفح التطبيق (لا يتطلب مفتاح المستخدم السري)
  if (req.method === "GET" && url.searchParams.get("vapid") === "1") {
    return jsonResponse({ ok: true, vapidPublicKey: process.env.VAPID_PUBLIC_KEY || "" });
  }

  const secretKey = (req.headers.get("x-mizan-key") || "").trim();
  if (!secretKey || secretKey.length < 16) {
    return jsonResponse({ ok: false, error: "Unauthorized: missing or short x-mizan-key" }, 401);
  }

  const store = getStore(STORE_NAME);
  const inboxKey = hashKey("inbox", secretKey);
  const pushKey = hashKey("push", secretKey);
  const budgetKey = hashKey("budget", secretKey);
  const vaultKey = hashKey("vault", secretKey);
  const recentKey = hashKey("recent", secretKey);

  try {
    if (req.method === "POST") {
      const rawBody = await req.text();
      let parsedBody = null;
      try {
        parsedBody = JSON.parse(rawBody);
      } catch {
        parsedBody = { text: rawBody };
      }

      // 1) تسجيل أو تجديد اشتراك إشعارات Web Push
      if (parsedBody && parsedBody.action === "subscribe" && parsedBody.subscription && parsedBody.subscription.endpoint) {
        const existingRaw = await store.get(pushKey, { type: "json" });
        const subs = Array.isArray(existingRaw) ? existingRaw : (existingRaw && existingRaw.endpoint ? [existingRaw] : []);
        const filtered = subs.filter((s) => s && s.endpoint && s.endpoint !== parsedBody.subscription.endpoint);
        filtered.push({ ...parsedBody.subscription, updatedAt: new Date().toISOString() });
        await store.setJSON(pushKey, filtered.slice(-5));
        return jsonResponse({ ok: true, subscribed: true });
      }

      // 2) مزامنة لقطة الحد اليومي من التطبيق لإظهار المتبقي بدقة على شاشة القفل
      if (parsedBody && parsedBody.action === "sync-budget" && parsedBody.budget) {
        await store.setJSON(budgetKey, {
          ...parsedBody.budget,
          updatedAt: new Date().toISOString()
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

      // 4) حفظ النسخة الاحتياطية المشفّرة تلقائياً بعد كل عملية (Zero-Knowledge)
      if (parsedBody && parsedBody.action === "save-vault" && parsedBody.vault) {
        await store.setJSON(vaultKey, {
          vault: parsedBody.vault,
          updatedAt: new Date().toISOString()
        });
        return jsonResponse({ ok: true, saved: true });
      }

      // 5) استقبال رسالة SMS بنكية من اختصار الآيفون
      const text = String((parsedBody && (parsedBody.text || parsedBody.message || parsedBody.body)) || "").trim();
      const sender = String((parsedBody && (parsedBody.sender || parsedBody.from)) || "").trim();
      const timestamp = (parsedBody && parsedBody.timestamp) || new Date().toISOString();

      if (!text) {
        return jsonResponse({ ok: false, error: "Empty message text" }, 400);
      }

      const quick = quickParseForPush(text, sender);
      if (quick.ignored || quick.amount <= 0) {
        return jsonResponse({ ok: true, ignored: true, reason: "Non-financial SMS" });
      }

      const existing = await store.get(inboxKey, { type: "json" });
      const items = Array.isArray(existing) ? existing : [];

      // منع التكرار لو أطلق الآيفون الاختصار مرتين لنفس الرسالة خلال ثوانٍ
      const normText = normalizeKey(text).slice(0, 90);
      const nowMs = Date.now();
      const isRecentDup = items.some(
        (it) => normalizeKey(it.text).slice(0, 90) === normText && nowMs - new Date(it.receivedAt).getTime() < 20000
      );
      if (isRecentDup) {
        return jsonResponse({ ok: true, duplicate: true });
      }

      const alerts = await buildAlertsAndUpdateBudget(store, budgetKey, recentKey, quick);
      const pushSent = await sendWebPushAlerts(store, pushKey, alerts);

      items.push({
        id: crypto.randomUUID(),
        text,
        sender,
        timestamp,
        receivedAt: new Date().toISOString(),
        pushSent
      });

      await store.setJSON(inboxKey, items.slice(-150));

      return jsonResponse({
        ok: true,
        stored: true,
        pushSent,
        summary: {
          type: quick.type,
          amount: quick.amount,
          merchant: quick.merchant
        }
      });
    }

    // سحب الرسائل (وحذفها فوراً) أو استرجاع الخزنة المشفّرة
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
      return jsonResponse({ ok: true, items });
    }

    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  } catch (err) {
    return jsonResponse({ ok: false, error: err && err.message ? err.message : "Server error" }, 500);
  }
};