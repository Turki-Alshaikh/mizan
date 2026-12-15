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
    building: `<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M16 14h.01"/>`,
    trendingUp: `<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>`,
    wallet: `<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>`,
    tag: `<path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/>`,
    dumbbell: `<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>`,
    gift: `<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>`,
    laptop: `<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/>`,
    sparkles: `<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>`,
    sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`,
    moon: `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`,
    edit: `<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>`,
    trash: `<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>`,
    card: `<rect x="2" y="5" width="20" height="14" rx="3"/><line x1="2" y1="10" x2="22" y2="10"/>`,
    refund: `<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/>`,
    eyeOff: `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>`
  };

  function iconSvg(name, size = 19) {
    const inner = ICONS_2027[name] || ICONS_2027.tag;
    return `<span class="ico-inline" aria-hidden="true"><svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${inner}</svg></span>`;
  }

  const PICKABLE_ICONS = ["utensils", "coffee", "cart", "fuel", "heart", "receipt", "bag", "health", "plane", "dumbbell", "gift", "laptop", "gem", "briefcase", "building", "wallet", "sparkles", "card"];

  const BASE_EXPENSE_CATEGORIES = [
    { id: "restaurants", label: "مطاعم", icon: "utensils", color: "#D96B43", keywords: ["مطعم", "شاورما", "برجر", "بيك", "البيك", "ماك", "هرفي", "كنتاكي", "بيتزا", "دومينوز", "مندي", "مضغوط", "بخاري", "كودو", "هنجرستيشن", "جاهز", "كيتا", "تويو", "hungerstation", "jahez", "keeta", "mcdonald", "kfc", "burger", "pizza", "dominos", "restaurant", "shawarma", "albaik"] },
    { id: "coffee", label: "مقاهي", icon: "coffee", color: "#7C5CFC", keywords: ["كوفي", "قهوة", "مقهى", "ستاربكس", "هاف مليون", "بارنز", "عنوان القهوة", "دانكن", "تيم هورتنز", "كافيه", "v60", "coffee", "cafe", "starbucks", "half million", "barns", "dunkin", "espresso", "roastery"] },
    { id: "groceries", label: "بقالة", icon: "cart", color: "#2F9E5B", keywords: ["تموينات", "بقالة", "سوبرماركت", "بنده", "العثيم", "الدانوب", "التميمي", "كارفور", "لولو", "بن داود", "ميد", "panda", "othaim", "danube", "tamimi", "carrefour", "lulu", "market", "supermarket"] },
    { id: "fuel", label: "نقل وبنزين", icon: "fuel", color: "#2D7D6F", keywords: ["محطة", "وقود", "بنزين", "الدريس", "ساسكو", "بترومين", "أرامكو", "مغسلة", "قطع غيار", "صيانة", "أومكو", "aldrees", "sasco", "petromin", "fuel", "station", "oil", "auto"] },
    { id: "charity", label: "صدقة وتبرعات", icon: "heart", color: "#E11D48", keywords: ["صدقة", "إحسان", "احسان", "جمعية", "تبرع", "وقف", "فرجت", "ehsan", "ihsan", "charity", "donation"] },
    { id: "bills", label: "فواتير واشتراكات", icon: "receipt", color: "#5C6BC0", keywords: ["كهرباء", "مياه", "اتصالات", "موبايلي", "زين", "سداد", "أبل", "نتفلكس", "سلة", "stc", "mobily", "zain", "apple.com", "netflix", "sadad", "electricity", "water", "google", "openai"] },
    { id: "shopping", label: "تسوق", icon: "bag", color: "#2563EB", keywords: ["أمازون", "نون", "شي ان", "جرير", "اكسترا", "ايكيا", "سنتربوينت", "amazon", "noon", "shein", "jarir", "extra", "ikea", "store", "mall"] },
    { id: "health", label: "صحة وصيدلية", icon: "health", color: "#0D9488", keywords: ["صيدلية", "النهدي", "الدواء", "مستشفى", "عيادة", "مختبر", "nahdi", "aldawaa", "pharmacy", "clinic", "hospital"] },
    { id: "transport", label: "مواصلات وسفر", icon: "plane", color: "#EA8C24", keywords: ["أوبر", "كريم", "بولت", "طيران", "الخطوط", "فلاي", "أديل", "ناس", "فندق", "uber", "careem", "bolt", "flyadeal", "flynas", "saudia", "airbnb", "hotel"] },
    { id: "other_exp", label: "غير مصنف", icon: "tag", color: "#64748B", keywords: [] }
  ];

  const BASE_INCOME_CATEGORIES = [
    { id: "salla_profit", label: "أرباح متجر / سلة", icon: "gem", color: "#0E6B4C", keywords: ["سلة", "salla", "تسوية", "مبيعات", "متجر", "paytabs", "moyasar", "tap"] },
    { id: "client_payment", label: "مستحقات عملاء", icon: "briefcase", color: "#15803D", keywords: ["عميل", "فاتورة", "مشروع", "تصميم", "برمجة", "عمل حر", "freelance", "client"] },
    { id: "salary_in", label: "راتب ودخل ثابت", icon: "building", color: "#0F766E", keywords: ["راتب", "إيجار", "ايجار", "salary", "payroll", "rent"] },
    { id: "other_inc", label: "دخل آخر", icon: "wallet", color: "#22C58B", keywords: [] }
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
      vaultKey: generateSecretKey(), // مفتاح تشفير محلي لا يغادر جهازك أبداً
      shortcutStage: "idle", // idle | added | paired
      pinHash: null,
      notificationsEnabled: false,
      unallocatedBalance: 0,
      banks: [], // [{ id, name, accounts: [{ id, name, last4, balance, smsBalance, smsBalanceAt }] }]
      customCategories: [], // [{ id, label, type: "expense"|"income", icon, keywords: [] }]
      transactions: [],
      commitments: [], // [{ id, kind: "expense"|"income", title, amount, day, paidMonths: [], receivedMonths: [], depositAccountId }]
      learnedRules: {},
      geminiApiKey: "",
      geminiModel: "gemini-3.5-flash-lite",
      geminiAutoClassify: true,
      lastAiReport: null
    };
  }

  let state = loadState();
  let currentTab = "home";
  let banksExpanded = false;
  let currentTxFilter = "all";
  let currentCatFilter = "all";
  let currentCatPeriod = "month";
  let currentCommFilter = "all";
  let modalCommKind = "expense";
  let selectedHourlyTxId = null;
  let activeDetailBankId = null;
  let activeDetailAccId = null;
  let activeDetailCycle = "current"; // current | previous
  let tempSubAccCards = [];
  let obStep = 1;
  let obTempExtraIncomes = [];
  let pinBuffer = "";
  let pinMode = "unlock";
  let pendingBackupAction = null;
  let pendingImportFileText = "";
  let selectedNewCatIcon = "sparkles";
  let swReg = null;

  function generateSecretKey() {
    const arr = new Uint8Array(18);
    crypto.getRandomValues(arr);
    return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
  }

  function uid() {
    return (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
  }

  function normalizeBanksStructure(banks = []) {
    return (Array.isArray(banks) ? banks : []).map((b) => ({
      id: b.id || uid(),
      name: b.name || "بنك",
      accounts: (Array.isArray(b.accounts) ? b.accounts : []).map((a) => ({
        id: a.id || uid(),
        name: a.name || (a.last4 ? `حساب *${a.last4}` : "الحساب الرئيسي"),
        last4: a.last4 || "",
        accountType: a.accountType || (a.kind === "card" ? "credit" : "checking"),
        balance: Number(a.balance) || 0,
        smsBalance: a.smsBalance ?? null,
        smsBalanceAt: a.smsBalanceAt ?? null,
        excluded: Boolean(a.excluded),
        creditLimit: Number(a.creditLimit) || 0,
        statementDay: Number(a.statementDay) || 7,
        dueDay: Number(a.dueDay) || 25,
        paidCycles: Array.isArray(a.paidCycles) ? a.paidCycles : [],
        cards: Array.isArray(a.cards)
          ? a.cards.map((c) => ({
              id: c.id || uid(),
              last4: String(c.last4 || "").replace(/\D/g, "").slice(0, 4),
              network: c.network || "mada",
              name: c.name || `بطاقة *${c.last4 || ""}`
            })).filter((c) => c.last4.length === 4)
          : []
      }))
    }));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(CONFIG.STORAGE_KEY) || localStorage.getItem("mizan_state_v2");
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = { ...defaultState(), ...parsed };

      if ((!merged.banks || merged.banks.length === 0) && Array.isArray(parsed.accounts) && parsed.accounts.length > 0) {
        const grouped = new Map();
        parsed.accounts.forEach((acc) => {
          const bName = acc.name || "حسابي البنكي";
          if (!grouped.has(bName)) grouped.set(bName, { id: uid(), name: bName, accounts: [] });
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
      merged.banks = normalizeBanksStructure(merged.banks);
      if (!merged.vaultKey) merged.vaultKey = generateSecretKey();
      const validModels = ["gemini-3.5-flash-lite", "gemini-4-hydrogen", "gemini-3.8-flash"];
      if (!validModels.includes(merged.geminiModel)) merged.geminiModel = "gemini-3.5-flash-lite";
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

  function openMizanIDB() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("No IDB"));
      const req = indexedDB.open("mizan_local_db", 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains("kv")) req.result.createObjectStore("kv");
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbSaveState(jsonStr) {
    try {
      const db = await openMizanIDB();
      const tx = db.transaction("kv", "readwrite");
      tx.objectStore("kv").put(jsonStr, CONFIG.STORAGE_KEY);
    } catch {}
  }

  async function idbLoadState() {
    try {
      const db = await openMizanIDB();
      return await new Promise((resolve) => {
        const tx = db.transaction("kv", "readonly");
        const req = tx.objectStore("kv").get(CONFIG.STORAGE_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch {
      return null;
    }
  }

  async function importRawVaultKey(hexSecret) {
    const hashBuf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("mizan_vault_v1:" + hexSecret));
    return crypto.subtle.importKey("raw", hashBuf, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
  }

  async function encryptWithVaultKey(dataObj, hexKey) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await importRawVaultKey(hexKey);
    const cipherBuf = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(dataObj)));
    const toB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
    return { v: 1, alg: "AES-256-GCM", iv: toB64(iv), data: toB64(cipherBuf) };
  }

  async function decryptWithVaultKey(pkg, hexKey) {
    const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
    const key = await importRawVaultKey(hexKey);
    const plainBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromB64(pkg.iv) }, key, fromB64(pkg.data));
    return JSON.parse(new TextDecoder().decode(plainBuf));
  }

  let vaultSyncTimer = null;
  async function autoSyncEncryptedVault(immediate = false) {
    if (!state.onboarded || !state.secretKey || !state.vaultKey) return;
    const run = async () => {
      try {
        const encryptedVault = await encryptWithVaultKey(state, state.vaultKey);
        const res = await fetch("/.netlify/functions/sms-inbox", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-mizan-key": state.secretKey },
          body: JSON.stringify({ action: "save-vault", vault: encryptedVault })
        });
        if (res.ok) {
          const el = $("autosave-status-text");
          if (el) {
            const nowStr = new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
            el.textContent = `مفعّل — آخر حفظ تلقائي الساعة ${nowStr}`;
          }
        }
      } catch {}
    };
    clearTimeout(vaultSyncTimer);
    if (immediate) return run();
    vaultSyncTimer = setTimeout(run, 1200);
  }

  function saveState() {
    const serialized = JSON.stringify(state);
    localStorage.setItem(CONFIG.STORAGE_KEY, serialized);
    idbSaveState(serialized);
    syncBudgetSnapshotToServer();
    autoSyncEncryptedVault(false);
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
    if (type === "transfer") return { id: "transfer", label: "التحويلات الداخلية", icon: "transfer", color: "#2563EB", type: "transfer" };
    if (type === "refund") return { id: "refund", label: "استرجاع عملية", icon: "refund", color: "#0E6B4C", type: "refund" };
    const list = type === "income" ? getAllIncomeCategories() : getAllExpenseCategories();
    const found = list.find((c) => c.id === catId) || list[list.length - 1];
    return { color: "#0E6B4C", ...found };
  }

  function findAccountById(accId) {
    if (!accId) return null;
    for (const bank of state.banks) {
      const acc = (bank.accounts || []).find((a) => a.id === accId);
      if (acc) return { bank, acc };
    }
    return null;
  }

  function findCardByLast4(cardLast4) {
    const clean4 = toWesternDigits(cardLast4 || "").replace(/\D/g, "").slice(0, 4);
    if (clean4.length !== 4) return null;
    for (const bank of state.banks) {
      for (const acc of bank.accounts || []) {
        const card = (acc.cards || []).find((c) => c.last4 === clean4);
        if (card) return { bank, acc, card };
      }
    }
    return null;
  }

  function linkCardToAccount(cardLast4, targetAccountId, network = "mada") {
    const clean4 = toWesternDigits(cardLast4 || "").replace(/\D/g, "").slice(0, 4);
    if (clean4.length !== 4 || !targetAccountId) return null;

    // إزالة البطاقة من أي حساب سابق إذا نُقلت لحساب آخر
    for (const b of state.banks) {
      for (const a of b.accounts || []) {
        a.cards = (a.cards || []).filter((c) => c.last4 !== clean4);
      }
    }

    const found = findAccountById(targetAccountId);
    if (!found) return null;

    const card = { id: uid(), last4: clean4, network, name: `بطاقة *${clean4}` };
    found.acc.cards = found.acc.cards || [];
    found.acc.cards.push(card);

    // تحديث العمليات السابقة التي تحمل نفس رقم البطاقة وكانت غير مربوطة بهذا الحساب
    state.transactions.forEach((tx) => {
      if (tx.cardLast4 === clean4 && tx.type !== "transfer" && tx.accountId !== found.acc.id) {
        applyBalanceEffect(tx, -1);
        tx.accountId = found.acc.id;
        tx.accountName = found.acc.name;
        tx.accountLast4 = found.acc.last4 || clean4;
        tx.bank = found.bank.name;
        applyBalanceEffect(tx, 1);
      }
    });

    return { bank: found.bank, acc: found.acc, card };
  }

  function isTxExcludedFromBudget(tx) {
    if (!tx) return false;
    const found = findAccountById(tx.accountId);
    return Boolean(found && found.acc.excluded);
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
    $("meta-theme-color").setAttribute("content", state.theme === "dark" ? "#0A110E" : "#F3EFE6");
    const btn = $("btn-theme-toggle");
    if (btn) btn.innerHTML = iconSvg(state.theme === "dark" ? "sun" : "moon", 18);
  }

  function isStandalonePWA() {
    return window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
  }


async function syncPushSubscriptionSilently() {
    if (!state.onboarded || !state.notificationsEnabled) return;
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    if (!swReg || !swReg.pushManager) return;

    try {
      const res = await fetch("/.netlify/functions/sms-inbox?vapid=1");
      if (!res.ok) return;
      const { vapidPublicKey } = await res.json();
      if (!vapidPublicKey) return;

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
    } catch {}
  }

  // ---------------- نظام الإشعارات ----------------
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

    if (tx.type === "refund") {
      sendLocalNotification(
        `استرجاع +${amt} ريال · ${tx.merchant}`,
        `رجع المبلغ لرصيدك — باقي لك اليوم ${formatRiyal(f.remainingToday)} ريال`,
        `mizan-ref-${tx.id}`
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

  // ---------------- اكتشاف البنوك والحسابات تلقائياً من SMS ----------------
const DIGITAL_WALLETS = [
    { name: "برق Barq", patterns: ["barq", "برق"] },
    { name: "STC Bank / Pay", patterns: ["stcpay", "stc pay", "stc bank", "اس تي سي باي", "إس تي سي باي"] },
    { name: "Urpay", patterns: ["urpay", "يورباي"] },
    { name: "تيقو Tiqmo", patterns: ["tiqmo", "تيكمو", "تيقو"] },
    { name: "D360", patterns: ["d360"] },
    { name: "الإنماء باي", patterns: ["alinmapay", "alinma pay", "الإنماء باي", "الانماء باي"] }
  ];

  function cleanInvisibleChars(str) {
    return String(str || "").replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "");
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

  function isIgnoredIntermediarySms(clean, lower, senderLower = "") {
    // 1) تجاهل رموز التحقق (OTP) غير المالية
    const isOtpOnly =
      /(?:رمز\s*(?:التحقق|تأكيد|مؤقت|سري)|كلمة\s*المرور|verification\s*code|one[\-\s]?time\s*password|\botp\b)/i.test(lower) &&
      !/(?:شراء|خصم|إيداع|ايداع|حوالة|سحب|دفع|مبلغ|استرجاع|purchase|debit|credit|refund)/i.test(lower);
    if (isOtpOnly) return { ignored: true, reason: "OTP" };

    // 2) تجاهل إشعارات الاسترداد المعلّق من وسطاء الدفع/التقسيط (لأن البنك يرسل رسالة الاسترجاع الفعلية)
    const isIntermediaryRefundNotice =
      /(?:تمت\s*معالجة\s*[إا]ستردادك|و[إا]عادته\s*[إا]لى\s*بطاقتك|سيظهر\s*المبلغ\s*في\s*حسابك\s*خلال|حسب\s*البنك\s*الخاص\s*بك|refund\s*(?:has\s*been\s*)?processed|will\s*appear\s*in\s*your\s*account\s*within)/i.test(clean);

    // 3) التأكد أنها ليست رسالة البنك الرسمية للاسترجاع
    const isOfficialBankRefund =
      /استرجاع\s*عملية/i.test(clean) && /(?:بطاقة\s*[:\-]|التاجر\s*[:\-]|عبر\s*[:\-]?\d{4})/i.test(clean);

    if (isIntermediaryRefundNotice && !isOfficialBankRefund) {
      return { ignored: true, reason: "Intermediary notice" };
    }
    return { ignored: false, reason: "" };
  }

  function detectBankFromSignature(clean, lower, senderLower) {
    // 1) بصمة رسائل المحافظ الرقمية (نقاط بيع بمدى أو فيزا + رصيد + لدى)
    if (/(?:فيزا|مدى)\s*[0-9]+/.test(clean) && /رصيد\s*[0-9]+/.test(clean) && /لدى\s*\S+/.test(clean)) {
      for (const w of DIGITAL_WALLETS) {
        if (w.patterns.some((p) => senderLower.includes(p) || lower.includes(p))) return w.name;
      }
      return DIGITAL_WALLETS[0].name;
    }

    // 2) بصمة رسالة إضافة أموال لمحفظة رقمية عبر بطاقة خارجية
    if (/^[إا]ضافة\s*[أا]موال/i.test(clean) && /البطاقة\s*[:\-]\s*\*+\d{4}/.test(clean)) {
      for (const w of DIGITAL_WALLETS) {
        if (w.patterns.some((p) => senderLower.includes(p) || lower.includes(p))) return w.name;
      }
      return DIGITAL_WALLETS[0].name;
    }

    // 3) بصمة رسائل المصارف بصيغة PoS / انترنت / استرجاع عملية / حوالات بين حساباتك وداخلية
    if (
      /شراء\s*pos/i.test(clean) ||
      /عبر\s*[:\-]?\s*\d{4}\s*;/.test(clean) ||
      /بطاقة\s*[:\-]?\s*\d{4}\s*;/.test(clean) ||
      /شراء\s+(?:انترنت|إنترنت)\s+بـ\s*(?:sar|sr)/i.test(clean) ||
      (/حوالة\s+(?:محلية\s+واردة|داخلية\s+واردة|صادرة\s+داخلية|واردة\s+بين\s+حساباتك|صادرة\s+بين\s+حساباتك)/.test(clean) &&
        /(?:بـ?\s*[:\-]?\s*(?:sar|sr)|لـ?\s*[:\-]?\s*\d{4}|من\s*[:\-]?\s*\d{4})/i.test(clean))
    ) {
      return "مصرف الراجحي";
    }

    // 4) البحث باسم المرسل أولاً
    for (const b of BANKS_LIST) {
      if (b.patterns.some((p) => senderLower.includes(p))) return b.name;
    }

    // 5) البحث في نص الرسالة بعد استبعاد سطر المستفيد/التاجر حتى لا يختلط شحن المحفظة بالبنك المرسل
    const withoutPayee = lower.replace(/(?:^|\n)\s*(?:لدى|لـ|التاجر)\s*[:\-]?[^\n]*/g, "");
    for (const b of BANKS_LIST) {
      if (b.patterns.some((p) => withoutPayee.includes(p))) return b.name;
    }
    return "";
  }

  function extractAmountInfo(textWithoutBalance) {
    let amount = 0;
    let foreignAmount = "";

    const foreignMatch = textWithoutBalance.match(
      /([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)\s*(USD|EUR|GBP|AED|KWD|BHD|QAR|TRY|EGP)\b/i
    );
    if (foreignMatch) {
      foreignAmount = `${foreignMatch[1]} ${foreignMatch[2].toUpperCase()}`;
    }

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
        if (val > 0) {
          amount = val;
          break;
        }
      }
    }
    return { amount, foreignAmount };
  }

  function extractAccountDetails(text) {
    let cardLast4 = "";
    let fromLast4 = "";
    let toLast4 = "";
    let genericLast4 = "";

    // 1) استخراج آخر 4 أرقام للبطاقة
    const cardPatterns = [
      /(?:^|\s)عبر\s*[:\-]?\s*(\d{4})\s*;/i,
      /(?:^|\s)بطاقة\s*[:\-]?\s*[*#xX]*(\d{4})\s*;/i,
      /(?:البطاقة|بطاقة(?:\s*فيزا|\s*مدى|\s*ماستر)?|مدى|فيزا|ماستر|card|visa|mada|mastercard)\s*[:\-]?\s*(?:رقم|تنتهي\s*بـ?)?\s*[*#xX\-]*(\d{4})\b/i,
      /(?:البطاقة|بطاقة|مدى|فيزا|card|visa|mada)\s*[:\-]?\s*(\d{4})[*#xX]+/i
    ];
    for (const rgx of cardPatterns) {
      const m = text.match(rgx);
      if (m && m[1] && !isLikelyYear4(m[1])) {
        cardLast4 = m[1];
        break;
      }
    }

    // 2) استخراج آخر 4 أرقام لحساب الإرسال
    const fromMatch = text.match(/(?:^|\s)(?:من|from)\s*[:\-]?\s*[*#xX]*(\d{4})(?:\s*;|\b)/i);
    if (fromMatch && fromMatch[1] && !isLikelyYear4(fromMatch[1])) {
      fromLast4 = fromMatch[1];
    }

    // 3) استخراج آخر 4 أرقام لحساب الاستقبال (يدعم ل: / لـ / إلى: / لحساب)
    const toMatches = [...text.matchAll(/(?:^|\s)(?:إلى|الى|لـ|ل\s*[:\-]|لحساب|to)\s*[:\-]?\s*[*#xX]*(\d{4})\b/gi)];
    for (const m of toMatches) {
      if (m[1] && !isLikelyYear4(m[1])) {
        toLast4 = m[1];
        break;
      }
    }

    // 4) بديل عام لأرقام الحسابات
    if (!cardLast4 && !fromLast4 && !toLast4) {
      const genPatterns = [
        /(?:حساب(?:\s*رقم)?|acc|account|a\/c|ending(?:\s*in)?)\s*[:\-]?\s*[*#xX\-]*(\d{4})\b/i,
        /[*xX]{1,4}\s*(\d{4})\b/,
        /\b(\d{4})\s*[*xX]{2,4}/
      ];
      for (const rgx of genPatterns) {
        const m = text.match(rgx);
        if (m && m[1] && !isLikelyYear4(m[1])) {
          genericLast4 = m[1];
          break;
        }
      }
    }

    const cardNetwork = /فيزا|visa/i.test(text) ? "visa" : (/ماستر|master/i.test(text) ? "mastercard" : "mada");
    const isCardCue = Boolean(cardLast4) || /(?:بطاقة|البطاقة|فيزا|مدى|ماستر|ابل\s*باي|apple\s*pay|card|visa|mada|mastercard)/i.test(text);
    return { cardLast4, fromLast4, toLast4, genericLast4, cardNetwork, isCardCue };
  }

  function parseSmsDate(text, fallbackTimestamp = null) {
    let txDate = fallbackTimestamp ? new Date(fallbackTimestamp) : new Date();
    if (isNaN(txDate.getTime())) txDate = new Date();

    const curYY = new Date().getFullYear() % 100;
    const d4a = text.match(/\b(20\d{2})[\/\-](\d{1,2})[\/\-](\d{1,2})\b/);
    const d4b = !d4a ? text.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](20\d{2})\b/) : null;
    const d2 = (!d4a && !d4b) ? text.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2})\b/) : null;

    if (d4a) {
      const y = Number(d4a[1]), mo = Number(d4a[2]), da = Number(d4a[3]);
      if (mo >= 1 && mo <= 12 && da >= 1 && da <= 31) txDate.setFullYear(y, mo - 1, da);
    } else if (d4b) {
      const da = Number(d4b[1]), mo = Number(d4b[2]), y = Number(d4b[3]);
      if (mo >= 1 && mo <= 12 && da >= 1 && da <= 31) txDate.setFullYear(y, mo - 1, da);
    } else if (d2) {
      const p1 = Number(d2[1]), p2 = Number(d2[2]), p3 = Number(d2[3]);
      let y, mo, da;
      if (p1 === curYY && p3 !== curYY) { y = 2000 + p1; mo = p2; da = p3; }
      else if (p3 === curYY && p1 !== curYY) { y = 2000 + p3; mo = p2; da = p1; }
      else if (p1 > 31 || (p1 >= 20 && p1 <= 35 && p3 <= 19)) { y = 2000 + p1; mo = p2; da = p3; }
      else { y = 2000 + p3; mo = p2; da = p1; }
      if (mo >= 1 && mo <= 12 && da >= 1 && da <= 31) txDate.setFullYear(y, mo - 1, da);
    }

    const timeMatch = text.match(/\b(\d{1,2}):(\d{2})(?:\s*(am|pm|ص|م))?/i);
    if (timeMatch) {
      let hh = parseInt(timeMatch[1], 10);
      const mm = parseInt(timeMatch[2], 10);
      const mer = (timeMatch[3] || "").toLowerCase();
      if ((mer === "pm" || mer === "م") && hh < 12) hh += 12;
      if ((mer === "am" || mer === "ص") && hh === 12) hh = 0;
      if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) txDate.setHours(hh, mm, 0, 0);
    }
    return txDate;
  }

  function extractRawMerchant(text) {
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
          if (candidate.length >= 2 && !/^[\d\s*#:\-\/.,]+$/.test(candidate)) return candidate;
        }
      }
    }
    return "";
  }

  function findAccountByLast4(last4) {
    if (!last4) return null;
    for (const b of state.banks) {
      const found = (b.accounts || []).find((a) => a.last4 === last4);
      if (found) return { bank: b, acc: found };
    }
    return null;
  }

  function autoDiscoverBankAndAccount(bankName, accountLast4, smsBalance = null, txDateIso = null, accountType = "checking") {
    const cleanBank = (bankName || "").trim();
    const cleanLast4 = (accountLast4 || "").trim();
    if ((!cleanBank || cleanBank === "بنك غير محدد") && !cleanLast4) return null;

    let targetBank = null;
    let targetAcc = null;

    if (cleanLast4) {
      const existing = findAccountByLast4(cleanLast4);
      if (existing) {
        targetBank = existing.bank;
        targetAcc = existing.acc;
      }
    }

    if (!targetBank && cleanBank && cleanBank !== "بنك غير محدد") {
      targetBank = state.banks.find((b) =>
        normalizeKey(b.name) === normalizeKey(cleanBank) ||
        normalizeKey(b.name).includes(normalizeKey(cleanBank)) ||
        normalizeKey(cleanBank).includes(normalizeKey(b.name))
      );
    }
    if (!targetBank) {
      targetBank = {
        id: uid(),
        name: (cleanBank && cleanBank !== "بنك غير محدد") ? cleanBank : `بنك *${cleanLast4}`,
        accounts: []
      };
      state.banks.push(targetBank);
    }

    if (!targetAcc) {
      const isWallet = DIGITAL_WALLETS.some((w) => normalizeKey(w.name) === normalizeKey(targetBank.name));
      if (cleanLast4) {
        const emptyShell = (targetBank.accounts || []).find((a) => !a.last4 && a.balance === 0 && a.name === "الحساب الرئيسي");
        if (emptyShell) {
          emptyShell.last4 = cleanLast4;
          emptyShell.name = `حساب *${cleanLast4}`;
          targetAcc = emptyShell;
        } else {
          targetAcc = {
            id: uid(),
            accountType: isWallet ? "wallet" : accountType,
            name: `حساب *${cleanLast4}`,
            last4: cleanLast4,
            balance: 0,
            smsBalance: null,
            smsBalanceAt: null,
            excluded: false,
            creditLimit: 0,
            statementDay: 7,
            dueDay: 25,
            paidCycles: [],
            cards: []
          };
          targetBank.accounts.push(targetAcc);
        }
      } else {
        targetAcc = (targetBank.accounts || [])[0] || null;
        if (!targetAcc) {
          targetAcc = {
            id: uid(),
            accountType: isWallet ? "wallet" : accountType,
            name: isWallet ? "المحفظة الرئيسية" : "الحساب الرئيسي",
            last4: "",
            balance: 0,
            smsBalance: null,
            smsBalanceAt: null,
            excluded: false,
            creditLimit: 0,
            statementDay: 7,
            dueDay: 25,
            paidCycles: [],
            cards: []
          };
          targetBank.accounts.push(targetAcc);
        }
      }
    }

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

  function parseSMS(rawText, sender = "", fallbackTimestamp = null) {
    const clean = cleanInvisibleChars(toWesternDigits(String(rawText || ""))).trim();
    const lower = clean.toLowerCase();
    const senderLower = toWesternDigits(sender).toLowerCase();

    const ignoreInfo = isIgnoredIntermediarySms(clean, lower, senderLower);
    if (ignoreInfo.ignored) {
      return { tx: { amount: 0, ignored: true, ignoreReason: ignoreInfo.reason }, matchedTwinId: null, duplicateTransferId: null };
    }

    const bank = detectBankFromSignature(clean, lower, senderLower) || sender.trim() || "بنك غير محدد";

    let smsBalance = null;
    let textWithoutBalance = clean;
    const balMatch = clean.match(
      /(?:الرصيد(?:\s*المتاح|\s*الحالي)?|رصيد(?:\s*المحفظة)?|balance|avail\.?\s*bal)\s*[:\-]?\s*(?:sar|sr|ر\.س|ريال)?\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i
    );
    if (balMatch && balMatch[1]) {
      smsBalance = parseFloat(balMatch[1].replace(/,/g, ""));
      textWithoutBalance = clean.replace(balMatch[0], " ");
    }

    const { amount, foreignAmount } = extractAmountInfo(textWithoutBalance);
    const txDate = parseSmsDate(textWithoutBalance, fallbackTimestamp);
    const rawMerchant = extractRawMerchant(textWithoutBalance);
    const { cardLast4, fromLast4, toLast4, genericLast4, cardNetwork } = extractAccountDetails(textWithoutBalance);

    // أولوية كشف النوع: الاسترجاع ثم شحن المحفظة ثم الدخل ثم المصروف
    const isRefundCue = /(?:استرجاع\s*عملية|استرداد|عكس\s*عملية|إلغاء\s*عملية|الغاء\s*عملية|refund|reversal|cashback)/i.test(clean);
    const isWalletAddFundsSms = /^[إا]ضافة\s*[أا]موال/i.test(clean) && Boolean(cardLast4);
    const isIncomeCue = /(?:حوالة\s+(?:محلية\s+|داخلية\s+)?واردة|إيداع|ايداع|تم إضافة|تم اضافة|استلام|وارد|credit|deposited|received|incoming)/i.test(lower);
    const isExpenseCue = /(?:شراء|خصم|سحب|دفع|سداد|حوالة\s+صادرة|نقاط\s+البيع|نقاط\s+بيع|مدى|apple\s*pay|ابل\s*باي|purchase|debit|spent|paid|pos|withdrawal)/i.test(lower);

    let type = "expense";
    if (isRefundCue) type = "refund";
    else if (isWalletAddFundsSms) type = "transfer";
    else if (isIncomeCue && !isExpenseCue) type = "income";
    else if (isExpenseCue && !isIncomeCue) type = "expense";

    const isExplicitInternal = TRANSFER_CUES.some((cue) => lower.includes(cue));
    const knownFrom = findAccountByLast4(fromLast4);
    const knownTo = findAccountByLast4(toLast4);
    const knownCard = findCardByLast4(cardLast4);

    const detectedWallet = type === "expense" ? detectTargetWallet(rawMerchant) : null;
    const isWalletTopup = Boolean(detectedWallet && detectedWallet !== bank);

    let isInternalTransfer = isExplicitInternal || isWalletTopup || isWalletAddFundsSms;
    if (!isInternalTransfer && type !== "refund" && fromLast4 && toLast4 && fromLast4 !== toLast4) {
      if (type === "expense" && knownTo) isInternalTransfer = true;
      if (type === "income" && knownFrom) isInternalTransfer = true;
    }
    if (isInternalTransfer) type = "transfer";

    // حل شجرة (البنك ← الحساب ← البطاقة) بدقة دون خلط بطاقة التمويل ببطاقة المحفظة
    let discovered = null;
    let fromDiscovered = null;
    let toDiscovered = null;
    let accountLast4 = "";

    if (isWalletAddFundsSms) {
      // البطاقة في رسالة "إضافة أموال" هي بطاقة الدفع من البنك المصدر وليست بطاقة المحفظة
      fromDiscovered = knownCard ? { bank: knownCard.bank, acc: knownCard.acc } : null;
      toDiscovered = autoDiscoverBankAndAccount(bank, "", smsBalance, txDate.toISOString(), "wallet");
      discovered = toDiscovered;
      accountLast4 = fromDiscovered ? fromDiscovered.acc.last4 : "";
    } else if (isWalletTopup) {
      if (fromLast4) {
        fromDiscovered = autoDiscoverBankAndAccount(bank, fromLast4, null, txDate.toISOString(), "checking");
        if (cardLast4 && !knownCard) linkCardToAccount(cardLast4, fromDiscovered.acc.id, cardNetwork);
      } else if (knownCard) {
        fromDiscovered = { bank: knownCard.bank, acc: knownCard.acc };
      } else {
        fromDiscovered = autoDiscoverBankAndAccount(bank, genericLast4, null, txDate.toISOString(), "checking");
        if (cardLast4 && fromDiscovered) linkCardToAccount(cardLast4, fromDiscovered.acc.id, cardNetwork);
      }
      toDiscovered = autoDiscoverBankAndAccount(detectedWallet, "", null, txDate.toISOString(), "wallet");
      discovered = fromDiscovered || toDiscovered;
      accountLast4 = fromDiscovered ? fromDiscovered.acc.last4 : (fromLast4 || "");
    } else if (type === "transfer") {
      if (fromLast4) fromDiscovered = autoDiscoverBankAndAccount(bank, fromLast4, null, txDate.toISOString(), "checking");
      if (toLast4) toDiscovered = autoDiscoverBankAndAccount(bank, toLast4, smsBalance, txDate.toISOString(), "checking");
      discovered = fromDiscovered || toDiscovered || autoDiscoverBankAndAccount(bank, genericLast4, smsBalance, txDate.toISOString(), "checking");
      accountLast4 = fromLast4 || toLast4 || genericLast4;
    } else if (type === "refund") {
      if (knownCard) {
        discovered = { bank: knownCard.bank, acc: knownCard.acc };
      } else if (toLast4 || fromLast4) {
        discovered = autoDiscoverBankAndAccount(bank, toLast4 || fromLast4, smsBalance, txDate.toISOString(), "checking");
        if (cardLast4 && discovered) linkCardToAccount(cardLast4, discovered.acc.id, cardNetwork);
      } else {
        discovered = autoDiscoverBankAndAccount(bank, genericLast4, smsBalance, txDate.toISOString(), "checking");
        if (cardLast4 && discovered) linkCardToAccount(cardLast4, discovered.acc.id, cardNetwork);
      }
      toDiscovered = discovered;
      accountLast4 = discovered ? discovered.acc.last4 : "";
    } else if (type === "income") {
      accountLast4 = toLast4 || genericLast4;
      discovered = autoDiscoverBankAndAccount(bank, accountLast4, smsBalance, txDate.toISOString(), "checking");
      toDiscovered = discovered;
    } else {
      if (fromLast4) {
        discovered = autoDiscoverBankAndAccount(bank, fromLast4, smsBalance, txDate.toISOString(), "checking");
        if (cardLast4 && !knownCard) linkCardToAccount(cardLast4, discovered.acc.id, cardNetwork);
      } else if (knownCard) {
        discovered = { bank: knownCard.bank, acc: knownCard.acc };
        if (smsBalance !== null && !isNaN(smsBalance)) {
          discovered.acc.smsBalance = smsBalance;
          discovered.acc.smsBalanceAt = txDate.toISOString();
        }
      } else {
        discovered = autoDiscoverBankAndAccount(bank, genericLast4, smsBalance, txDate.toISOString(), "checking");
        if (cardLast4 && discovered) linkCardToAccount(cardLast4, discovered.acc.id, cardNetwork);
      }
      fromDiscovered = discovered;
      accountLast4 = discovered ? discovered.acc.last4 : (fromLast4 || "");
    }

    const resolvedBankName = discovered ? discovered.bank.name : bank;

    // منع تكرار التحويل الداخلي وشحن المحفظة وإكمال أي طرف ناقص تلقائياً
    let duplicateTransferId = null;
    let matchedTwinId = null;

    if (amount > 0) {
      const existingTransfer = state.transactions.find((t) => {
        if (t.type !== "transfer") return false;
        if (Math.abs(t.amount - amount) >= 0.01) return false;
        if (Math.abs(new Date(t.date).getTime() - txDate.getTime()) > 30 * 60 * 1000) return false;
        const samePair = fromLast4 && toLast4 &&
          ((t.fromLast4 === fromLast4 && t.toLast4 === toLast4) || (t.fromLast4 === toLast4 && t.toLast4 === fromLast4));
        const sameCardTopup = Boolean(cardLast4 && t.cardLast4 && t.cardLast4 === cardLast4);
        const sameAcc = discovered && (t.fromAccountId === discovered.acc.id || t.toAccountId === discovered.acc.id);
        const sameWallet = (isWalletTopup || isWalletAddFundsSms) && toDiscovered && t.toAccountId === toDiscovered.acc.id;
        return samePair || sameCardTopup || sameAcc || sameWallet;
      });
      if (existingTransfer) {
        if (!existingTransfer.fromAccountId && fromDiscovered) {
          applyBalanceEffect(existingTransfer, -1);
          existingTransfer.fromAccountId = fromDiscovered.acc.id;
          existingTransfer.fromLast4 = fromDiscovered.acc.last4 || existingTransfer.fromLast4;
          applyBalanceEffect(existingTransfer, 1);
        }
        if (!existingTransfer.toAccountId && toDiscovered) {
          applyBalanceEffect(existingTransfer, -1);
          existingTransfer.toAccountId = toDiscovered.acc.id;
          existingTransfer.toLast4 = toDiscovered.acc.last4 || existingTransfer.toLast4;
          applyBalanceEffect(existingTransfer, 1);
        }
        duplicateTransferId = existingTransfer.id;
      }
    }

    if (!duplicateTransferId && (isWalletTopup || isWalletAddFundsSms) && toDiscovered && amount > 0) {
      const twinDeposit = state.transactions.find((t) =>
        t.type === "income" &&
        t.accountId === toDiscovered.acc.id &&
        Math.abs(t.amount - amount) < 0.01 &&
        Math.abs(new Date(t.date).getTime() - txDate.getTime()) <= 30 * 60 * 1000
      );
      if (twinDeposit) matchedTwinId = twinDeposit.id;
    }

    if (!duplicateTransferId && !matchedTwinId && type !== "transfer" && type !== "refund" && amount > 0) {
      const oppType = type === "income" ? "expense" : "income";
      const twin = state.transactions.find((t) => {
        if (t.type !== oppType) return false;
        if (Math.abs(t.amount - amount) >= 0.01) return false;
        if (Math.abs(new Date(t.date).getTime() - txDate.getTime()) > 30 * 60 * 1000) return false;
        const diffAcc = discovered && t.accountId && t.accountId !== discovered.acc.id;
        const crossMatch = (fromLast4 && t.accountLast4 === fromLast4) || (toLast4 && t.accountLast4 === toLast4);
        return diffAcc || crossMatch || (t.bank !== resolvedBankName);
      });
      if (twin) {
        matchedTwinId = twin.id;
        type = "transfer";
      }
    }

    let merchant = rawMerchant || resolvedBankName;
    if (isWalletTopup || isWalletAddFundsSms) {
      const wName = detectedWallet || (toDiscovered ? toDiscovered.bank.name : "المحفظة");
      merchant = `شحن محفظة ${wName}`;
    } else if (type === "refund") {
      merchant = rawMerchant ? `استرجاع · ${rawMerchant}` : "استرجاع عملية";
    } else if (type === "transfer" && fromLast4 && toLast4) {
      merchant = `تحويل داخلي (*${fromLast4} ← *${toLast4})`;
    }

    const normMerch = normalizeKey(merchant);
    let category = type === "income"
      ? "other_inc"
      : (type === "transfer" ? "transfer" : (type === "refund" ? "refund" : "other_exp"));
    let needsReview = false;
    let matchedRule = null;

    if (type !== "transfer" && type !== "refund") {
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
        if (matchedRule.cleanName && matchedRule.cleanName.length >= 2) merchant = matchedRule.cleanName;
      } else if (type === "income") {
        let foundCat = null;
        for (const cat of getAllIncomeCategories()) {
          if ((cat.keywords || []).some((kw) => lower.includes(kw.toLowerCase()) || normMerch.includes(kw.toLowerCase()))) {
            foundCat = cat.id; break;
          }
        }
        if (foundCat) category = foundCat;
        else { category = "other_inc"; needsReview = true; }
      } else if (type === "expense") {
        let foundCat = null;
        for (const cat of getAllExpenseCategories()) {
          if ((cat.keywords || []).some((kw) => lower.includes(kw.toLowerCase()) || normMerch.includes(kw.toLowerCase()))) {
            foundCat = cat.id; break;
          }
        }
        if (foundCat) category = foundCat;
        else { category = "other_exp"; needsReview = true; }
      }
    }

    const fingerprint = `${normalizeKey(clean).slice(0, 85)}|${Math.floor(txDate.getTime() / 60000)}`;

    return {
      tx: {
        id: uid(),
        type,
        amount,
        foreignAmount,
        merchant,
        bank: resolvedBankName,
        accountName: discovered ? discovered.acc.name : "",
        accountLast4,
        cardLast4,
        cardNetwork,
        accountId: discovered ? discovered.acc.id : null,
        fromAccountId: fromDiscovered ? fromDiscovered.acc.id : null,
        toAccountId: toDiscovered ? toDiscovered.acc.id : null,
        fromLast4,
        toLast4,
        transferMoved: false,
        category,
        date: txDate.toISOString(),
        rawSms: rawText,
        needsReview,
        aiReviewed: false,
        fingerprint
      },
      matchedTwinId,
      duplicateTransferId
    };
  }

  function applyBalanceEffect(tx, dir = 1) {
    if (tx.type === "transfer") {
      if (tx.fromAccountId && tx.toAccountId && tx.fromAccountId !== tx.toAccountId) {
        const fromFound = findAccountById(tx.fromAccountId);
        const toFound = findAccountById(tx.toAccountId);
        if (fromFound && toFound) {
          fromFound.acc.balance = +(fromFound.acc.balance - tx.amount * dir).toFixed(2);
          toFound.acc.balance = +(toFound.acc.balance + tx.amount * dir).toFixed(2);
          tx.transferMoved = dir > 0;
        }
      }
      return;
    }

    const isPositive = tx.type === "income" || tx.type === "refund";
    const delta = (isPositive ? tx.amount : -tx.amount) * dir;
    const found = findAccountById(tx.accountId);
    if (found) {
      found.acc.balance = +(found.acc.balance + delta).toFixed(2);
    } else {
      state.unallocatedBalance = +(state.unallocatedBalance + delta).toFixed(2);
    }
  }

  function ingestParsedSMS(rawText, sender = "", timestamp = null, { affectBalance = true, notify = true } = {}) {
    const { tx, matchedTwinId, duplicateTransferId } = parseSMS(rawText, sender, timestamp);
    if (tx.ignored || tx.amount <= 0) return null;
    if (tx.fingerprint && state.transactions.some((t) => t.fingerprint === tx.fingerprint)) return null;

    if (duplicateTransferId) {
      saveState();
      return null;
    }

    if (matchedTwinId) {
      const twin = state.transactions.find((t) => t.id === matchedTwinId);
      if (twin) {
        if (affectBalance) applyBalanceEffect(twin, -1);

        const isTwinSource = twin.type === "expense";
        const fromId = tx.fromAccountId || (isTwinSource ? twin.accountId : tx.accountId);
        const toId = tx.toAccountId || (isTwinSource ? tx.accountId : twin.accountId);
        const fromL4 = tx.fromLast4 || (isTwinSource ? twin.accountLast4 : tx.accountLast4);
        const toL4 = tx.toLast4 || (isTwinSource ? tx.accountLast4 : twin.accountLast4);

        twin.type = "transfer";
        twin.category = "transfer";
        twin.needsReview = false;
        twin.fromAccountId = fromId;
        twin.toAccountId = toId;
        twin.fromLast4 = fromL4;
        twin.toLast4 = toL4;
        twin.cardLast4 = twin.cardLast4 || tx.cardLast4;
        twin.merchant = tx.merchant.startsWith("شحن محفظة")
          ? tx.merchant
          : (fromL4 && toL4 ? `تحويل داخلي (*${fromL4} ← *${toL4})` : twin.merchant);

        if (affectBalance) applyBalanceEffect(twin, 1);
        saveState();
        if (notify) notifyTransaction(twin);
        return twin;
      }
    }

    if (affectBalance) applyBalanceEffect(tx, 1);
    state.transactions.unshift(tx);
    state.transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    saveState();

    if ((tx.needsReview || (tx.rawSms && !tx.aiReviewed)) && state.geminiApiKey && state.geminiAutoClassify) {
      scheduleAiAutoClassify();
    }
    if (notify) notifyTransaction(tx);
    return tx;
  }

  function learnAndClassify(txId, newType, newCategory, remember, newAccountId = null, shouldLinkCard = false) {
    const tx = state.transactions.find((t) => t.id === txId);
    if (!tx) return;

    applyBalanceEffect(tx, -1);
    tx.type = newType;
    tx.category = newType === "transfer" ? "transfer" : (newType === "refund" ? "refund" : newCategory);
    tx.needsReview = false;

    if (newAccountId) {
      const found = findAccountById(newAccountId);
      if (found) {
        tx.accountId = found.acc.id;
        tx.accountName = found.acc.name;
        tx.accountLast4 = found.acc.last4;
        tx.bank = found.bank.name;
      }
    }
    applyBalanceEffect(tx, 1);

    if (shouldLinkCard && tx.cardLast4 && tx.accountId) {
      linkCardToAccount(tx.cardLast4, tx.accountId, tx.cardNetwork || "mada");
    }

    if (remember && tx.merchant && tx.type !== "refund") {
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
    showToast(shouldLinkCard ? "تم تحديث التصنيف وربط البطاقة بالحساب" : (remember ? "تم التصنيف وحفظه تلقائياً" : "تم تحديث العملية"));
  }
  // ---------------- الحسابات المالية (شاملة الالتزامات + الدخل الشهري الثابت) ----------------
function computeFinancials() {
    const now = new Date();
    const mk = currentMonthKey();

    // احتساب أرصدة الحسابات غير المستبعدة فقط (ميزة "ما تنحسب")
    const allocatedSum = getAllFlatAccounts()
      .filter((item) => !item.acc.excluded)
      .reduce((s, item) => s + (Number(item.acc.balance) || 0), 0);
    const totalBalance = +(allocatedSum + (Number(state.unallocatedBalance) || 0)).toFixed(2);

    const expenseCommitments = state.commitments.filter((c) => (c.kind || "expense") === "expense");
    const incomeCommitments = state.commitments.filter((c) => c.kind === "income");

    const totalCommitments = expenseCommitments.reduce((s, c) => s + (Number(c.amount) || 0), 0);
    const unpaidCommitments = expenseCommitments
      .filter((c) => !(c.paidMonths || []).includes(mk))
      .reduce((s, c) => s + (Number(c.amount) || 0), 0);

    const totalRecurringIncome = incomeCommitments.reduce((s, c) => s + (Number(c.amount) || 0), 0);
    const upcomingRecurringIncome = incomeCommitments
      .filter((c) => !(c.receivedMonths || []).includes(mk))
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
    let todayIncoming = 0;

    state.transactions.forEach((tx) => {
      if (isTxExcludedFromBudget(tx)) return;
      const d = new Date(tx.date);
      if (tx.type === "expense") {
        if (isSameDay(d, now)) spentToday += tx.amount;
        if (isSameMonth(d, now)) monthExpense += tx.amount;
      } else if (tx.type === "refund") {
        if (isSameDay(d, now)) spentToday = Math.max(0, spentToday - tx.amount);
        if (isSameMonth(d, now)) monthExpense = Math.max(0, monthExpense - tx.amount);
        if (isSameDay(d, now)) todayIncoming += tx.amount;
      } else if (tx.type === "income") {
        if (isSameMonth(d, now)) monthIncome += tx.amount;
        if (isSameDay(d, now)) todayIncoming += tx.amount;
      }
    });

    const spendablePool = Math.max(0, totalBalance - unpaidCommitments);
    const dailyLimit = (spendablePool + spentToday) / daysLeft;
    const remainingToday = dailyLimit - spentToday;

    const dayOfMonth = Math.max(1, now.getDate());
    const avgDailySpend = monthExpense > 0 ? (monthExpense / dayOfMonth) : 0;
    const effectivePoolForForecast = spendablePool + upcomingRecurringIncome;
    const projectedBalanceAtNextMonth = effectivePoolForForecast - avgDailySpend * Math.max(0, daysLeft - 1);
    const runwayDays = avgDailySpend > 0 ? Math.floor(effectivePoolForForecast / avgDailySpend) : Infinity;

    return {
      totalBalance,
      allocatedSum,
      unallocatedBalance: Number(state.unallocatedBalance) || 0,
      totalCommitments,
      unpaidCommitments,
      totalRecurringIncome,
      upcomingRecurringIncome,
      spendablePool,
      daysLeft,
      nextCycleLabel,
      spentToday,
      todayIncoming,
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

  let isSyncingInbox = false;
  let lastInboxSyncAt = 0;

  async function syncFromNetlifyInbox(silent = false) {
    const now = Date.now();
    if (isSyncingInbox) return;
    if (silent && now - lastInboxSyncAt < 2500) return;

    isSyncingInbox = true;
    lastInboxSyncAt = now;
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
      isSyncingInbox = false;
      if (btn) btn.classList.remove("spin");
    }
  }
// ---------------- محرك الذكاء الاصطناعي (Gemini API المجاني — من جهاز المستخدم مباشرة) ----------------
const GEMINI_FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-4-hydrogen", "gemini-3.8-flash"];

  function stripJsonFences(text) {
    return String(text || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  }

  function formatAiHtml(text) {
    return esc(String(text || "").trim())
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/^\s*[\*\-]\s+/gm, "• ")
      .replace(/\n/g, "<br/>");
  }

  function sanitizeSmsForGemini(rawSms) {
    return String(rawSms || "")
      .replace(/\bSA\d{10,24}\b/gi, "[IBAN]")
      .replace(/\b\d{8,}\b/g, "[REF]")
      .replace(/(?:الرصيد(?:\s*المتاح|\s*الحالي)?|رصيد(?:\s*المحفظة)?|balance)\s*[:\-]?\s*(?:sar|sr|ر\.س|ريال)?\s*[0-9,]+(?:\.[0-9]{1,2})?/gi, "[BAL]")
      .trim()
      .slice(0, 260);
  }

  async function callGeminiAPI(prompt, { jsonMode = false, modelOverride = null, apiKeyOverride = null } = {}) {
    const apiKey = (apiKeyOverride ?? state.geminiApiKey ?? "").trim();
    if (!apiKey) throw new Error("لم يتم إدخال مفتاح Gemini API");

    const preferred = modelOverride || state.geminiModel || "gemini-3.5-flash-lite";
    const modelsToTry = [preferred, ...GEMINI_FALLBACK_MODELS.filter((m) => m !== preferred)];

    let lastError = "تعذّر الاتصال بـ Gemini";
    for (const model of modelsToTry) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      const body = {
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: jsonMode ? 0.1 : 0.5,
          ...(jsonMode ? { responseMimeType: "application/json" } : {})
        }
      };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify(body)
      });

      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "";
        if (text) return { text, model };
      }

      let errMsg = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson?.error?.message) errMsg = errJson.error.message;
      } catch {}
      lastError = errMsg;
      if (res.status === 400 || res.status === 401 || res.status === 403) throw new Error(errMsg);
    }
    throw new Error(lastError);
  }

  let aiClassifyTimer = null;
  let isAiClassifying = false;

  function scheduleAiAutoClassify() {
    if (!state.geminiApiKey || !state.geminiAutoClassify) return;
    clearTimeout(aiClassifyTimer);
    aiClassifyTimer = setTimeout(() => aiClassifyPendingTransactions(true), 1500);
  }

  async function aiClassifyPendingTransactions(silent = false) {
    if (!state.geminiApiKey) {
      if (!silent) showToast("أضف مفتاح Gemini المجاني من الإعدادات أولاً");
      return;
    }
    if (isAiClassifying) return;

    const pending = state.transactions.filter((t) => (t.needsReview || (t.rawSms && !t.aiReviewed)) && t.type !== "transfer");
    if (pending.length === 0) {
      if (!silent) showToast("جميع عملياتك مصنّفة ومراجعة بالفعل");
      return;
    }

    const batch = pending.slice(0, 15).map((t) => ({
      txId: t.id,
      merchant: t.merchant,
      currentType: t.type,
      amount: t.amount,
      detectedBank: t.bank,
      detectedAccountLast4: t.accountLast4 || "",
      detectedCardLast4: t.cardLast4 || "",
      sms: sanitizeSmsForGemini(t.rawSms)
    }));

    const banksMap = state.banks.map((b) => ({
      bankName: b.name,
      accounts: (b.accounts || []).map((a) => ({
        accountId: a.id,
        accountName: a.name,
        accountLast4: a.last4 || "",
        linkedCards: (a.cards || []).map((c) => c.last4)
      }))
    }));

    isAiClassifying = true;
    const btn = $("btn-ai-classify-pending");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "جاري تحليل الرسائل والربط عبر Gemini AI...";
    }

    try {
      const expCats = getAllExpenseCategories().map((c) => `${c.id}: ${c.label}`).join(" | ");
      const incCats = getAllIncomeCategories().map((c) => `${c.id}: ${c.label}`).join(" | ");

      const prompt = [
        "أنت محلل رسائل بنوك سعودية وخبير تصنيف مالي.",
        "حلّل كل عنصر في القائمة اعتماداً على نص الرسالة وخريطة بنوك وحسابات وبطاقات المستخدم، والتزم بهذه القواعد:",
        "1) إذا كانت الرسالة مجرد إشعار من وسيط تقسيط أو بوابة دفع باسترداد سيصل للبنك لاحقاً وليست رسالة البنك الرسمي -> اجعل ignore: true.",
        "2) إذا كانت الرسالة استرجاع عملية أو استرداد من البنك -> اجعل type: 'refund' و category: 'refund'.",
        "3) إذا كانت الرسالة شحن محفظة رقمية أو إضافة أموال للمحفظة عبر بطاقة بنك آخر أو حوالة بين حسابات المستخدم -> اجعل type: 'transfer' و category: 'transfer' و shouldLinkCard: false.",
        "4) فرّق بين رقم الحساب ورقم البطاقة، واختر accountId المطابق من خريطة حسابات المستخدم.",
        "5) صنّف التاجر بدقة من الفئات المتاحة فقط، واقترح cleanName عربي واضح ومختصر.",
        `فئات المصاريف (expense): ${expCats}`,
        `فئات الدخل (income): ${incCats}`,
        `خريطة بنوك وحسابات وبطاقات المستخدم: ${JSON.stringify(banksMap)}`,
        "أرجع مصفوفة JSON صالحة فقط بدون أي نص خارجي:",
        '[{"txId":"...","ignore":false,"type":"expense|income|refund|transfer","category":"cat_id","cleanName":"...","accountId":"...|null","cardLast4":"...|\"\"","shouldLinkCard":false}]',
        `العمليات: ${JSON.stringify(batch)}`
      ].join("\n");

      const { text } = await callGeminiAPI(prompt, { jsonMode: true });
      const results = JSON.parse(stripJsonFences(text));
      if (!Array.isArray(results)) throw new Error("صيغة رد غير متوقعة");

      const validExpIds = new Set(getAllExpenseCategories().map((c) => c.id));
      const validIncIds = new Set(getAllIncomeCategories().map((c) => c.id));
      let updatedCount = 0;

      results.forEach((item) => {
        if (!item || !item.txId) return;
        const idx = state.transactions.findIndex((t) => t.id === item.txId);
        if (idx === -1) return;
        const tx = state.transactions[idx];

        if (item.ignore === true) {
          applyBalanceEffect(tx, -1);
          state.transactions.splice(idx, 1);
          updatedCount++;
          return;
        }

        applyBalanceEffect(tx, -1);

        const newType = ["expense", "income", "refund", "transfer"].includes(item.type) ? item.type : tx.type;
        tx.type = newType;
        if (newType === "transfer") tx.category = "transfer";
        else if (newType === "refund") tx.category = "refund";
        else if (newType === "expense" && validExpIds.has(item.category)) tx.category = item.category;
        else if (newType === "income" && validIncIds.has(item.category)) tx.category = item.category;

        const cleanName = String(item.cleanName || "").trim();
        if (cleanName.length >= 2) {
          tx.rawMerchant = tx.rawMerchant || tx.merchant;
          tx.merchant = cleanName;
        }

        if (item.accountId) {
          const found = findAccountById(item.accountId);
          if (found) {
            tx.accountId = found.acc.id;
            tx.accountName = found.acc.name;
            tx.accountLast4 = found.acc.last4;
            tx.bank = found.bank.name;
          }
        }

        if (item.cardLast4 && /^\d{4}$/.test(String(item.cardLast4))) {
          tx.cardLast4 = String(item.cardLast4);
          if (item.shouldLinkCard === true && tx.accountId) {
            linkCardToAccount(tx.cardLast4, tx.accountId, tx.cardNetwork || "mada");
          }
        }

        tx.aiReviewed = true;
        tx.needsReview = (tx.category === "other_exp" || tx.category === "other_inc");
        applyBalanceEffect(tx, 1);

        const ruleKey = normalizeKey(tx.rawMerchant || tx.merchant);
        if (!tx.needsReview && ruleKey.length >= 2 && newType !== "transfer" && newType !== "refund") {
          state.learnedRules[ruleKey] = {
            label: tx.merchant,
            cleanName: tx.merchant,
            type: tx.type,
            category: tx.category,
            byAi: true
          };
        }
        updatedCount++;
      });

      if (updatedCount > 0) {
        saveState();
        renderAll();
        showToast(`حلّل Gemini ${updatedCount} عملية بنكية بدقة`);
      } else if (!silent) {
        showToast("لم يتطلب الأمر تعديلات إضافية");
      }
    } catch (err) {
      if (!silent) showToast(`خطأ Gemini: ${err.message}`);
    } finally {
      isAiClassifying = false;
      if (btn) {
        btn.disabled = false;
        btn.textContent = "تحليل وتصنيف العمليات عبر Gemini AI";
      }
    }
  }

  function buildAnonymizedFinanceContext() {
    const f = computeFinancials();
    const now = new Date();
    const monthExp = state.transactions.filter((t) => t.type === "expense" && !isTxExcludedFromBudget(t) && isSameMonth(new Date(t.date), now));
    const catTotals = {};
    const merchTotals = {};

    monthExp.forEach((t) => {
      const catLabel = getCategoryInfo("expense", t.category).label;
      catTotals[catLabel] = +( (catTotals[catLabel] || 0) + t.amount ).toFixed(2);
      const m = t.merchant || "متجر";
      if (!merchTotals[m]) merchTotals[m] = { total: 0, count: 0 };
      merchTotals[m].total = +(merchTotals[m].total + t.amount).toFixed(2);
      merchTotals[m].count += 1;
    });

    const topMerchants = Object.entries(merchTotals)
      .sort((a, b) => b[1].total - a[1].total)
      .slice(0, 8)
      .map(([name, info]) => ({ name, total: info.total, count: info.count }));

    const recentSummary = state.transactions.slice(0, 15).map((t) => ({
      type: t.type,
      merchant: t.merchant,
      category: getCategoryInfo(t.type, t.category).label,
      amount: t.amount,
      date: t.date.slice(0, 10)
    }));

    return {
      mode: state.mode === "salary" ? `راتب شهري (يوم ${state.salaryDay})` : "أعمال حرة",
      daysLeftInCycle: f.daysLeft,
      totalBalance: f.totalBalance,
      unpaidCommitments: f.unpaidCommitments,
      upcomingFixedIncome: f.upcomingRecurringIncome,
      spendablePool: f.spendablePool,
      dailyLimit: +f.dailyLimit.toFixed(2),
      spentToday: +f.spentToday.toFixed(2),
      remainingToday: +f.remainingToday.toFixed(2),
      monthIncome: +f.monthIncome.toFixed(2),
      monthExpense: +f.monthExpense.toFixed(2),
      avgDailySpend: +f.avgDailySpend.toFixed(2),
      projectedAtNextCycle: +f.projectedBalanceAtNextMonth.toFixed(2),
      categoriesThisMonth: catTotals,
      topMerchantsThisMonth: topMerchants,
      recentTransactions: recentSummary
    };
  }

  async function runAiFinancialReport() {
    if (!state.geminiApiKey) return showToast("أضف مفتاح Gemini المجاني من الإعدادات أولاً");
    const btn = $("btn-ai-analyze-month");
    const out = $("ai-analysis-output");
    btn.disabled = true;
    btn.textContent = "جاري تحليل بياناتك المالية...";

    try {
      const ctx = buildAnonymizedFinanceContext();
      const prompt = [
        "أنت مستشار مالي شخصي ذكي داخل تطبيق «ميزان» لمستخدم في السعودية (العملة: ريال سعودي).",
        "قدّم تحليلاً عملياً ومباشراً ومختصراً باللهجة العربية الواضحة بناءً على الأرقام التالية فقط:",
        "1. **تشخيص سريع:** حالة الميزانية الحالية وهل المستخدم بأمان لنهاية الدورة.",
        "2. **أبرز نقاط التسرب:** حدّد أكثر فئات أو متاجر تستهلك السيولة بالأرقام.",
        "3. **خطة عملية فورية:** 3 خطوات رقمية محددة لزيادة الفائض قبل الشهر القادم.",
        "تجنب المقدمات الطويلة واجعل الإجابة مركّزة ومرتبة بنقاط واضحة.",
        "البيانات:",
        JSON.stringify(ctx)
      ].join("\n");

      const { text } = await callGeminiAPI(prompt, { jsonMode: false });
      state.lastAiReport = { text, at: new Date().toISOString() };
      saveState();
      out.innerHTML = formatAiHtml(text);
      out.classList.remove("hidden");
    } catch (err) {
      showToast(`تعذّر التحليل: ${err.message}`);
    } finally {
      btn.disabled = false;
      btn.textContent = "تحديث التحليل المالي الآن";
    }
  }

  async function askMizanAi(question) {
    const q = String(question || "").trim();
    if (!q) return showToast("اكتب سؤالك أولاً");
    if (!state.geminiApiKey) return showToast("أضف مفتاح Gemini المجاني من الإعدادات أولاً");

    const btn = $("btn-ai-ask");
    const ans = $("ai-ask-answer");
    btn.disabled = true;
    btn.textContent = "...";
    ans.innerHTML = `<span style="color:var(--text-2);">جاري حساب الإجابة بناءً على أرقامك...</span>`;
    ans.classList.remove("hidden");

    try {
      const ctx = buildAnonymizedFinanceContext();
      const prompt = [
        "أنت مساعد تطبيق «ميزان» المالي. أجب على سؤال المستخدم بإجابة مباشرة، واقعية، ومبنية على أرقامه الفعلية (العملة: ريال سعودي) في 4 إلى 6 أسطر كحد أقصى.",
        `سؤال المستخدم: ${q}`,
        `بيانات المستخدم الحالية: ${JSON.stringify(ctx)}`
      ].join("\n");

      const { text } = await callGeminiAPI(prompt, { jsonMode: false });
      ans.innerHTML = formatAiHtml(text);
    } catch (err) {
      ans.innerHTML = `<span style="color:var(--danger);">تعذّر الإجابة: ${esc(err.message)}</span>`;
    } finally {
      btn.disabled = false;
      btn.textContent = "اسأل";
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
      $("btn-fab-quick-add")?.classList.add("hidden");
      renderOnboarding();
      return;
    }

    $("onboarding-screen").classList.add("hidden");
    $("app-shell").classList.remove("hidden");
    $("tabbar-wrap").classList.remove("hidden");
    $("btn-fab-quick-add")?.classList.remove("hidden");
    $("btn-quick-lock").classList.toggle("hidden", !state.pinHash);

    const hr = new Date().getHours();
    const greet = hr < 12 ? "صباح الخير" : (hr < 18 ? "مساء الخير" : "مساء النور");
    const greetEl = $("header-greeting");
    if (greetEl) greetEl.textContent = greet;

    renderHome();
    renderCategories();
    renderAnalytics();
    renderCommitments();
    renderSettings();
  }

  function renderHourlyTimeline() {
    const card = $("hourly-timeline-card");
    if (!card) return;
    const now = new Date();
    const todayExp = state.transactions
      .filter((t) => t.type === "expense" && !isTxExcludedFromBudget(t) && isSameDay(new Date(t.date), now))
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (todayExp.length === 0) {
      card.innerHTML = `
        <div class="row-between">
          <b style="font-size:15px;">يومك بالساعات</b>
          <span style="font-size:12px;color:var(--text-2);">0 عمليات</span>
        </div>
        <div class="hourly-track"><div class="hourly-line"></div></div>
        <div class="hourly-labels"><span>6 الصبح</span><span>الظهر</span><span>6 المغرب</span><span>نص الليل</span></div>
        <div class="hourly-preview"><span>لا توجد عمليات صرف اليوم حتى الآن</span></div>
      `;
      return;
    }

    const activeTx = todayExp.find((t) => t.id === selectedHourlyTxId) || todayExp[todayExp.length - 1];
    selectedHourlyTxId = activeTx.id;
    const activeCat = getCategoryInfo("expense", activeTx.category);
    const activeTime = new Date(activeTx.date).toLocaleTimeString("ar-SA", { hour: "numeric", minute: "2-digit" });

    const dotsHtml = todayExp.map((t) => {
      const d = new Date(t.date);
      const hrFloat = d.getHours() + d.getMinutes() / 60;
      const pct = Math.min(95, Math.max(4, ((hrFloat - 6) / 18) * 100));
      const size = Math.min(18, Math.max(10, Math.round(8 + Math.sqrt(t.amount))));
      const cat = getCategoryInfo("expense", t.category);
      const isAct = t.id === activeTx.id;
      return `<button type="button" class="hourly-dot ${isAct ? "active" : ""}" data-hourly-tx="${esc(t.id)}"
        style="right:${pct}%;width:${size}px;height:${size}px;background:${cat.color || "var(--brand)"};"
        aria-label="${esc(t.merchant)}"></button>`;
    }).join("");

    card.innerHTML = `
      <div class="row-between">
        <b style="font-size:15px;">يومك بالساعات</b>
        <span style="font-size:12px;color:var(--text-2);">${todayExp.length} عمليات</span>
      </div>
      <div class="hourly-track">
        <div class="hourly-line"></div>
        ${dotsHtml}
      </div>
      <div class="hourly-labels"><span>6 الصبح</span><span>الظهر</span><span>6 المغرب</span><span>نص الليل</span></div>
      <button type="button" class="hourly-preview" id="btn-hourly-open-tx" style="width:100%;background:transparent;border:none;border-top:1px solid var(--border);cursor:pointer;">
        <span style="display:inline-flex;align-items:center;gap:6px;color:var(--text);font-weight:700;">
          <span style="color:${activeCat.color || "var(--brand)"};">${iconSvg(activeCat.icon, 16)}</span>
          <span>${esc(activeTx.merchant)} · ${esc(activeCat.label)}</span>
        </span>
        <span class="num" style="font-weight:700;color:var(--text-2);">${fmt(activeTx.amount)} ر.س · ${activeTime}</span>
      </button>
    `;

    card.querySelectorAll("[data-hourly-tx]").forEach((dot) => {
      dot.onclick = () => {
        selectedHourlyTxId = dot.dataset.hourlyTx;
        renderHourlyTimeline();
      };
    });
    const openBtn = $("btn-hourly-open-tx");
    if (openBtn) openBtn.onclick = () => openClassifyModal(activeTx.id);
  }

  function renderHome() {
    const f = computeFinancials();
    $("header-mode-label").textContent = state.mode === "freelance"
      ? `أعمال حرة • باقي ${f.daysLeft} يوم`
      : `الباقي لراتب يوم ${state.salaryDay}: ${f.daysLeft} يوم`;

    $("remaining-today-val").textContent = Math.round(f.remainingToday).toLocaleString("en-US");
    $("daily-limit-val").textContent = formatRiyal(f.dailyLimit);
    $("spent-today-val").textContent = formatRiyal(f.spentToday);
    $("total-balance-val").textContent = fmt(f.totalBalance);
    $("month-income-val").textContent = fmt(f.monthIncome);
    $("month-expense-val").textContent = fmt(f.monthExpense);
    $("days-left-badge").textContent = `باقي ${f.daysLeft} يوم`;

    const incPill = $("daily-incoming-pill");
    if (incPill) {
      if (f.todayIncoming > 0) {
        incPill.textContent = `حدّك يشمل +${formatRiyal(f.todayIncoming)} ريال وصلتك اليوم`;
        incPill.classList.remove("hidden");
      } else {
        incPill.classList.add("hidden");
      }
    }

    const arc = $("daily-ring-arc");
    if (arc) {
      const circumference = 2 * Math.PI * 94;
      const ratio = f.dailyLimit > 0 ? Math.min(1, Math.max(0, f.spentToday / f.dailyLimit)) : 0;
      arc.setAttribute("stroke-dasharray", circumference.toFixed(2));
      arc.setAttribute("stroke-dashoffset", (circumference * (1 - ratio)).toFixed(2));
      arc.style.stroke = f.remainingToday < 0 ? "var(--danger)" : "var(--brand)";
    }

    renderHourlyTimeline();

    const banner = $("runway-banner");
    if (f.totalBalance <= 0 && f.upcomingRecurringIncome <= 0) {
      banner.innerHTML = `<span>أضف بنوكك وحساباتك أو اضبط الرصيد المتوفر ليحسب التطبيق حدك اليومي</span>`;
    } else if (f.avgDailySpend === 0) {
      const extraHint = f.upcomingRecurringIncome > 0 ? ` (+${fmt(f.upcomingRecurringIncome)} دخل ثابت قادم)` : "";
      banner.innerHTML = `<span>المتاح للصرف <b class="num">${fmt(f.spendablePool)}</b> ر.س${extraHint}</span><span class="badge badge-brand">آمن 100%</span>`;
    } else if (f.projectedBalanceAtNextMonth >= 0) {
      banner.innerHTML = `<span>بمعدلك الحالي تصل لـ ${esc(f.nextCycleLabel)} بفائض <b class="num">${fmt(f.projectedBalanceAtNextMonth)}</b> ر.س</span><span class="badge badge-brand">ممتاز</span>`;
    } else {
      banner.innerHTML = `<span>بمعدلك الحالي المبلغ يكفيك <b>${f.runwayDays} يوم</b> فقط (متبقي ${f.daysLeft} يوم)</span><span class="badge badge-danger">تنبيه</span>`;
    }

    const hintParts = [];
    if (f.unpaidCommitments > 0) hintParts.push(`محجوز للالتزامات: ${fmt(f.unpaidCommitments)} ر.س`);
    if (f.upcomingRecurringIncome > 0) hintParts.push(`دخل ثابت قادم: +${fmt(f.upcomingRecurringIncome)} ر.س`);
    $("commitments-reserved-hint").textContent = hintParts.join(" • ");

    const flatAccs = getAllFlatAccounts();
    const totalCards = flatAccs.reduce((s, item) => s + (item.acc.cards || []).length, 0);
    $("banks-collapsed-count").textContent = `${flatAccs.length} حساب · ${totalCards} بطاقة`;
    $("banks-collapsed-summary").textContent = state.banks.length === 0
      ? `الرصيد المتوفر ${fmt(f.totalBalance)} ر.س • اضغط للإدارة`
      : `${state.banks.length} بنك • الإجمالي المحسوب ${fmt(f.totalBalance)} ر.س`;
    $("banks-expanded-panel").classList.toggle("hidden", !banksExpanded);
    $("banks-chevron").classList.toggle("open", banksExpanded);
    $("btn-toggle-banks").setAttribute("aria-expanded", String(banksExpanded));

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
            <div class="num" style="font-weight:800;font-size:16px;color:var(--brand);">${fmt(f.unallocatedBalance)} <span style="font-size:11px;">ر.س</span></div>
          </div>
        </div>
      `;
    }

    state.banks.forEach((b) => {
      const bankSum = (b.accounts || []).filter((a) => !a.excluded).reduce((s, a) => s + (Number(a.balance) || 0), 0);
      const subRows = (b.accounts || []).map((a) => {
        const cardsBadges = (a.cards || []).map((c) =>
          `<span class="badge" style="background:var(--surface-solid);color:var(--text-2);padding:2px 6px;font-size:10.5px;">${iconSvg("card", 11)} *${esc(c.last4)}</span>`
        ).join("");
        return `
          <button class="sub-acc-row" data-detail-bank="${esc(b.id)}" data-detail-sub="${esc(a.id)}">
            <div>
              <div style="font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                <span>${esc(a.name)}</span>
                ${a.last4 ? `<span class="badge badge-info num" style="padding:2px 7px;font-size:11px;">حساب *${esc(a.last4)}</span>` : ""}
                ${a.excluded ? `<span class="excluded-tag">ما تنحسب</span>` : ""}
              </div>
              ${cardsBadges ? `<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">${cardsBadges}</div>` : ""}
              ${a.smsBalance !== null ? `<div style="font-size:11px;color:var(--text-2);margin-top:3px;">آخر رصيد بالرسالة: <span class="num">${fmt(a.smsBalance)}</span></div>` : ""}
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="num" style="font-weight:800;font-size:15px;">${fmt(a.balance)} <span style="font-size:11px;font-weight:500;">ر.س</span></span>
            </div>
          </button>
        `;
      }).join("");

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
    banksContainer.querySelectorAll("[data-detail-sub]").forEach((btn) => {
      btn.onclick = () => openAccountDetailModal(btn.dataset.detailBank, btn.dataset.detailSub, "current");
    });
    banksContainer.querySelectorAll("[data-del-bank]").forEach((btn) => {
      btn.onclick = () => {
        const b = state.banks.find((x) => x.id === btn.dataset.delBank);
        if (!b) return;
        if (!confirm(`حذف "${b.name}" وجميع الحسابات والبطاقات بداخله؟`)) return;
        state.banks = state.banks.filter((x) => x.id !== b.id);
        saveState();
        renderAll();
        showToast("تم حذف البنك");
      };
    });

    const pending = state.transactions.filter((t) => t.needsReview);
    const pendingSec = $("pending-review-section");
    if (pending.length === 0) {
      pendingSec.classList.add("hidden");
    } else {
      pendingSec.classList.remove("hidden");
      $("pending-count").textContent = pending.length;
      const aiBtn = $("btn-ai-classify-pending");
      if (aiBtn) aiBtn.classList.toggle("hidden", !state.geminiApiKey);
      $("pending-review-list").innerHTML = pending.slice(0, 4).map((t) => {
        const isInc = t.type === "income";
        const quickCats = isInc
          ? getAllIncomeCategories().slice(0, 3).map((c) => ({ label: c.label, icon: c.icon, type: "income", cat: c.id }))
          : getAllExpenseCategories().slice(0, 5).map((c) => ({ label: c.label, icon: c.icon, type: "expense", cat: c.id }));
        quickCats.push({ label: "استرجاع", icon: "refund", type: "refund", cat: "refund" });
        quickCats.push({ label: "تحويل داخلي", icon: "transfer", type: "transfer", cat: "transfer" });

        return `
          <div class="review-item">
            <div class="row-between">
              <div style="font-weight:700;font-size:14px;">${esc(t.merchant)}</div>
              <div class="num ${isInc ? "amt-in" : "amt-out"}" style="font-weight:800;">${isInc ? "+" : "-"}${fmt(t.amount)} ر.س</div>
            </div>
            <div style="font-size:11px;color:var(--text-2);margin-top:2px;">
              ${esc(t.bank)} ${t.accountLast4 ? "• حساب *" + esc(t.accountLast4) : ""} ${t.cardLast4 ? "• بطاقة *" + esc(t.cardLast4) : ""}
            </div>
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

    const filtered = state.transactions.filter((t) => currentTxFilter === "all" || t.type === currentTxFilter);
    const listEl = $("transactions-list");
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-box">لا توجد عمليات مسجلة بعد.<br/>بمجرد وصول أول رسالة بنكية أو إضافة عملية ستظهر هنا تلقائياً.</div>`;
    } else {
      listEl.innerHTML = filtered.slice(0, 80).map((t) => {
        const cat = getCategoryInfo(t.type, t.category);
        const dt = new Date(t.date);
        const dateStr = dt.toLocaleDateString("ar-SA", { month: "short", day: "numeric" });
        const timeStr = dt.toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
        const sign = (t.type === "income" || t.type === "refund") ? "+" : (t.type === "transfer" ? "⇄ " : "-");
        const amtClass = t.type === "income" ? "amt-in" : (t.type === "refund" ? "amt-ref" : (t.type === "transfer" ? "amt-tr" : "amt-out"));
        const tint = cat.color || "var(--brand)";

        return `
          <button class="tx-item" data-open-tx="${esc(t.id)}">
            <div class="tx-ico" style="color:${tint};background:${tint}1A;">${iconSvg(cat.icon, 20)}</div>
            <div class="tx-main">
              <div class="tx-title">${esc(t.merchant)}</div>
              <div class="tx-meta">
                <span>${esc(cat.label)}</span>
                <span>•</span>
                <span>${esc(t.bank)}</span>
                ${t.cardLast4 ? `<span>• بطاقة *${esc(t.cardLast4)}</span>` : ""}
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

  function renderCategories() {
    const now = new Date();
    const scopedTxs = currentCatPeriod === "month"
      ? state.transactions.filter((t) => isSameMonth(new Date(t.date), now) && !isTxExcludedFromBudget(t))
      : state.transactions.filter((t) => !isTxExcludedFromBudget(t));

    const totalExp = scopedTxs.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const totalInc = scopedTxs.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const subtitleEl = $("cat-cycle-total-subtitle");
    if (subtitleEl) {
      subtitleEl.textContent = `كل صرف الفئات ${currentCatPeriod === "month" ? "هالدورة" : "الإجمالي"} ${formatRiyal(totalExp)} ريال`;
    }

    const allCats = [
      ...getAllExpenseCategories().map((c) => ({ ...c, type: "expense" })),
      ...getAllIncomeCategories().map((c) => ({ ...c, type: "income" })),
      { id: "refund", label: "الاسترجاعات", icon: "refund", color: "#0E6B4C", type: "refund" },
      { id: "transfer", label: "التحويلات الداخلية", icon: "transfer", color: "#2563EB", type: "transfer" }
    ];

    const visibleCats = allCats.filter((c) => currentCatFilter === "all" || c.type === currentCatFilter);
    const grid = $("categories-grid");

    grid.innerHTML = visibleCats.map((cat) => {
      const matchingTxs = scopedTxs.filter((t) =>
        (cat.type === "transfer" || cat.type === "refund")
          ? t.type === cat.type
          : (t.type === cat.type && t.category === cat.id)
      );
      const count = matchingTxs.length;
      const total = matchingTxs.reduce((s, t) => s + t.amount, 0);
      const baseDenom = cat.type === "income" ? totalInc : totalExp;
      const pct = baseDenom > 0 && (cat.type === "expense" || cat.type === "income")
        ? Math.round((total / baseDenom) * 100)
        : 0;
      const color = cat.color || "#0E6B4C";

      return `
        <button class="cat-card" data-open-cat="${esc(cat.id)}" data-open-cat-type="${esc(cat.type)}">
          <div class="cat-card-top">
            <div class="cat-icon-box" style="background:${color}1C;color:${color};">${iconSvg(cat.icon, 20)}</div>
            <span class="cat-pct num" style="color:${color};">${pct}%</span>
          </div>
          <div style="width:100%;">
            <div style="font-weight:800;font-size:14.5px;margin-bottom:2px;">${esc(cat.label)}</div>
            <div class="num" style="font-weight:900;font-size:17px;color:var(--text);">
              ${formatRiyal(total)} <span style="font-size:11.5px;font-weight:600;color:var(--text-2);">ريال</span>
            </div>
            <div class="cat-mini-track">
              <div class="cat-mini-fill" style="width:${Math.min(100, pct)}%;background:${color};"></div>
            </div>
            <div class="cat-card-foot">
              <span>${count} عمليات</span>
              <span class="cat-card-link">التفاصيل &lsaquo;</span>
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
    const hasGemini = Boolean(state.geminiApiKey);
    $("ai-locked-box").classList.toggle("hidden", hasGemini);
    $("ai-active-box").classList.toggle("hidden", !hasGemini);
    if (hasGemini && state.lastAiReport && state.lastAiReport.text) {
      $("ai-analysis-output").innerHTML = formatAiHtml(state.lastAiReport.text);
      $("ai-analysis-output").classList.remove("hidden");
    }
    const now = new Date();
    const monthExp = state.transactions.filter((t) => t.type === "expense" && !isTxExcludedFromBudget(t) && isSameMonth(new Date(t.date), now));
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
    state.transactions.filter((t) => t.type === "expense" && !isTxExcludedFromBudget(t)).forEach((t) => {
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
        <span style="color:var(--text-2);">دخل شهري ثابت قادم هذا الشهر</span>
        <b class="num" style="color:var(--brand);">+${fmt(f.upcomingRecurringIncome)} ر.س</b>
      </div>
      <div class="row-between" style="margin-bottom:10px;font-size:13px;">
        <span style="color:var(--text-2);">متوسط صرفك اليومي الفعلي</span>
        <b class="num">${fmt(f.avgDailySpend)} ر.س / يوم</b>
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
      if (t.type === "income" || t.type === "refund") bankStats[b].in += t.amount;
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

  // ---------------- تبويب الالتزامات والدخل الشهري الثابت ----------------
  function renderCommitments() {
    const mk = currentMonthKey();
    const today = new Date().getDate();
    const f = computeFinancials();

    $("comm-count-badge").textContent = `${state.commitments.length} بند`;
    $("comm-total-val").textContent = fmt(f.totalCommitments);
    $("comm-unpaid-val").textContent = fmt(f.unpaidCommitments);
    $("comm-inc-total-val").textContent = fmt(f.totalRecurringIncome);
    $("comm-inc-upcoming-val").textContent = fmt(f.upcomingRecurringIncome);

    const list = $("commitments-list");
    const visibleItems = state.commitments.filter((c) => {
      const k = c.kind || "expense";
      return currentCommFilter === "all" || k === currentCommFilter;
    });

    if (visibleItems.length === 0) {
      list.innerHTML = `<div class="empty-box">لا توجد بنود مسجلة هنا بعد.<br/>أضف <b>التزاماً شهرياً</b> (مثل الإيجار أو الفواتير) أو <b>دخلاً شهرياً ثابتاً</b> (مثل إيجار شقة تستلمه بتاريخ معين).</div>`;
      return;
    }

    const sorted = [...visibleItems].sort((a, b) => a.day - b.day);
    list.innerHTML = sorted.map((c) => {
      const isInc = c.kind === "income";
      const done = isInc ? (c.receivedMonths || []).includes(mk) : (c.paidMonths || []).includes(mk);
      const diff = c.day - today;

      let statusBadge = "";
      if (isInc) {
        if (done) statusBadge = `<span class="badge badge-brand">تم الاستلام</span>`;
        else if (diff === 0) statusBadge = `<span class="badge badge-brand">موعد الاستلام اليوم</span>`;
        else if (diff > 0) statusBadge = `<span class="badge badge-info">يُستلم بعد ${diff} يوم (يوم ${c.day})</span>`;
        else statusBadge = `<span class="badge badge-warn">تأخر ${Math.abs(diff)} يوم (يوم ${c.day})</span>`;
      } else {
        if (done) statusBadge = `<span class="badge badge-brand">تم السداد</span>`;
        else if (diff === 0) statusBadge = `<span class="badge badge-danger">مستحق اليوم</span>`;
        else if (diff > 0) statusBadge = `<span class="badge badge-info">بعد ${diff} يوم (يوم ${c.day})</span>`;
        else statusBadge = `<span class="badge badge-warn">متأخر ${Math.abs(diff)} يوم</span>`;
      }

      const kindTag = isInc
        ? `<span class="badge badge-brand" style="font-size:11px;">دخل شهري ثابت</span>`
        : `<span class="badge" style="background:var(--surface-2);color:var(--text-2);font-size:11px;">التزام شهري</span>`;

      const actionLabel = isInc
        ? (done ? "إلغاء الاستلام" : "تم الاستلام")
        : (done ? "إلغاء السداد" : "سددت");

      return `
        <div class="card" style="margin-bottom:10px;padding:15px;">
          <div class="row-between">
            <div style="display:flex;align-items:flex-start;gap:10px;">
              <div class="bank-badge-ico" style="${!isInc ? "background:var(--surface-2);color:var(--text);" : ""}">
                ${iconSvg(isInc ? "building" : "receipt", 19)}
              </div>
              <div>
                <div style="font-weight:700;font-size:15px;margin-bottom:4px;">${esc(c.title)}</div>
                <div style="display:flex;flex-wrap:wrap;gap:5px;">${kindTag}${statusBadge}</div>
              </div>
            </div>
            <div style="text-align:left;">
              <div class="num" style="font-weight:800;font-size:16px;color:${isInc ? "var(--brand)" : "var(--text)"};">
                ${isInc ? "+" : "-"}${fmt(c.amount)} <span style="font-size:11px;">ر.س</span>
              </div>
              <div style="display:flex;gap:6px;margin-top:8px;justify-content:flex-end;">
                <button class="btn-ghost" data-toggle-comm="${esc(c.id)}" style="padding:6px 10px;font-size:11px;">${actionLabel}</button>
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
        const isInc = c.kind === "income";

        if (isInc) {
          c.receivedMonths = c.receivedMonths || [];
          if (c.receivedMonths.includes(mk)) {
            // إلغاء الاستلام وعكس أثر الرصيد والعملية المسجلة
            c.receivedMonths = c.receivedMonths.filter((m) => m !== mk);
            const linkedIdx = state.transactions.findIndex((t) => t.recurringSourceId === c.id && t.recurringMonth === mk);
            if (linkedIdx !== -1) {
              applyBalanceEffect(state.transactions[linkedIdx], -1);
              state.transactions.splice(linkedIdx, 1);
            }
            showToast("تم إلغاء الاستلام وإعادة الرصيد");
          } else {
            // تأكيد استلام الدخل الشهري -> يزيد الرصيد والحد اليومي فوراً
            c.receivedMonths.push(mk);
            const found = findAccountById(c.depositAccountId);
            const tx = {
              id: uid(),
              type: "income",
              amount: Number(c.amount) || 0,
              merchant: c.title,
              bank: found ? found.bank.name : "دخل شهري ثابت",
              accountName: found ? found.acc.name : "",
              accountLast4: found ? found.acc.last4 : "",
              accountId: found ? found.acc.id : null,
              category: "salary_in",
              date: new Date().toISOString(),
              rawSms: "",
              needsReview: false,
              fingerprint: "",
              recurringSourceId: c.id,
              recurringMonth: mk
            };
            applyBalanceEffect(tx, 1);
            state.transactions.unshift(tx);
            showToast(`تم إضافة +${fmt(c.amount)} ر.س إلى رصيدك وحدّك اليومي`);
          }
        } else {
          c.paidMonths = c.paidMonths || [];
          c.paidMonths = c.paidMonths.includes(mk) ? c.paidMonths.filter((m) => m !== mk) : [...c.paidMonths, mk];
        }

        saveState();
        renderAll();
      };
    });

    list.querySelectorAll("[data-del-comm]").forEach((btn) => {
      btn.onclick = () => {
        state.commitments = state.commitments.filter((x) => x.id !== btn.dataset.delComm);
        saveState();
        renderAll();
        showToast("تم الحذف");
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
const hasGeminiKey = Boolean(state.geminiApiKey);
    $("set-gemini-key").value = state.geminiApiKey || "";
    $("set-gemini-model").value = state.geminiModel || "gemini-3.5-flash-lite";
    $("set-gemini-auto").checked = state.geminiAutoClassify !== false;
    $("gemini-status-badge").textContent = hasGeminiKey ? "مربوط ومفعّل" : "غير مربوط";
    $("gemini-status-badge").className = `badge ${hasGeminiKey ? "badge-brand" : ""}`;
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
      renderObExtraIncomes();
    }
  }

  function renderObExtraIncomes() {
    const list = $("ob-extra-incomes-list");
    if (!list) return;
    if (obTempExtraIncomes.length === 0) {
      list.innerHTML = "";
      return;
    }
    list.innerHTML = obTempExtraIncomes.map((item, idx) => `
      <div class="row-between" style="padding:8px 10px;background:var(--surface-2);border-radius:12px;margin-top:6px;font-size:12.5px;">
        <div><b>${esc(item.title)}</b> <span style="color:var(--text-2);">(يوم ${item.day})</span></div>
        <div style="display:flex;align-items:center;gap:8px;">
          <b class="num" style="color:var(--brand);">+${fmt(item.amount)}</b>
          <button type="button" data-rm-ob-extra="${idx}" style="color:var(--danger);font-weight:700;">✕</button>
        </div>
      </div>
    `).join("");
    list.querySelectorAll("[data-rm-ob-extra]").forEach((b) => {
      b.onclick = () => {
        obTempExtraIncomes.splice(Number(b.dataset.rmObExtra), 1);
        renderObExtraIncomes();
      };
    });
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

  function openCommitmentModal(defaultKind = "expense") {
    $("comm-title").value = "";
    $("comm-amount").value = "";
    $("comm-day").value = "1";

    const flat = getAllFlatAccounts();
    const sel = $("comm-deposit-acc");
    sel.innerHTML = `<option value="">إضافة للرصيد العام (تلقائي)</option>` +
      flat.map(({ bank, acc }) => `<option value="${esc(acc.id)}">${esc(bank.name)} — ${esc(acc.name)} ${acc.last4 ? "(*" + esc(acc.last4) + ")" : ""}</option>`).join("");

    setModalCommitmentKind(defaultKind);
    openModal("modal-commitment");
  }

  function setModalCommitmentKind(kind) {
    modalCommKind = kind;
    const isInc = kind === "income";
    $("seg-comm-expense").classList.toggle("active", !isInc);
    $("seg-comm-income").classList.toggle("active", isInc);
    $("comm-modal-title").textContent = isInc ? "إضافة دخل شهري ثابت / إضافي" : "إضافة التزام شهري";
    $("comm-title-label").textContent = isInc ? "مصدر الدخل الشهري" : "اسم الالتزام";
    $("comm-title").placeholder = isInc ? "مثال: إيجار الشقة، راتب إضافي، دخل ثابت" : "مثال: إنترنت ألياف، إيجار، اشتراك سلة، قسط";
    $("comm-amount-label").textContent = isInc ? "المبلغ الشهري المستلم (ر.س)" : "التكلفة الشهرية (ر.س)";
    $("comm-day-label").textContent = isInc ? "يوم الاستلام من الشهر (1-31)" : "يوم السداد من الشهر (1-31)";
    $("comm-deposit-acc-wrap").classList.toggle("hidden", !isInc);
  }

function openAddBankModal() {
    $("new-bank-name").value = "";
    $("new-bank-acc-name").value = "الحساب الجاري";
    $("new-bank-acc-last4").value = "";
    $("new-bank-card-last4").value = "";
    $("new-bank-acc-type").value = "checking";
    $("new-bank-acc-bal").value = "";
    const hasUnalloc = state.unallocatedBalance > 0;
    $("new-bank-deduct-wrap").classList.toggle("hidden", !hasUnalloc);
    if (hasUnalloc) {
      $("new-bank-deduct-unalloc").checked = true;
      $("new-bank-deduct-label").textContent = `خصم المبلغ من الرصيد غير الموزّع (${fmt(state.unallocatedBalance)} ر.س)`;
    }
    openModal("modal-add-bank");
  }

  function renderTempSubAccCards() {
    const box = $("sub-acc-cards-list");
    if (!box) return;
    if (tempSubAccCards.length === 0) {
      box.innerHTML = `<span style="font-size:12px;color:var(--text-2);">لا توجد بطاقات مربوطة بهذا الحساب بعد</span>`;
      return;
    }
    box.innerHTML = tempSubAccCards.map((c, idx) => `
      <span class="linked-card-chip num">
        ${iconSvg("card", 13)}
        <span>*${esc(c.last4)}</span>
        <button type="button" data-rm-temp-card="${idx}" style="border:none;background:none;color:var(--danger);font-weight:800;cursor:pointer;padding:0 2px;">✕</button>
      </span>
    `).join("");
    box.querySelectorAll("[data-rm-temp-card]").forEach((btn) => {
      btn.onclick = () => {
        tempSubAccCards.splice(Number(btn.dataset.rmTempCard), 1);
        renderTempSubAccCards();
      };
    });
  }

  function openSubAccountModal(bankId, accId = null) {
    const bank = state.banks.find((b) => b.id === bankId);
    if (!bank) return;
    const acc = accId ? (bank.accounts || []).find((a) => a.id === accId) : null;
    $("sub-bank-id").value = bank.id;
    $("sub-acc-id").value = acc ? acc.id : "";
    $("sub-acc-modal-title").textContent = acc ? `تعديل حساب في ${bank.name}` : `إضافة حساب جديد في ${bank.name}`;
    $("sub-acc-name").value = acc ? acc.name : "";
    $("sub-acc-type").value = acc ? (acc.accountType || "checking") : "checking";
    $("sub-acc-last4").value = acc ? acc.last4 : "";
    $("sub-acc-bal").value = acc ? acc.balance : "";
    $("sub-acc-limit").value = acc && acc.creditLimit ? acc.creditLimit : "";
    $("sub-acc-stmt-day").value = acc && acc.statementDay ? acc.statementDay : 7;
    $("sub-acc-due-day").value = acc && acc.dueDay ? acc.dueDay : 25;
    $("sub-acc-excluded").checked = Boolean(acc && acc.excluded);
    $("sub-acc-credit-wrap").classList.toggle("hidden", $("sub-acc-type").value !== "credit");
    $("sub-acc-new-card-last4").value = "";
    tempSubAccCards = acc && Array.isArray(acc.cards) ? acc.cards.map((c) => ({ ...c })) : [];
    renderTempSubAccCards();

    $("btn-delete-sub-acc").classList.toggle("hidden", !acc);

    const showDeduct = !acc && state.unallocatedBalance > 0;
    $("sub-acc-deduct-wrap").classList.toggle("hidden", !showDeduct);
    if (showDeduct) {
      $("sub-acc-deduct-unalloc").checked = true;
      $("sub-acc-deduct-label").textContent = `خصم المبلغ من الرصيد غير الموزّع (${fmt(state.unallocatedBalance)} ر.س)`;
    }
    openModal("modal-sub-account");
  }

  function openAccountDetailModal(bankId, accId, cycle = "current") {
    const bank = state.banks.find((b) => b.id === bankId);
    const acc = bank?.accounts?.find((a) => a.id === accId);
    if (!bank || !acc) return;

    activeDetailBankId = bankId;
    activeDetailAccId = accId;
    activeDetailCycle = cycle;

    $("acc-det-title").textContent = acc.name;
    $("acc-det-cycle-curr").classList.toggle("active", cycle === "current");
    $("acc-det-cycle-prev").classList.toggle("active", cycle === "previous");

    const now = new Date();
    const targetDate = cycle === "current"
      ? new Date(now.getFullYear(), now.getMonth(), 1)
      : new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const cycleKey = `${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, "0")}`;

    const scoped = state.transactions.filter((t) => {
      const d = new Date(t.date);
      const belongs = t.accountId === acc.id || t.fromAccountId === acc.id || t.toAccountId === acc.id;
      return belongs && d.getFullYear() === targetDate.getFullYear() && d.getMonth() === targetDate.getMonth();
    });

    const spent = scoped.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const incoming = scoped.filter((t) => t.type === "income" || t.type === "refund").reduce((s, t) => s + t.amount, 0);
    const internalOut = scoped.filter((t) => t.type === "transfer" && t.fromAccountId === acc.id).reduce((s, t) => s + t.amount, 0);
    const net = incoming - spent;

    const cardsPills = (acc.cards || []).map((c) =>
      `<span class="mask-pill num">بطاقة ••${esc(c.last4)}</span>`
    ).join("");

    let creditHtml = "";
    if (acc.accountType === "credit") {
      const stmtDay = Number(acc.statementDay) || 7;
      const dueDay = Number(acc.dueDay) || 25;
      const limit = Number(acc.creditLimit) || 0;
      const isPaid = (acc.paidCycles || []).includes(cycleKey);
      const billed = scoped.filter((t) => t.type === "expense" && new Date(t.date).getDate() <= stmtDay).reduce((s, t) => s + t.amount, 0);
      const unbilled = Math.max(0, spent - billed);
      const owed = isPaid ? 0 : Math.max(0, spent - incoming);
      const available = limit > 0 ? Math.max(0, limit - owed) : 0;
      const utilPct = limit > 0 ? Math.min(100, Math.round((owed / limit) * 100)) : 0;

      let dueDate = new Date(now.getFullYear(), now.getMonth(), dueDay);
      if (now.getDate() > dueDay) dueDate = new Date(now.getFullYear(), now.getMonth() + 1, dueDay);
      const daysToDue = Math.max(0, Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24)));
      const dueLabel = dueDate.toLocaleDateString("ar-SA", { day: "numeric", month: "long" });

      creditHtml = `
        <div class="card" style="margin-top:12px;padding:16px;">
          <div class="row-between" style="margin-bottom:8px;">
            <b style="font-size:14px;display:inline-flex;align-items:center;gap:6px;">${iconSvg("card", 16)} ائتمانية</b>
            <span class="badge ${isPaid ? "badge-brand" : "badge-warn"}">${isPaid ? "مسدّدة هالدورة" : "مستحقة"}</span>
          </div>
          <div style="font-size:12px;color:var(--text-2);">عليك للبطاقة</div>
          <div class="num" style="font-size:30px;font-weight:900;margin:2px 0 12px;">${formatRiyal(owed)} <span style="font-size:13px;font-weight:600;color:var(--text-2);">ريال</span></div>
          <div style="background:var(--surface-2);border-radius:14px;padding:10px 12px;font-size:12.5px;display:flex;flex-direction:column;gap:8px;">
            <div class="row-between"><span>مطلوب في هالكشف</span><b class="num">${formatRiyal(billed)} ريال</b></div>
            <div class="row-between"><span>بعد الكشف (للكشف الجاي)</span><b class="num">${formatRiyal(unbilled)} ريال</b></div>
          </div>
          ${limit > 0 ? `
            <div class="cat-mini-track" style="height:7px;margin-top:12px;">
              <div class="cat-mini-fill" style="width:${utilPct}%;background:var(--brand);"></div>
            </div>
            <div style="font-size:11.5px;color:var(--text-2);margin-bottom:10px;">المتاح <b class="num">${formatRiyal(available)}</b> من حدّ <b class="num">${formatRiyal(limit)}</b></div>
          ` : ""}
          <div style="background:var(--surface-2);border-radius:12px;padding:9px 12px;font-size:12px;color:var(--text-2);margin:10px 0;">
            السداد ${dueLabel} · بعد ${daysToDue} يوماً
          </div>
          <button type="button" class="btn-ghost" id="btn-acc-mark-paid" style="width:100%;justify-content:center;padding:11px;font-size:13px;">
            ${isPaid ? "إلغاء تسجيل السداد" : "سجّلت سداد"}
          </button>
        </div>
      `;
    }

    $("acc-det-body").innerHTML = `
      <div class="account-hero-card">
        <div class="row-between" style="align-items:flex-start;">
          <div>
            <div style="font-size:18px;font-weight:800;">${esc(bank.name)} · ${esc(acc.name)}</div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;">
              ${acc.last4 ? `<span class="mask-pill num">حساب ••${esc(acc.last4)}</span>` : ""}
              ${cardsPills}
            </div>
          </div>
          <span style="opacity:.85;">${iconSvg("card", 22)}</span>
        </div>

        <div style="text-align:center;margin:18px 0 6px;">
          <div style="font-size:12px;opacity:.75;">صرفت منها</div>
          <div class="num" style="font-size:40px;font-weight:900;line-height:1.1;">${formatRiyal(spent)} <span style="font-size:14px;font-weight:600;">ريال</span></div>
          <div style="font-size:12px;opacity:.72;margin-top:4px;">${scoped.length} عملية · الرصيد الحالي ${formatRiyal(acc.balance)} ريال</div>
        </div>

        <div class="account-hero-stats">
          <div><div style="font-size:11px;opacity:.75;">نزل فيها</div><b class="num">${formatRiyal(incoming)}</b></div>
          <div><div style="font-size:11px;opacity:.75;">لحساباتك</div><b class="num">${formatRiyal(internalOut)}</b></div>
          <div><div style="font-size:11px;opacity:.75;">نزل − خرج</div><b class="num">${net >= 0 ? "+" : ""}${formatRiyal(net)}</b></div>
        </div>
      </div>

      ${creditHtml}

      <div class="card" style="margin-top:12px;padding:14px;">
        <div class="row-between" style="margin-bottom:8px;">
          <b style="font-size:13.5px;">البطاقات المربوطة بهذا الحساب</b>
          <button type="button" class="btn-ghost" id="btn-acc-det-quick-link">+ ربط بطاقة</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${(acc.cards || []).length > 0
            ? (acc.cards || []).map((c) => `<span class="linked-card-chip num">${iconSvg("card", 13)} *${esc(c.last4)}</span>`).join("")
            : `<span style="font-size:12px;color:var(--text-2);">اربط رقم البطاقة (آخر 4 أرقام) ليُخصم ويُضاف تلقائياً من هذا الحساب</span>`}
        </div>
      </div>

      <div class="card row-between" style="margin-top:12px;padding:14px;">
        <div>
          <div style="font-weight:700;font-size:14px;display:inline-flex;align-items:center;gap:6px;">${iconSvg("eyeOff", 16)} ما تنحسب</div>
          <div style="font-size:11.5px;color:var(--text-2);margin-top:2px;">بطاقة عمل أو حساب منفصل؟ خلّ رسائلها برا حسابك اليومي</div>
        </div>
        <label class="ios-switch">
          <input type="checkbox" id="toggle-acc-det-excluded" ${acc.excluded ? "checked" : ""} />
          <span class="ios-slider"></span>
        </label>
      </div>
    `;

    $("toggle-acc-det-excluded").onchange = (e) => {
      acc.excluded = e.target.checked;
      saveState();
      renderAll();
      showToast(acc.excluded ? "تم استبعاد الحساب من الحسبة اليومية" : "تم إعادة الحساب للحسبة اليومية");
    };

    $("btn-acc-det-quick-link").onclick = () => {
      const raw = prompt("أدخل آخر 4 أرقام للبطاقة المراد ربطها بهذا الحساب:");
      if (!raw) return;
      const clean4 = toWesternDigits(raw).replace(/\D/g, "").slice(0, 4);
      if (clean4.length !== 4) return showToast("أدخل 4 أرقام صحيحة");
      linkCardToAccount(clean4, acc.id, "mada");
      saveState();
      renderAll();
      openAccountDetailModal(bankId, accId, cycle);
      showToast(`تم ربط البطاقة *${clean4} بالحساب`);
    };

    const paidBtn = $("btn-acc-mark-paid");
    if (paidBtn) {
      paidBtn.onclick = () => {
        acc.paidCycles = acc.paidCycles || [];
        if (acc.paidCycles.includes(cycleKey)) {
          acc.paidCycles = acc.paidCycles.filter((k) => k !== cycleKey);
        } else {
          acc.paidCycles.push(cycleKey);
        }
        saveState();
        renderAll();
        openAccountDetailModal(bankId, accId, cycle);
      };
    }

    openModal("modal-account-detail");
  }

  function openQuickAddModal() {
    $("qa-type").value = "expense";
    $("qa-amount").value = "";
    $("qa-merchant").value = "";
    $("qa-sms-text").value = "";
    populateCategorySelect($("qa-category"), "expense");
    const flat = getAllFlatAccounts();
    $("qa-account").innerHTML = `<option value="">الرصيد العام (تلقائي)</option>` +
      flat.map(({ bank, acc }) => `<option value="${esc(acc.id)}">${esc(bank.name)} — ${esc(acc.name)} ${acc.last4 ? "(*" + esc(acc.last4) + ")" : ""}</option>`).join("");
    $("seg-qa-manual").classList.add("active");
    $("seg-qa-sms").classList.remove("active");
    $("qa-manual-box").classList.remove("hidden");
    $("qa-sms-box").classList.add("hidden");
    $("qa-cat-wrap").classList.remove("hidden");
    openModal("modal-quick-add");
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
      (catType === "transfer" || catType === "refund") ? t.type === catType : (t.type === catType && t.category === catId)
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
      <div style="color:var(--text-2);margin-top:4px;font-size:12px;">
        ${esc(tx.bank)} ${tx.accountLast4 ? "• حساب *" + esc(tx.accountLast4) : ""} ${tx.cardLast4 ? "• بطاقة *" + esc(tx.cardLast4) : ""}
      </div>
      ${tx.rawSms ? `<div style="margin-top:8px;padding:8px;background:var(--surface-2);border-radius:10px;font-size:11px;color:var(--text-2);white-space:pre-line;">${esc(tx.rawSms)}</div>` : ""}
    `;

    $("cls-type").value = tx.type;
    const flat = getAllFlatAccounts();
    $("cls-account").innerHTML = `<option value="">بدون حساب محدد</option>` +
      flat.map(({ bank, acc }) => `<option value="${esc(acc.id)}">${esc(bank.name)} — ${esc(acc.name)} ${acc.last4 ? "(*" + esc(acc.last4) + ")" : ""}</option>`).join("");
    $("cls-account").value = tx.accountId || "";

    const linkWrap = $("cls-link-card-wrap");
    if (tx.cardLast4 && tx.type !== "transfer") {
      linkWrap.classList.remove("hidden");
      $("cls-link-card-label").textContent = `اربط البطاقة (*${tx.cardLast4}) بالحساب المختار تلقائياً لكل العمليات القادمة`;
      $("cls-link-card-check").checked = !findCardByLast4(tx.cardLast4);
    } else {
      linkWrap.classList.add("hidden");
      $("cls-link-card-check").checked = false;
    }

    const updateClsUI = () => {
      const t = $("cls-type").value;
      const hideCat = (t === "transfer" || t === "refund");
      $("cls-cat-wrap").classList.toggle("hidden", hideCat);
      if (!hideCat) {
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

    $("ob-add-extra-btn").onclick = () => {
      const title = $("ob-extra-title").value.trim();
      const amount = parseFloat(toWesternDigits($("ob-extra-amount").value));
      const day = Math.min(31, Math.max(1, parseInt($("ob-extra-day").value, 10) || 1));
      if (!title || !amount || amount <= 0) return showToast("أدخل اسم مصدر الدخل والمبلغ");
      obTempExtraIncomes.push({ id: uid(), kind: "income", title, amount, day, receivedMonths: [], depositAccountId: null });
      $("ob-extra-title").value = "";
      $("ob-extra-amount").value = "";
      $("ob-extra-day").value = "";
      renderObExtraIncomes();
    };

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
          // لو كتب دخل إضافي في الحقول ولم يضغط + نضيفه تلقائياً
          const pendingTitle = $("ob-extra-title").value.trim();
          const pendingAmt = parseFloat(toWesternDigits($("ob-extra-amount").value));
          const pendingDay = Math.min(31, Math.max(1, parseInt($("ob-extra-day").value, 10) || 1));
          if (pendingTitle && pendingAmt > 0) {
            obTempExtraIncomes.push({ id: uid(), kind: "income", title: pendingTitle, amount: pendingAmt, day: pendingDay, receivedMonths: [], depositAccountId: null });
          }
          if (obTempExtraIncomes.length > 0) {
            state.commitments.push(...obTempExtraIncomes);
          }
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
        if (state.onboarded) syncFromNetlifyInbox(true);
      };
    });

    // فلاتر العمليات والفئات والالتزامات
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

    $("comm-type-filters").querySelectorAll(".filter-pill").forEach((p) => {
      p.onclick = () => {
        currentCommFilter = p.dataset.commfilter;
        $("comm-type-filters").querySelectorAll(".filter-pill").forEach((x) => x.classList.toggle("active", x === p));
        renderCommitments();
      };
    });

    // الشريط العلوي
    $("btn-theme-toggle").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    };
    $("btn-sync-inbox").onclick = () => syncFromNetlifyInbox(false);
    $("btn-quick-lock").onclick = () => showLockScreen("unlock");
// فتح وطي قسم بنوكي وحساباتي في الرئيسية
    $("btn-toggle-banks").onclick = () => {
      banksExpanded = !banksExpanded;
      $("banks-expanded-panel").classList.toggle("hidden", !banksExpanded);
      $("banks-chevron").classList.toggle("open", banksExpanded);
      $("btn-toggle-banks").setAttribute("aria-expanded", String(banksExpanded));
    };

    // زر الاستعادة السريعة من أول شاشة عند مسح المتصفح
    $("ob-restore-btn").onclick = () => $("import-file-input").click();
    // إضافة بنك يدوي وحسابات فرعية متعددة
    $("btn-open-add-bank").onclick = openAddBankModal;
    $("quick-bank-picks").querySelectorAll("[data-pick-bank]").forEach((btn) => {
      btn.onclick = () => { $("new-bank-name").value = btn.dataset.pickBank; };
    });

$("btn-quick-banks").onclick = () => {
      banksExpanded = true;
      renderHome();
      $("home-banks-anchor")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    $("btn-fab-quick-add").onclick = openQuickAddModal;
    $("seg-qa-manual").onclick = () => {
      $("seg-qa-manual").classList.add("active");
      $("seg-qa-sms").classList.remove("active");
      $("qa-manual-box").classList.remove("hidden");
      $("qa-sms-box").classList.add("hidden");
    };
    $("seg-qa-sms").onclick = () => {
      $("seg-qa-sms").classList.add("active");
      $("seg-qa-manual").classList.remove("active");
      $("qa-sms-box").classList.remove("hidden");
      $("qa-manual-box").classList.add("hidden");
    };
    $("qa-type").onchange = () => {
      const t = $("qa-type").value;
      $("qa-cat-wrap").classList.toggle("hidden", t === "refund");
      if (t !== "refund") populateCategorySelect($("qa-category"), t);
    };
    $("btn-qa-save-manual").onclick = () => {
      const type = $("qa-type").value;
      const amount = +(parseFloat(toWesternDigits($("qa-amount").value)) || 0).toFixed(2);
      const merchant = $("qa-merchant").value.trim() || (type === "refund" ? "استرجاع عملية" : "عملية يدوية");
      if (amount <= 0) return showToast("أدخل مبلغاً صحيحاً");
      const accId = $("qa-account").value || null;
      const found = findAccountById(accId);
      const tx = {
        id: uid(),
        type,
        amount,
        foreignAmount: "",
        merchant,
        bank: found ? found.bank.name : "عملية يدوية",
        accountName: found ? found.acc.name : "",
        accountLast4: found ? found.acc.last4 : "",
        cardLast4: "",
        accountId: found ? found.acc.id : null,
        category: type === "refund" ? "refund" : $("qa-category").value,
        date: new Date().toISOString(),
        rawSms: "",
        needsReview: false,
        aiReviewed: true,
        fingerprint: ""
      };
      applyBalanceEffect(tx, 1);
      state.transactions.unshift(tx);
      saveState();
      closeModal("modal-quick-add");
      renderAll();
      showToast("تمت إضافة العملية بنجاح");
    };
    $("btn-qa-parse-sms").onclick = () => {
      const raw = $("qa-sms-text").value.trim();
      if (!raw) return showToast("الصق نص الرسالة البنكية أولاً");
      const added = ingestParsedSMS(raw, "", new Date().toISOString(), { affectBalance: true, notify: false });
      closeModal("modal-quick-add");
      renderAll();
      showToast(added ? `تم تحليل وإضافة العملية (${fmt(added.amount)} ر.س)` : "تم تجاهل الرسالة (مكررة أو غير مالية)");
    };

    $("acc-det-cycle-curr").onclick = () => openAccountDetailModal(activeDetailBankId, activeDetailAccId, "current");
    $("acc-det-cycle-prev").onclick = () => openAccountDetailModal(activeDetailBankId, activeDetailAccId, "previous");
    $("btn-acc-det-edit").onclick = () => {
      closeModal("modal-account-detail");
      openSubAccountModal(activeDetailBankId, activeDetailAccId);
    };

    $("sub-acc-type").onchange = () => {
      $("sub-acc-credit-wrap").classList.toggle("hidden", $("sub-acc-type").value !== "credit");
    };
    $("btn-sub-acc-add-card").onclick = () => {
      const raw4 = toWesternDigits($("sub-acc-new-card-last4").value).replace(/\D/g, "").slice(0, 4);
      if (raw4.length !== 4) return showToast("أدخل آخر 4 أرقام للبطاقة");
      if (!tempSubAccCards.some((c) => c.last4 === raw4)) {
        tempSubAccCards.push({ id: uid(), last4: raw4, network: $("sub-acc-new-card-net").value, name: `بطاقة *${raw4}` });
      }
      $("sub-acc-new-card-last4").value = "";
      renderTempSubAccCards();
    };

    $("btn-save-new-bank").onclick = () => {
      const bankName = $("new-bank-name").value.trim();
      if (!bankName) return showToast("أدخل اسم البنك");
      const accName = $("new-bank-acc-name").value.trim() || "الحساب الرئيسي";
      const last4 = toWesternDigits($("new-bank-acc-last4").value).replace(/\D/g, "").slice(0, 4);
      const card4 = toWesternDigits($("new-bank-card-last4").value).replace(/\D/g, "").slice(0, 4);
      const accountType = $("new-bank-acc-type").value || "checking";
      const bal = +(parseFloat(toWesternDigits($("new-bank-acc-bal").value)) || 0).toFixed(2);
      const deductUnalloc = $("new-bank-deduct-unalloc").checked;

      let bank = state.banks.find((b) => normalizeKey(b.name) === normalizeKey(bankName));
      if (!bank) {
        bank = { id: uid(), name: bankName, accounts: [] };
        state.banks.push(bank);
      }
      const newAccId = uid();
      bank.accounts.push({
        id: newAccId,
        name: accName,
        accountType,
        last4,
        balance: bal,
        smsBalance: null,
        smsBalanceAt: null,
        excluded: false,
        creditLimit: 0,
        statementDay: 7,
        dueDay: 25,
        paidCycles: [],
        cards: []
      });
      if (card4.length === 4) linkCardToAccount(card4, newAccId, "mada");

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
      const accountType = $("sub-acc-type").value || "checking";
      const last4 = toWesternDigits($("sub-acc-last4").value).replace(/\D/g, "").slice(0, 4);
      const bal = +(parseFloat(toWesternDigits($("sub-acc-bal").value)) || 0).toFixed(2);
      const excluded = $("sub-acc-excluded").checked;
      const creditLimit = +(parseFloat(toWesternDigits($("sub-acc-limit").value)) || 0).toFixed(2);
      const statementDay = Math.min(31, Math.max(1, parseInt($("sub-acc-stmt-day").value, 10) || 7));
      const dueDay = Math.min(31, Math.max(1, parseInt($("sub-acc-due-day").value, 10) || 25));

      let targetAccId = accId;
      if (accId) {
        const acc = (bank.accounts || []).find((a) => a.id === accId);
        if (acc) {
          acc.name = accName;
          acc.accountType = accountType;
          acc.last4 = last4;
          acc.balance = bal;
          acc.excluded = excluded;
          acc.creditLimit = creditLimit;
          acc.statementDay = statementDay;
          acc.dueDay = dueDay;
          acc.cards = [];
        }
      } else {
        targetAccId = uid();
        bank.accounts.push({
          id: targetAccId,
          name: accName,
          accountType,
          last4,
          balance: bal,
          smsBalance: null,
          smsBalanceAt: null,
          excluded,
          creditLimit,
          statementDay,
          dueDay,
          paidCycles: [],
          cards: []
        });
        if ($("sub-acc-deduct-unalloc").checked && state.unallocatedBalance > 0 && bal > 0) {
          const deducted = Math.min(state.unallocatedBalance, bal);
          state.unallocatedBalance = +(state.unallocatedBalance - deducted).toFixed(2);
        }
      }

      tempSubAccCards.forEach((c) => linkCardToAccount(c.last4, targetAccId, c.network || "mada"));

      saveState();
      closeModal("modal-sub-account");
      renderAll();
      showToast("تم حفظ بيانات الحساب والبطاقات");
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

    // الالتزامات الشهرية والدخل الشهري الثابت
    $("btn-open-comm-modal").onclick = () => openCommitmentModal("expense");
    $("btn-open-rec-income-modal").onclick = () => openCommitmentModal("income");
    $("btn-set-add-extra-income").onclick = () => openCommitmentModal("income");
    $("seg-comm-expense").onclick = () => setModalCommitmentKind("expense");
    $("seg-comm-income").onclick = () => setModalCommitmentKind("income");

    $("btn-save-commitment").onclick = () => {
      const title = $("comm-title").value.trim();
      const amount = parseFloat(toWesternDigits($("comm-amount").value));
      const day = Math.min(31, Math.max(1, parseInt($("comm-day").value, 10) || 1));
      if (!title || !amount || amount <= 0) {
        return showToast(modalCommKind === "income" ? "أكمل مصدر الدخل والمبلغ" : "أكمل اسم الالتزام والتكلفة");
      }

      const item = {
        id: uid(),
        kind: modalCommKind,
        title,
        amount,
        day,
        paidMonths: [],
        receivedMonths: [],
        depositAccountId: modalCommKind === "income" ? ($("comm-deposit-acc").value || null) : null
      };

      state.commitments.push(item);
      saveState();
      closeModal("modal-commitment");
      renderAll();
      showToast(modalCommKind === "income" ? "تمت إضافة الدخل الشهري الثابت" : "تمت إضافة الالتزام الشهري");
    };

    // تصنيف وتعليم التطبيق
    $("btn-save-classify").onclick = () => {
      const id = $("cls-tx-id").value;
      const type = $("cls-type").value;
      const cat = type === "transfer" ? "transfer" : (type === "refund" ? "refund" : $("cls-category").value);
      const accId = $("cls-account").value || null;
      const linkCard = Boolean($("cls-link-card-check").checked);
      learnAndClassify(id, type, cat, $("cls-remember").checked, accId, linkCard);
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

    // حفظ ملف الاستعادة التلقائية (مرة واحدة فقط)
    $("btn-save-recovery-file").onclick = async () => {
      await autoSyncEncryptedVault(true);
      const recoveryPkg = JSON.stringify({
        app: "Mizan",
        kind: "auto-recovery-key",
        v: 1,
        secretKey: state.secretKey,
        vaultKey: state.vaultKey,
        createdAt: new Date().toISOString()
      }, null, 2);
      const blob = new Blob([recoveryPkg], { type: "application/json" });
      const fileName = "mizan-recovery-key.mizan";
      try {
        if (navigator.canShare && navigator.canShare({ files: [new File([blob], fileName, { type: "application/json" })] })) {
          await navigator.share({ files: [new File([blob], fileName, { type: "application/json" })], title: "ملف استعادة ميزان التلقائي" });
        } else {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url; a.download = fileName; a.click();
          URL.revokeObjectURL(url);
        }
        showToast("تم حفظ ملف الاستعادة — بياناتك ستتحدث تلقائياً بعد كل عملية");
      } catch {}
    };
// أزرار الذكاء الاصطناعي (Gemini API المجاني)
    $("btn-ai-classify-pending").onclick = () => aiClassifyPendingTransactions(false);
    $("btn-ai-analyze-month").onclick = runAiFinancialReport;
    $("btn-ai-ask").onclick = () => {
      askMizanAi($("ai-ask-input").value);
    };
    $("ai-ask-input").onkeydown = (e) => {
      if (e.key === "Enter") askMizanAi($("ai-ask-input").value);
    };
    $("ai-quick-prompts").querySelectorAll("[data-ai-q]").forEach((btn) => {
      btn.onclick = () => {
        $("ai-ask-input").value = btn.dataset.aiQ;
        askMizanAi(btn.dataset.aiQ);
      };
    });
    $("btn-go-ai-settings").onclick = () => {
      document.querySelector('.tab-btn[data-tab="settings"]')?.click();
      setTimeout(() => $("set-gemini-key")?.focus(), 250);
    };

    $("btn-toggle-gemini-vis").onclick = () => {
      const inp = $("set-gemini-key");
      const isPass = inp.type === "password";
      inp.type = isPass ? "text" : "password";
      $("btn-toggle-gemini-vis").textContent = isPass ? "إخفاء" : "إظهار";
    };

    $("btn-save-gemini").onclick = async () => {
      const key = $("set-gemini-key").value.trim();
      const model = $("set-gemini-model").value;
      const auto = $("set-gemini-auto").checked;

      if (!key) {
        state.geminiApiKey = "";
        state.geminiModel = model;
        state.geminiAutoClassify = auto;
        saveState();
        renderAll();
        return showToast("تم إزالة مفتاح Gemini");
      }

      const btn = $("btn-save-gemini");
      btn.disabled = true;
      btn.textContent = "جاري اختبار المفتاح...";
      try {
        const { model: usedModel } = await callGeminiAPI("أجب بكلمة واحدة: جاهز", {
          jsonMode: false,
          modelOverride: model,
          apiKeyOverride: key
        });
        state.geminiApiKey = key;
        state.geminiModel = usedModel;
        state.geminiAutoClassify = auto;
        saveState();
        renderAll();
        showToast(`تم الربط بنجاح (${usedModel})`);
        if (auto) scheduleAiAutoClassify();
      } catch (err) {
        showToast(`المفتاح لم يعمل: ${err.message}`);
      } finally {
        btn.disabled = false;
        btn.textContent = "حفظ واختبار الاتصال";
      }
    };

    $("btn-clear-gemini").onclick = () => {
      state.geminiApiKey = "";
      state.lastAiReport = null;
      saveState();
      renderAll();
      showToast("تم حذف مفتاح Gemini");
    };
    // النسخ الاحتياطي المشفر والاستعادة الذكية
    $("btn-export-enc").onclick = () => {
      pendingBackupAction = "export";
      $("backup-modal-title").textContent = "تصدير نسخة كاملة مشفّرة (AES-256)";
      $("backup-modal-desc").textContent = "اختر كلمة مرور لتشفير ملفك. احفظه في Google Drive أو iCloud Drive، ولا أحد يستطيع قراءته بدونها.";
      $("backup-password").value = "";
      openModal("modal-backup");
    };

    $("btn-import-enc").onclick = () => $("import-file-input").click();
    $("import-file-input").onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const rawText = String(reader.result || "");
        try {
          const parsed = JSON.parse(rawText);
          // استعادة فورية من ملف الاستعادة التلقائية بدون كلمة مرور
          if (parsed && parsed.app === "Mizan" && parsed.kind === "auto-recovery-key" && parsed.secretKey && parsed.vaultKey) {
            showToast("جاري استرجاع وفك تشفير أحدث نسخة لك...");
            const res = await fetch("/.netlify/functions/sms-inbox?vault=1", {
              method: "GET",
              headers: { "x-mizan-key": parsed.secretKey }
            });
            const data = await res.json();
            if (!data.ok || !data.vault) {
              return showToast("لا توجد نسخة تلقائية محفوظة لهذا الملف بعد");
            }
            const restored = await decryptWithVaultKey(data.vault, parsed.vaultKey);
            state = { ...defaultState(), ...restored, secretKey: parsed.secretKey, vaultKey: parsed.vaultKey, onboarded: true };
            saveState();
            renderAll();
            showToast("تم استرجاع جميع بياناتك حتى آخر عملية بنجاح");
            return;
          }
        } catch {}

        // نسخة كاملة محمية بكلمة مرور
        pendingImportFileText = rawText;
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
      idbSaveState("");
      state = defaultState();
      obStep = 1;
      obTempExtraIncomes = [];
      renderAll();
      showToast("تمت إعادة ضبط التطبيق");
    };

const triggerAutoSync = () => {
      if (state.onboarded && document.visibilityState !== "hidden") {
        syncFromNetlifyInbox(true);
        syncPushSubscriptionSilently();
      }
    };

    window.addEventListener("hashchange", checkLocalHashIngest);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") triggerAutoSync();
    });
    window.addEventListener("focus", triggerAutoSync);
    window.addEventListener("pageshow", triggerAutoSync);
    window.addEventListener("online", triggerAutoSync);
  }

  // ---------------- الإقلاع ----------------
  async function init() {
    // طلب تخزين دائم من النظام + استرجاع تلقائي من IndexedDB لو فرغ localStorage
    try { navigator.storage?.persist?.(); } catch {}
    if (!localStorage.getItem(CONFIG.STORAGE_KEY)) {
      const idbRaw = await idbLoadState();
      if (idbRaw) {
        localStorage.setItem(CONFIG.STORAGE_KEY, idbRaw);
        state = loadState();
      }
    }

    buildAppleTouchIcon();
    applyTheme();
    bindEvents();

if ("serviceWorker" in navigator) {
      try {
        swReg = await navigator.serviceWorker.register("/sw.js");
        navigator.serviceWorker.addEventListener("message", (ev) => {
          if (ev.data && ev.data.type === "MIZAN_SYNC_NOW") syncFromNetlifyInbox(true);
        });
        syncPushSubscriptionSilently();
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