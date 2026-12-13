(() => {
  // Becomes the public store page once TenantGo is live on Google Play.
  const PLAY_URL = "https://play.google.com/store/apps/details?id=com.bassam.tenantgo";

  const bn = {
    "skip": "মূল অংশে যান",
    "nav.how": "কীভাবে চলে",
    "nav.bills": "বিল",
    "nav.privacy": "গোপনীয়তা",
    "nav.faq": "প্রশ্নোত্তর",
    "nav.cta": "অ্যাপটি নিন",
    "hero.eyebrow": "বাংলাদেশের বাড়িওয়ালাদের জন্য",
    "hero.title": "ভাড়ার খাতা, এখন আপনার ফোনে।",
    "hero.lead": "প্রত্যেক ভাড়াটিয়ার ভাড়া আর বিল (গ্যাস, ওয়াসা, বিদ্যুৎ, পরিষ্কার, দারোয়ান) এক জায়গায় রাখুন। এই মাসে কে দিয়েছেন দেখুন, ক্যাশ বা বিকাশের হিসাব কয়েক সেকেন্ডে লিখুন, আর প্রতিটি তারিখের আগে রিমাইন্ডার পান।",
    "cta.play": "Google Play থেকে নিন",
    "hero.cta2": "কীভাবে চলে দেখুন",
    "hero.facts": "ফ্রি · বিজ্ঞাপন নেই · ইন্টারনেট ছাড়াই চলে · বাংলা ও ইংরেজি",
    "khata.alt": "ডিসেম্বরের নমুনা ভাড়ার খাতা: তিনটি ফ্ল্যাট পরিশোধিত, দুটি বাকি।",
    "khata.title": "ভাড়ার খাতা · ডিসেম্বর ২০২৬",
    "khata.flat": "ফ্ল্যাট",
    "khata.tenant": "ভাড়াটিয়া",
    "khata.amount": "টাকা",
    "khata.collected": "আদায়",
    "khata.of": "মোট ৳107,000",
    "stamp.paid": "পরিশোধিত",
    "stamp.due": "বাকি",
    "how.title": "এক মাসের ভাড়া, শুরু থেকে শেষ",
    "s1.when": "ভাড়াটিয়া ওঠার দিন",
    "s1.title": "ভাড়াটিয়ার তথ্য একবার লিখুন",
    "s1.body": "ফ্ল্যাট, ভাড়াটিয়ার ফোন ও NID, মাসিক ভাড়া ও প্রতিটি বিল, অগ্রিমের টাকা আর প্রতি মাসের কোন তারিখে ভাড়া দেবেন, লিখে রাখুন। এরপর প্রতি মাসে TenantGo এগুলোই ব্যবহার করে।",
    "s1.alt": "মাসিক বিল ও চুক্তির তথ্যসহ ভাড়াটিয়ার প্রোফাইল",
    "s2.when": "নির্ধারিত তারিখের আগে",
    "s2.title": "আগেভাগেই রিমাইন্ডার",
    "s2.body": "প্রত্যেক ভাড়াটিয়ার তারিখের কয়েক দিন আগে ফোনে রিমাইন্ডার আসে; কত দিন আগে, তা আপনিই ঠিক করবেন। মাসের সব তারিখ এক ক্যালেন্ডারে দেখুন।",
    "s2.alt": "মাসিক ভাড়ার ক্যালেন্ডার",
    "s3.when": "ভাড়া আদায়ের দিন",
    "s3.title": "কে দিয়েছেন, এক নজরে",
    "s3.body": "ড্যাশবোর্ডে মাসের হিসাব: পরিশোধিত, অপেক্ষমাণ ও বিলম্বিত। ক্যাশ, বিকাশ, নগদ বা ব্যাংকে পুরো বা আংশিক ভাড়া লিখুন, আর WhatsApp-এ ভাড়াটিয়াকে PDF রসিদ পাঠান।",
    "s3.alt": "আদায় করা ভাড়া এবং পরিশোধিত, অপেক্ষমাণ ও বিলম্বিত ফ্ল্যাটসহ ড্যাশবোর্ড",
    "s4.when": "মাসের শেষে",
    "s4.title": "কত আদায় হলো, জানুন",
    "s4.body": "মাসিক ও বার্ষিক রিপোর্টে প্রত্যেক ভাড়াটিয়ার পরিশোধের হিসাব। PDF বা Excel-এ এক্সপোর্ট করুন, খরচ যোগ করে নিট আয় দেখুন।",
    "s4.alt": "আয়, খরচ ও ছয় মাসের চার্টসহ রিপোর্ট",
    "bills.title": "প্রতিটি বিল আলাদা লাইনে",
    "bills.body": "ভাড়া মানে শুধু ভাড়া নয়। TenantGo প্রতিটি বিল আলাদা রাখে, তাই রসিদে ভাড়াটিয়া দেখতে পান ঠিক কিসের জন্য কত দিলেন।",
    "bills.p1": "অগ্রিম (জামানত) এর হিসাব থাকে; কোনো মাসে কম পড়লে অগ্রিম থেকে সমন্বয় করা যায়।",
    "bills.p2": "আংশিক পরিশোধ করলে ঠিক কত বাকি, তা দেখায়।",
    "bills.p3": "কয়েক মাসের ভাড়া একসাথে? এক বারেই লিখে ফেলুন।",
    "receipt.alt": "নমুনা রসিদ: Alice Rahman, ফ্ল্যাট A-101, নভেম্বর ২০২৬, বিকাশে ৳17,000 পরিশোধিত।",
    "receipt.no": "রসিদ",
    "receipt.month": "নভেম্বর ২০২৬",
    "receipt.via": "পরিশোধ:",
    "bill.rent": "ভাড়া",
    "bill.gas": "গ্যাস",
    "bill.wasa": "ওয়াসা",
    "bill.elec": "বিদ্যুৎ",
    "bill.clean": "পরিষ্কার",
    "bill.guard": "দারোয়ান",
    "bill.misc": "অন্যান্য",
    "bill.total": "মোট",
    "m.cash": "ক্যাশ",
    "m.bkash": "বিকাশ",
    "m.nagad": "নগদ",
    "m.bank": "ব্যাংক",
    "bn.body": "এক ট্যাপে পুরো অ্যাপ বাংলা বা ইংরেজিতে: মেনু, ড্যাশবোর্ড, রসিদ ও রিপোর্ট সবই।",
    "pv.title": "আপনার খাতা আপনার ফোনেই থাকে",
    "pv.t1": "ইন্টারনেট ছাড়াই চলে",
    "pv.b1": "সব তথ্য ফোনেই সংরক্ষিত, তাই অফলাইনেও TenantGo চলে।",
    "pv.t2": "আমাদের কাছে কিছু যায় না",
    "pv.b2": "ভাড়াটিয়াদের তথ্য রাখার কোনো সার্ভার আমাদের নেই।",
    "pv.t3": "ব্যাকআপ আপনার হাতে",
    "pv.b3": "Google Drive, OneDrive বা ফোনে ব্যাকআপ ফাইল রাখুন, দরকার হলে রিস্টোর করুন।",
    "pv.link": "প্রাইভেসি পলিসি পড়ুন",
    "faq.title": "বাড়িওয়ালাদের প্রশ্ন",
    "q1": "TenantGo কি ফ্রি?",
    "a1": "হ্যাঁ। কোনো বিজ্ঞাপন বা সাবস্ক্রিপশন নেই।",
    "q2": "ইন্টারনেট লাগবে?",
    "a2": "না। শুধু Google দিয়ে সাইন ইন বা অনলাইন ড্রাইভে ব্যাকআপ রাখার সময় ইন্টারনেট লাগে।",
    "q3": "নিজের ভাড়াটিয়া যোগ করার আগে কি দেখে নেওয়া যায়?",
    "a3": "হ্যাঁ। <code>demo@tenantgo.app</code> ও পাসওয়ার্ড <code>Demo@1234</code> দিয়ে সাইন ইন করে নমুনা ভাড়াটিয়া দেখুন।",
    "q4": "আমার একাধিক বাড়ি আছে, চলবে?",
    "a4": "হ্যাঁ। যত খুশি বাড়ি ও ফ্ল্যাট যোগ করুন, ড্যাশবোর্ডে বাড়ি অনুযায়ী দেখুন।",
    "q5": "ফোন বদলালে কী হবে?",
    "a5": "সেটিংস থেকে ব্যাকআপ নিন, নতুন ফোনে TenantGo ইনস্টল করে ব্যাকআপ ফাইলটি রিস্টোর করুন।",
    "q6": "iPhone-এ পাওয়া যাবে?",
    "a6": "এখনো না। এখন Android 7.0 বা নতুন ফোনে চলে; iPhone সংস্করণ পরিকল্পনায় আছে।",
    "end.title": "খাতাটা এবার তুলে রাখুন।",
    "foot.made": "ঢাকায় তৈরি",
    "foot.privacy": "প্রাইভেসি পলিসি",
    "foot.contact": "যোগাযোগ",
    "nav.contact": "যোগাযোগ",
    "ct.title": "আমাদের লিখুন",
    "ct.body": "কোনো সমস্যা পেয়েছেন, নতুন কোনো ফিচার চান, নাকি খাতা থেকে ভাড়াটিয়াদের তথ্য অ্যাপে তুলতে সাহায্য লাগবে? মেসেজ পাঠান, ইমেইলে উত্তর পাবেন।",
    "ct.direct": "অথবা সরাসরি ইমেইল করুন:",
    "ct.name": "আপনার নাম",
    "ct.email": "ইমেইল ঠিকানা",
    "ct.message": "মেসেজ",
    "ct.send": "মেসেজ পাঠান"
  };

  const status = {
    en: { sending: "Sending…", slow: "Still sending. This can take up to a minute, please keep this page open.", ok: "Message sent. You'll get a reply by email.", error: "The message didn't send. Check your connection and try again, or email bassam146@gmail.com." },
    bn: { sending: "পাঠানো হচ্ছে…", slow: "এখনও পাঠানো হচ্ছে। এক মিনিট পর্যন্ত লাগতে পারে, পেজটি খোলা রাখুন।", ok: "মেসেজ পাঠানো হয়েছে। ইমেইলে উত্তর পাবেন।", error: "মেসেজ পাঠানো যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন, অথবা bassam146@gmail.com-এ ইমেইল করুন।" }
  };

  const meta = {
    en: { title: document.title, toggle: "বাংলা", toggleLang: "bn", toggleLabel: "বাংলায় দেখুন" },
    bn: { title: "TenantGo: বাড়ি ভাড়া ও ভাড়াটিয়ার হিসাব", toggle: "English", toggleLang: "en", toggleLabel: "View in English" }
  };

  const textNodes = [...document.querySelectorAll("[data-i18n]")];
  const altNodes = [...document.querySelectorAll("[data-i18n-alt]")];
  const english = new Map(textNodes.map(el => [el, el.innerHTML]));
  const englishAlt = new Map(altNodes.map(el => [el, el.alt]));
  const toggle = document.getElementById("lang-toggle");

  function apply(lang) {
    const isBn = lang === "bn";
    document.documentElement.lang = lang;
    textNodes.forEach(el => {
      const key = el.dataset.i18n;
      el.innerHTML = isBn && bn[key] ? bn[key] : english.get(el);
      if (el.hasAttribute("lang")) el.setAttribute("lang", lang);
    });
    altNodes.forEach(el => { el.alt = isBn && bn[el.dataset.i18nAlt] ? bn[el.dataset.i18nAlt] : englishAlt.get(el); });
    document.title = meta[lang].title;
    toggle.textContent = meta[lang].toggle;
    toggle.lang = meta[lang].toggleLang;
    toggle.setAttribute("aria-label", meta[lang].toggleLabel);
    try { localStorage.setItem("tg-lang", lang); } catch { /* private mode */ }
  }

  document.querySelectorAll(".js-play").forEach(a => { a.href = PLAY_URL; a.rel = "noopener"; });

  const fromUrl = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem("tg-lang"); } catch { /* private mode */ }
  const initial = fromUrl === "bn" || fromUrl === "en" ? fromUrl : saved || "en";
  if (initial === "bn") apply("bn");

  toggle.addEventListener("click", () => apply(document.documentElement.lang === "bn" ? "en" : "bn"));

  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("contact-status");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const text = status[document.documentElement.lang === "bn" ? "bn" : "en"];
    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    formStatus.className = "contact__status";
    formStatus.textContent = text.sending;
    // FormSubmit can take 30–90 s to answer; reassure the visitor, then give up after two minutes.
    const slowTimer = setTimeout(() => { formStatus.textContent = text.slow; }, 6000);
    const aborter = new AbortController();
    const abortTimer = setTimeout(() => aborter.abort(), 120000);
    try {
      const res = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(form),
        signal: aborter.signal
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || res.status);
      form.reset();
      formStatus.classList.add("is-ok");
      formStatus.textContent = text.ok;
    } catch {
      formStatus.classList.add("is-error");
      formStatus.textContent = text.error;
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(abortTimer);
      button.disabled = false;
    }
  });
})();
