(() => {
  "use strict";

  const CONFIG = {
    SHORTCUT_NAME: "الربط التلقائي - ميزان",
    SHORTCUT_ICLOUD_URL: "https://www.icloud.com/shortcuts/bdb3e6e29b7149078153d6583806007a", // ضع رابط iCloud للاختصار هنا
    STORAGE_KEY: "mizan_state_v3"
  };

  // ---------------- مكتبة أيقونات 2027 الاحترافية (Duotone SVG بدون إيموجي) ----------------
  const ICONS_2027 = {
    utensils: `<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>`,
    coffee: `<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/>`,
    cart: `<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>`,
    fuel: `<line x1="3" y1="22" x2="15" y2="22"/><line x1="4" y1="9" x2="14" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2 2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/>`,
    heart: `<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>`,
    receipt: `<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/>`,
    bag: `<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>`,
    health: `<path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z"/>`,
    plane: `<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>`,
    transfer: `<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>`,
    gem: `<polygon points="6 3 18 3 22 9 12 22 2 9"/><polyline points="2 9 22 9"/><polyline points="12 22 8 9 6 3"/><polyline points="12 22 16 9 18 3"/>`,
    briefcase: `<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>`,
    bank: `<line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/>`,
    wallet: `<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>`,
    tag: `<path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/>`,
    dumbbell: `<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>`,
    gift: `<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>`,
    laptop: `<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/>`,
    sparkles: `<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>`,
    sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`,
    moon: `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`,
    plus: `<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>`,
    edit: `<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>`,
    trash: `<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>`,
    card: `<rect x="2" y="5" width="20" height="14" rx="3"/><line x1="2" y1="10" x2="22" y2="10"/>`
  };

  function iconSvg(name, size = 19) {
    const inner = ICONS_2027[name] || ICONS_2027.tag;
    return `<span class="ico-inline" aria-hidden="true"><svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${inner}</svg></span>`;
  }

  const PICKABLE_ICONS = ["utensils", "coffee", "cart", "fuel", "heart", "receipt", "bag", "health", "plane", "dumbbell", "gift", "laptop", "gem", "briefcase", "wallet", "sparkles", "card", "tag"];

  const BASE_EXPENSE_CATEGORIES = [
    { id: "restaurants", label: "المطاعم", icon: "utensils", keywords: ["مطعم", "شاورما", "برجر", "بيك", "البيك", "ماك", "هرفي", "كنتاكي", "بيتزا", "مندي", "مضغوط", "بخاري", "كودو", "هنجرستيشن", "جاهز", "كيتا", "تويو", "hungerstation", "jahez", "keeta", "mcdonald", "kfc", "burger", "pizza", "restaurant", "shawarma", "albaik"] },
    { id: "coffee", label: "كوفي ومشروبات", icon: "coffee", keywords: ["كوفي", "قهوة", "مقهى", "ستاربكس", "هاف مليون", "بارنز", "عنوان القهوة", "دانكن", "تيم هورتنز", "كافيه", "v60", "coffee", "cafe", "starbucks", "half million", "barns", "dunkin", "espresso", "roastery"] },
    { id: "groceries", label: "بقالة ومقاضي", icon: "cart", keywords: ["تموينات", "بقالة", "سوبرماركت", "بنده", "العثيم", "الدانوب", "التميمي", "كارفور", "لولو", "بن داود", "ميد", "panda", "othaim", "danube", "tamimi", "carrefour", "lulu", "market", "supermarket"] },
    { id: "fuel", label: "بنزين وسيارة", icon: "fuel", keywords: ["محطة", "وقود", "بنزين", "الدريس", "ساسكو", "بترومين", "أرامكو", "مغسلة", "قطع غيار", "صيانة", "أومكو", "aldrees", "sasco", "petromin", "fuel", "station", "oil", "auto"] },
    { id: "charity", label: "صدقة وتبرعات", icon: "heart", keywords: ["صدقة", "إحسان", "احسان", "جمعية", "تبرع", "وقف", "فرجت", "ehsan", "ihsan", "charity", "donation"] },
    { id: "bills", label: "فواتير واشتراكات", icon: "receipt", keywords: ["كهرباء", "مياه", "اتصالات", "موبايلي", "زين", "سداد", "أبل", "نتفلكس", "سلة", "stc", "mobily", "zain", "apple.com", "netflix", "sadad", "electricity", "water", "google", "openai"] },
    { id: "shopping", label: "تسوق", icon: "bag", keywords: ["أمازون", "نون", "شي ان", "جرير", "اكسترا", "ايكيا", "سنتربوينت", "amazon", "noon", "shein", "jarir", "extra", "ikea", "store", "mall"] },
    { id: "health", label: "صحة وصيدلية", icon: "health", keywords: ["صيدلية", "النهدي", "الدواء", "مستشفى", "عيادة", "مختبر", "nahdi", "aldawaa", "pharmacy", "clinic", "hospital"] },
    { id: "transport", label: "مواصلات وسفر", icon: "plane", keywords: ["أوبر", "كريم", "بولت", "طيران", "الخطوط", "فلاي", "أديل", "ناس", "فندق", "uber", "careem", "bolt", "flyadeal", "flynas", "saudia", "airbnb", "hotel"] },
    { id: "other_exp", label: "غير مصنف", icon: "tag", keywords: [] }
  ];

  const BASE_INCOME_CATEGORIES = [
    { id: "salla_profit", label: "أرباح متجر / سلة", icon: "gem", keywords: ["سلة", "salla", "مفاتيحي", "mfatihy", "تسوية", "مبيعات", "متجر", "paytabs", "moyasar", "tap"] },
    { id: "client_payment", label: "مستحقات عملاء", icon: "briefcase", keywords: ["عميل", "فاتورة", "مشروع", "تصميم", "برمجة", "عمل حر", "freelance", "client"] },
    { id: "salary_in", label: "راتب شهري", icon: "bank", keywords: ["راتب", "salary", "payroll"] },
    { id: "other_inc", label: "دخل آخر", icon: "wallet", keywords: [] }
  ];

  const BANKS_LIST = [
    { name: "الراجحي أعمال", patterns: ["الراجحي أعمال", "الراجحي اعمال", "alrajhi business", "emali"] },
    { name: "مصرف الراجحي", patterns: ["الراجحي", "alrajhi", "rajhi"] },
    { name: "البنك الأهلي SNB", patterns: ["الأهلي", "الاهلي", "snb", "alahli", "ncb", "al-ahli"] },
    { name: "مصرف الإنماء", patterns: ["الإنماء", "الانماء", "alinma"] },
    { name: "بنك الرياض", patterns: ["الرياض", "riyadbank", "riyad"] },
    { name: "بنك البلاد", patterns: ["البلاد", "albilad"] },
    { name: "البنك الأول SAB", patterns: ["الأول", "الاول", "ساب", "sab", "sabb"] },
    { name: "بنك الجزيرة", patterns: ["الجزيرة", "aljazira", "baj"] },
    { name: "البنك السعودي للاستثمار", patterns: ["الاستثمار", "saib"] },
    { name: "البنك السعودي الفرنسي", patterns: ["الفرنسي", "bsf"] },
    { name: "STC Bank / Pay", patterns: ["stcpay", "stc pay", "stc bank"] },
    { name: "Urpay", patterns: ["urpay", "يورباي"] },
    { name: "برق Barq", patterns: ["barq", "برق"] },
    { name: "D360", patterns: ["d360"] },
    { name: "تيقو Tiqmo", patterns: ["tiqmo", "تيكمو"] }
  ];

  const TRANSFER_CUES = [
    "بين حساباتك", "حوالة بين حساباتك", "تحويل داخلي", "لحسابك", "حسابك الآخر",
    "من حسابك إلى حسابك", "من حسابك الى حسابك", "شحن محفظة", "تغذية المحفظة",
    "اضافة رصيد للمحفظة", "إضافة رصيد للمحفظة", "internal transfer", "own account", "between your accounts"
  ];

  function defaultState() {
    return {
      onboarded: false,
      theme: window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
      mode: "freelance", // freelance | salary
      salaryAmount: 0,
      salaryDay: 27,
      secretKey: generateSecretKey(),
      shortcutStage: "idle", // idle | added | paired
      pinHash: null,
      notificationsEnabled: false,
      unallocatedBalance: 0,
      banks: [], // [{ id, name, accounts: [{ id, name, last4, balance, smsBalance, smsBalanceAt }] }]
      customCategories: [], // [{ id, label, type: "expense"|"income", icon, keywords: [] }]
      transactions: [],
      commitments: [],
      learnedRules: {}
    };
  }

  let state = loadState();
  let currentTab = "home";
  let currentTxFilter = "all";
  let currentCatFilter = "all";
  let currentCatPeriod = "month";
  let obStep = 1;
  let pinBuffer = "";
  let pinMode = "unlock";
  let pendingBackupAction = null;
  let pendingImportFileText = "";
  let parsedBulkMessages = [];
  let selectedNewCatIcon = "sparkles";
  let swReg = null;

  // ---------------- أدوات مساعدة ----------------
  function generateSecretKey() {
    const arr = new Uint8Array(18);
    crypto.getRandomValues(arr);
    return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
  }

  function uid() {
    return (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
  }

  function loadState() {
    try {
      // ترحيل تلقائي من الإصدارات السابقة v2/v1 دون فقدان أي بيانات
      const raw = localStorage.getItem(CONFIG.STORAGE_KEY) || localStorage.getItem("mizan_state_v2");
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = { ...defaultState(), ...parsed };

      if ((!merged.banks || merged.banks.length === 0) && Array.isArray(parsed.accounts) && parsed.accounts.length > 0) {
        const grouped = new Map();
        parsed.accounts.forEach((acc) => {
          const bName = acc.name || "حسابي البنكي";
          if (!grouped.has(bName)) {
            grouped.set(bName, { id: uid(), name: bName, accounts: [] });
          }
          grouped.get(bName).accounts.push({
            id: acc.id || uid(),
            name: acc.last4 ? `حساب *${acc.last4}` : "الحساب الرئيسي",
            last4: acc.last4 || "",
            balance: Number(acc.balance) || 0,
            smsBalance: acc.smsBalance ?? null,
            smsBalanceAt: acc.smsBalanceAt ?? null
          });
        });
        merged.banks = Array.from(grouped.values());
      }
      return merged;
    } catch {
      return defaultState();
    }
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

  let budgetSyncTimer = null;
  function syncBudgetSnapshotToServer() {
    if (!state.onboarded || !state.secretKey) return;
    clearTimeout(budgetSyncTimer);
    budgetSyncTimer = setTimeout(() => {
      const f = computeFinancials();
      fetch("/.netlify/functions/sms-inbox", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-mizan-key": state.secretKey
        },
        body: JSON.stringify({
          action: "sync-budget",
          budget: {
            dayKey: getRiyadhDayKey(),
            dailyLimit: f.dailyLimit,
            spentToday: f.spentToday,
            remainingToday: f.remainingToday,
            spendablePool: f.spendablePool,
            daysLeft: f.daysLeft
          }
        })
      }).catch(() => {});
    }, 600);
  }

  function saveState() {
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(state));
    syncBudgetSnapshotToServer();
  }

  function $(id) { return document.getElementById(id); }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmt(num) {
    const n = Number(num) || 0;
    return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function toWesternDigits(str) {
    return String(str || "")
      .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
      .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
      .replace(/٫/g, ".")
      .replace(/٬/g, ",");
  }

  function normalizeKey(str) {
    return toWesternDigits(String(str || ""))
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function currentMonthKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  }

  function isSameDay(d1, d2) {
    return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
  }

  function isSameMonth(d1, d2) {
    return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth();
  }

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 3000);
  }

  function getAllExpenseCategories() {
    const customExp = (state.customCategories || []).filter((c) => c.type === "expense");
    return [...BASE_EXPENSE_CATEGORIES.slice(0, -1), ...customExp, BASE_EXPENSE_CATEGORIES[BASE_EXPENSE_CATEGORIES.length - 1]];
  }

  function getAllIncomeCategories() {
    const customInc = (state.customCategories || []).filter((c) => c.type === "income");
    return [...BASE_INCOME_CATEGORIES.slice(0, -1), ...customInc, BASE_INCOME_CATEGORIES[BASE_INCOME_CATEGORIES.length - 1]];
  }

  function getCategoryInfo(type, catId) {
    if (type === "transfer") return { id: "transfer", label: "التحويلات الداخلية", icon: "transfer", type: "transfer" };
    const list = type === "income" ? getAllIncomeCategories() : getAllExpenseCategories();
    return list.find((c) => c.id === catId) || list[list.length - 1];
  }

  function findAccountById(accId) {
    if (!accId) return null;
    for (const bank of state.banks) {
      const acc = (bank.accounts || []).find((a) => a.id === accId);
      if (acc) return { bank, acc };
    }
    return null;
  }

  function getAllFlatAccounts() {
    const flat = [];
    state.banks.forEach((b) => {
      (b.accounts || []).forEach((a) => flat.push({ bank: b, acc: a }));
    });
    return flat;
  }

  async function sha256Hex(text) {
    const enc = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest("SHA-256", enc);
    return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function urlBase64ToUint8Array(base64String) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const rawData = atob(base64);
    return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)));
  }

  function buildAppleTouchIcon() {
    try {
      const c = document.createElement("canvas");
      c.width = 512; c.height = 512;
      const ctx = c.getContext("2d");
      const g = ctx.createLinearGradient(0, 0, 512, 512);
      g.addColorStop(0, "#10B981");
      g.addColorStop(1, "#047857");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 28;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(132, 332); ctx.lineTo(212, 246); ctx.lineTo(278, 292); ctx.lineTo(380, 176);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(312, 176); ctx.lineTo(380, 176); ctx.lineTo(380, 244);
      ctx.stroke();
      $("apple-icon-link").href = c.toDataURL("image/png");
    } catch {}
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    $("meta-theme-color").setAttribute("content", state.theme === "dark" ? "#050B08" : "#F3F7F4");
    const btn = $("btn-theme-toggle");
    if (btn) btn.innerHTML = iconSvg(state.theme === "dark" ? "sun" : "moon", 18);
  }

  function isStandalonePWA() {
    return window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
  }

  // ---------------- نظام الإشعارات (iOS PWA + Web Push) ----------------
  async function enableNotifications() {
    if (!("Notification" in window)) {
      showToast("لتفعيل الإشعارات على الآيفون، أضف التطبيق للشاشة الرئيسية أولاً");
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      showToast("تم رفض صلاحية الإشعارات من إعدادات الجهاز");
      return;
    }

    state.notificationsEnabled = true;
    saveState();

    try {
      if (swReg && swReg.pushManager) {
        const res = await fetch("/.netlify/functions/sms-inbox?vapid=1");
        if (res.ok) {
          const { vapidPublicKey } = await res.json();
          if (vapidPublicKey) {
            let sub = await swReg.pushManager.getSubscription();
            if (!sub) {
              sub = await swReg.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(vapidPublicKey)
              });
            }
            await fetch("/.netlify/functions/sms-inbox", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-mizan-key": state.secretKey
              },
              body: JSON.stringify({ action: "subscribe", subscription: sub.toJSON() })
            });
          }
        }
      }
    } catch {}

    renderSettings();
    showToast("تم تفعيل إشعارات العمليات بنجاح");
    sendLocalNotification("ميزان جاهز", "سيصلك إشعار فوري لكل عملية صرف أو إيداع أو تحويل.");
  }

  async function sendLocalNotification(title, body, tag = "mizan-tx") {
    if (!state.notificationsEnabled) return;
    if (!("Notification" in window) || Notification.permission !== "granted") return;

    const opts = {
      body,
      icon: "/icon.svg",
      badge: "/icon.svg",
      dir: "rtl",
      lang: "ar",
      tag,
      renotify: true,
      data: { url: "/" }
    };

    try {
      if (swReg && swReg.showNotification) {
        await swReg.showNotification(title, opts);
      } else {
        new Notification(title, opts);
      }
    } catch {}
  }

  function notifyTransaction(tx) {
    const f = computeFinancials();
    const amt = formatRiyal(tx.amount);

    if (tx.type === "transfer") {
      sendLocalNotification(
        "حوّلت لحسابك وما طلع شي؟",
        "طبيعي، التحويل لنفسك ما ينحسب مصروف، جرّب بأي شراء وبتنضاف لحالها",
        `mizan-tr-${tx.id}`
      );
      return;
    }

    if (tx.type === "income") {
      sendLocalNotification(
        `+${amt} ريال · ${tx.merchant}`,
        `ارتفع حدّك! باقي لك اليوم ${formatRiyal(f.remainingToday)} ريال`,
        `mizan-inc-${tx.id}`
      );
      return;
    }

    const remLine = f.remainingToday >= 0
      ? `باقي لك اليوم ${formatRiyal(f.remainingToday)} ريال`
      : `تجاوزت حدّ اليوم بـ ${formatRiyal(Math.abs(f.remainingToday))} ريال`;

    sendLocalNotification(
      `${amt} ريال · ${tx.merchant}`,
      remLine,
      `mizan-exp-${tx.id}`
    );

    const nearThreshold = Math.max(25, f.dailyLimit * 0.25);
    if (f.remainingToday > 0 && f.remainingToday <= nearThreshold) {
      sendLocalNotification(
        "اقتربت من حدّ اليوم",
        `متبقّي لك ${formatRiyal(f.remainingToday)} ريال لليوم`,
        `mizan-low-${getRiyadhDayKey()}`
      );
    }
  }

  // ---------------- اكتشاف البنوك والحسابات تلقائياً من SMS (مع الحفاظ على اليدوي) ----------------
  function autoDiscoverBankAndAccount(bankName, last4, smsBalance = null, txDateIso = null) {
    const cleanBank = (bankName || "").trim();
    const cleanLast4 = (last4 || "").trim();
    if ((!cleanBank || cleanBank === "بنك غير محدد") && !cleanLast4) return null;

    let targetBank = null;
    let targetAcc = null;

    // 1) البحث أولاً بالرقم الأخير (last4) عبر جميع البنوك والحسابات
    if (cleanLast4) {
      for (const b of state.banks) {
        const found = (b.accounts || []).find((a) => a.last4 === cleanLast4);
        if (found) {
          targetBank = b;
          targetAcc = found;
          break;
        }
      }
    }

    // 2) البحث عن البنك بالاسم
    if (!targetBank && cleanBank && cleanBank !== "بنك غير محدد") {
      targetBank = state.banks.find((b) =>
        normalizeKey(b.name) === normalizeKey(cleanBank) ||
        normalizeKey(b.name).includes(normalizeKey(cleanBank)) ||
        normalizeKey(cleanBank).includes(normalizeKey(b.name))
      );
    }

    // 3) إنشاء البنك تلقائياً إن لم يكن موجوداً
    if (!targetBank) {
      targetBank = {
        id: uid(),
        name: (cleanBank && cleanBank !== "بنك غير محدد") ? cleanBank : `بنك *${cleanLast4}`,
        accounts: []
      };
      state.banks.push(targetBank);
    }

    // 4) تحديد أو إنشاء الحساب الفرعي داخل البنك
    if (!targetAcc) {
      if (cleanLast4) {
        // لو كان بالبنك حساب رئيسي بدون رقم، نربط الرقم به، وإلا ننشئ حساباً جديداً داخل نفس البنك
        const unnamedAcc = (targetBank.accounts || []).find((a) => !a.last4 && a.name === "الحساب الرئيسي");
        if (unnamedAcc) {
          unnamedAcc.last4 = cleanLast4;
          targetAcc = unnamedAcc;
        } else {
          targetAcc = {
            id: uid(),
            name: `حساب *${cleanLast4}`,
            last4: cleanLast4,
            balance: 0,
            smsBalance: null,
            smsBalanceAt: null
          };
          targetBank.accounts.push(targetAcc);
        }
      } else {
        targetAcc = (targetBank.accounts || [])[0] || null;
        if (!targetAcc) {
          targetAcc = {
            id: uid(),
            name: "الحساب الرئيسي",
            last4: "",
            balance: 0,
            smsBalance: null,
            smsBalanceAt: null
          };
          targetBank.accounts.push(targetAcc);
        }
      }
    }

    // تحديث آخر رصيد مذكور في الرسالة
    if (targetAcc && smsBalance !== null && !isNaN(smsBalance)) {
      const ts = txDateIso ? new Date(txDateIso).getTime() : Date.now();
      const prevTs = targetAcc.smsBalanceAt ? new Date(targetAcc.smsBalanceAt).getTime() : 0;
      if (ts >= prevTs) {
        targetAcc.smsBalance = smsBalance;
        targetAcc.smsBalanceAt = new Date(ts).toISOString();
      }
    }

    return { bank: targetBank, acc: targetAcc };
  }

  // ---------------- محلل رسائل البنوك الذكي ----------------
  function parseSMS(rawText, sender = "", fallbackTimestamp = null) {
    const clean = toWesternDigits(String(rawText || "")).trim();
    const lower = clean.toLowerCase();
    const senderLower = toWesternDigits(sender).toLowerCase();

    let bank = "";
    for (const b of BANKS_LIST) {
      if (b.patterns.some((p) => lower.includes(p) || senderLower.includes(p))) {
        bank = b.name;
        break;
      }
    }
    if (!bank) bank = sender.trim() || "بنك غير محدد";

    // فصل الرصيد المتاح حتى لا يختلط مع مبلغ العملية
    let smsBalance = null;
    let textWithoutBalance = clean;
    const balMatch = clean.match(/(?:الرصيد(?:\s*المتاح|\s*الحالي)?|رصيد(?:\s*المحفظة)?|balance|avail\.?\s*bal)\s*[:\-]?\s*(?:sar|sr|ر\.س|ريال)?\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i);
    if (balMatch && balMatch[1]) {
      smsBalance = parseFloat(balMatch[1].replace(/,/g, ""));
      textWithoutBalance = clean.replace(balMatch[0], " ");
    }

    // استخراج مبلغ العملية
    let amount = 0;
    const amountPatterns = [
      /(?:مبلغ|بمبلغ|قيمة|amount|sar|sr)\s*[:\-]?\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i,
      /([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)\s*(?:sar|ريال|ر\.س|sr)/i,
      /(?:شراء|خصم|إيداع|ايداع|حوالة|سحب|دفع|purchase|debit|credit)\D{0,18}([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i
    ];
    for (const rgx of amountPatterns) {
      const m = textWithoutBalance.match(rgx);
      if (m && m[1]) {
        amount = parseFloat(m[1].replace(/,/g, ""));
        if (amount > 0) break;
      }
    }

    // استخراج آخر 4 أرقام للحساب أو البطاقة
    let accountLast4 = "";
    const accMatches = [...textWithoutBalance.matchAll(/(?:حساب|بطاقة(?:\s*فيزا|\s*مدى)?|مدى|فيزا|ماستر|card|acc|account|ending|\*)\s*(?:رقم|تنتهي\s*بـ?)?\s*[:\-]?\s*[*#xX\-]*(\d{4})\b/gi)];
    if (accMatches.length > 0) accountLast4 = accMatches[0][1];

    // التاريخ والوقت الفعلي
    let txDate = fallbackTimestamp ? new Date(fallbackTimestamp) : new Date();
    if (isNaN(txDate.getTime())) txDate = new Date();
    const dateMatch = textWithoutBalance.match(/\b(20\d{2})[\/\-](\d{1,2})[\/\-](\d{1,2})\b/)
      || textWithoutBalance.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](20\d{2})\b/);
    if (dateMatch && !fallbackTimestamp) {
      const y = dateMatch[1].length === 4 ? Number(dateMatch[1]) : Number(dateMatch[3]);
      const mo = dateMatch[1].length === 4 ? Number(dateMatch[2]) : Number(dateMatch[2]);
      const da = dateMatch[1].length === 4 ? Number(dateMatch[3]) : Number(dateMatch[1]);
      if (mo >= 1 && mo <= 12 && da >= 1 && da <= 31) txDate.setFullYear(y, mo - 1, da);
    }
    const timeMatch = textWithoutBalance.match(/\b(\d{1,2}):(\d{2})(?:\s*(am|pm|ص|م))?\b/i);
    if (timeMatch) {
      let hh = parseInt(timeMatch[1], 10);
      const mm = parseInt(timeMatch[2], 10);
      const mer = (timeMatch[3] || "").toLowerCase();
      if ((mer === "pm" || mer === "م") && hh < 12) hh += 12;
      if ((mer === "am" || mer === "ص") && hh === 12) hh = 0;
      if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) txDate.setHours(hh, mm, 0, 0);
    }

    // اسم المحل أو الجهة
    let merchant = "";
    const merchPatterns = [
      /(?:لدى|لـ|متجر|التاجر|merchant|at|pos)\s*[:\-]?\s*([^\n،,;|]{2,38})/i,
      /(?:من|from)\s*[:\-]?\s*([^\n،,;|]{2,38})/i,
      /(?:إلى|الى|to)\s*[:\-]?\s*([^\n،,;|]{2,38})/i
    ];
    for (const rgx of merchPatterns) {
      const m = textWithoutBalance.match(rgx);
      if (m && m[1]) {
        const candidate = m[1]
          .replace(/\b(?:في|بتاريخ|الساعة|بطاقة|حساب|مبلغ|عبر|on|at|date|using|card)\b.*$/i, "")
          .replace(/[\*\d]{4,}/g, "")
          .replace(/\.+$/, "")
          .trim();
        if (candidate.length >= 2) {
          merchant = candidate;
          break;
        }
      }
    }
    if (!merchant) merchant = bank;

    // نوع العملية + كشف التحويلات الداخلية
    const isIncomeCue = /(?:حوالة واردة|إيداع|ايداع|تم إضافة|تم اضافة|استلام|وارد|credit|deposited|received|incoming|refund|استرداد)/i.test(lower);
    const isExpenseCue = /(?:شراء|خصم|سحب|دفع|سداد|حوالة صادرة|نقاط البيع|مدى|apple pay|purchase|debit|spent|paid|pos|withdrawal)/i.test(lower);

    let type = "expense";
    if (isIncomeCue && !isExpenseCue) type = "income";
    if (isExpenseCue && !isIncomeCue) type = "expense";

    const allFlat = getAllFlatAccounts();
    const isExplicitInternal = TRANSFER_CUES.some((cue) => lower.includes(cue));
    const matchesTwoOwnAccounts = allFlat.filter((item) => item.acc.last4 && clean.includes(item.acc.last4)).length >= 2;
    if (isExplicitInternal || matchesTwoOwnAccounts) type = "transfer";

    const discovered = autoDiscoverBankAndAccount(bank, accountLast4, smsBalance, txDate.toISOString());
    const resolvedBankName = discovered ? discovered.bank.name : bank;

    // فحص ذاكرة التعلّم الذاتي أولاً
    const normMerch = normalizeKey(merchant);
    let category = type === "income" ? "other_inc" : (type === "transfer" ? "transfer" : "other_exp");
    let needsReview = false;
    let matchedRule = null;

    if (normMerch && state.learnedRules[normMerch]) {
      matchedRule = state.learnedRules[normMerch];
    } else {
      for (const [key, rule] of Object.entries(state.learnedRules)) {
        if (key.length >= 3 && (normMerch.includes(key) || lower.includes(key))) {
          matchedRule = rule;
          break;
        }
      }
    }

    if (matchedRule) {
      type = matchedRule.type;
      category = matchedRule.category;
      needsReview = false;
    } else if (type === "income") {
      let foundCat = null;
      for (const cat of getAllIncomeCategories()) {
        if ((cat.keywords || []).some((kw) => lower.includes(kw.toLowerCase()))) { foundCat = cat.id; break; }
      }
      if (foundCat) category = foundCat;
      else { category = "other_inc"; needsReview = true; }
    } else if (type === "expense") {
      let foundCat = null;
      for (const cat of getAllExpenseCategories()) {
        if ((cat.keywords || []).some((kw) => lower.includes(kw.toLowerCase()) || normMerch.includes(kw.toLowerCase()))) { foundCat = cat.id; break; }
      }
      if (foundCat) category = foundCat;
      else { category = "other_exp"; needsReview = true; }
    }

    // كشف التحويل الداخلي الذكي بين رسالتين (مبلغ مطابق ومتعاكس خلال 30 دقيقة بين حسابين مختلفين)
    let matchedTwinId = null;
    if (type !== "transfer" && amount > 0) {
      const oppType = type === "income" ? "expense" : "income";
      const twin = state.transactions.find((t) =>
        t.type === oppType &&
        Math.abs(t.amount - amount) < 0.01 &&
        Math.abs(new Date(t.date).getTime() - txDate.getTime()) <= 30 * 60 * 1000 &&
        ((discovered && t.accountId && t.accountId !== discovered.acc.id) || (t.bank !== resolvedBankName))
      );
      if (twin) {
        matchedTwinId = twin.id;
        type = "transfer";
        category = "transfer";
        needsReview = false;
      }
    }

    const fingerprint = `${normalizeKey(clean).slice(0, 85)}|${Math.floor(txDate.getTime() / 60000)}`;

    return {
      tx: {
        id: uid(),
        type,
        amount,
        merchant,
        bank: resolvedBankName,
        accountName: discovered ? discovered.acc.name : "",
        accountLast4,
        accountId: discovered ? discovered.acc.id : null,
        category,
        date: txDate.toISOString(),
        rawSms: rawText,
        needsReview,
        fingerprint
      },
      matchedTwinId
    };
  }

  function applyBalanceEffect(tx, dir = 1) {
    if (tx.type === "transfer") return;
    const delta = (tx.type === "income" ? tx.amount : -tx.amount) * dir;
    const found = findAccountById(tx.accountId);
    if (found && (found.acc.balance !== 0 || state.unallocatedBalance === 0)) {
      found.acc.balance = +(found.acc.balance + delta).toFixed(2);
    } else {
      state.unallocatedBalance = +(state.unallocatedBalance + delta).toFixed(2);
    }
  }

  function ingestParsedSMS(rawText, sender = "", timestamp = null, { affectBalance = true, notify = true } = {}) {
    const { tx, matchedTwinId } = parseSMS(rawText, sender, timestamp);
    if (tx.amount <= 0) return null;
    if (tx.fingerprint && state.transactions.some((t) => t.fingerprint === tx.fingerprint)) {
      return null;
    }

    if (matchedTwinId) {
      const twin = state.transactions.find((t) => t.id === matchedTwinId);
      if (twin) {
        if (affectBalance) applyBalanceEffect(twin, -1);
        const twinFound = findAccountById(twin.accountId);
        const curFound = findAccountById(tx.accountId);
        if (affectBalance && twinFound && curFound && twinFound.acc.id !== curFound.acc.id) {
          if (twin.type === "expense") {
            twinFound.acc.balance = +(twinFound.acc.balance - tx.amount).toFixed(2);
            curFound.acc.balance = +(curFound.acc.balance + tx.amount).toFixed(2);
          } else {
            curFound.acc.balance = +(curFound.acc.balance - tx.amount).toFixed(2);
            twinFound.acc.balance = +(twinFound.acc.balance + tx.amount).toFixed(2);
          }
        }
        twin.type = "transfer";
        twin.category = "transfer";
        twin.needsReview = false;
      }
    } else if (affectBalance) {
      applyBalanceEffect(tx, 1);
    }

    state.transactions.unshift(tx);
    state.transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    saveState();
    if (notify) notifyTransaction(tx);
    return tx;
  }

  function learnAndClassify(txId, newType, newCategory, remember) {
    const tx = state.transactions.find((t) => t.id === txId);
    if (!tx) return;

    applyBalanceEffect(tx, -1);
    tx.type = newType;
    tx.category = newType === "transfer" ? "transfer" : newCategory;
    tx.needsReview = false;
    applyBalanceEffect(tx, 1);

    if (remember && tx.merchant) {
      const key = normalizeKey(tx.merchant);
      if (key.length >= 2) {
        state.learnedRules[key] = { label: tx.merchant, type: tx.type, category: tx.category };
        state.transactions.forEach((other) => {
          if (other.id !== tx.id && other.needsReview && normalizeKey(other.merchant) === key) {
            applyBalanceEffect(other, -1);
            other.type = tx.type;
            other.category = tx.category;
            other.needsReview = false;
            applyBalanceEffect(other, 1);
          }
        });
      }
    }

    saveState();
    renderAll();
    showToast(remember ? "تم التصنيف وحفظه تلقائياً للمرات القادمة" : "تم تحديث العملية");
  }

  // ---------------- استيراد ملفات رسائل البنوك ----------------
  function parseCsvRows(text) {
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else field += ch;
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === ",") { row.push(field); field = ""; }
        else if (ch === "\n" || ch === "\r") {
          if (ch === "\r" && text[i + 1] === "\n") i++;
          row.push(field);
          if (row.some((c) => c.trim())) rows.push(row);
          row = []; field = "";
        } else field += ch;
      }
    }
    if (field || row.length) { row.push(field); rows.push(row); }
    return rows;
  }

  function extractMessagesFromFile(fileName, content) {
    const ext = (fileName.split(".").pop() || "").toLowerCase();
    const list = [];

    if (ext === "json" || content.trim().startsWith("[") || content.trim().startsWith("{")) {
      try {
        const parsed = JSON.parse(content);
        const arr = Array.isArray(parsed) ? parsed : (parsed.messages || parsed.items || parsed.sms || []);
        arr.forEach((item) => {
          if (typeof item === "string") {
            if (item.trim()) list.push({ text: item.trim(), sender: "", timestamp: null });
          } else if (item && typeof item === "object") {
            const text = item.text || item.body || item.message || item.content || "";
            const sender = item.sender || item.address || item.from || item.bank || "";
            const ts = item.timestamp || item.date || item.time || null;
            if (String(text).trim()) list.push({ text: String(text).trim(), sender: String(sender), timestamp: ts });
          }
        });
        return list;
      } catch {}
    }

    if (ext === "csv") {
      const rows = parseCsvRows(content);
      if (rows.length > 1) {
        const headers = rows[0].map((h) => h.trim().toLowerCase());
        const textIdx = headers.findIndex((h) => ["text", "message", "body", "content", "الرسالة", "النص"].some((k) => h.includes(k)));
        const senderIdx = headers.findIndex((h) => ["sender", "from", "address", "contact", "bank", "المرسل"].some((k) => h.includes(k)));
        const dateIdx = headers.findIndex((h) => ["date", "time", "timestamp", "التاريخ"].some((k) => h.includes(k)));
        const fallbackTextIdx = textIdx >= 0 ? textIdx : rows[0].length - 1;

        for (let i = 1; i < rows.length; i++) {
          const r = rows[i];
          const text = (r[fallbackTextIdx] || "").trim();
          if (!text) continue;
          list.push({
            text,
            sender: senderIdx >= 0 ? (r[senderIdx] || "").trim() : "",
            timestamp: dateIdx >= 0 ? (r[dateIdx] || "").trim() : null
          });
        }
        return list;
      }
    }

    const chunks = content.includes("\n\n") ? content.split(/\n\s*\n+/) : content.split(/\n---+|\r?\n/);
    chunks.forEach((c) => {
      const t = c.trim();
      if (t.length >= 10) list.push({ text: t, sender: "", timestamp: null });
    });
    return list;
  }

  // ---------------- الحسابات المالية ----------------
  function computeFinancials() {
    const now = new Date();
    const mk = currentMonthKey();

    const allocatedSum = getAllFlatAccounts().reduce((s, item) => s + (Number(item.acc.balance) || 0), 0);
    const totalBalance = +(allocatedSum + (Number(state.unallocatedBalance) || 0)).toFixed(2);

    const totalCommitments = state.commitments.reduce((s, c) => s + (Number(c.amount) || 0), 0);
    const unpaidCommitments = state.commitments
      .filter((c) => !(c.paidMonths || []).includes(mk))
      .reduce((s, c) => s + (Number(c.amount) || 0), 0);

    let daysLeft = 1;
    let nextCycleLabel = "الشهر الجديد";
    if (state.mode === "salary") {
      const payDay = Math.min(30, Math.max(1, Number(state.salaryDay) || 27));
      let target = new Date(now.getFullYear(), now.getMonth(), payDay);
      if (now.getDate() >= payDay) target = new Date(now.getFullYear(), now.getMonth() + 1, payDay);
      daysLeft = Math.max(1, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
      nextCycleLabel = `موعد الراتب (يوم ${payDay})`;
    } else {
      const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      daysLeft = Math.max(1, lastDay - now.getDate() + 1);
    }

    let spentToday = 0;
    let monthExpense = 0;
    let monthIncome = 0;

    state.transactions.forEach((tx) => {
      const d = new Date(tx.date);
      if (tx.type === "expense") {
        if (isSameDay(d, now)) spentToday += tx.amount;
        if (isSameMonth(d, now)) monthExpense += tx.amount;
      } else if (tx.type === "income") {
        if (isSameMonth(d, now)) monthIncome += tx.amount;
      }
    });

    const spendablePool = Math.max(0, totalBalance - unpaidCommitments);
    const dailyLimit = (spendablePool + spentToday) / daysLeft;
    const remainingToday = dailyLimit - spentToday;

    const dayOfMonth = Math.max(1, now.getDate());
    const avgDailySpend = monthExpense > 0 ? (monthExpense / dayOfMonth) : 0;
    const projectedBalanceAtNextMonth = spendablePool - avgDailySpend * Math.max(0, daysLeft - 1);
    const runwayDays = avgDailySpend > 0 ? Math.floor(spendablePool / avgDailySpend) : Infinity;

    return {
      totalBalance,
      allocatedSum,
      unallocatedBalance: Number(state.unallocatedBalance) || 0,
      totalCommitments,
      unpaidCommitments,
      spendablePool,
      daysLeft,
      nextCycleLabel,
      spentToday,
      monthExpense,
      monthIncome,
      dailyLimit,
      remainingToday,
      avgDailySpend,
      projectedBalanceAtNextMonth,
      runwayDays
    };
  }

  // ---------------- مزامنة رسائل الآيفون ----------------
  function checkLocalHashIngest() {
    const hash = window.location.hash || "";
    if (!hash.startsWith("#ingest=")) return;
    try {
      const decoded = decodeURIComponent(hash.slice("#ingest=".length));
      let text = decoded, sender = "", time = null;
      if (decoded.trim().startsWith("{")) {
        const obj = JSON.parse(decoded);
        text = obj.text || obj.message || "";
        sender = obj.sender || "";
        time = obj.timestamp || null;
      }
      if (text) {
        const added = ingestParsedSMS(text, sender, time, { affectBalance: true, notify: true });
        if (added) {
          showToast(`تم التقاط عملية ${fmt(added.amount)} ر.س تلقائياً`);
          renderAll();
        }
      }
    } catch {} finally {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  async function syncFromNetlifyInbox(silent = false) {
    const btn = $("btn-sync-inbox");
    if (btn) btn.classList.add("spin");
    try {
      const res = await fetch("/.netlify/functions/sms-inbox", {
        method: "GET",
        headers: { "x-mizan-key": state.secretKey }
      });
      if (!res.ok) {
        if (!silent) showToast("المزامنة السحابية تعمل بعد النشر على Netlify");
        return;
      }
      const data = await res.json();
      if (data.ok && Array.isArray(data.items) && data.items.length > 0) {
        let addedCount = 0;
        const sorted = [...data.items].sort((a, b) => new Date(a.timestamp || a.receivedAt) - new Date(b.timestamp || b.receivedAt));
        sorted.forEach((item) => {
          const added = ingestParsedSMS(item.text, item.sender || "", item.timestamp || item.receivedAt, {
            affectBalance: true,
            notify: !item.pushSent
          });
          if (added) addedCount++;
        });
        renderAll();
        if (addedCount > 0) showToast(`تم استلام وتحليل ${addedCount} رسالة بنكية جديدة`);
      } else if (!silent) {
        showToast("لا توجد رسائل بنكية جديدة حالياً");
      }
    } catch {
      if (!silent) showToast("تعمل المزامنة التلقائية بعد النشر على Netlify");
    } finally {
      if (btn) btn.classList.remove("spin");
    }
  }

  // ---------------- التشفير Zero-Knowledge ----------------
  async function deriveAesKey(password, salt) {
    const km = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" },
      km,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptBackup(dataObj, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(password, salt);
    const cipherBuf = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(dataObj)));
    const toB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
    return JSON.stringify({ app: "Mizan", alg: "AES-256-GCM", v: 3, salt: toB64(salt), iv: toB64(iv), data: toB64(cipherBuf), exportedAt: new Date().toISOString() });
  }

  async function decryptBackup(rawJson, password) {
    const pkg = JSON.parse(rawJson);
    if (!pkg || pkg.app !== "Mizan" || !pkg.data) throw new Error("Invalid file");
    const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
    const key = await deriveAesKey(password, fromB64(pkg.salt));
    const plainBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromB64(pkg.iv) }, key, fromB64(pkg.data));
    return JSON.parse(new TextDecoder().decode(plainBuf));
  }

  // ---------------- رسم الواجهات ----------------
  function renderAll() {
    applyTheme();
    if (!state.onboarded) {
      $("onboarding-screen").classList.remove("hidden");
      $("app-shell").classList.add("hidden");
      $("tabbar-wrap").classList.add("hidden");
      renderOnboarding();
      return;
    }

    $("onboarding-screen").classList.add("hidden");
    $("app-shell").classList.remove("hidden");
    $("tabbar-wrap").classList.remove("hidden");
    $("btn-quick-lock").classList.toggle("hidden", !state.pinHash);
    $("header-mode-label").textContent = state.mode === "freelance"
      ? "أعمال حرة • تلقائي ومشفّر"
      : `نظام الراتب (يوم ${state.salaryDay}) • تلقائي ومشفّر`;

    renderHome();
    renderCategories();
    renderAnalytics();
    renderCommitments();
    renderSettings();
  }

  function renderHome() {
    const f = computeFinancials();
    $("remaining-today-val").textContent = fmt(f.remainingToday);
    $("daily-limit-val").textContent = fmt(f.dailyLimit);
    $("spent-today-val").textContent = fmt(f.spentToday);
    $("total-balance-val").textContent = fmt(f.totalBalance);
    $("month-income-val").textContent = fmt(f.monthIncome);
    $("month-expense-val").textContent = fmt(f.monthExpense);
    $("days-left-badge").textContent = `متبقي ${f.daysLeft} يوم`;

    const pct = f.dailyLimit > 0 ? Math.min(100, Math.max(0, (f.spentToday / f.dailyLimit) * 100)) : 0;
    const pBar = $("daily-progress-bar");
    pBar.style.width = `${pct}%`;
    pBar.style.background = f.remainingToday < 0 ? "#FCA5A5" : "#FFFFFF";

    const banner = $("runway-banner");
    if (f.totalBalance <= 0) {
      banner.innerHTML = `<span>أضف بنوكك وحساباتك أو اضبط الرصيد المتوفر ليحسب التطبيق حدك اليومي</span>`;
    } else if (f.avgDailySpend === 0) {
      banner.innerHTML = `<span>المتاح للصرف بعد الالتزامات <b class="num">${fmt(f.spendablePool)}</b> ر.س</span><span class="badge badge-brand">آمن 100%</span>`;
    } else if (f.projectedBalanceAtNextMonth >= 0) {
      banner.innerHTML = `<span>بمعدلك الحالي تصل لـ ${esc(f.nextCycleLabel)} بفائض <b class="num">${fmt(f.projectedBalanceAtNextMonth)}</b> ر.س</span><span class="badge badge-brand">ممتاز</span>`;
    } else {
      banner.innerHTML = `<span>بمعدلك الحالي المبلغ يكفيك <b>${f.runwayDays} يوم</b> فقط (متبقي ${f.daysLeft} يوم)</span><span class="badge badge-danger">تنبيه</span>`;
    }

    // البنوك والحسابات المتعددة
    $("commitments-reserved-hint").textContent = f.unpaidCommitments > 0
      ? `محجوز للالتزامات الشهرية: ${fmt(f.unpaidCommitments)} ر.س`
      : "";

    const banksContainer = $("banks-accounts-list");
    let html = "";

    if (Math.abs(f.unallocatedBalance) >= 0.01 || state.banks.length === 0) {
      html += `
        <div class="bank-card unallocated">
          <div class="row-between">
            <div class="bank-title-group">
              <div class="bank-badge-ico">${iconSvg("wallet", 20)}</div>
              <div>
                <div style="font-weight:700;font-size:14px;">رصيد غير موزّع على البنوك</div>
                <div style="font-size:11.5px;color:var(--text-2);">أضف بنوكك وحساباتك ليُخصم منها تلقائياً</div>
              </div>
            </div>
            <div style="text-align:left;">
              <div class="num" style="font-weight:800;font-size:16px;color:var(--brand);">${fmt(f.unallocatedBalance)} <span style="font-size:11px;">ر.س</span></div>
            </div>
          </div>
        </div>
      `;
    }

    state.banks.forEach((b) => {
      const bankSum = (b.accounts || []).reduce((s, a) => s + (Number(a.balance) || 0), 0);
      const subRows = (b.accounts || []).map((a) => `
        <button class="sub-acc-row" data-edit-bank="${esc(b.id)}" data-edit-sub="${esc(a.id)}">
          <div>
            <div style="font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:6px;">
              <span>${esc(a.name)}</span>
              ${a.last4 ? `<span class="badge badge-info num" style="padding:2px 7px;font-size:11px;">*${esc(a.last4)}</span>` : ""}
            </div>
            ${a.smsBalance !== null ? `<div style="font-size:11px;color:var(--text-2);margin-top:2px;">آخر رصيد بالرسالة: <span class="num">${fmt(a.smsBalance)}</span></div>` : ""}
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="num" style="font-weight:800;font-size:15px;">${fmt(a.balance)} <span style="font-size:11px;font-weight:500;">ر.س</span></span>
            <span style="color:var(--text-3);">${iconSvg("edit", 14)}</span>
          </div>
        </button>
      `).join("");

      html += `
        <div class="bank-card">
          <div class="bank-head">
            <div class="bank-title-group">
              <div class="bank-badge-ico">${iconSvg("bank", 20)}</div>
              <div>
                <div style="font-weight:800;font-size:15px;">${esc(b.name)}</div>
                <div style="font-size:11.5px;color:var(--text-2);">${(b.accounts || []).length} حساب • الإجمالي <b class="num">${fmt(bankSum)}</b> ر.س</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <button class="btn-ghost" data-add-sub-bank="${esc(b.id)}">+ حساب</button>
              <button class="icon-btn" data-del-bank="${esc(b.id)}" title="حذف البنك" style="width:32px;height:32px;color:var(--text-3);">${iconSvg("trash", 15)}</button>
            </div>
          </div>
          <div class="sub-accounts-list">${subRows}</div>
        </div>
      `;
    });

    banksContainer.innerHTML = html;

    banksContainer.querySelectorAll("[data-add-sub-bank]").forEach((btn) => {
      btn.onclick = () => openSubAccountModal(btn.dataset.addSubBank, null);
    });
    banksContainer.querySelectorAll("[data-edit-sub]").forEach((btn) => {
      btn.onclick = () => openSubAccountModal(btn.dataset.editBank, btn.dataset.editSub);
    });
    banksContainer.querySelectorAll("[data-del-bank]").forEach((btn) => {
      btn.onclick = () => {
        const b = state.banks.find((x) => x.id === btn.dataset.delBank);
        if (!b) return;
        if (!confirm(`حذف "${b.name}" وجميع الحسابات بداخله؟`)) return;
        state.banks = state.banks.filter((x) => x.id !== b.id);
        saveState();
        renderAll();
        showToast("تم حذف البنك");
      };
    });

    // بطاقة التعلّم الذكي
    const pending = state.transactions.filter((t) => t.needsReview);
    const pendingSec = $("pending-review-section");
    if (pending.length === 0) {
      pendingSec.classList.add("hidden");
    } else {
      pendingSec.classList.remove("hidden");
      $("pending-count").textContent = pending.length;
      $("pending-review-list").innerHTML = pending.slice(0, 4).map((t) => {
        const isInc = t.type === "income";
        const quickCats = isInc
          ? getAllIncomeCategories().slice(0, 3).map((c) => ({ label: c.label, icon: c.icon, type: "income", cat: c.id }))
          : getAllExpenseCategories().slice(0, 5).map((c) => ({ label: c.label, icon: c.icon, type: "expense", cat: c.id }));
        quickCats.push({ label: "تحويل داخلي", icon: "transfer", type: "transfer", cat: "transfer" });

        return `
          <div class="review-item">
            <div class="row-between">
              <div style="font-weight:700;font-size:14px;">${esc(t.merchant)}</div>
              <div class="num ${isInc ? "amt-in" : "amt-out"}" style="font-weight:800;">${isInc ? "+" : "-"}${fmt(t.amount)} ر.س</div>
            </div>
            <div style="font-size:11px;color:var(--text-2);margin-top:2px;">${esc(t.bank)} ${t.accountLast4 ? "• *" + esc(t.accountLast4) : ""}</div>
            <div class="chip-row">
              ${quickCats.map((o) => `
                <button class="tag-btn" data-qlearn-id="${esc(t.id)}" data-qlearn-type="${o.type}" data-qlearn-cat="${o.cat}">
                  ${iconSvg(o.icon, 13)} <span>${esc(o.label)}</span>
                </button>
              `).join("")}
            </div>
          </div>
        `;
      }).join("");

      $("pending-review-list").querySelectorAll("[data-qlearn-id]").forEach((btn) => {
        btn.onclick = () => learnAndClassify(btn.dataset.qlearnId, btn.dataset.qlearnType, btn.dataset.qlearnCat, true);
      });
    }

    // سجل العمليات
    const filtered = state.transactions.filter((t) => currentTxFilter === "all" || t.type === currentTxFilter);
    const listEl = $("transactions-list");
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-box">لا توجد عمليات مسجلة بعد.<br/>بمجرد وصول أول رسالة بنكية للآيفون ستظهر جميع عملياتك وبنوكك هنا تلقائياً.</div>`;
    } else {
      listEl.innerHTML = filtered.slice(0, 80).map((t) => {
        const cat = getCategoryInfo(t.type, t.category);
        const dt = new Date(t.date);
        const dateStr = dt.toLocaleDateString("ar-SA", { month: "short", day: "numeric" });
        const timeStr = dt.toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
        const sign = t.type === "income" ? "+" : (t.type === "transfer" ? "⇄ " : "-");
        const amtClass = t.type === "income" ? "amt-in" : (t.type === "transfer" ? "amt-tr" : "amt-out");

        return `
          <button class="tx-item" data-open-tx="${esc(t.id)}">
            <div class="tx-ico">${iconSvg(cat.icon, 20)}</div>
            <div class="tx-main">
              <div class="tx-title">${esc(t.merchant)}</div>
              <div class="tx-meta">
                <span>${esc(cat.label)}</span>
                <span>•</span>
                <span>${esc(t.bank)}</span>
                <span>•</span>
                <span>${dateStr} ${timeStr}</span>
              </div>
            </div>
            <div class="tx-amount ${amtClass} num">${sign}${fmt(t.amount)}</div>
          </button>
        `;
      }).join("");

      listEl.querySelectorAll("[data-open-tx]").forEach((btn) => {
        btn.onclick = () => openClassifyModal(btn.dataset.openTx);
      });
    }
  }

  // ---------------- تبويب الفئات (جديد بالكامل) ----------------
  function renderCategories() {
    const now = new Date();
    const scopedTxs = currentCatPeriod === "month"
      ? state.transactions.filter((t) => isSameMonth(new Date(t.date), now))
      : state.transactions;

    const allCats = [
      ...getAllExpenseCategories().map((c) => ({ ...c, type: "expense" })),
      ...getAllIncomeCategories().map((c) => ({ ...c, type: "income" })),
      { id: "transfer", label: "التحويلات الداخلية", icon: "transfer", type: "transfer" }
    ];

    const visibleCats = allCats.filter((c) => currentCatFilter === "all" || c.type === currentCatFilter);
    const grid = $("categories-grid");

    grid.innerHTML = visibleCats.map((cat) => {
      const matchingTxs = scopedTxs.filter((t) =>
        cat.type === "transfer" ? t.type === "transfer" : (t.type === cat.type && t.category === cat.id)
      );
      const count = matchingTxs.length;
      const total = matchingTxs.reduce((s, t) => s + t.amount, 0);
      const isCustom = (state.customCategories || []).some((cc) => cc.id === cat.id);
      const boxClass = cat.type === "transfer" ? "is-transfer" : (cat.type === "income" ? "is-income" : "is-expense");

      return `
        <button class="cat-card" data-open-cat="${esc(cat.id)}" data-open-cat-type="${esc(cat.type)}">
          <div class="row-between" style="width:100%;">
            <div class="cat-icon-box ${boxClass}">${iconSvg(cat.icon, 20)}</div>
            <span class="badge ${count > 0 ? "badge-brand" : ""}" style="${count === 0 ? "background:var(--surface-2);color:var(--text-2);" : ""}">
              ${count} عملية
            </span>
          </div>
          <div style="width:100%;">
            <div style="font-weight:700;font-size:14px;margin-bottom:3px;display:flex;align-items:center;gap:5px;">
              <span>${esc(cat.label)}</span>
              ${isCustom ? `<span style="font-size:10px;color:var(--brand);">(مخصصة)</span>` : ""}
            </div>
            <div class="num" style="font-weight:800;font-size:15px;color:${cat.type === "income" ? "var(--brand)" : (cat.type === "transfer" ? "var(--info)" : "var(--text)")};">
              ${fmt(total)} <span style="font-size:11px;font-weight:500;">ر.س</span>
            </div>
          </div>
        </button>
      `;
    }).join("");

    grid.querySelectorAll("[data-open-cat]").forEach((btn) => {
      btn.onclick = () => openCategoryDetailModal(btn.dataset.openCat, btn.dataset.openCatType);
    });
  }

  function renderAnalytics() {
    const f = computeFinancials();
    const now = new Date();
    const monthExp = state.transactions.filter((t) => t.type === "expense" && isSameMonth(new Date(t.date), now));
    const totalExp = monthExp.reduce((s, t) => s + t.amount, 0);

    if (monthExp.length === 0) {
      $("leaks-summary").textContent = "ستظهر تحليلات تسرب الأموال تلقائياً فور استقبال أول رسائل بنكية لهذا الشهر.";
      $("leaks-categories").innerHTML = "";
      $("leaks-merchants").innerHTML = `<div style="font-size:13px;color:var(--text-2);">لا توجد بيانات مصاريف لهذا الشهر بعد.</div>`;
    } else {
      const smallLeaks = monthExp.filter((t) => t.amount <= 50);
      const smallSum = smallLeaks.reduce((s, t) => s + t.amount, 0);
      const smallPct = totalExp > 0 ? Math.round((smallSum / totalExp) * 100) : 0;

      const catMap = {};
      const merchMap = {};
      monthExp.forEach((t) => {
        catMap[t.category] = (catMap[t.category] || 0) + t.amount;
        const mKey = t.merchant || "غير محدد";
        if (!merchMap[mKey]) merchMap[mKey] = { sum: 0, count: 0 };
        merchMap[mKey].sum += t.amount;
        merchMap[mKey].count += 1;
      });

      const sortedCats = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
      const topCat = getCategoryInfo("expense", sortedCats[0][0]);

      $("leaks-summary").innerHTML = `
        أكبر تسرب لفلوسك هذا الشهر في <b>${esc(topCat.label)}</b> بمبلغ <b class="num">${fmt(sortedCats[0][1])}</b> ر.س.
        <br/>المشتريات الصغيرة (50 ر.س وأقل): <b>${smallLeaks.length} عملية</b> بإجمالي <b class="num">${fmt(smallSum)}</b> ر.س (${smallPct}% من صرفك).
      `;

      $("leaks-categories").innerHTML = sortedCats.map(([catId, val]) => {
        const info = getCategoryInfo("expense", catId);
        const pct = totalExp > 0 ? Math.round((val / totalExp) * 100) : 0;
        return `
          <div class="bar-row">
            <div class="bar-head">
              <span style="display:inline-flex;align-items:center;gap:6px;">${iconSvg(info.icon, 15)} ${esc(info.label)}</span>
              <span><b class="num">${fmt(val)}</b> ر.س (${pct}%)</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      }).join("");

      const topMerchants = Object.entries(merchMap).sort((a, b) => b[1].sum - a[1].sum).slice(0, 5);
      $("leaks-merchants").innerHTML = topMerchants.map(([name, info]) => `
        <div class="row-between" style="padding:8px 0;border-bottom:1px solid var(--border);font-size:13px;">
          <div><b>${esc(name)}</b> <span style="color:var(--text-2);">(${info.count} مرات)</span></div>
          <div class="num" style="font-weight:700;">${fmt(info.sum)} ر.س</div>
        </div>
      `).join("");
    }

    const slots = [
      { id: "morning", label: "الصباح", sub: "6ص-12م", sum: 0, count: 0 },
      { id: "afternoon", label: "الظهيرة", sub: "12م-5م", sum: 0, count: 0 },
      { id: "evening", label: "المساء", sub: "5م-10م", sum: 0, count: 0 },
      { id: "night", label: "آخر الليل", sub: "10م-6ص", sum: 0, count: 0 }
    ];
    state.transactions.filter((t) => t.type === "expense").forEach((t) => {
      const h = new Date(t.date).getHours();
      let idx = 3;
      if (h >= 6 && h < 12) idx = 0;
      else if (h >= 12 && h < 17) idx = 1;
      else if (h >= 17 && h < 22) idx = 2;
      slots[idx].sum += t.amount;
      slots[idx].count += 1;
    });
    const maxSlot = Math.max(...slots.map((s) => s.sum), 1);
    const totalAllExp = slots.reduce((s, x) => s + x.sum, 0);
    const peak = slots.reduce((best, cur) => (cur.sum > best.sum ? cur : best), slots[0]);

    $("peak-time-insight").innerHTML = totalAllExp > 0
      ? `ذروة صرفك تكون في <span style="color:var(--brand);">${peak.label} (${peak.sub})</span> بنسبة <b>${Math.round((peak.sum / totalAllExp) * 100)}%</b> (${peak.count} عملية)`
      : "سيظهر وقت ذروة صرفك تلقائياً فور وصول رسائل البنوك.";

    $("time-chart").innerHTML = slots.map((s) => {
      const hPct = totalAllExp > 0 ? Math.max(8, Math.round((s.sum / maxSlot) * 100)) : 8;
      const isPeak = totalAllExp > 0 && s.id === peak.id;
      return `
        <div class="time-col">
          <div style="font-size:11px;font-weight:700;" class="num">${s.sum > 0 ? Math.round(s.sum) : 0}</div>
          <div class="time-bar-wrap"><div class="time-bar ${isPeak ? "peak" : ""}" style="height:${hPct}%"></div></div>
          <div style="font-size:12px;font-weight:700;">${s.label}</div>
          <div style="font-size:10px;color:var(--text-2);">${s.sub}</div>
        </div>
      `;
    }).join("");

    $("runway-detail-card").innerHTML = `
      <div class="row-between" style="margin-bottom:10px;font-size:13px;">
        <span style="color:var(--text-2);">المبلغ الكلي المتوفر الآن</span>
        <b class="num">${fmt(f.totalBalance)} ر.س</b>
      </div>
      <div class="row-between" style="margin-bottom:10px;font-size:13px;">
        <span style="color:var(--text-2);">محجوز للالتزامات غير المسددة</span>
        <b class="num" style="color:var(--warn);">-${fmt(f.unpaidCommitments)} ر.س</b>
      </div>
      <div class="row-between" style="margin-bottom:10px;font-size:13px;">
        <span style="color:var(--text-2);">متوسط صرفك اليومي الفعلي</span>
        <b class="num">${fmt(f.avgDailySpend)} ر.س / يوم</b>
      </div>
      <div class="row-between" style="margin-bottom:10px;font-size:13px;">
        <span style="color:var(--text-2);">الحد اليومي الآمن لـ ${f.daysLeft} يوم متبقية</span>
        <b class="num" style="color:var(--brand);">${fmt(f.dailyLimit)} ر.س / يوم</b>
      </div>
      <div class="divider"></div>
      <div class="row-between" style="font-size:14px;font-weight:700;">
        <span>التوقع عند ${esc(f.nextCycleLabel)}</span>
        <span class="num" style="color:${f.projectedBalanceAtNextMonth >= 0 ? "var(--brand)" : "var(--danger)"};">
          ${f.projectedBalanceAtNextMonth >= 0 ? "+" : ""}${fmt(f.projectedBalanceAtNextMonth)} ر.س
        </span>
      </div>
    `;

    const bankStats = {};
    state.transactions.forEach((t) => {
      if (t.type === "transfer") return;
      const b = t.bank || "غير محدد";
      if (!bankStats[b]) bankStats[b] = { in: 0, out: 0 };
      if (t.type === "income") bankStats[b].in += t.amount;
      else bankStats[b].out += t.amount;
    });
    const bankEntries = Object.entries(bankStats);
    $("banks-breakdown").innerHTML = bankEntries.length === 0
      ? `<div style="font-size:13px;color:var(--text-2);">لا توجد عمليات بنكية محللة بعد.</div>`
      : bankEntries.map(([bName, v]) => `
          <div class="row-between" style="padding:10px 0;border-bottom:1px solid var(--border);font-size:13px;">
            <div style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">${iconSvg("bank", 16)} ${esc(bName)}</div>
            <div style="text-align:left;">
              <div class="amt-in num" style="font-weight:700;">+${fmt(v.in)}</div>
              <div style="color:var(--text-2);" class="num">-${fmt(v.out)}</div>
            </div>
          </div>
        `).join("");
  }

  function renderCommitments() {
    const mk = currentMonthKey();
    const today = new Date().getDate();
    const total = state.commitments.reduce((s, c) => s + Number(c.amount || 0), 0);
    const unpaid = state.commitments.filter((c) => !(c.paidMonths || []).includes(mk)).reduce((s, c) => s + Number(c.amount || 0), 0);

    $("comm-count-badge").textContent = `${state.commitments.length} التزام`;
    $("comm-total-val").textContent = fmt(total);
    $("comm-unpaid-val").textContent = fmt(unpaid);

    const list = $("commitments-list");
    if (state.commitments.length === 0) {
      list.innerHTML = `<div class="empty-box">لم تضف التزاماتك الشهرية بعد.<br/>أضف الإيجار أو الفواتير أو الاشتراكات ليحجزها التطبيق تلقائياً قبل حساب حدك اليومي.</div>`;
      return;
    }

    const sorted = [...state.commitments].sort((a, b) => a.day - b.day);
    list.innerHTML = sorted.map((c) => {
      const paid = (c.paidMonths || []).includes(mk);
      const diff = c.day - today;
      let dueBadge = "";
      if (paid) dueBadge = `<span class="badge badge-brand">تم السداد</span>`;
      else if (diff === 0) dueBadge = `<span class="badge badge-danger">مستحق اليوم</span>`;
      else if (diff > 0) dueBadge = `<span class="badge badge-info">بعد ${diff} يوم (يوم ${c.day})</span>`;
      else dueBadge = `<span class="badge badge-warn">متأخر ${Math.abs(diff)} يوم</span>`;

      return `
        <div class="card" style="margin-bottom:10px;padding:15px;">
          <div class="row-between">
            <div>
              <div style="font-weight:700;font-size:15px;">${esc(c.title)}</div>
              <div style="margin-top:6px;">${dueBadge}</div>
            </div>
            <div style="text-align:left;">
              <div class="num" style="font-weight:800;font-size:16px;">${fmt(c.amount)} <span style="font-size:11px;">ر.س</span></div>
              <div style="display:flex;gap:6px;margin-top:8px;justify-content:flex-end;">
                <button class="btn-ghost" data-toggle-comm="${esc(c.id)}" style="padding:6px 10px;font-size:11px;">${paid ? "إلغاء السداد" : "سددت"}</button>
                <button class="tag-btn" data-del-comm="${esc(c.id)}" style="color:var(--danger);">حذف</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    list.querySelectorAll("[data-toggle-comm]").forEach((btn) => {
      btn.onclick = () => {
        const c = state.commitments.find((x) => x.id === btn.dataset.toggleComm);
        if (!c) return;
        c.paidMonths = c.paidMonths || [];
        c.paidMonths = c.paidMonths.includes(mk) ? c.paidMonths.filter((m) => m !== mk) : [...c.paidMonths, mk];
        saveState();
        renderAll();
      };
    });

    list.querySelectorAll("[data-del-comm]").forEach((btn) => {
      btn.onclick = () => {
        state.commitments = state.commitments.filter((x) => x.id !== btn.dataset.delComm);
        saveState();
        renderAll();
      };
    });
  }

  function renderSettings() {
    $("set-mode").value = state.mode;
    $("set-salary-box").classList.toggle("hidden", state.mode !== "salary");
    $("set-salary-amount").value = state.salaryAmount || "";
    $("set-salary-day").value = state.salaryDay || 27;

    const notifGranted = ("Notification" in window) && Notification.permission === "granted" && state.notificationsEnabled;
    $("notif-status-text").textContent = notifGranted ? "مفعّل — سيصلك إشعار لكل عملية" : "غير مفعّل";
    $("btn-enable-notif").textContent = notifGranted ? "إعادة ربط" : "تفعيل";

    updateShortcutButtonsUI();
    const origin = window.location.origin;
    $("set-webhook-url").textContent = `${origin}/.netlify/functions/sms-inbox`;
    $("set-secret-key").textContent = state.secretKey;

    $("pin-status-text").textContent = state.pinHash ? "مفعّل (يحمي التطبيق عند الفتح)" : "غير مفعّل";
    $("btn-toggle-pin").textContent = state.pinHash ? "إلغاء القفل" : "تعيين رمز";

    const rules = Object.entries(state.learnedRules);
    const rulesEl = $("learned-rules-list");
    if (rules.length === 0) {
      rulesEl.innerHTML = `<div style="font-size:13px;color:var(--text-2);">لم يتعلّم التطبيق قواعد مخصصة بعد. بمجرد تصنيفك لأي محل أو حوالة لمرة واحدة ستُحفظ هنا تلقائياً.</div>`;
    } else {
      rulesEl.innerHTML = rules.map(([key, r]) => {
        const cat = getCategoryInfo(r.type, r.category);
        return `
          <div class="row-between" style="padding:8px 0;border-bottom:1px solid var(--border);font-size:13px;">
            <div style="display:inline-flex;align-items:center;gap:6px;"><b>${esc(r.label || key)}</b> ← ${iconSvg(cat.icon, 14)} <span>${esc(cat.label)}</span></div>
            <button class="tag-btn" data-del-rule="${esc(key)}" style="color:var(--danger);">حذف</button>
          </div>
        `;
      }).join("");
      rulesEl.querySelectorAll("[data-del-rule]").forEach((b) => {
        b.onclick = () => {
          delete state.learnedRules[b.dataset.delRule];
          saveState();
          renderSettings();
          showToast("تم حذف القاعدة");
        };
      });
    }
  }

  // ---------------- شاشة الإعداد الأولي ----------------
  function renderOnboarding() {
    for (let i = 1; i <= 4; i++) {
      $(`ob-step-${i}`).classList.toggle("hidden", i !== obStep);
      $(`ob-bar-${i}`).classList.toggle("active", i <= obStep);
    }
    $("ob-back-btn").classList.toggle("hidden", obStep === 1);
    $("ob-next-btn").textContent = obStep === 4 ? "ابدأ استخدام ميزان" : "التالي";

    if (obStep === 1) {
      const standalone = isStandalonePWA();
      $("ob-pwa-status").textContent = standalone
        ? "ممتاز! التطبيق مثبت ويعمل بوضع iOS المستقل"
        : "أضف الموقع للشاشة الرئيسية من Safari أولاً ثم افتح أيقونته";
    }

    if (obStep === 2) {
      const origin = window.location.origin;
      $("ob-webhook-url").textContent = `${origin}/.netlify/functions/sms-inbox`;
      $("ob-secret-key").textContent = state.secretKey;
      updateShortcutButtonsUI();
    }

    if (obStep === 3) {
      $("choose-freelance").classList.toggle("selected", state.mode === "freelance");
      $("choose-salary").classList.toggle("selected", state.mode === "salary");
    }

    if (obStep === 4) {
      const isSal = state.mode === "salary";
      $("ob-salary-fields").classList.toggle("hidden", !isSal);
      $("ob4-title").textContent = isSal ? "إعداد الراتب والمبلغ المتوفر الآن" : "كم المبلغ اللي معك الآن؟";
    }
  }

  function updateShortcutButtonsUI() {
    const stage = state.shortcutStage || "idle";
    const buttons = [$("ob-smart-shortcut-btn"), $("set-smart-shortcut-btn")].filter(Boolean);

    buttons.forEach((btn) => {
      if (stage === "idle") {
        btn.textContent = "1) إضافة اختصار ميزان للآيفون";
        btn.style.background = "";
      } else if (stage === "added") {
        btn.textContent = "2) اضغط هنا لربط مفتاحك تلقائياً الآن";
        btn.style.background = "linear-gradient(135deg, #0284C7, #059669)";
      } else {
        btn.textContent = "تم إضافة وربط الاختصار بنجاح (اضغط لإعادة الربط)";
        btn.style.background = "";
      }
    });

    const hint = $("ob-shortcut-hint");
    if (hint) {
      if (stage === "idle") {
        hint.textContent = "اضغط الزر لإضافة الاختصار، ثم ارجع هنا واضغط نفس الزر لربط مفتاحك تلقائياً بدون أي كتابة.";
      } else if (stage === "added") {
        hint.textContent = "تم فتح صفحة إضافة الاختصار — بعد ضغط Add Shortcut اضغط الزر بالأعلى لتفعيل مفتاحك تلقائياً.";
      } else {
        hint.textContent = "اختصار ميزان مربوط وجاهز لالتقاط رسائل البنوك تلقائياً.";
      }
    }

    const resetOb = $("ob-reset-shortcut-stage");
    if (resetOb) resetOb.classList.toggle("hidden", stage === "idle");
  }

  function handleShortcutPairAuto() {
    state.shortcutStage = "paired";
    saveState();
    updateShortcutButtonsUI();
    const payload = `MIZAN_KEY:${state.secretKey}`;
    const shortcutUrl = `shortcuts://run-shortcut?name=${encodeURIComponent(CONFIG.SHORTCUT_NAME)}&input=text&text=${encodeURIComponent(payload)}`;
    window.location.href = shortcutUrl;
  }

  function handleSmartShortcutAction() {
    const stage = state.shortcutStage || "idle";
    if (stage === "idle") {
      if (!CONFIG.SHORTCUT_ICLOUD_URL) {
        showToast("أضف رابط iCloud للاختصار داخل CONFIG.SHORTCUT_ICLOUD_URL أولاً");
        return;
      }
      state.shortcutStage = "added";
      saveState();
      updateShortcutButtonsUI();
      window.open(CONFIG.SHORTCUT_ICLOUD_URL, "_blank");
      return;
    }
    handleShortcutPairAuto();
  }

  function resetShortcutToInstall() {
    state.shortcutStage = "idle";
    saveState();
    updateShortcutButtonsUI();
    if (CONFIG.SHORTCUT_ICLOUD_URL) window.open(CONFIG.SHORTCUT_ICLOUD_URL, "_blank");
  }

  // ---------------- النوافذ المنبثقة ----------------
  function openModal(id) { $(id).classList.remove("hidden"); }
  function closeModal(id) { $(id).classList.add("hidden"); }

  function openAddBankModal() {
    $("new-bank-name").value = "";
    $("new-bank-acc-name").value = "الحساب الجاري";
    $("new-bank-acc-last4").value = "";
    $("new-bank-acc-bal").value = "";
    const hasUnalloc = state.unallocatedBalance > 0;
    $("new-bank-deduct-wrap").classList.toggle("hidden", !hasUnalloc);
    if (hasUnalloc) {
      $("new-bank-deduct-unalloc").checked = true;
      $("new-bank-deduct-label").textContent = `خصم المبلغ من الرصيد غير الموزّع (${fmt(state.unallocatedBalance)} ر.س)`;
    }
    openModal("modal-add-bank");
  }

  function openSubAccountModal(bankId, accId = null) {
    const bank = state.banks.find((b) => b.id === bankId);
    if (!bank) return;
    const acc = accId ? (bank.accounts || []).find((a) => a.id === accId) : null;
    $("sub-bank-id").value = bank.id;
    $("sub-acc-id").value = acc ? acc.id : "";
    $("sub-acc-modal-title").textContent = acc ? `تعديل حساب في ${bank.name}` : `إضافة حساب جديد في ${bank.name}`;
    $("sub-acc-name").value = acc ? acc.name : "";
    $("sub-acc-last4").value = acc ? acc.last4 : "";
    $("sub-acc-bal").value = acc ? acc.balance : "";
    $("btn-delete-sub-acc").classList.toggle("hidden", !acc);

    const showDeduct = !acc && state.unallocatedBalance > 0;
    $("sub-acc-deduct-wrap").classList.toggle("hidden", !showDeduct);
    if (showDeduct) {
      $("sub-acc-deduct-unalloc").checked = true;
      $("sub-acc-deduct-label").textContent = `خصم المبلغ من الرصيد غير الموزّع (${fmt(state.unallocatedBalance)} ر.س)`;
    }
    openModal("modal-sub-account");
  }

  function openAllocateModal() {
    const f = computeFinancials();
    $("alloc-total-val").textContent = `${fmt(f.totalBalance)} ر.س`;
    $("alloc-unallocated-val").textContent = `${fmt(f.unallocatedBalance)} ر.س`;
    $("alloc-total-input").value = f.totalBalance;

    const container = $("alloc-banks-list");
    const flat = getAllFlatAccounts();
    if (flat.length === 0) {
      container.innerHTML = `<div class="empty-box" style="padding:16px;">يمكنك تعديل إجمالي رصيدك بالأعلى الآن، أو إضافة بنوكك وحساباتك من الرئيسية لتوزيع الرصيد عليها.</div>`;
    } else {
      container.innerHTML = flat.map(({ bank, acc }) => `
        <div class="card" style="padding:12px;margin-bottom:10px;">
          <div class="row-between" style="margin-bottom:8px;">
            <div style="font-weight:700;font-size:13.5px;">${esc(bank.name)} — ${esc(acc.name)} ${acc.last4 ? `<span class="num" style="color:var(--text-2);font-size:12px;">*${esc(acc.last4)}</span>` : ""}</div>
          </div>
          <input type="number" step="0.01" class="input num alloc-acc-input" data-acc-id="${esc(acc.id)}" value="${acc.balance}" placeholder="0.00" />
        </div>
      `).join("");

      const recalcPreview = () => {
        const targetTotal = parseFloat(toWesternDigits($("alloc-total-input").value)) || 0;
        let sumAccs = 0;
        container.querySelectorAll(".alloc-acc-input").forEach((inp) => {
          sumAccs += parseFloat(toWesternDigits(inp.value)) || 0;
        });
        const rem = +(targetTotal - sumAccs).toFixed(2);
        $("alloc-total-val").textContent = `${fmt(targetTotal)} ر.س`;
        $("alloc-unallocated-val").textContent = `${fmt(rem)} ر.س`;
        $("alloc-unallocated-val").style.color = rem < 0 ? "var(--danger)" : "var(--brand)";
      };
      $("alloc-total-input").oninput = recalcPreview;
      container.querySelectorAll(".alloc-acc-input").forEach((inp) => { inp.oninput = recalcPreview; });
    }
    openModal("modal-allocate");
  }

  function openAddCategoryModal() {
    $("new-cat-name").value = "";
    $("new-cat-type").value = "expense";
    $("new-cat-keywords").value = "";
    selectedNewCatIcon = "sparkles";

    const grid = $("new-cat-icon-grid");
    grid.innerHTML = PICKABLE_ICONS.map((ic) => `
      <button type="button" class="icon-pick-btn ${ic === selectedNewCatIcon ? "selected" : ""}" data-pick-icon="${ic}">
        ${iconSvg(ic, 20)}
      </button>
    `).join("");

    grid.querySelectorAll("[data-pick-icon]").forEach((btn) => {
      btn.onclick = () => {
        selectedNewCatIcon = btn.dataset.pickIcon;
        grid.querySelectorAll(".icon-pick-btn").forEach((b) => b.classList.toggle("selected", b === btn));
      };
    });

    openModal("modal-add-category");
  }

  function openCategoryDetailModal(catId, catType) {
    const info = getCategoryInfo(catType, catId);
    const now = new Date();
    const scopedTxs = currentCatPeriod === "month"
      ? state.transactions.filter((t) => isSameMonth(new Date(t.date), now))
      : state.transactions;
    const txs = scopedTxs.filter((t) =>
      catType === "transfer" ? t.type === "transfer" : (t.type === catType && t.category === catId)
    );
    const sum = txs.reduce((s, t) => s + t.amount, 0);

    $("cat-detail-title").innerHTML = `<span style="display:inline-flex;align-items:center;gap:8px;">${iconSvg(info.icon, 20)} ${esc(info.label)}</span>`;
    $("cat-detail-summary").innerHTML = `
      <div class="row-between" style="font-size:13px;margin-bottom:6px;">
        <span style="color:var(--text-2);">عدد العمليات (${currentCatPeriod === "month" ? "هذا الشهر" : "الكل"})</span>
        <b>${txs.length} عملية</b>
      </div>
      <div class="row-between" style="font-size:14px;font-weight:700;">
        <span>إجمالي المبلغ</span>
        <span class="num" style="color:var(--brand);">${fmt(sum)} ر.س</span>
      </div>
    `;

    const list = $("cat-detail-tx-list");
    if (txs.length === 0) {
      list.innerHTML = `<div class="empty-box" style="padding:18px;">لا توجد عمليات مسجلة تحت هذه الفئة في الفترة المحددة.</div>`;
    } else {
      list.innerHTML = txs.map((t) => {
        const dt = new Date(t.date);
        const dateStr = dt.toLocaleDateString("ar-SA", { month: "short", day: "numeric" });
        return `
          <div class="tx-item" style="cursor:default;">
            <div class="tx-ico">${iconSvg(info.icon, 18)}</div>
            <div class="tx-main">
              <div class="tx-title">${esc(t.merchant)}</div>
              <div class="tx-meta"><span>${esc(t.bank)}</span><span>•</span><span>${dateStr}</span></div>
            </div>
            <div class="tx-amount num">${fmt(t.amount)}</div>
          </div>
        `;
      }).join("");
    }

    const isCustom = (state.customCategories || []).some((c) => c.id === catId);
    const delBtn = $("btn-delete-custom-cat");
    delBtn.classList.toggle("hidden", !isCustom);
    delBtn.onclick = () => {
      if (!confirm(`حذف فئة "${info.label}"؟`)) return;
      state.customCategories = state.customCategories.filter((c) => c.id !== catId);
      saveState();
      closeModal("modal-category-detail");
      renderAll();
      showToast("تم حذف الفئة");
    };

    openModal("modal-category-detail");
  }

  function openImportSmsModal() {
    parsedBulkMessages = [];
    $("sms-file-input").value = "";
    $("import-preview-box").classList.add("hidden");
    $("btn-run-import").disabled = true;
    $("btn-run-import").style.opacity = "0.5";
    openModal("modal-import-sms");
  }

  function populateCategorySelect(selectEl, type) {
    const list = type === "income" ? getAllIncomeCategories() : getAllExpenseCategories();
    selectEl.innerHTML = list.map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join("");
  }

  function openClassifyModal(txId) {
    const tx = state.transactions.find((t) => t.id === txId);
    if (!tx) return;
    $("cls-tx-id").value = tx.id;
    $("cls-tx-summary").innerHTML = `
      <div class="row-between">
        <b>${esc(tx.merchant)}</b>
        <b class="num" style="color:var(--brand);">${fmt(tx.amount)} ر.س</b>
      </div>
      <div style="color:var(--text-2);margin-top:4px;font-size:12px;">${esc(tx.bank)} ${tx.accountLast4 ? "• *" + esc(tx.accountLast4) : ""}</div>
      ${tx.rawSms ? `<div style="margin-top:8px;padding:8px;background:var(--surface-2);border-radius:10px;font-size:11px;color:var(--text-2);">${esc(tx.rawSms)}</div>` : ""}
    `;
    $("cls-type").value = tx.type;
    const updateClsUI = () => {
      const t = $("cls-type").value;
      $("cls-cat-wrap").classList.toggle("hidden", t === "transfer");
      if (t !== "transfer") {
        populateCategorySelect($("cls-category"), t);
        $("cls-category").value = tx.category;
      }
    };
    $("cls-type").onchange = updateClsUI;
    updateClsUI();
    $("cls-remember").checked = true;
    openModal("modal-classify");
  }

  // ---------------- شاشة القفل PIN ----------------
  function showLockScreen(mode = "unlock") {
    pinMode = mode;
    pinBuffer = "";
    updatePinDots();
    $("lock-subtitle").textContent = mode === "set" ? "أدخل رمزاً سرياً جديداً (4 أرقام)" : "أدخل الرمز السري لفتح ميزان";
    $("lock-screen").classList.remove("hidden");
  }

  function updatePinDots() {
    const dots = $("pin-dots").children;
    for (let i = 0; i < 4; i++) dots[i].classList.toggle("filled", i < pinBuffer.length);
  }

  async function handlePinDigit(val) {
    if (val === "back") { pinBuffer = pinBuffer.slice(0, -1); updatePinDots(); return; }
    if (pinBuffer.length >= 4) return;
    pinBuffer += val;
    updatePinDots();

    if (pinBuffer.length === 4) {
      const hashed = await sha256Hex("mizan_pin_" + pinBuffer);
      if (pinMode === "set") {
        state.pinHash = hashed;
        saveState();
        $("lock-screen").classList.add("hidden");
        renderSettings();
        $("btn-quick-lock").classList.remove("hidden");
        showToast("تم تفعيل القفل السري بنجاح");
      } else if (hashed === state.pinHash) {
        $("lock-screen").classList.add("hidden");
      } else {
        pinBuffer = "";
        updatePinDots();
        showToast("الرمز السري غير صحيح");
      }
    }
  }

  // ---------------- ربط الأحداث ----------------
  function bindEvents() {
    document.querySelectorAll("[data-pin]").forEach((b) => { b.onclick = () => handlePinDigit(b.dataset.pin); });

    // الإعداد الأولي
    $("choose-freelance").onclick = () => { state.mode = "freelance"; renderOnboarding(); };
    $("choose-salary").onclick = () => { state.mode = "salary"; renderOnboarding(); };
    $("ob-smart-shortcut-btn").onclick = handleSmartShortcutAction;
    $("set-smart-shortcut-btn").onclick = handleSmartShortcutAction;
    $("ob-reset-shortcut-stage").onclick = resetShortcutToInstall;
    $("set-reset-shortcut-stage").onclick = resetShortcutToInstall;
    $("ob-open-import-btn").onclick = openImportSmsModal;

    $("ob-back-btn").onclick = () => { if (obStep > 1) { obStep--; renderOnboarding(); } };
    $("ob-next-btn").onclick = () => {
      if (obStep < 4) {
        obStep++;
        renderOnboarding();
      } else {
        const enteredTotal = parseFloat(toWesternDigits($("ob-total-balance").value)) || 0;
        if (state.mode === "salary") {
          state.salaryAmount = parseFloat(toWesternDigits($("ob-salary-amount").value)) || 0;
          state.salaryDay = Math.min(30, Math.max(1, parseInt($("ob-salary-day").value, 10) || 27));
        }
        state.unallocatedBalance = enteredTotal > 0 ? enteredTotal : (state.mode === "salary" ? state.salaryAmount : 0);
        state.onboarded = true;
        saveState();
        renderAll();
        showToast("أهلاً بك في ميزان");
      }
    };

    // التنقل بين التبويبات
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.onclick = () => {
        currentTab = btn.dataset.tab;
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        ["home", "categories", "analytics", "commitments", "settings"].forEach((t) => {
          $(`tab-${t}`).classList.toggle("hidden", t !== currentTab);
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    // فلاتر العمليات والفئات
    $("tx-filters").querySelectorAll(".filter-pill").forEach((p) => {
      p.onclick = () => {
        currentTxFilter = p.dataset.filter;
        $("tx-filters").querySelectorAll(".filter-pill").forEach((x) => x.classList.toggle("active", x === p));
        renderHome();
      };
    });

    $("cat-type-filters").querySelectorAll(".filter-pill").forEach((p) => {
      p.onclick = () => {
        currentCatFilter = p.dataset.cfilter;
        $("cat-type-filters").querySelectorAll(".filter-pill").forEach((x) => x.classList.toggle("active", x === p));
        renderCategories();
      };
    });
    $("cat-period-select").onchange = () => {
      currentCatPeriod = $("cat-period-select").value;
      renderCategories();
    };

    // الشريط العلوي
    $("btn-theme-toggle").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    };
    $("btn-sync-inbox").onclick = () => syncFromNetlifyInbox(false);
    $("btn-quick-lock").onclick = () => showLockScreen("unlock");

    // إضافة بنك يدوي وحسابات فرعية متعددة
    $("btn-open-add-bank").onclick = openAddBankModal;
    $("quick-bank-picks").querySelectorAll("[data-pick-bank]").forEach((btn) => {
      btn.onclick = () => { $("new-bank-name").value = btn.dataset.pickBank; };
    });

    $("btn-save-new-bank").onclick = () => {
      const bankName = $("new-bank-name").value.trim();
      if (!bankName) return showToast("أدخل اسم البنك");
      const accName = $("new-bank-acc-name").value.trim() || "الحساب الرئيسي";
      const last4 = toWesternDigits($("new-bank-acc-last4").value).replace(/\D/g, "").slice(0, 4);
      const bal = +(parseFloat(toWesternDigits($("new-bank-acc-bal").value)) || 0).toFixed(2);
      const deductUnalloc = $("new-bank-deduct-unalloc").checked;

      // إذا البنك موجود مسبقاً نضيف الحساب داخله، وإلا ننشئ البنك
      let bank = state.banks.find((b) => normalizeKey(b.name) === normalizeKey(bankName));
      if (!bank) {
        bank = { id: uid(), name: bankName, accounts: [] };
        state.banks.push(bank);
      }
      bank.accounts.push({
        id: uid(),
        name: accName,
        last4,
        balance: bal,
        smsBalance: null,
        smsBalanceAt: null
      });

      if (deductUnalloc && state.unallocatedBalance > 0 && bal > 0) {
        const deducted = Math.min(state.unallocatedBalance, bal);
        state.unallocatedBalance = +(state.unallocatedBalance - deducted).toFixed(2);
      }

      saveState();
      closeModal("modal-add-bank");
      renderAll();
      showToast("تمت إضافة البنك والحساب بنجاح");
    };

    $("btn-save-sub-acc").onclick = () => {
      const bankId = $("sub-bank-id").value;
      const accId = $("sub-acc-id").value;
      const bank = state.banks.find((b) => b.id === bankId);
      if (!bank) return;

      const accName = $("sub-acc-name").value.trim() || "حساب إضافي";
      const last4 = toWesternDigits($("sub-acc-last4").value).replace(/\D/g, "").slice(0, 4);
      const bal = +(parseFloat(toWesternDigits($("sub-acc-bal").value)) || 0).toFixed(2);

      if (accId) {
        const acc = (bank.accounts || []).find((a) => a.id === accId);
        if (acc) {
          acc.name = accName;
          acc.last4 = last4;
          acc.balance = bal;
        }
      } else {
        bank.accounts.push({
          id: uid(),
          name: accName,
          last4,
          balance: bal,
          smsBalance: null,
          smsBalanceAt: null
        });
        if ($("sub-acc-deduct-unalloc").checked && state.unallocatedBalance > 0 && bal > 0) {
          const deducted = Math.min(state.unallocatedBalance, bal);
          state.unallocatedBalance = +(state.unallocatedBalance - deducted).toFixed(2);
        }
      }

      saveState();
      closeModal("modal-sub-account");
      renderAll();
      showToast("تم حفظ بيانات الحساب");
    };

    $("btn-delete-sub-acc").onclick = () => {
      const bankId = $("sub-bank-id").value;
      const accId = $("sub-acc-id").value;
      const bank = state.banks.find((b) => b.id === bankId);
      if (!bank) return;
      bank.accounts = (bank.accounts || []).filter((a) => a.id !== accId);
      if (bank.accounts.length === 0) {
        state.banks = state.banks.filter((b) => b.id !== bankId);
      }
      saveState();
      closeModal("modal-sub-account");
      renderAll();
      showToast("تم حذف الحساب");
    };

    // توزيع الرصيد
    $("btn-open-allocate").onclick = openAllocateModal;
    $("btn-save-allocate").onclick = () => {
      const targetTotal = parseFloat(toWesternDigits($("alloc-total-input").value)) || 0;
      let sumAccs = 0;
      document.querySelectorAll(".alloc-acc-input").forEach((inp) => {
        const found = findAccountById(inp.dataset.accId);
        if (found) {
          found.acc.balance = +(parseFloat(toWesternDigits(inp.value)) || 0).toFixed(2);
          sumAccs += found.acc.balance;
        }
      });
      state.unallocatedBalance = +(targetTotal - sumAccs).toFixed(2);
      saveState();
      closeModal("modal-allocate");
      renderAll();
      showToast("تم حفظ توزيع الرصيد بنجاح");
    };

    // إضافة فئة جديدة
    $("btn-open-add-category").onclick = openAddCategoryModal;
    $("btn-save-new-category").onclick = () => {
      const label = $("new-cat-name").value.trim();
      if (!label) return showToast("أدخل اسم الفئة");
      const type = $("new-cat-type").value;
      const rawKw = $("new-cat-keywords").value.trim();
      const keywords = rawKw ? rawKw.split(/[،,]/).map((k) => k.trim()).filter(Boolean) : [];

      state.customCategories = state.customCategories || [];
      state.customCategories.push({
        id: "cat_" + uid(),
        label,
        type,
        icon: selectedNewCatIcon || "tag",
        keywords
      });
      saveState();
      closeModal("modal-add-category");
      renderAll();
      showToast("تمت إضافة الفئة الجديدة بنجاح");
    };

    // استيراد ملف رسائل البنوك
    $("btn-open-import-settings").onclick = openImportSmsModal;
    $("sms-file-input").onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        parsedBulkMessages = extractMessagesFromFile(file.name, String(reader.result || ""));
        const box = $("import-preview-box");
        box.classList.remove("hidden");
        if (parsedBulkMessages.length === 0) {
          box.innerHTML = `<span style="color:var(--danger);">لم يتم العثور على رسائل مقروءة داخل الملف.</span>`;
          $("btn-run-import").disabled = true;
          $("btn-run-import").style.opacity = "0.5";
        } else {
          box.innerHTML = `تم قراءة <b>${parsedBulkMessages.length}</b> رسالة جاهزة للتحليل.<br/>سيتم اكتشاف البنوك والعمليات والتحويلات الداخلية تلقائياً.`;
          $("btn-run-import").disabled = false;
          $("btn-run-import").style.opacity = "1";
        }
      };
      reader.readAsText(file);
    };

    $("btn-run-import").onclick = () => {
      if (parsedBulkMessages.length === 0) return;
      const keepBalance = $("import-keep-balance").checked;
      const sorted = [...parsedBulkMessages].sort((a, b) => {
        const da = a.timestamp ? new Date(a.timestamp).getTime() : 0;
        const db = b.timestamp ? new Date(b.timestamp).getTime() : 0;
        return da - db;
      });
      let importedCount = 0;
      sorted.forEach((m) => {
        const added = ingestParsedSMS(m.text, m.sender, m.timestamp, { affectBalance: !keepBalance, notify: false });
        if (added) importedCount++;
      });
      closeModal("modal-import-sms");
      renderAll();
      const summaryMsg = `تم استيراد ${importedCount} عملية واكتشاف ${state.banks.length} بنك`;
      if ($("ob-import-status")) $("ob-import-status").textContent = summaryMsg;
      showToast(summaryMsg);
    };

    // الإشعارات
    $("btn-enable-notif").onclick = enableNotifications;
    $("btn-test-notif").onclick = async () => {
      if (!state.notificationsEnabled || Notification.permission !== "granted") {
        await enableNotifications();
        return;
      }
      try {
        const res = await fetch("/.netlify/functions/sms-inbox", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-mizan-key": state.secretKey },
          body: JSON.stringify({ action: "test-push" })
        });
        const data = await res.json();
        if (data.pushSent) {
          showToast("تم إرسال إشعار الخلفية لشاشة القفل");
          return;
        }
      } catch {}
      const f = computeFinancials();
      sendLocalNotification("4 ريال · GRAN", `باقي لك اليوم ${formatRiyal(f.remainingToday)} ريال`, `mizan-test-${Date.now()}`);
      showToast("تم إرسال الإشعار التجريبي");
    };

    // النسخ وإغلاق النوافذ
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.onclick = () => {
        navigator.clipboard?.writeText($(btn.dataset.copyTarget).textContent);
        showToast("تم النسخ للحافظة");
      };
    });
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.onclick = () => closeModal(btn.dataset.closeModal);
    });
    document.querySelectorAll(".modal-backdrop").forEach((m) => {
      m.onclick = (e) => { if (e.target === m) m.classList.add("hidden"); };
    });

    // الالتزامات الشهرية
    $("btn-open-comm-modal").onclick = () => {
      $("comm-title").value = ""; $("comm-amount").value = ""; $("comm-day").value = "1";
      openModal("modal-commitment");
    };
    $("btn-save-commitment").onclick = () => {
      const title = $("comm-title").value.trim();
      const amount = parseFloat(toWesternDigits($("comm-amount").value));
      const day = Math.min(31, Math.max(1, parseInt($("comm-day").value, 10) || 1));
      if (!title || !amount || amount <= 0) return showToast("أكمل اسم الالتزام والتكلفة");
      state.commitments.push({ id: uid(), title, amount, day, paidMonths: [] });
      saveState();
      closeModal("modal-commitment");
      renderAll();
      showToast("تمت إضافة الالتزام الشهري");
    };

    // تصنيف وتعليم التطبيق
    $("btn-save-classify").onclick = () => {
      const id = $("cls-tx-id").value;
      const type = $("cls-type").value;
      const cat = type === "transfer" ? "transfer" : $("cls-category").value;
      learnAndClassify(id, type, cat, $("cls-remember").checked);
      closeModal("modal-classify");
    };

    $("btn-delete-tx").onclick = () => {
      const id = $("cls-tx-id").value;
      const tx = state.transactions.find((t) => t.id === id);
      if (tx) {
        applyBalanceEffect(tx, -1);
        state.transactions = state.transactions.filter((t) => t.id !== id);
        saveState();
        renderAll();
        showToast("تم حذف العملية");
      }
      closeModal("modal-classify");
    };

    // الإعدادات
    $("set-mode").onchange = () => { $("set-salary-box").classList.toggle("hidden", $("set-mode").value !== "salary"); };
    $("btn-save-mode").onclick = () => {
      state.mode = $("set-mode").value;
      state.salaryAmount = parseFloat(toWesternDigits($("set-salary-amount").value)) || 0;
      state.salaryDay = Math.min(30, Math.max(1, parseInt($("set-salary-day").value, 10) || 27));
      saveState();
      renderAll();
      showToast("تم حفظ إعدادات الدخل");
    };

    $("btn-regen-key").onclick = () => {
      if (!confirm("سيتم توليد مفتاح سري جديد وتحديثه تلقائياً في اختصار الآيفون. متابعة؟")) return;
      state.secretKey = generateSecretKey();
      saveState();
      renderSettings();
      handleShortcutPairAuto();
    };

    $("btn-toggle-pin").onclick = () => {
      if (state.pinHash) {
        if (confirm("إلغاء القفل السري؟")) {
          state.pinHash = null;
          saveState();
          renderSettings();
          $("btn-quick-lock").classList.add("hidden");
          showToast("تم إلغاء القفل");
        }
      } else {
        showLockScreen("set");
      }
    };

    // النسخ الاحتياطي المشفر AES-256
    $("btn-export-enc").onclick = () => {
      pendingBackupAction = "export";
      $("backup-modal-title").textContent = "تصدير نسخة مشفّرة (AES-256)";
      $("backup-modal-desc").textContent = "اختر كلمة مرور لتشفير ملفك. احفظه في Google Drive أو iCloud Drive، ولا أحد يستطيع قراءته بدونها.";
      $("backup-password").value = "";
      openModal("modal-backup");
    };

    $("btn-import-enc").onclick = () => $("import-file-input").click();
    $("import-file-input").onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        pendingImportFileText = String(reader.result || "");
        pendingBackupAction = "import";
        $("backup-modal-title").textContent = "فك تشفير واستعادة النسخة";
        $("backup-modal-desc").textContent = "أدخل كلمة المرور التي استخدمتها عند التصدير.";
        $("backup-password").value = "";
        openModal("modal-backup");
      };
      reader.readAsText(file);
      e.target.value = "";
    };

    $("btn-confirm-backup").onclick = async () => {
      const pass = $("backup-password").value;
      if (!pass || pass.length < 4) return showToast("أدخل كلمة مرور (4 أحرف على الأقل)");
      try {
        if (pendingBackupAction === "export") {
          const encrypted = await encryptBackup(state, pass);
          const blob = new Blob([encrypted], { type: "application/json" });
          const fileName = `mizan-backup-${new Date().toISOString().slice(0, 10)}.mizan`;
          if (navigator.canShare && navigator.canShare({ files: [new File([blob], fileName, { type: "application/json" })] })) {
            await navigator.share({ files: [new File([blob], fileName, { type: "application/json" })], title: "نسخة ميزان المشفرة" });
          } else {
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url; a.download = fileName; a.click();
            URL.revokeObjectURL(url);
          }
          closeModal("modal-backup");
          showToast("تم إنشاء النسخة المشفّرة");
        } else if (pendingBackupAction === "import") {
          const restored = await decryptBackup(pendingImportFileText, pass);
          state = { ...defaultState(), ...restored, onboarded: true };
          saveState();
          closeModal("modal-backup");
          renderAll();
          showToast("تم فك التشفير واستعادة جميع بياناتك");
        }
      } catch {
        showToast("كلمة المرور غير صحيحة أو الملف تالف");
      }
    };

    $("btn-reset-all").onclick = () => {
      if (!confirm("سيتم مسح جميع البيانات من هذا الجهاز نهائياً. هل أنت متأكد؟")) return;
      localStorage.removeItem(CONFIG.STORAGE_KEY);
      localStorage.removeItem("mizan_state_v2");
      state = defaultState();
      obStep = 1;
      renderAll();
      showToast("تمت إعادة ضبط التطبيق");
    };

    window.addEventListener("hashchange", checkLocalHashIngest);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && state.onboarded) {
        syncFromNetlifyInbox(true);
      }
    });
  }

  // ---------------- الإقلاع ----------------
  async function init() {
    buildAppleTouchIcon();
    applyTheme();
    bindEvents();

    if ("serviceWorker" in navigator) {
      try {
        swReg = await navigator.serviceWorker.register("/sw.js");
        navigator.serviceWorker.addEventListener("message", (ev) => {
          if (ev.data && ev.data.type === "MIZAN_SYNC_NOW") syncFromNetlifyInbox(true);
        });
      } catch {}
    }

    if (!state.onboarded && isStandalonePWA() && obStep === 1) {
      obStep = 2;
    }

    if (state.onboarded && state.pinHash) showLockScreen("unlock");

    renderAll();
    checkLocalHashIngest();
    if (state.onboarded) syncFromNetlifyInbox(true);
  }

  init();
})();