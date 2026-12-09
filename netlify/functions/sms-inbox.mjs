import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";
import webpush from "web-push";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-mizan-key",
  "Content-Type": "application/json; charset=utf-8"
};

function hashKey(prefix, secret) {
  return prefix + "_" + crypto.createHash("sha256").update(String(secret)).digest("hex");
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: CORS_HEADERS });
}

function quickPreview(rawText, sender = "") {
  const clean = String(rawText || "")
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/الرصيد[\s\S]*$/i, "");
  const m = clean.match(/([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)\s*(?:sar|ريال|ر\.س|sr)/i)
    || clean.match(/(?:مبلغ|بمبلغ|amount|sar)\s*[:\-]?\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i);
  const amount = m ? m[1] : "";
  const isIncome = /(?:واردة|إيداع|ايداع|تم إضافة|استلام|credit|deposited)/i.test(clean);
  const isTransfer = /(?:بين حساباتك|تحويل داخلي|internal transfer)/i.test(clean);

  if (isTransfer) {
    return {
      title: amount ? ` تحويل داخلي — ${amount} ر.س` : " تحويل بين حساباتك",
      body: `${sender || "البنك"} • لم يُحتسب كمصروف أو ربح`
    };
  }
  if (isIncome) {
    return {
      title: amount ? ` إيداع جديد +${amount} ر.س` : " عملية إيداع جديدة",
      body: `${sender || "البنك"} • افتح ميزان لمشاهدة تحديث حدك اليومي`
    };
  }
  return {
    title: amount ? ` عملية صرف -${amount} ر.س` : " عملية بنكية جديدة",
    body: `${sender || "البنك"} • تم تسجيلها تلقائياً في ميزان`
  };
}

export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const url = new URL(req.url);

  // إرجاع المفتاح العام لـ Web Push (إن تم إعداده في Netlify)
  if (req.method === "GET" && url.searchParams.get("vapid") === "1") {
    return jsonResponse({
      ok: true,
      vapidPublicKey: process.env.VAPID_PUBLIC_KEY || ""
    });
  }

  const secretKey = req.headers.get("x-mizan-key") || url.searchParams.get("key") || "";
  if (!secretKey || secretKey.length < 16) {
    return jsonResponse({ ok: false, error: "Unauthorized: missing or short x-mizan-key" }, 401);
  }

  const store = getStore("mizan-ephemeral-inbox");
  const inboxKey = hashKey("inbox", secretKey);
  const pushKey = hashKey("push", secretKey);

  try {
    if (req.method === "POST") {
      const contentType = (req.headers.get("content-type") || "").toLowerCase();
      const rawBody = await req.text();
      let parsed = null;

      if (contentType.includes("application/json")) {
        try { parsed = JSON.parse(rawBody || "{}"); } catch { parsed = null; }
      }

      // تسجيل أو إلغاء اشتراك إشعارات الخلفية Web Push
      if (parsed && parsed.action === "subscribe" && parsed.subscription) {
        await store.setJSON(pushKey, parsed.subscription);
        return jsonResponse({ ok: true, subscribed: true });
      }
      if (parsed && parsed.action === "unsubscribe") {
        await store.delete(pushKey);
        return jsonResponse({ ok: true, subscribed: false });
      }

      // استقبال رسالة SMS جديدة من شورت كت الآيفون
      let text = "";
      let sender = "";
      let timestamp = new Date().toISOString();

      if (parsed) {
        text = String(parsed.text || parsed.message || parsed.body || "").trim();
        sender = String(parsed.sender || parsed.bank || "").trim();
        if (parsed.timestamp) timestamp = String(parsed.timestamp);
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

      queue.push({
        id: crypto.randomUUID(),
        text: text.slice(0, 1500),
        sender: sender.slice(0, 100),
        timestamp,
        receivedAt: new Date().toISOString()
      });
      if (queue.length > 200) queue = queue.slice(-200);
      await store.setJSON(inboxKey, queue);

      // إرسال إشعار فوري للآيفون بالخلفية إذا تم تفعيل VAPID واشتراك الإشعارات
      let pushSent = false;
      const pub = process.env.VAPID_PUBLIC_KEY;
      const priv = process.env.VAPID_PRIVATE_KEY;
      if (pub && priv) {
        try {
          const sub = await store.get(pushKey, { type: "json" });
          if (sub && sub.endpoint) {
            webpush.setVapidDetails(process.env.VAPID_SUBJECT || "mailto:admin@mizan.app", pub, priv);
            const preview = quickPreview(text, sender);
            await webpush.sendNotification(sub, JSON.stringify({
              title: preview.title,
              body: preview.body,
              url: "/?sync=1",
              tag: "mizan-tx-" + Date.now()
            }));
            pushSent = true;
          }
        } catch (pushErr) {
          if (pushErr && (pushErr.statusCode === 404 || pushErr.statusCode === 410)) {
            await store.delete(pushKey);
          }
        }
      }

      return jsonResponse({ ok: true, queued: queue.length, pushSent });
    }

    // سحب الرسائل وحذفها فوراً من السيرفر للخصوصية المطلقة
    if (req.method === "GET") {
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