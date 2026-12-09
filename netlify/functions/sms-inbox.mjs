import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-mizan-key",
  "Content-Type": "application/json; charset=utf-8"
};

function hashKey(secret) {
  return "inbox_" + crypto.createHash("sha256").update(String(secret)).digest("hex");
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: CORS_HEADERS });
}

export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const url = new URL(req.url);
  const secretKey = req.headers.get("x-mizan-key") || url.searchParams.get("key") || "";

  if (!secretKey || secretKey.length < 16) {
    return jsonResponse({ ok: false, error: "Unauthorized: missing or short x-mizan-key" }, 401);
  }

  const store = getStore("mizan-ephemeral-inbox");
  const blobKey = hashKey(secretKey);

  try {
    // 1) استقبال رسالة جديدة من اختصار الآيفون (Shortcuts)
    if (req.method === "POST") {
      let text = "";
      let sender = "";
      let timestamp = new Date().toISOString();

      const contentType = (req.headers.get("content-type") || "").toLowerCase();
      const rawBody = await req.text();

      if (contentType.includes("application/json")) {
        try {
          const parsed = JSON.parse(rawBody || "{}");
          text = String(parsed.text || parsed.message || parsed.body || "").trim();
          sender = String(parsed.sender || parsed.bank || "").trim();
          if (parsed.timestamp) timestamp = String(parsed.timestamp);
        } catch {
          text = rawBody.trim();
        }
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
      const existing = await store.get(blobKey, { type: "json" });
      if (Array.isArray(existing)) queue = existing;

      queue.push({
        id: crypto.randomUUID(),
        text: text.slice(0, 1500),
        sender: sender.slice(0, 100),
        timestamp,
        receivedAt: new Date().toISOString()
      });

      // حد أقصى 200 رسالة مؤقتة غير مسحوبة
      if (queue.length > 200) queue = queue.slice(-200);

      await store.setJSON(blobKey, queue);
      return jsonResponse({ ok: true, queued: queue.length });
    }

    // 2) سحب الرسائل من جهازك ثم حذفها فوراً من السيرفر للخصوصية المطلقة
    if (req.method === "GET") {
      const existing = await store.get(blobKey, { type: "json" });
      const items = Array.isArray(existing) ? existing : [];

      if (items.length > 0) {
        await store.delete(blobKey);
      }

      return jsonResponse({ ok: true, items, cleared: true });
    }

    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Internal error" }, 500);
  }
};