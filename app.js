(() => {
  "use strict";

  // ضع هنا رابط iCloud للاختصار بعد إنشائه مرة واحدة على آيفونك ليتمكن أي مستخدم من إضافته بضغطة زر
  const CONFIG = {
    SHORTCUT_ICLOUD_URL: "",
    STORAGE_KEY: "mizan_state_v1"
  };

  const EXPENSE_CATEGORIES = [
    { id: "restaurants", label: "مطاعم", icon: "", keywords: ["مطعم", "شاورما", "برجر", "بيك", "البيك", "ماك", "هرفي", "كنتاكي", "بيتزا", "مندي", "مضغوط", "بخاري", "كودو", "هنجرستيشن", "جاهز", "كيتا", "تويو", "hungerstation", "jahez", "keeta", "mcdonald", "kfc", "burger", "pizza", "restaurant", "shawarma", "albaik"] },
    { id: "coffee", label: "كوفي ومشروبات", icon: "", keywords: ["كوفي", "قهوة", "مقهى", "ستاربكس", "هاف مليون", "بارنز", "عنوان القهوة", "دانكن", "تيم هورتنز", "كافيه", "v60", "coffee", "cafe", "starbucks", "half million", "barns", "dunkin", "espresso", "roastery"] },
    { id: "groceries", label: "بقالة ومقاضي", icon: "", keywords: ["تموينات", "بقالة", "سوبرماركت", "بنده", "العثيم", "الدانوب", "التميمي", "كارفور", "لولو", "بن داود", "ميد", "panda", "othaim", "danube", "tamimi", "carrefour", "lulu", "market", "supermarket"] },
    { id: "fuel", label: "بنزين وسيارة", icon: "", keywords: ["محطة", "وقود", "بنزين", "الدريس", "ساسكو", "بترومين", "أرامكو", "مغسلة", "قطع غيار", "صيانة", "أومكو", "aldrees", "sasco", "petromin", "fuel", "station", "oil", "auto"] },
    { id: "charity", label: "صدقة وإحسان", icon: "", keywords: ["صدقة", "إحسان", "احسان", "جمعية", "تبرع", "وقف", "فرجت", "ehsan", "charity", "donation"] },
    { id: "bills", label: "فواتير واشتراكات", icon: "", keywords: ["كهرباء", "مياه", "اتصالات", "موبايلي", "زين", "سداد", "أبل", "نتفلكس", "سلة", "stc", "mobily", "zain", "apple.com", "netflix", "sadad", "electricity", "water", "google", "openai"] },
    { id: "shopping", label: "تسوق", icon: "", keywords: ["أمازون", "نون", "شي ان", "جرير", "اكسترا", "ايكيا", "سنتربوينت", "amazon", "noon", "shein", "jarir", "extra", "ikea", "store", "mall"] },
    { id: "health", label: "صحة وصيدلية", icon: "", keywords: ["صيدلية", "النهدي", "الدواء", "مستشفى", "عيادة", "مختبر", "nahdi", "aldawaa", "pharmacy", "clinic", "hospital"] },
    { id: "transport", label: "مواصلات وسفر", icon: "", keywords: ["أوبر", "كريم", "بولت", "طيران", "الخطوط", "فلاي", "أديل", "ناس", "فندق", "uber", "careem", "bolt", "flyadeal", "flynas", "saudia", "airbnb", "hotel"] },
    { id: "other_exp", label: "غير مصنف", icon: "", keywords: [] }
  ];

  const INCOME_CATEGORIES = [
    { id: "salla_profit", label: "أرباح متجر / سلة", icon: "", keywords: ["سلة", "salla", "مفاتيحي", "mfatihy", "تسوية", "مبيعات", "متجر", "paytabs", "moyasar", "tap"] },
    { id: "client_payment", label: "مبلغ مستحق من عميل", icon: "", keywords: ["عميل", "فاتورة", "مشروع", "تصميم", "برمجة", "عمل حر", "freelance", "client"] },
    { id: "salary_in", label: "راتب شهري", icon: "", keywords: ["راتب", "salary", "payroll"] },
    { id: "other_inc", label: "دخل آخر", icon: "", keywords: [] }
  ];

  const BANKS_LIST = [
    { name: "الراجحي أعمال", patterns: ["الراجحي أعمال", "الراجحي اعمال", "alrajhi business"] },
    { name: "مصرف الراجحي", patterns: ["الراجحي", "alrajhi", "rajhi"] },
    { name: "البنك الأهلي SNB", patterns: ["الأهلي", "الاهلي", "snb", "alahli", "ncb"] },
    { name: "مصرف الإنماء", patterns: ["الإنماء", "الانماء", "alinma"] },
    { name: "بنك الرياض", patterns: ["الرياض", "riyadbank", "riyad"] },
    { name: "بنك البلاد", patterns: ["البلاد", "albilad"] },
    { name: "البنك الأول SAB", patterns: ["الأول", "الاول", "ساب", "sab", "sabb"] },
    { name: "STC Pay", patterns: ["stcpay", "stc pay", "stc bank"] },
    { name: "Urpay", patterns: ["urpay", "يورباي"] },
    { name: "برق Barq", patterns: ["barq", "برق"] },
    { name: "D360", patterns: ["d360"] }
  ];

  const TRANSFER_CUES = [
    "بين حساباتك", "تحويل داخلي", "لحسابك", "من حسابك إلى حسابك",
    "شحن محفظة", "تغذية المحفظة", "internal transfer", "own account", "between your accounts"
  ];

  // الحالة الأساسية (تبدأ نظيفة 100% بدون أي بيانات وهمية)
  function defaultState() {
    return {
      onboarded: false,
      theme: window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
      mode: "freelance", // freelance | salary
      salaryAmount: 0,
      salaryDay: 27,
      secretKey: generateSecretKey(),
      pinHash: null,
      accounts: [],       // { id, name, last4, balance }
      transactions: [],   // { id, type, amount, merchant, bank, accountLast4, accountId, toAccountId, category, date, rawSms, needsReview, fingerprint }
      commitments: [],    // { id, title, amount, day, paidMonths: ["2026-12"] }
      learnedRules: {}    // normalizedKey -> { label, type, category }
    };
  }

  let state = loadState();
  let currentTab = "home";
  let currentTxFilter = "all";
  let obStep = 1;
  let obTempAccounts = [];
  let pinBuffer = "";
  let pinMode = "unlock"; // unlock | set
  let pendingBackupAction = null; // export | import
  let pendingImportFileText = "";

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
      const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(state));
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
    return d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate();
  }

  function isSameMonth(d1, d2) {
    return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth();
  }

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2800);
  }

  function getCategoryInfo(type, catId) {
    if (type === "transfer") return { id: "transfer", label: "تحويل بين حساباتي", icon: "" };
    const list = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    return list.find((c) => c.id === catId) || list[list.length - 1];
  }

  async function sha256Hex(text) {
    const enc = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest("SHA-256", enc);
    return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  // توليد أيقونة PNG عالية الدقة لآيفون تلقائياً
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
      ctx.lineWidth = 30;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(126, 336);
      ctx.lineTo(212, 244);
      ctx.lineTo(278, 292);
      ctx.lineTo(384, 174);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(314, 174);
      ctx.lineTo(384, 174);
      ctx.lineTo(384, 244);
      ctx.stroke();
      $("apple-icon-link").href = c.toDataURL("image/png");
    } catch {}
  }

  // ---------------- الثيم ----------------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    $("meta-theme-color").setAttribute("content", state.theme === "dark" ? "#050B08" : "#F3F7F4");
    const btn = $("btn-theme-toggle");
    if (btn) btn.textContent = state.theme === "dark" ? "" : "";
  }

  // ---------------- محلل رسائل البنوك الذكي ----------------
  function parseSMS(rawText, sender = "", fallbackTimestamp = null) {
    const clean = toWesternDigits(String(rawText || "")).trim();
    const lower = clean.toLowerCase();
    const senderLower = toWesternDigits(sender).toLowerCase();

    // 1) التعرف على البنك
    let bank = sender.trim() || "بنك غير محدد";
    for (const b of BANKS_LIST) {
      if (b.patterns.some((p) => lower.includes(p) || senderLower.includes(p))) {
        bank = b.name;
        break;
      }
    }

    // 2) استخراج المبلغ بدقة
    let amount = 0;
    const amountPatterns = [
      /(?:مبلغ|بمبلغ|قيمة|amount|sar|sr)\s*[:\-]?\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i,
      /([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)\s*(?:sar|ريال|ر\.س|sr)/i,
      /(?:شراء|خصم|إيداع|ايداع|حوالة|سحب|دفع|purchase|debit|credit)\D{0,18}([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/i
    ];
    for (const rgx of amountPatterns) {
      const m = clean.match(rgx);
      if (m && m[1]) {
        amount = parseFloat(m[1].replace(/,/g, ""));
        if (amount > 0) break;
      }
    }

    // 3) استخراج آخر 4 أرقام للحساب أو البطاقة
    let accountLast4 = "";
    const accMatch = clean.match(/(?:حساب|بطاقة|مدى|فيزا|ماستر|card|acc|account|ending|\*)\s*(?:رقم|تنتهي\s*بـ?)?\s*[*#xX\-]*(\d{4})\b/i);
    if (accMatch) accountLast4 = accMatch[1];

    // 4) استخراج التاريخ والوقت الفعلي من الرسالة أو وقت الاستلام
    let txDate = fallbackTimestamp ? new Date(fallbackTimestamp) : new Date();
    if (isNaN(txDate.getTime())) txDate = new Date();
    const timeMatch = clean.match(/\b(\d{1,2}):(\d{2})(?:\s*(am|pm|ص|م))?\b/i);
    if (timeMatch) {
      let hh = parseInt(timeMatch[1], 10);
      const mm = parseInt(timeMatch[2], 10);
      const mer = (timeMatch[3] || "").toLowerCase();
      if ((mer === "pm" || mer === "م") && hh < 12) hh += 12;
      if ((mer === "am" || mer === "ص") && hh === 12) hh = 0;
      if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
        txDate.setHours(hh, mm, 0, 0);
      }
    }

    // 5) استخراج اسم المحل أو المرسل
    let merchant = "";
    const merchPatterns = [
      /(?:لدى|لـ|متجر|التاجر|merchant|at|pos)\s*[:\-]?\s*([^\n،,;|]{2,42})/i,
      /(?:من|from)\s*[:\-]?\s*([^\n،,;|]{2,42})/i,
      /(?:إلى|الى|to)\s*[:\-]?\s*([^\n،,;|]{2,42})/i
    ];
    for (const rgx of merchPatterns) {
      const m = clean.match(rgx);
      if (m && m[1]) {
        const candidate = m[1]
          .replace(/\b(?:في|بتاريخ|الساعة|بطاقة|حساب|مبلغ|عبر|on|at|date|using|card)\b.*$/i, "")
          .replace(/[\*\d]{4,}/g, "")
          .trim();
        if (candidate.length >= 2) {
          merchant = candidate;
          break;
        }
      }
    }
    if (!merchant) merchant = bank;

    // 6) تحديد نوع العملية الأساسي (تحويل داخلي / دخل / مصروف)
    const isIncomeCue = /(?:حوالة واردة|إيداع|ايداع|تم إضافة|تم اضافة|استلام|وارد|credit|deposited|received|incoming|refund|استرداد)/i.test(lower);
    const isExpenseCue = /(?:شراء|خصم|سحب|دفع|سداد|حوالة صادرة|نقاط البيع|مدى|apple pay|purchase|debit|spent|paid|pos|withdrawal)/i.test(lower);

    let type = "expense";
    if (isIncomeCue && !isExpenseCue) type = "income";
    if (isExpenseCue && !isIncomeCue) type = "expense";

    // كشف التحويل بين حساباتي تلقائياً
    const isExplicitInternal = TRANSFER_CUES.some((cue) => lower.includes(cue));
    const matchesTwoOwnAccounts = state.accounts.filter((a) => a.last4 && clean.includes(a.last4)).length >= 2;
    const isTransfer = isExplicitInternal || matchesTwoOwnAccounts;
    if (isTransfer) type = "transfer";

    // 7) فحص ذاكرة التعلّم الذاتي أولاً (أعلى أولوية!)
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
      // مطابقة كلمات الدخل المعروفة
      let foundCat = null;
      for (const cat of INCOME_CATEGORIES) {
        if (cat.keywords.some((kw) => lower.includes(kw))) {
          foundCat = cat.id;
          break;
        }
      }
      if (foundCat) {
        category = foundCat;
      } else {
        // حوالة واردة غير معروفة المصدر -> نطلب تحديد نوعها لمرة واحدة (أرباح سلة / عميل / تحويل بين حساباتي)
        category = "other_inc";
        needsReview = true;
      }
    } else if (type === "expense") {
      let foundCat = null;
      for (const cat of EXPENSE_CATEGORIES) {
        if (cat.keywords.some((kw) => lower.includes(kw) || normMerch.includes(kw))) {
          foundCat = cat.id;
          break;
        }
      }
      if (foundCat) {
        category = foundCat;
      } else {
        // محل غير معروف مثل foodSS -> يُسجّل غير مصنف ويطلب تحديده لمرة واحدة فقط
        category = "other_exp";
        needsReview = true;
      }
    }

    // ربط الحساب البنكي تلقائياً
    let matchedAccount = state.accounts.find((a) => a.last4 && accountLast4 && a.last4 === accountLast4);
    if (!matchedAccount) {
      matchedAccount = state.accounts.find((a) => normalizeKey(a.name).includes(normalizeKey(bank)) || normalizeKey(bank).includes(normalizeKey(a.name)));
    }
    if (!matchedAccount && state.accounts.length > 0) {
      matchedAccount = state.accounts[0];
    }

    // كشف التحويل الداخلي الذكي: لو فيه عملية معاكسة بنفس المبلغ بالضبط خلال 15 دقيقة في حساب آخر
    if (type !== "transfer" && amount > 0) {
      const oppType = type === "income" ? "expense" : "income";
      const twin = state.transactions.find((t) =>
        t.type === oppType &&
        Math.abs(t.amount - amount) < 0.01 &&
        Math.abs(new Date(t.date).getTime() - txDate.getTime()) <= 15 * 60 * 1000 &&
        (!t.accountId || !matchedAccount || t.accountId !== matchedAccount.id)
      );
      if (twin) {
        // تحويل العملية السابقة وهذه العملية لتحويل داخلي
        revertTransactionBalance(twin);
        twin.type = "transfer";
        twin.category = "transfer";
        twin.needsReview = false;
        type = "transfer";
        category = "transfer";
        needsReview = false;
      }
    }

    const fingerprint = `${normalizeKey(clean).slice(0, 80)}|${Math.floor(txDate.getTime() / 60000)}`;

    return {
      id: uid(),
      type,
      amount,
      merchant,
      bank,
      accountLast4,
      accountId: matchedAccount ? matchedAccount.id : null,
      toAccountId: null,
      category,
      date: txDate.toISOString(),
      rawSms: rawText,
      needsReview,
      fingerprint
    };
  }

  // تطبيق أثر العملية على رصيد الحساب البنكي
  function applyTransactionBalance(tx) {
    if (tx.type === "transfer") {
      if (tx.accountId && tx.toAccountId && tx.accountId !== tx.toAccountId) {
        const fromAcc = state.accounts.find((a) => a.id === tx.accountId);
        const toAcc = state.accounts.find((a) => a.id === tx.toAccountId);
        if (fromAcc) fromAcc.balance = +(fromAcc.balance - tx.amount).toFixed(2);
        if (toAcc) toAcc.balance = +(toAcc.balance + tx.amount).toFixed(2);
      }
      return;
    }
    const acc = state.accounts.find((a) => a.id === tx.accountId);
    if (!acc) return;
    if (tx.type === "income") acc.balance = +(acc.balance + tx.amount).toFixed(2);
    if (tx.type === "expense") acc.balance = +(acc.balance - tx.amount).toFixed(2);
  }

  function revertTransactionBalance(tx) {
    if (tx.type === "transfer") {
      if (tx.accountId && tx.toAccountId && tx.accountId !== tx.toAccountId) {
        const fromAcc = state.accounts.find((a) => a.id === tx.accountId);
        const toAcc = state.accounts.find((a) => a.id === tx.toAccountId);
        if (fromAcc) fromAcc.balance = +(fromAcc.balance + tx.amount).toFixed(2);
        if (toAcc) toAcc.balance = +(toAcc.balance - tx.amount).toFixed(2);
      }
      return;
    }
    const acc = state.accounts.find((a) => a.id === tx.accountId);
    if (!acc) return;
    if (tx.type === "income") acc.balance = +(acc.balance - tx.amount).toFixed(2);
    if (tx.type === "expense") acc.balance = +(acc.balance + tx.amount).toFixed(2);
  }

  function addTransaction(tx) {
    if (tx.fingerprint && state.transactions.some((t) => t.fingerprint === tx.fingerprint)) {
      return false; // منع التكرار
    }
    applyTransactionBalance(tx);
    state.transactions.unshift(tx);
    state.transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    saveState();
    return true;
  }

  // تعليم التطبيق وتطبيق القاعدة على كل العمليات المشابهة
  function learnAndClassify(txId, newType, newCategory, remember) {
    const tx = state.transactions.find((t) => t.id === txId);
    if (!tx) return;

    revertTransactionBalance(tx);
    tx.type = newType;
    tx.category = newType === "transfer" ? "transfer" : newCategory;
    tx.needsReview = false;
    applyTransactionBalance(tx);

    if (remember && tx.merchant) {
      const key = normalizeKey(tx.merchant);
      if (key.length >= 2) {
        state.learnedRules[key] = {
          label: tx.merchant,
          type: tx.type,
          category: tx.category
        };
        // تحديث باقي العمليات السابقة من نفس الجهة التي كانت تحتاج مراجعة
        state.transactions.forEach((other) => {
          if (other.id !== tx.id && other.needsReview && normalizeKey(other.merchant) === key) {
            revertTransactionBalance(other);
            other.type = tx.type;
            other.category = tx.category;
            other.needsReview = false;
            applyTransactionBalance(other);
          }
        });
      }
    }

    saveState();
    renderAll();
    showToast(remember ? " تم التصنيف وحفظه تلقائياً للمرات القادمة" : " تم تحديث العملية");
  }

  // ---------------- الحسابات المالية والحد اليومي ----------------
  function computeFinancials() {
    const now = new Date();
    const mk = currentMonthKey();

    const totalBalance = state.accounts.reduce((s, a) => s + (Number(a.balance) || 0), 0);

    // الالتزامات الشهرية
    const totalCommitments = state.commitments.reduce((s, c) => s + (Number(c.amount) || 0), 0);
    const unpaidCommitments = state.commitments
      .filter((c) => !(c.paidMonths || []).includes(mk))
      .reduce((s, c) => s + (Number(c.amount) || 0), 0);

    // الأيام المتبقية حتى الشهر الجديد أو موعد الراتب
    let daysLeft = 1;
    let nextCycleLabel = "بداية الشهر الجديد";
    if (state.mode === "salary") {
      const payDay = Math.min(30, Math.max(1, Number(state.salaryDay) || 27));
      let target = new Date(now.getFullYear(), now.getMonth(), payDay);
      if (now.getDate() >= payDay) {
        target = new Date(now.getFullYear(), now.getMonth() + 1, payDay);
      }
      daysLeft = Math.max(1, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
      nextCycleLabel = `موعد الراتب (يوم ${payDay})`;
    } else {
      const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      daysLeft = Math.max(1, lastDayOfMonth - now.getDate() + 1);
      nextCycleLabel = "الشهر الجديد";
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
    // الحد اليومي عند بداية اليوم = (المتاح للصرف + مصروف اليوم) ÷ الأيام المتبقية
    const dailyLimit = (spendablePool + spentToday) / daysLeft;
    const remainingToday = dailyLimit - spentToday;

    // متوسط الصرف اليومي الفعلي هذا الشهر لحساب "المبلغ كم يوصلك للشهر الجديد"
    const dayOfMonth = Math.max(1, now.getDate());
    const activeDays = Math.min(dayOfMonth, Math.max(1, new Set(
      state.transactions
        .filter((t) => t.type === "expense" && isSameMonth(new Date(t.date), now))
        .map((t) => new Date(t.date).getDate())
    ).size || dayOfMonth));

    const avgDailySpend = monthExpense > 0 ? (monthExpense / dayOfMonth) : 0;
    const projectedBalanceAtNextMonth = spendablePool - avgDailySpend * Math.max(0, daysLeft - 1);
    const runwayDays = avgDailySpend > 0 ? Math.floor(spendablePool / avgDailySpend) : Infinity;

    return {
      totalBalance,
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
      runwayDays,
      activeDays
    };
  }

  // ---------------- مزامنة رسائل الآيفون (صامت عبر Netlify أو محلي عبر Hash) ----------------
  function checkLocalHashIngest() {
    const hash = window.location.hash || "";
    if (!hash.startsWith("#ingest=")) return;
    try {
      const encoded = hash.slice("#ingest=".length);
      const decoded = decodeURIComponent(encoded);
      let text = decoded;
      let sender = "";
      let time = null;
      if (decoded.trim().startsWith("{")) {
        const obj = JSON.parse(decoded);
        text = obj.text || obj.message || "";
        sender = obj.sender || "";
        time = obj.timestamp || null;
      }
      if (text) {
        const tx = parseSMS(text, sender, time);
        if (tx.amount > 0 && addTransaction(tx)) {
          showToast(` تم التقاط عملية بقيمة ${fmt(tx.amount)} ر.س`);
          renderAll();
        }
      }
    } catch (e) {
      console.error("Local ingest error:", e);
    } finally {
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
        if (!silent) showToast("المزامنة السحابية تعمل بعد الرفع على Netlify");
        return;
      }
      const data = await res.json();
      if (data.ok && Array.isArray(data.items) && data.items.length > 0) {
        let added = 0;
        data.items.forEach((item) => {
          const tx = parseSMS(item.text, item.sender || "", item.timestamp || item.receivedAt);
          if (tx.amount > 0 && addTransaction(tx)) added++;
        });
        renderAll();
        if (added > 0) showToast(` تم استلام وتحليل ${added} رسالة بنكية جديدة`);
      } else if (!silent) {
        showToast("لا توجد رسائل بنكية جديدة حالياً");
      }
    } catch {
      if (!silent) showToast("تعمل المزامنة التلقائية عند النشر على Netlify");
    } finally {
      if (btn) btn.classList.remove("spin");
    }
  }

  // ---------------- التشفير Zero-Knowledge (AES-256-GCM) ----------------
  async function deriveAesKey(password, salt) {
    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(password),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptBackup(dataObj, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(password, salt);
    const plainBytes = new TextEncoder().encode(JSON.stringify(dataObj));
    const cipherBuf = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plainBytes);
    const toB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
    return JSON.stringify({
      app: "Mizan",
      alg: "AES-256-GCM",
      v: 1,
      salt: toB64(salt),
      iv: toB64(iv),
      data: toB64(cipherBuf),
      exportedAt: new Date().toISOString()
    });
  }

  async function decryptBackup(rawJson, password) {
    const pkg = JSON.parse(rawJson);
    if (!pkg || pkg.app !== "Mizan" || !pkg.data) throw new Error("ملف غير صالح");
    const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
    const key = await deriveAesKey(password, fromB64(pkg.salt));
    const plainBuf = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: fromB64(pkg.iv) },
      key,
      fromB64(pkg.data)
    );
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
      ? "أعمال حرة • بياناتك محلية ومشفّرة"
      : `نظام الراتب (يوم ${state.salaryDay}) • خاص ومشفّر`;

    renderHome();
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

    // بانر: كم يوصلك للشهر الجديد
    const banner = $("runway-banner");
    if (f.totalBalance <= 0) {
      banner.innerHTML = `<span> أضف رصيد حساباتك ليحسب التطبيق وصولك لـ ${esc(f.nextCycleLabel)}</span>`;
    } else if (f.avgDailySpend === 0) {
      banner.innerHTML = `<span> رصيدك المتاح بعد الالتزامات <b class="num">${fmt(f.spendablePool)}</b> ر.س</span><span class="badge badge-brand">آمن 100%</span>`;
    } else if (f.projectedBalanceAtNextMonth >= 0) {
      banner.innerHTML = `<span> بمعدلك الحالي تصل لـ ${esc(f.nextCycleLabel)} بفائض <b class="num">${fmt(f.projectedBalanceAtNextMonth)}</b> ر.س</span><span class="badge badge-brand">ممتاز</span>`;
    } else {
      banner.innerHTML = `<span> بمعدلك الحالي المبلغ يكفيك <b>${f.runwayDays} يوم</b> فقط (متبقي ${f.daysLeft} يوم)</span><span class="badge badge-danger">انتبه</span>`;
    }

    // الحسابات البنكية
    $("commitments-reserved-hint").textContent = f.unpaidCommitments > 0
      ? `محجوز للالتزامات: ${fmt(f.unpaidCommitments)} ر.س`
      : "";

    const strip = $("accounts-strip");
    strip.innerHTML = state.accounts.map((a) => `
      <button class="account-chip" data-edit-acc="${esc(a.id)}">
        <div style="font-size:12px;color:var(--text-2);display:flex;justify-content:space-between;">
          <span>${esc(a.name)}</span>
          <span class="num">${a.last4 ? "*" + esc(a.last4) : ""}</span>
        </div>
        <div style="font-size:17px;font-weight:800;margin-top:8px;" class="num">${fmt(a.balance)} <span style="font-size:11px;font-weight:500;">ر.س</span></div>
      </button>
    `).join("") + `
      <button class="account-chip add-chip" id="btn-strip-add-acc">
        <span style="font-size:22px;">+</span>
        <span>إضافة بنك</span>
      </button>
    `;
    $("btn-strip-add-acc").onclick = () => openAccountModal();
    strip.querySelectorAll("[data-edit-acc]").forEach((btn) => {
      btn.onclick = () => openAccountModal(btn.dataset.editAcc);
    });

    // بطاقة التعلّم الذكي (عمليات تحتاج تصنيفك لمرة واحدة)
    const pending = state.transactions.filter((t) => t.needsReview);
    const pendingSec = $("pending-review-section");
    if (pending.length === 0) {
      pendingSec.classList.add("hidden");
    } else {
      pendingSec.classList.remove("hidden");
      $("pending-count").textContent = pending.length;
      $("pending-review-list").innerHTML = pending.slice(0, 4).map((t) => {
        const isInc = t.type === "income";
        const quickOpts = isInc
          ? [
              { label: " أرباح سلة", type: "income", cat: "salla_profit" },
              { label: " مبلغ عميل", type: "income", cat: "client_payment" },
              { label: " تحويل بين حساباتي", type: "transfer", cat: "transfer" },
              { label: " دخل آخر", type: "income", cat: "other_inc" }
            ]
          : [
              { label: " مطاعم", type: "expense", cat: "restaurants" },
              { label: " كوفي", type: "expense", cat: "coffee" },
              { label: " بقالة", type: "expense", cat: "groceries" },
              { label: " بنزين", type: "expense", cat: "fuel" },
              { label: " صدقة", type: "expense", cat: "charity" },
              { label: " تسوق", type: "expense", cat: "shopping" },
              { label: " تحويل لحسابي", type: "transfer", cat: "transfer" }
            ];

        return `
          <div class="review-item">
            <div class="row-between">
              <div style="font-weight:700;font-size:14px;">${esc(t.merchant)}</div>
              <div class="num ${isInc ? "amt-in" : "amt-out"}" style="font-weight:800;">${isInc ? "+" : "-"}${fmt(t.amount)} ر.س</div>
            </div>
            <div style="font-size:11px;color:var(--text-2);margin-top:2px;">${esc(t.bank)} ${t.accountLast4 ? "• *" + esc(t.accountLast4) : ""}</div>
            <div class="chip-row">
              ${quickOpts.map((o) => `
                <button class="tag-btn" data-qlearn-id="${esc(t.id)}" data-qlearn-type="${o.type}" data-qlearn-cat="${o.cat}">${o.label}</button>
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
      listEl.innerHTML = `<div class="empty-box">لا توجد عمليات مسجلة بعد.<br/>اربط اختصار الآيفون أو اضغط <b>«لصق رسالة / عملية»</b> للبدء ببياناتك الحقيقية.</div>`;
    } else {
      listEl.innerHTML = filtered.slice(0, 60).map((t) => {
        const cat = getCategoryInfo(t.type, t.category);
        const dt = new Date(t.date);
        const dateStr = dt.toLocaleDateString("ar-SA", { month: "short", day: "numeric" });
        const timeStr = dt.toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
        const sign = t.type === "income" ? "+" : (t.type === "transfer" ? "⇄ " : "-");
        const amtClass = t.type === "income" ? "amt-in" : (t.type === "transfer" ? "amt-tr" : "amt-out");

        return `
          <button class="tx-item" data-open-tx="${esc(t.id)}">
            <div class="tx-ico">${cat.icon}</div>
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

  function renderAnalytics() {
    const f = computeFinancials();
    const now = new Date();
    const monthExp = state.transactions.filter((t) => t.type === "expense" && isSameMonth(new Date(t.date), now));
    const totalExp = monthExp.reduce((s, t) => s + t.amount, 0);

    // 1) وين تتسرب فلوسي؟
    if (monthExp.length === 0) {
      $("leaks-summary").textContent = "سجّل أو استقبل أول عملياتك المصرفية ليظهر لك تحليل تسرب الأموال بدقة.";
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
        أكبر تسرب لفلوسك هذا الشهر في <b>${topCat.icon} ${esc(topCat.label)}</b> بمبلغ <b class="num">${fmt(sortedCats[0][1])}</b> ر.س.
        <br/>المشتريات الصغيرة (50 ر.س وأقل): <b>${smallLeaks.length} عملية</b> بإجمالي <b class="num">${fmt(smallSum)}</b> ر.س (${smallPct}% من صرفك!).
      `;

      $("leaks-categories").innerHTML = sortedCats.map(([catId, val]) => {
        const info = getCategoryInfo("expense", catId);
        const pct = totalExp > 0 ? Math.round((val / totalExp) * 100) : 0;
        return `
          <div class="bar-row">
            <div class="bar-head">
              <span>${info.icon} ${esc(info.label)}</span>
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

    // 2) أي وقت في اليوم أصرف فيه أكثر؟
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
      : "سيظهر وقت ذروة صرفك تلقائياً فور تسجيل عملياتك.";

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

    // 3) المبلغ الي معاك كم يوصل للشهر الجديد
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

    // 4) تحليل البنوك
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
            <div style="font-weight:700;"> ${esc(bName)}</div>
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
      list.innerHTML = `<div class="empty-box">لم تضف التزاماتك الشهرية بعد.<br/>أضف الإيجار أو الفواتير أو الاشتراكات ليخصمها التطبيق تلقائياً قبل حساب حدك اليومي.</div>`;
      return;
    }

    const sorted = [...state.commitments].sort((a, b) => a.day - b.day);
    list.innerHTML = sorted.map((c) => {
      const paid = (c.paidMonths || []).includes(mk);
      const diff = c.day - today;
      let dueBadge = "";
      if (paid) dueBadge = `<span class="badge badge-brand">تم السداد ✓</span>`;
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
                <button class="btn-ghost" data-toggle-comm="${esc(c.id)}" style="padding:6px 10px;font-size:11px;">${paid ? "إلغاء السداد" : "سددت ✓"}</button>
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
        if (c.paidMonths.includes(mk)) {
          c.paidMonths = c.paidMonths.filter((m) => m !== mk);
        } else {
          c.paidMonths.push(mk);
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
      };
    });
  }

  function renderSettings() {
    $("set-mode").value = state.mode;
    $("set-salary-box").classList.toggle("hidden", state.mode !== "salary");
    $("set-salary-amount").value = state.salaryAmount || "";
    $("set-salary-day").value = state.salaryDay || 27;

    const origin = window.location.origin;
    $("set-webhook-url").textContent = `${origin}/.netlify/functions/sms-inbox`;
    $("set-secret-key").textContent = state.secretKey;
    $("set-local-ingest-url").textContent = `${origin}/#ingest=`;

    $("pin-status-text").textContent = state.pinHash ? "مفعّل (يحمي التطبيق عند الفتح)" : "غير مفعّل";
    $("btn-toggle-pin").textContent = state.pinHash ? "إلغاء القفل" : "تعيين رمز";

    const rules = Object.entries(state.learnedRules);
    const rulesEl = $("learned-rules-list");
    if (rules.length === 0) {
      rulesEl.innerHTML = `<div style="font-size:13px;color:var(--text-2);">لم يتعلّم التطبيق قواعد مخصصة بعد. بمجرد تصنيفك لأي محل جديد أو حوالة واردة ستُحفظ هنا تلقائياً.</div>`;
    } else {
      rulesEl.innerHTML = rules.map(([key, r]) => {
        const cat = getCategoryInfo(r.type, r.category);
        return `
          <div class="row-between" style="padding:8px 0;border-bottom:1px solid var(--border);font-size:13px;">
            <div><b>${esc(r.label || key)}</b> ← <span>${cat.icon} ${esc(cat.label)}</span></div>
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

  // ---------------- شاشة الإعداد الأولي (Onboarding) ----------------
  function renderOnboarding() {
    for (let i = 1; i <= 4; i++) {
      $(`ob-step-${i}`).classList.toggle("hidden", i !== obStep);
      $(`ob-bar-${i}`).classList.toggle("active", i <= obStep);
    }
    $("ob-back-btn").classList.toggle("hidden", obStep === 1);
    $("ob-next-btn").textContent = obStep === 4 ? "ابدأ استخدام ميزان " : "التالي";

    $("choose-freelance").classList.toggle("selected", state.mode === "freelance");
    $("choose-salary").classList.toggle("selected", state.mode === "salary");

    if (obStep === 2) {
      const isSal = state.mode === "salary";
      $("ob-salary-fields").classList.toggle("hidden", !isSal);
      $("ob2-title").textContent = isSal ? "إعداد الراتب وحساباتك الحالية" : "رصيدك الحالي في جميع حساباتك";
      renderObAccounts();
    }

    if (obStep === 3) {
      const origin = window.location.origin;
      $("ob-webhook-url").textContent = `${origin}/.netlify/functions/sms-inbox`;
      $("ob-secret-key").textContent = state.secretKey;
    }

    if (obStep === 4) {
      const isStandalone = window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
      $("ob-pwa-status").textContent = isStandalone ? " رائع! التطبيق مثبت ويعمل بوضع iOS المستقل" : " نصيحة: أضفه للشاشة الرئيسية من Safari الآن";
    }
  }

  function renderObAccounts() {
    const list = $("ob-accounts-list");
    if (obTempAccounts.length === 0) {
      list.innerHTML = `<div style="font-size:12px;color:var(--text-2);margin-bottom:6px;">أضف حساباً واحداً على الأقل (أو إجمالي رصيدك في حساب واحد).</div>`;
    } else {
      list.innerHTML = obTempAccounts.map((a, idx) => `
        <div class="row-between" style="padding:8px 10px;background:var(--surface-2);border-radius:12px;margin-bottom:6px;font-size:13px;">
          <div><b>${esc(a.name)}</b> ${a.last4 ? `<span class="num" style="color:var(--text-2);">*${esc(a.last4)}</span>` : ""}</div>
          <div style="display:flex;align-items:center;gap:8px;">
            <b class="num" style="color:var(--brand);">${fmt(a.balance)}</b>
            <button type="button" data-rm-ob-acc="${idx}" style="color:var(--danger);font-weight:700;">✕</button>
          </div>
        </div>
      `).join("");
      list.querySelectorAll("[data-rm-ob-acc]").forEach((b) => {
        b.onclick = () => { obTempAccounts.splice(Number(b.dataset.rmObAcc), 1); renderObAccounts(); };
      });
    }
    const sum = obTempAccounts.reduce((s, a) => s + Number(a.balance || 0), 0);
    $("ob-total-preview").textContent = `${fmt(sum)} ر.س`;
  }

  function handleShortcutInstallClick() {
    if (CONFIG.SHORTCUT_ICLOUD_URL) {
      window.open(CONFIG.SHORTCUT_ICLOUD_URL, "_blank");
    } else {
      navigator.clipboard?.writeText(state.secretKey).catch(() => {});
      showToast("تم نسخ مفتاحك السري — اتبع الخطوتين لإضافة الاختصار في الآيفون");
    }
  }

  // ---------------- النوافذ المنبثقة (Modals) ----------------
  function openModal(id) { $(id).classList.remove("hidden"); }
  function closeModal(id) { $(id).classList.add("hidden"); }

  function populateAccountSelects() {
    const opts = state.accounts.length > 0
      ? state.accounts.map((a) => `<option value="${esc(a.id)}">${esc(a.name)} ${a.last4 ? "(*" + esc(a.last4) + ")" : ""}</option>`).join("")
      : `<option value="">بدون حساب</option>`;
    $("man-account").innerHTML = opts;
    $("man-to-account").innerHTML = opts;
  }

  function populateCategorySelect(selectEl, type) {
    const list = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    selectEl.innerHTML = list.map((c) => `<option value="${c.id}">${c.icon} ${c.label}</option>`).join("");
  }

  function openSmsModal(defaultManualType = null) {
    populateAccountSelects();
    const nowLocal = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    $("man-date").value = nowLocal;
    $("sms-raw-input").value = "";
    $("man-amount").value = "";
    $("man-merchant").value = "";

    if (defaultManualType) {
      $("mode-tab-manual").click();
      $("man-type").value = defaultManualType;
      updateManualTypeUI();
    } else {
      $("mode-tab-sms").click();
    }
    openModal("modal-sms");
  }

  function updateManualTypeUI() {
    const t = $("man-type").value;
    const isTr = t === "transfer";
    $("man-to-account-wrap").classList.toggle("hidden", !isTr);
    $("man-category-wrap").classList.toggle("hidden", isTr);
    $("man-merchant-label").textContent = isTr ? "ملاحظة التحويل" : (t === "income" ? "مصدر الدخل (مثال: سلة أو اسم العميل)" : "اسم المحل (مثال: foodSS)");
    if (!isTr) populateCategorySelect($("man-category"), t);
  }

  function openAccountModal(editId = null) {
    const acc = editId ? state.accounts.find((a) => a.id === editId) : null;
    $("acc-modal-title").textContent = acc ? "تعديل الحساب البنكي" : "إضافة حساب بنكي";
    $("acc-edit-id").value = acc ? acc.id : "";
    $("acc-name").value = acc ? acc.name : "";
    $("acc-last4").value = acc ? acc.last4 : "";
    $("acc-balance").value = acc ? acc.balance : "";
    $("btn-delete-account").classList.toggle("hidden", !acc);
    openModal("modal-account");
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
    for (let i = 0; i < 4; i++) {
      dots[i].classList.toggle("filled", i < pinBuffer.length);
    }
  }

  async function handlePinDigit(val) {
    if (val === "back") {
      pinBuffer = pinBuffer.slice(0, -1);
      updatePinDots();
      return;
    }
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
        showToast(" تم تفعيل القفل السري بنجاح");
      } else {
        if (hashed === state.pinHash) {
          $("lock-screen").classList.add("hidden");
        } else {
          pinBuffer = "";
          updatePinDots();
          showToast(" الرمز السري غير صحيح");
        }
      }
    }
  }

  // ---------------- ربط الأحداث ----------------
  function bindEvents() {
    // شاشة القفل
    document.querySelectorAll("[data-pin]").forEach((b) => {
      b.onclick = () => handlePinDigit(b.dataset.pin);
    });

    // الإعداد الأولي
    $("choose-freelance").onclick = () => { state.mode = "freelance"; renderOnboarding(); };
    $("choose-salary").onclick = () => { state.mode = "salary"; renderOnboarding(); };

    $("ob-add-acc-btn").onclick = () => {
      const name = $("ob-acc-name").value.trim() || "حسابي البنكي";
      const last4 = toWesternDigits($("ob-acc-last4").value).replace(/\D/g, "").slice(0, 4);
      const bal = parseFloat(toWesternDigits($("ob-acc-bal").value)) || 0;
      obTempAccounts.push({ id: uid(), name, last4, balance: bal });
      $("ob-acc-name").value = "";
      $("ob-acc-last4").value = "";
      $("ob-acc-bal").value = "";
      renderObAccounts();
    };

    $("ob-install-shortcut").onclick = handleShortcutInstallClick;
    $("set-install-shortcut").onclick = handleShortcutInstallClick;

    $("ob-back-btn").onclick = () => {
      if (obStep > 1) { obStep--; renderOnboarding(); }
    };

    $("ob-next-btn").onclick = () => {
      if (obStep === 2) {
        // لو كتب بيانات بالحقل ولم يضغط زر الإضافة نضيفها تلقائياً
        const pendingBal = parseFloat(toWesternDigits($("ob-acc-bal").value));
        const pendingName = $("ob-acc-name").value.trim();
        if (!isNaN(pendingBal) || pendingName) {
          obTempAccounts.push({
            id: uid(),
            name: pendingName || "حسابي الرئيسي",
            last4: toWesternDigits($("ob-acc-last4").value).replace(/\D/g, "").slice(0, 4),
            balance: isNaN(pendingBal) ? 0 : pendingBal
          });
        }
        if (state.mode === "salary") {
          state.salaryAmount = parseFloat(toWesternDigits($("ob-salary-amount").value)) || 0;
          state.salaryDay = Math.min(30, Math.max(1, parseInt($("ob-salary-day").value, 10) || 27));
          if (obTempAccounts.length === 0 && state.salaryAmount > 0) {
            obTempAccounts.push({ id: uid(), name: "حساب الراتب", last4: "", balance: state.salaryAmount });
          }
        }
        if (obTempAccounts.length === 0) {
          obTempAccounts.push({ id: uid(), name: "الحساب الرئيسي", last4: "", balance: 0 });
        }
        state.accounts = [...obTempAccounts];
      }

      if (obStep < 4) {
        obStep++;
        renderOnboarding();
      } else {
        state.onboarded = true;
        saveState();
        renderAll();
        showToast(" أهلاً بك في ميزان!");
      }
    };

    // التنقل بين التبويبات
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.onclick = () => {
        currentTab = btn.dataset.tab;
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        ["home", "analytics", "commitments", "settings"].forEach((t) => {
          $(`tab-${t}`).classList.toggle("hidden", t !== currentTab);
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    // فلاتر العمليات
    $("tx-filters").querySelectorAll(".filter-pill").forEach((p) => {
      p.onclick = () => {
        currentTxFilter = p.dataset.filter;
        $("tx-filters").querySelectorAll(".filter-pill").forEach((x) => x.classList.toggle("active", x === p));
        renderHome();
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

    // أزرار النسخ
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.onclick = () => {
        const text = $(btn.dataset.copyTarget).textContent;
        navigator.clipboard?.writeText(text);
        showToast(" تم النسخ للحافظة");
      };
    });

    // إغلاق النوافذ
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.onclick = () => closeModal(btn.dataset.closeModal);
    });
    document.querySelectorAll(".modal-backdrop").forEach((m) => {
      m.onclick = (e) => { if (e.target === m) m.classList.add("hidden"); };
    });

    // نافذة SMS / عملية يدوية
    $("btn-open-sms-modal").onclick = () => openSmsModal();
    $("btn-open-transfer-modal").onclick = () => openSmsModal("transfer");

    $("mode-tab-sms").onclick = () => {
      $("mode-tab-sms").classList.add("active");
      $("mode-tab-manual").classList.remove("active");
      $("panel-sms-parse").classList.remove("hidden");
      $("panel-manual-tx").classList.add("hidden");
    };
    $("mode-tab-manual").onclick = () => {
      $("mode-tab-manual").classList.add("active");
      $("mode-tab-sms").classList.remove("active");
      $("panel-manual-tx").classList.remove("hidden");
      $("panel-sms-parse").classList.add("hidden");
      updateManualTypeUI();
    };
    $("man-type").onchange = updateManualTypeUI;

    $("btn-submit-sms").onclick = () => {
      const raw = $("sms-raw-input").value.trim();
      const sender = $("sms-sender-input").value.trim();
      if (!raw) return showToast("الصق نص الرسالة البنكية أولاً");
      const tx = parseSMS(raw, sender);
      if (tx.amount <= 0) return showToast("لم أتمكن من قراءة المبلغ، تأكد من وجود الرقم بالرسالة");
      addTransaction(tx);
      closeModal("modal-sms");
      renderAll();
      showToast(tx.needsReview ? " تم حفظ العملية — حدّد تصنيفها لمرة واحدة بالأعلى" : `✅ تم تحليل وتسجيل ${fmt(tx.amount)} ر.س`);
    };

    $("btn-submit-manual").onclick = () => {
      const type = $("man-type").value;
      const amount = parseFloat(toWesternDigits($("man-amount").value));
      if (!amount || amount <= 0) return showToast("أدخل مبلغاً صحيحاً");
      const accountId = $("man-account").value || null;
      const toAccountId = type === "transfer" ? ($("man-to-account").value || null) : null;
      const acc = state.accounts.find((a) => a.id === accountId);
      const merchant = $("man-merchant").value.trim() || (type === "transfer" ? "تحويل بين حساباتي" : "عملية يدوية");
      const category = type === "transfer" ? "transfer" : $("man-category").value;
      const dt = $("man-date").value ? new Date($("man-date").value) : new Date();

      addTransaction({
        id: uid(),
        type,
        amount,
        merchant,
        bank: acc ? acc.name : "يدوي",
        accountLast4: acc ? acc.last4 : "",
        accountId,
        toAccountId,
        category,
        date: dt.toISOString(),
        rawSms: "",
        needsReview: false,
        fingerprint: ""
      });
      closeModal("modal-sms");
      renderAll();
      showToast(" تم حفظ العملية");
    };

    // الحسابات البنكية
    $("btn-save-account").onclick = () => {
      const id = $("acc-edit-id").value;
      const name = $("acc-name").value.trim();
      if (!name) return showToast("أدخل اسم البنك");
      const last4 = toWesternDigits($("acc-last4").value).replace(/\D/g, "").slice(0, 4);
      const balance = parseFloat(toWesternDigits($("acc-balance").value)) || 0;
      if (id) {
        const acc = state.accounts.find((a) => a.id === id);
        if (acc) { acc.name = name; acc.last4 = last4; acc.balance = balance; }
      } else {
        state.accounts.push({ id: uid(), name, last4, balance });
      }
      saveState();
      closeModal("modal-account");
      renderAll();
      showToast(" تم حفظ الحساب");
    };

    $("btn-delete-account").onclick = () => {
      const id = $("acc-edit-id").value;
      state.accounts = state.accounts.filter((a) => a.id !== id);
      saveState();
      closeModal("modal-account");
      renderAll();
      showToast("تم حذف الحساب");
    };

    // الالتزامات الشهرية
    $("btn-open-comm-modal").onclick = () => {
      $("comm-title").value = "";
      $("comm-amount").value = "";
      $("comm-day").value = "1";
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
      showToast(" تمت إضافة الالتزام الشهري");
    };

    // تصنيف وتعليم التطبيق
    $("btn-save-classify").onclick = () => {
      const id = $("cls-tx-id").value;
      const type = $("cls-type").value;
      const cat = type === "transfer" ? "transfer" : $("cls-category").value;
      const rem = $("cls-remember").checked;
      learnAndClassify(id, type, cat, rem);
      closeModal("modal-classify");
    };

    $("btn-delete-tx").onclick = () => {
      const id = $("cls-tx-id").value;
      const tx = state.transactions.find((t) => t.id === id);
      if (tx) {
        revertTransactionBalance(tx);
        state.transactions = state.transactions.filter((t) => t.id !== id);
        saveState();
        renderAll();
        showToast("تم حذف العملية وإعادة الرصيد");
      }
      closeModal("modal-classify");
    };

    // الإعدادات
    $("set-mode").onchange = () => {
      $("set-salary-box").classList.toggle("hidden", $("set-mode").value !== "salary");
    };
    $("btn-save-mode").onclick = () => {
      state.mode = $("set-mode").value;
      state.salaryAmount = parseFloat(toWesternDigits($("set-salary-amount").value)) || 0;
      state.salaryDay = Math.min(30, Math.max(1, parseInt($("set-salary-day").value, 10) || 27));
      saveState();
      renderAll();
      showToast(" تم حفظ إعدادات الدخل");
    };

    $("btn-regen-key").onclick = () => {
      if (!confirm("توليد مفتاح جديد سيتطلب تحديثه في اختصار الآيفون. هل تريد المتابعة؟")) return;
      state.secretKey = generateSecretKey();
      saveState();
      renderSettings();
      showToast(" تم توليد مفتاح سري جديد");
    };

    $("btn-toggle-pin").onclick = () => {
      if (state.pinHash) {
        if (confirm("هل تريد إلغاء قفل التطبيق بالرمز السري؟")) {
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
      $("backup-modal-desc").textContent = "اختر كلمة مرور لتشفير ملفك. بعد التصدير احفظه في Google Drive أو iCloud Drive، ولن يستطيع أحد قراءته بدون هذه الكلمة.";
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
        $("backup-modal-desc").textContent = "أدخل كلمة المرور التي استخدمتها عند تصدير هذا الملف.";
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
            await navigator.share({
              files: [new File([blob], fileName, { type: "application/json" })],
              title: "نسخة ميزان المشفرة"
            });
          } else {
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url; a.download = fileName; a.click();
            URL.revokeObjectURL(url);
          }
          closeModal("modal-backup");
          showToast(" تم إنشاء النسخة المشفّرة بنجاح");
        } else if (pendingBackupAction === "import") {
          const restored = await decryptBackup(pendingImportFileText, pass);
          state = { ...defaultState(), ...restored, onboarded: true };
          saveState();
          closeModal("modal-backup");
          renderAll();
          showToast(" تم فك التشفير واستعادة جميع بياناتك");
        }
      } catch {
        showToast(" كلمة المرور غير صحيحة أو الملف تالف");
      }
    };

    $("btn-reset-all").onclick = () => {
      if (!confirm("سيتم مسح جميع حساباتك وعملياتك من هذا الجهاز نهائياً. هل أنت متأكد؟")) return;
      localStorage.removeItem(CONFIG.STORAGE_KEY);
      state = defaultState();
      obStep = 1;
      obTempAccounts = [];
      renderAll();
      showToast("تمت إعادة ضبط التطبيق");
    };

    window.addEventListener("hashchange", checkLocalHashIngest);
  }

  // ---------------- الإقلاع ----------------
  function init() {
    buildAppleTouchIcon();
    applyTheme();
    bindEvents();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    if (state.onboarded && state.pinHash) {
      showLockScreen("unlock");
    }

    renderAll();
    checkLocalHashIngest();
    if (state.onboarded) {
      syncFromNetlifyInbox(true);
    }
  }

  init();
})();