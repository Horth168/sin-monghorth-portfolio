/* ==========================================================================
   LANGUAGE — English (default), Khmer (ខ្មែរ) and Chinese (中文).
   The Khmer and Chinese text is a draft: edit any line below to improve it.
   Choosing a language saves it and reloads the page.
   - PAGE_*:  text in index.html, found by CSS selector
   - UI_*:    labels used by app.js, keyed by their English text
   - DATA_*:  project / skills / timeline text, keyed by id
   Anything without a translation simply stays in English.
   ========================================================================== */
(function () {
  const LANGS = {
    en: { label: "EN", name: "English", html: "en" },
    km: { label: "ខ្មែរ", name: "ភាសាខ្មែរ", html: "km", font: "Noto+Sans+Khmer:wght@400;500;600;700;800", title: "ស៊ិន ម៉ុងហ៊ត — អ្នកបង្កើតផលិតផលឌីជីថល" },
    zh: { label: "中文", name: "简体中文", html: "zh-CN", font: "Noto+Sans+SC:wght@400;500;700;800", title: "张明君 — 数字产品构建者" },
  };
  const get = () => { try { return localStorage.getItem("smh-lang"); } catch { return null; } };
  const set = (v) => { try { localStorage.setItem("smh-lang", v); } catch {} };
  const q = new URLSearchParams(location.search).get("lang");
  if (LANGS[q]) set(q);
  const saved = get();
  const LANG = LANGS[q] ? q : LANGS[saved] ? saved : "en";
  window.LANG = LANG;
  document.documentElement.lang = LANGS[LANG].html;

  if (LANGS[LANG].font) {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=" + LANGS[LANG].font + "&display=swap";
    document.head.appendChild(l);
  }

  const SHARE_SVG = '<svg viewBox="0 0 24 24" class="inline-i" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4M6 11v9h12v-9"/></svg>';

  /* ---------------- ខ្មែរ ---------------- */
  const UI_KM = {
    "Live": "កំពុងដំណើរការ",
    "Released": "បានចេញផ្សាយ",
    "In development": "កំពុងអភិវឌ្ឍ",
    "Thesis · Completed": "និក្ខេបបទ · បានបញ្ចប់",
    "Concept": "គំនិត",
    "Case study": "ករណីសិក្សា",
    "Live demo": "សាកល្បងផ្ទាល់",
    "Browse all repositories ↗": "មើលឃ្លាំងកូដទាំងអស់ ↗",
    "Open live demo": "បើកសាកល្បងផ្ទាល់",
    "View on GitHub": "មើលលើ GitHub",
    "01 · Overview": "01 · ទិដ្ឋភាពទូទៅ",
    "02 · Problem & objective": "02 · បញ្ហា និងគោលបំណង",
    "03 · Solution": "03 · ដំណោះស្រាយ",
    "04 · Key features": "04 · មុខងារសំខាន់ៗ",
    "05 · Technologies": "05 · បច្ចេកវិទ្យា",
    "06 · Product visuals": "06 · រូបភាពផលិតផល",
    "07 · Links": "07 · តំណភ្ជាប់",
    "From the training script": "ពីស្គ្រីបបង្វឹកម៉ូដែល",
    "← Previous": "← មុន",
    "Next →": "បន្ទាប់ →",
    "The details below are in English.": "ព័ត៌មានលម្អិតខាងក្រោមនៅជាភាសាអង់គ្លេស។",
    "Email": "អ៊ីមែល",
    "Fastest way to reach me": "វិធីទាក់ទងលឿនបំផុត",
    "Copied": "បានចម្លង",
    "Email copied": "បានចម្លងអ៊ីមែល",
    "Link copied": "បានចម្លងតំណ",
    "Message copied": "បានចម្លងសារ",
    "Please enter your name.": "សូមបញ្ចូលឈ្មោះរបស់អ្នក។",
    "Please enter a valid email address.": "សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យបានត្រឹមត្រូវ។",
    "Add a short subject (3+ characters).": "សូមបញ្ចូលប្រធានបទខ្លីមួយ (យ៉ាងហោចណាស់ ៣ តួអក្សរ)។",
    "Tell me a little more (10+ characters).": "សូមសរសេរបន្ថែមបន្តិចទៀត (យ៉ាងហោចណាស់ ១០ តួអក្សរ)។",
    "Your message is sent securely. I never share your details.": "សាររបស់អ្នកត្រូវបានផ្ញើដោយសុវត្ថិភាព។ ខ្ញុំមិនចែករំលែកព័ត៌មានរបស់អ្នកឡើយ។",
    "Sending opens your email app with the message ready to go.": "ពេលចុចផ្ញើ កម្មវិធីអ៊ីមែលរបស់អ្នកនឹងបើកជាមួយសារដែលបានរៀបចំរួច។",
    "No inbox is connected yet: sending copies your message and opens Messenger so you can paste it.": "ពេលចុចផ្ញើ សាររបស់អ្នកនឹងត្រូវបានចម្លង ហើយ Messenger នឹងបើកឱ្យអ្នកបិទភ្ជាប់។",
    "Thank you — your message was sent. I'll get back to you soon.": "សូមអរគុណ — សាររបស់អ្នកត្រូវបានផ្ញើហើយ។ ខ្ញុំនឹងឆ្លើយតបឆាប់ៗ។",
    "Your email app should open with the message ready — just press send. Nothing opened? Write to": "កម្មវិធីអ៊ីមែលរបស់អ្នកនឹងបើកជាមួយសារដែលបានរៀបចំរួច — គ្រាន់តែចុចផ្ញើ។ បើមិនបើកទេ សូមសរសេរមក",
    "Sorry, that didn't go through. Please try again, or message me on": "សូមអភ័យទោស ការផ្ញើមិនបានជោគជ័យ។ សូមព្យាយាមម្តងទៀត ឬផ្ញើសារមកខ្ញុំតាម",
    "Your message is copied.": "សាររបស់អ្នកត្រូវបានចម្លង។",
    "Open Messenger": "បើក Messenger",
    "and paste it to send.": "ហើយបិទភ្ជាប់ដើម្បីផ្ញើ។",
  };

  const PAGE_KM = [
    [".nav-links a[data-nav=home]", "ទំព័រដើម"],
    [".nav-links a[data-nav=about]", "អំពីខ្ញុំ"],
    [".nav-links a[data-nav=work]", "គម្រោង"],
    [".nav-links a[data-nav=skills]", "ជំនាញ"],
    [".nav-links a[data-nav=experience]", "បទពិសោធន៍"],
    [".nav-links a[data-nav=contact]", "ទំនាក់ទំនង"],
    [".nav-cta", "តោះនិយាយគ្នា"],
    ["#mobileMenu nav a[href=\'#home\'] .mm-label", "ទំព័រដើម"],
    ["#mobileMenu nav a[href=\'#about\'] .mm-label", "អំពីខ្ញុំ"],
    ["#mobileMenu nav a[href=\'#work\'] .mm-label", "គម្រោង"],
    ["#mobileMenu nav a[href=\'#skills\'] .mm-label", "ជំនាញ"],
    ["#mobileMenu nav a[href=\'#experience\'] .mm-label", "បទពិសោធន៍"],
    ["#mobileMenu nav a[href=\'#contact\'] .mm-label", "ទំនាក់ទំនង"],
    [".mobile-menu-foot .btn-primary", "តោះធ្វើការជាមួយគ្នា"],
    [".mm-kicker", "ម៉ឺនុយ"],
    ["[data-cv]", "ទាញយក CV", true],
    [".hn-its", "នេះគឺ"],
    [".typing-pre", "ខ្ញុំជា"],
    [".hero-intro", "ខ្ញុំគឺ <strong>ស៊ិន ម៉ុងហ៊ត</strong> (Sin Mong Horth) — អ្នកអភិវឌ្ឍន៍ និងអ្នកបង្កើតផលិតផលឌីជីថលមកពីកម្ពុជា។ ខ្ញុំបង្កើតគេហទំព័រទំនើប កម្មវិធី ហាងអនឡាញ និងឧបករណ៍ឆ្លាតវៃ ចាប់ពីគំនិតដំបូង រហូតដល់ផលិតផលដែលដំណើរការពិតប្រាកដ។"],
    [".hero-ctas a[href='#work']", "មើលស្នាដៃរបស់ខ្ញុំ <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14m-6-6 6 6-6 6\"/></svg>"],
    [".hero-ctas a[href='#contact']", "ទាក់ទងមកខ្ញុំ"],
    ["#about .kicker", "01 — អំពីខ្ញុំ"],
    ["#about-title", "ខ្ញុំរចនា បង្កើត និងដាក់ឱ្យប្រើ <span class=\"grad\">ផលិតផលពេញលេញ</span> — ចាប់ពីឡូហ្គោ រហូតដល់ការបង់ប្រាក់។"],
    [".about-photo figcaption", "<span class=\"mono\">រស់នៅ</span> កម្ពុជា 🇰🇭"],
    [".about-body .lead", "ខ្ញុំបានបញ្ចប់ការសិក្សាផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រនៅឆ្នាំ ២០២៣ ពីសាកលវិទ្យាល័យ Tianjin ប្រទេសចិន។ បច្ចុប្បន្នខ្ញុំធ្វើការជាបុគ្គលិកបច្ចេកទេសនៅក្រុមហ៊ុនផ្តល់សេវាអ៊ីនធឺណិតមួយនៅក្រុងព្រះសីហនុ — ហើយក្រៅពីការងារ ខ្ញុំបង្កើតផលិតផលឌីជីថលដែលសមនឹងរបៀបដែលប្រជាជនកម្ពុជាទិញ លក់ និងធ្វើការ៖ តាមទូរសព្ទ ក្នុង Telegram និងបង់ប្រាក់ដោយ KHQR។"],
    [".about-body > p:not(.lead)", "គម្រោងរបស់ខ្ញុំធ្វើចប់ពីដើមដល់ចប់។ ខ្ញុំរៀបចំម៉ាកយីហោ រចនាចំណុចប្រទាក់សម្រាប់ទូរសព្ទជាមុន សរសេរ front end ដោយ React និង back end ដោយ FastAPI ភ្ជាប់ការបង់ប្រាក់ និង Telegram ហើយដាក់ឱ្យដំណើរការលើហេដ្ឋារចនាសម្ព័ន្ធដែលអាជីវកម្មខ្នាតតូចចំណាយតិចតួច ឬមិនចំណាយសោះ។"],
    [".principle:nth-child(1) h3", "បង្កើតសម្រាប់ការប្រើប្រាស់ពិត"],
    [".principle:nth-child(1) p", "ស្តុកមិនលក់លើស ការបង់ប្រាក់ផ្ទៀងផ្ទាត់នឹងកំណត់ត្រារបស់ធនាគារ និងសេចក្តីព្រាងដែលមិនបាត់ ទោះដាច់អ៊ីនធឺណិតក៏ដោយ។"],
    [".principle:nth-child(2) h3", "ធ្វើសម្រាប់អ្នកក្នុងស្រុក"],
    [".principle:nth-child(2) p", "ភាសាខ្មែរ អង់គ្លេស និងចិន។ ចូលគណនីតាម Telegram។ KHQR។ ព័ត៌មានលម្អិតតូចៗដែលធ្វើឱ្យផលិតផលមានអារម្មណ៍ថាផលិតនៅទីនេះ។"],
    [".principle:nth-child(3) h3", "ការរចនាគឺជាផលិតផល"],
    [".principle:nth-child(3) p", "គម្រោងនីមួយៗមានម៉ាកយីហោ រូបតំណាង និងប្រព័ន្ធរចនាផ្ទាល់ខ្លួន — មិនមែនគំរូដែលគ្រាន់តែប្តូរឡូហ្គោនោះទេ។"],
    [".interests .mono", "ចំណាប់អារម្មណ៍"],
    [".interests ul", "<li>ពាណិជ្ជកម្ម និងការបង់ប្រាក់</li><li>Telegram Mini Apps</li><li>ឧបករណ៍វិភាគទីផ្សារ</li><li>AI សំឡេង និងវីដេអូ</li><li>PWA</li><li>ប្រព័ន្ធម៉ាកយីហោ</li>"],
    [".stat:nth-child(1) span", "គម្រោងសាធារណៈលេចធ្លោ"],
    [".stat:nth-child(2) span", "ហាងអនឡាញកំពុងដំណើរការ"],
    [".stat:nth-child(3) span", "ភាសាចំណុចប្រទាក់ (ខ្មែរ · EN · 中文)"],
    [".stat:nth-child(4) span", "ឃ្លាំងកូដសាធារណៈលើ GitHub"],
    ["#work .kicker", "02 — ស្នាដៃជ្រើសរើស"],
    ["#work-title", "ផលិតផលពិតៗ មិនមែន<span class=\"grad\">គម្រោងហាត់រៀនទេ។</span>"],
    ["#work .section-sub", "គម្រោងសាធារណៈចំនួនប្រាំពីរពី <a href=\"https://github.com/Horth168?tab=repositories\" target=\"_blank\" rel=\"noopener noreferrer\">github.com/Horth168</a>។ គម្រោងនីមួយៗមានស្លាក <em>កំពុងដំណើរការ</em> <em>បានចេញផ្សាយ</em> <em>និក្ខេបបទ</em> ឬ <em>កំពុងអភិវឌ្ឍ</em> — តាមស្ថានភាពពិតបច្ចុប្បន្ន។"],
    ["[data-filter=all]", "ទាំងអស់"],
    ["[data-filter=live]", "កំពុងដំណើរការ"],
    ["[data-filter=released]", "បានចេញផ្សាយ"],
    ["[data-filter=thesis]", "និក្ខេបបទ"],
    ["[data-filter=in-development]", "កំពុងអភិវឌ្ឍ"],
    [".archive-title", "បន្ថែមទៀតនៅលើ GitHub"],
    ["#skills .kicker", "03 — ជំនាញ និងបច្ចេកវិទ្យា"],
    ["#skills-title", "បច្ចេកវិទ្យានៅពីក្រោយ<span class=\"grad\">ផលិតផល។</span>"],
    ["#skills .section-sub", "បច្ចេកវិទ្យានីមួយៗនៅទីនេះត្រូវបានប្រើក្នុងឃ្លាំងកូដសាធារណៈខាងលើ។ គ្មានភាគរយទេ — គម្រោងទាំងនោះគឺជាភស្តុតាង។"],
    ["#experience .kicker", "04 — បទពិសោធន៍ និងការសិក្សា"],
    ["#exp-title", "ដំណើររបស់ខ្ញុំ<span class=\"grad\">រហូតមកដល់ពេលនេះ។</span>"],
    ["#contact .kicker", "05 — ទំនាក់ទំនង"],
    ["#contact-title", "មានគំនិតផលិតផលមែនទេ? <span class=\"grad\">តោះបង្កើតវាជាមួយគ្នា។</span>"],
    [".contact-intro > p", "ប្រាប់ខ្ញុំពីអ្វីដែលអ្នកកំពុងធ្វើ — ហាងអនឡាញ ប្រព័ន្ធកក់ ឬកុម្ម៉ង់ Telegram Mini App ឬអ្វីថ្មីផ្សេងទៀត។ ខ្ញុំនឹងឆ្លើយតបឱ្យបានឆាប់តាមដែលអាចធ្វើទៅបាន។"],
    ["label[for=f-name]", "ឈ្មោះរបស់អ្នក"],
    ["label[for=f-email]", "អាសយដ្ឋានអ៊ីមែល"],
    ["label[for=f-subject]", "ប្រធានបទ"],
    ["label[for=f-message]", "សារ"],
    ["#sendBtn .btn-label", "ផ្ញើសារ"],
    [".footer-tag", "បង្កើតបទពិសោធន៍ឌីជីថល ដែលជំរុញអាជីវកម្មឱ្យរីកចម្រើន។"],
    [".footer-nav a[href='#about']", "អំពីខ្ញុំ"],
    [".footer-nav a[href='#work']", "គម្រោង"],
    [".footer-nav a[href='#skills']", "ជំនាញ"],
    [".footer-nav a[href='#experience']", "បទពិសោធន៍"],
    [".footer-nav a[href='#contact']", "ទំនាក់ទំនង"],
    [".footer-bottom > span", "© <span id=\"year\">2026</span> ស៊ិន ម៉ុងហ៊ត (Sin Mong Horth)។ រក្សាសិទ្ធិគ្រប់យ៉ាង។"],
    ["#installFooter", "ដំឡើងជាកម្មវិធី"],
    [".footer-bottom a[href='#home']", "ត្រឡប់ទៅលើ ↑"],
    ["[data-tab=home] span", "ដើម"],
    ["[data-tab=work] span", "ស្នាដៃ"],
    ["[data-tab=skills] span", "ជំនាញ"],
    ["[data-tab=about] span", "អំពី"],
    ["[data-tab=contact] span", "ទាក់ទង"],
    ["#ios-title", "ដំឡើង Horth លើ iPhone របស់អ្នក"],
    ["#iosSheet li:nth-child(1)", "ចុចប៊ូតុង <b>Share</b> " + SHARE_SVG + " ក្នុង Safari។"],
    ["#iosSheet li:nth-child(2)", "ជ្រើសរើស <b>Add to Home Screen</b>។"],
    ["#iosSheet li:nth-child(3)", "ចុច <b>Add</b> — វានឹងបើកពេញអេក្រង់ដូចកម្មវិធីមួយ។"],
    ["[data-close-sheet]", "យល់ហើយ"],
  ];

  const DATA_KM = {
    roles: ["អ្នកអភិវឌ្ឍន៍គេហទំព័រ", "អ្នកអភិវឌ្ឍន៍កម្មវិធី", "អ្នកបង្កើតផលិតផល", "អ្នកស្រឡាញ់ AI", "អ្នកបច្ចេកទេសបណ្តាញ"],
    availability: "កំពុងបង្កើតផលិតផលនៅកម្ពុជា",
    projects: {
      nexcv: { category: "បច្ចេកវិទ្យាការងារ · SaaS", tagline: "អាជីពរបស់អ្នក។ ជំហានបន្ទាប់របស់អ្នក។", summary: "កម្មវិធីបង្កើត CV និងលិខិតដាក់ពាក្យជាច្រើនភាសា សម្រាប់កម្ពុជា — backend តែមួយសម្រាប់គេហទំព័រ Telegram Mini App និង Telegram bot។" },
      ticketnest: { category: "ទីផ្សារសំបុត្រ · ពាណិជ្ជកម្មអេឡិចត្រូនិក", tagline: "កៅអីរបស់អ្នកនៅកម្មវិធីប្រគុំតន្ត្រី ពីអ្នកគាំទ្រដែលមិនអាចទៅបាន។", summary: "ទីផ្សារលក់បន្តសំបុត្រប្រគុំតន្ត្រី K-pop សម្រាប់កម្ពុជា។ អ្នកគាំទ្របង់ប្រាក់ដោយ KHQR ហើយទទួលសំបុត្រតាម Telegram។" },
      iceq: { category: "ពាណិជ្ជកម្មអេឡិចត្រូនិក · ប្រព័ន្ធលក់", tagline: "ហាងស្បែកជើងពេញលេញ — អនឡាញ ក្នុងហាង និងក្នុង Telegram។", summary: "ហាងស្បែកជើងដែលអាចដំឡើងបាន មានប្រព័ន្ធលក់ (POS) ផ្ទាំងគ្រប់គ្រង និងការបង់ប្រាក់ KHQR ដែលបញ្ជាក់ដោយស្វ័យប្រវត្តិ។ ភាសាខ្មែរ និងអង់គ្លេស ពន្លឺ និងងងឹត។" },
      lagom: { category: "បច្ចេកវិទ្យាភោជនីយដ្ឋាន · កុម្ម៉ង់តាម QR · POS", tagline: "ល្មមល្អ · អាហារ · ភេសជ្ជៈ · អនុស្សាវរីយ៍", summary: "ប្រព័ន្ធកុម្ម៉ង់ POS និងគ្រប់គ្រងភោជនីយដ្ឋាន៖ ភ្ញៀវស្កេន QR នៅតុ កុម្ម៉ង់ និងបង់ប្រាក់ ចំណែកបុគ្គលិកប្រើអេក្រង់ផ្ទះបាយ POS និងផ្ទាំងគ្រប់គ្រង។" },
      tpo: { category: "វិភាគការជួញដូរ · Pine Script", tagline: "Market Profile សម្រាប់ TradingView ឥតគិតថ្លៃ និងកូដចំហ។", summary: "សូចនាករ TPO / Market Profile កូដចំហសម្រាប់ TradingView មាន POC តំបន់តម្លៃ single prints, Initial Balance ផ្ទាំងសង្ខេប និងការជូនដំណឹង។" },
      khmerdub: { category: "កម្មវិធីកុំព្យូទ័រ · AI សំឡេង និងវីដេអូ", tagline: "បំប្លែងវីដេអូទៅជាវីដេអូបញ្ចូលសំឡេងខ្មែរ ព្រមទាំងអក្សររត់។", summary: "កម្មវិធីកែវីដេអូលើ Windows ដែលសរសេរអត្ថបទ បកប្រែ និងបញ្ចូលសំឡេងវីដេអូជាភាសាខ្មែរ ជាមួយអក្សររត់ខ្មែរ រួចនាំចេញសម្រាប់បណ្តាញសង្គមនីមួយៗ។" },
      facemask: { category: "Computer vision · Deep learning", tagline: "និក្ខេបបទបញ្ចប់ការសិក្សារបស់ខ្ញុំ ធ្វើក្នុងអំឡុង COVID-19 — ការរកឃើញម៉ាស់ពេលវេលាជាក់ស្តែង ដោយ deep learning។", summary: "គម្រោងនិក្ខេបបទវិទ្យាសាស្ត្រកុំព្យូទ័ររបស់ខ្ញុំនៅសាកលវិទ្យាល័យ Tianjin៖ ម៉ូដែល MobileNetV2 ដែលពិនិត្យថាមនុស្សពាក់ម៉ាស់ឬអត់ ក្នុងរូបថត និងវីដេអូផ្ទាល់។" },
    },
    archive: { Fetchly: { category: "PWA ដែលអាចដំឡើងបាន", desc: "PWA សម្រាប់រក្សាទុកមេឌៀដែលអ្នកជាម្ចាស់ ឬមានសិទ្ធិទាញយក ជាមួយ Flask API។" } },
    skills: {
      frontend: { title: "Frontend", blurb: "ចំណុចប្រទាក់លឿន ឆ្លើយតបគ្រប់អេក្រង់ និងប្រព័ន្ធរចនា។" },
      backend: { title: "Backend", blurb: "API ដែលគ្រប់គ្រងប្រាក់ ស្តុក និងគណនីដោយសុវត្ថិភាព។" },
      mobile: { title: "ទូរសព្ទ និងកម្មវិធី", blurb: "បទពិសោធន៍ដូចកម្មវិធី ដោយមិនចាំបាច់ App Store។" },
      design: { title: "UI / UX និងម៉ាកយីហោ", blurb: "ម៉ាកផលិតផល ឡូហ្គោ និង UI សម្រាប់ទូរសព្ទជាមុន។" },
      data: { title: "មូលដ្ឋានទិន្នន័យ និង Cloud", blurb: "ហេដ្ឋារចនាសម្ព័ន្ធឥតគិតថ្លៃ ដែលអាចពង្រីកបាន។" },
      languages: { title: "ភាសាសរសេរកម្មវិធី", blurb: "ពីកូដផលិតផល ដល់មុខវិជ្ជាប្រព័ន្ធនៅសាកលវិទ្យាល័យ។" },
      tools: { title: "ឧបករណ៍ និងវេទិកា", blurb: "អ្វីដែលប្រើដើម្បីបង្កើត និងដាក់ឱ្យប្រើគម្រោង។" },
    },
    timeline: [
      { when: "២០២៣ — បច្ចុប្បន្ន", title: "បុគ្គលិកបច្ចេកទេស", place: "ក្រុមហ៊ុនអ៊ីនធឺណិតក្នុងស្រុក ក្រុងព្រះសីហនុ", text: "ធ្វើការលើហេដ្ឋារចនាសម្ព័ន្ធបណ្តាញ ព្រមទាំងបង្កើតផលិតផលឌីជីថលក្រៅម៉ោង។" },
      { when: "២០១៩ — ២០២៣", title: "បរិញ្ញាបត្រវិទ្យាសាស្ត្រកុំព្យូទ័រ", place: "សាកលវិទ្យាល័យ Tianjin ប្រទេសចិន", text: "ប្រព័ន្ធប្រតិបត្តិការ បណ្តាញ ស្ថាបត្យកម្មកុំព្យូទ័រ និងមន្ទីរពិសោធន៍ heterogeneous computing។" },
      { when: "២០១៧ — ២០១៨", title: "ឆ្នាំសិក្សាមូលដ្ឋាន", place: "វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា" },
      { when: "២០១៤ — ២០១៦", title: "សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ", place: "វិទ្យាល័យ ហ៊ុនសែន មិត្តភាព" },
    ],
  };

  /* ---------------- 中文 (简体) ---------------- */
  const UI_ZH = {
    "Live": "已上线",
    "Released": "已发布",
    "In development": "开发中",
    "Thesis · Completed": "毕业论文 · 已完成",
    "Concept": "概念",
    "Case study": "案例详情",
    "Live demo": "在线演示",
    "Browse all repositories ↗": "查看全部仓库 ↗",
    "Open live demo": "打开在线演示",
    "View on GitHub": "在 GitHub 查看",
    "01 · Overview": "01 · 概述",
    "02 · Problem & objective": "02 · 问题与目标",
    "03 · Solution": "03 · 解决方案",
    "04 · Key features": "04 · 主要功能",
    "05 · Technologies": "05 · 技术栈",
    "06 · Product visuals": "06 · 产品图片",
    "07 · Links": "07 · 链接",
    "From the training script": "来自训练脚本的数据",
    "← Previous": "← 上一个",
    "Next →": "下一个 →",
    "The details below are in English.": "以下详细内容为英文。",
    "Email": "邮箱",
    "Fastest way to reach me": "最快的联系方式",
    "Copied": "已复制",
    "Email copied": "邮箱已复制",
    "Link copied": "链接已复制",
    "Message copied": "消息已复制",
    "Please enter your name.": "请输入您的姓名。",
    "Please enter a valid email address.": "请输入有效的邮箱地址。",
    "Add a short subject (3+ characters).": "请填写简短的主题（至少 3 个字符）。",
    "Tell me a little more (10+ characters).": "请再多写一点（至少 10 个字符）。",
    "Your message is sent securely. I never share your details.": "您的消息将被安全发送，我绝不会分享您的信息。",
    "Sending opens your email app with the message ready to go.": "点击发送后，会打开您的邮件应用，消息已为您填好。",
    "No inbox is connected yet: sending copies your message and opens Messenger so you can paste it.": "点击发送会复制您的消息并打开 Messenger，方便您粘贴发送。",
    "Thank you — your message was sent. I'll get back to you soon.": "谢谢！您的消息已发送，我会尽快回复。",
    "Your email app should open with the message ready — just press send. Nothing opened? Write to": "您的邮件应用应已打开并填好消息，直接点击发送即可。没有打开？请写信至",
    "Sorry, that didn't go through. Please try again, or message me on": "抱歉，发送失败。请重试，或通过以下方式联系我：",
    "Your message is copied.": "您的消息已复制。",
    "Open Messenger": "打开 Messenger",
    "and paste it to send.": "并粘贴发送。",
  };

  const PAGE_ZH = [
    [".nav-links a[data-nav=home]", "首页"],
    [".nav-links a[data-nav=about]", "关于"],
    [".nav-links a[data-nav=work]", "项目"],
    [".nav-links a[data-nav=skills]", "技能"],
    [".nav-links a[data-nav=experience]", "经历"],
    [".nav-links a[data-nav=contact]", "联系"],
    [".nav-cta", "聊聊吧"],
    ["#mobileMenu nav a[href=\'#home\'] .mm-label", "首页"],
    ["#mobileMenu nav a[href=\'#about\'] .mm-label", "关于"],
    ["#mobileMenu nav a[href=\'#work\'] .mm-label", "项目"],
    ["#mobileMenu nav a[href=\'#skills\'] .mm-label", "技能"],
    ["#mobileMenu nav a[href=\'#experience\'] .mm-label", "经历"],
    ["#mobileMenu nav a[href=\'#contact\'] .mm-label", "联系"],
    [".mobile-menu-foot .btn-primary", "一起合作"],
    [".mm-kicker", "菜单"],
    ["[data-cv]", "下载简历", true],
    [".hn-its", "我是"],
    [".typing-pre", "一名"],
    [".hero-intro", "我是<strong>张明君</strong>（Sin Mong Horth），来自柬埔寨的开发者和数字产品构建者。我打造现代网站、应用程序、电商体验和智能工具——从最初的草图到真正上线的产品。"],
    [".hero-ctas a[href='#work']", "浏览我的作品 <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14m-6-6 6 6-6 6\"/></svg>"],
    [".hero-ctas a[href='#contact']", "联系我"],
    ["#about .kicker", "01 — 关于我"],
    ["#about-title", "我设计、开发并交付<span class=\"grad\">完整的产品</span>——从标志到支付流程。"],
    [".about-photo figcaption", "<span class=\"mono\">现居</span> 柬埔寨 🇰🇭"],
    [".about-body .lead", "我于 2023 年毕业于中国天津大学计算机科学专业，目前在西哈努克市一家本地互联网服务提供商担任技术人员。工作之余，我为柬埔寨人真实的买卖和工作方式打造数字产品：用手机、在 Telegram 里、用 KHQR 付款。"],
    [".about-body > p:not(.lead)", "我的项目从头到尾一手包办：塑造品牌、设计移动优先的界面、用 React 编写前端、用 FastAPI 编写后端、接入支付和 Telegram，并部署在小企业几乎不用花钱的基础设施上。"],
    [".principle:nth-child(1) h3", "为真实使用而做"],
    [".principle:nth-child(1) p", "库存绝不超卖，付款与银行记录逐笔核对，离线时草稿也不会丢失。"],
    [".principle:nth-child(2) h3", "本地优先"],
    [".principle:nth-child(2) p", "高棉语、英语和中文。Telegram 登录。KHQR。正是这些细节，让产品真正属于这里。"],
    [".principle:nth-child(3) h3", "设计即产品"],
    [".principle:nth-child(3) p", "每个项目都有自己的品牌、图标和设计系统——而不是换了标志的模板。"],
    [".interests .mono", "兴趣方向"],
    [".interests ul", "<li>电商与支付</li><li>Telegram 小程序</li><li>市场分析工具</li><li>语音与视频 AI</li><li>PWA</li><li>品牌系统</li>"],
    [".stat:nth-child(1) span", "精选公开项目"],
    [".stat:nth-child(2) span", "已上线的商店"],
    [".stat:nth-child(3) span", "界面语言（高棉语 · EN · 中文）"],
    [".stat:nth-child(4) span", "GitHub 公开仓库"],
    ["#work .kicker", "02 — 精选作品"],
    ["#work-title", "是真正的产品，<span class=\"grad\">不是练习项目。</span>"],
    ["#work .section-sub", "来自 <a href=\"https://github.com/Horth168?tab=repositories\" target=\"_blank\" rel=\"noopener noreferrer\">github.com/Horth168</a> 的七个公开项目。每个项目都标注了<em>已上线</em>、<em>已发布</em>、<em>毕业论文</em>或<em>开发中</em>——如实反映当前状态。"],
    ["[data-filter=all]", "全部"],
    ["[data-filter=live]", "已上线"],
    ["[data-filter=released]", "已发布"],
    ["[data-filter=thesis]", "毕业论文"],
    ["[data-filter=in-development]", "开发中"],
    [".archive-title", "更多 GitHub 项目"],
    ["#skills .kicker", "03 — 技能与技术"],
    ["#skills-title", "产品背后的<span class=\"grad\">技术栈。</span>"],
    ["#skills .section-sub", "这里的每项技术都在上面的公开仓库中用过。没有百分比——项目就是证明。"],
    ["#experience .kicker", "04 — 经历与教育"],
    ["#exp-title", "一路走来的<span class=\"grad\">历程。</span>"],
    ["#contact .kicker", "05 — 联系"],
    ["#contact-title", "有产品想法吗？<span class=\"grad\">一起把它做出来。</span>"],
    [".contact-intro > p", "告诉我您在做什么——网店、预约或点餐系统、Telegram 小程序，或者全新的东西。我会尽快回复。"],
    ["label[for=f-name]", "您的姓名"],
    ["label[for=f-email]", "邮箱地址"],
    ["label[for=f-subject]", "主题"],
    ["label[for=f-message]", "留言"],
    ["#sendBtn .btn-label", "发送消息"],
    [".footer-tag", "打造推动业务前进的数字体验。"],
    [".footer-nav a[href='#about']", "关于"],
    [".footer-nav a[href='#work']", "项目"],
    [".footer-nav a[href='#skills']", "技能"],
    [".footer-nav a[href='#experience']", "经历"],
    [".footer-nav a[href='#contact']", "联系"],
    [".footer-bottom > span", "© <span id=\"year\">2026</span> 张明君（Sin Mong Horth）。保留所有权利。"],
    ["#installFooter", "安装为应用"],
    [".footer-bottom a[href='#home']", "返回顶部 ↑"],
    ["[data-tab=home] span", "首页"],
    ["[data-tab=work] span", "作品"],
    ["[data-tab=skills] span", "技能"],
    ["[data-tab=about] span", "关于"],
    ["[data-tab=contact] span", "联系"],
    ["#ios-title", "在 iPhone 上安装 Horth"],
    ["#iosSheet li:nth-child(1)", "在 Safari 中点击<b>分享</b>按钮 " + SHARE_SVG + "。"],
    ["#iosSheet li:nth-child(2)", "选择<b>添加到主屏幕</b>。"],
    ["#iosSheet li:nth-child(3)", "点击<b>添加</b>——它会像应用一样全屏打开。"],
    ["[data-close-sheet]", "知道了"],
  ];

  const DATA_ZH = {
    roles: ["网页开发者", "应用开发者", "产品构建者", "AI 爱好者", "网络技术员"],
    availability: "在柬埔寨打造产品",
    projects: {
      nexcv: { category: "职业科技 · SaaS", tagline: "你的职业，你的下一步。", summary: "为柬埔寨打造的多语言简历和求职信生成器——一个后端同时支持网站、Telegram 小程序和 Telegram 机器人。" },
      ticketnest: { category: "票务交易平台 · 电商", tagline: "演出现场的座位，来自去不了的粉丝。", summary: "面向柬埔寨的 K-pop 演唱会门票转售平台。粉丝用 KHQR 付款，并通过 Telegram 收到门票。" },
      iceq: { category: "电商 · 收银系统", tagline: "一家完整的球鞋店——线上、门店和 Telegram 里。", summary: "可安装的球鞋商店，配有收银系统（POS）、管理后台和自动确认的 KHQR 付款。支持英语和高棉语，浅色和深色模式。" },
      lagom: { category: "餐饮科技 · 扫码点餐 · POS", tagline: "恰到好处 · 美食 · 饮品 · 时光", summary: "餐厅点餐、收银和管理平台：顾客扫描桌上的二维码点餐并付款；员工使用厨房显示屏、收银系统和管理后台。" },
      tpo: { category: "交易分析 · Pine Script", tagline: "免费开源的 TradingView 市场轮廓指标。", summary: "开源的 TradingView TPO / 市场轮廓（Market Profile）指标，包含 POC、价值区域、单一印记、初始平衡、仪表盘和提醒。" },
      khmerdub: { category: "桌面应用 · 语音与视频 AI", tagline: "把视频变成带字幕的高棉语配音视频。", summary: "一款 Windows 桌面编辑器，可将视频转写、翻译并配音成高棉语，烧录高棉语字幕，再按各社交平台的格式导出。" },
      facemask: { category: "计算机视觉 · 深度学习", tagline: "我的毕业论文，完成于新冠疫情期间——基于深度学习的实时口罩检测。", summary: "我在天津大学的计算机科学毕业论文项目：一个基于 MobileNetV2 的模型，能在照片和实时视频中检测人们是否佩戴口罩。" },
    },
    archive: { Fetchly: { category: "可安装的 PWA", desc: "用于保存您拥有或有权下载的媒体的 PWA，配有 Flask API。" } },
    skills: {
      frontend: { title: "前端", blurb: "快速、响应式的界面和设计系统。" },
      backend: { title: "后端", blurb: "安全处理资金、库存和账户的 API。" },
      mobile: { title: "移动端与应用", blurb: "无需应用商店的类应用体验。" },
      design: { title: "UI / UX 与品牌", blurb: "产品品牌、标志和移动优先的界面。" },
      data: { title: "数据库与云", blurb: "适合免费套餐、可扩展的基础设施。" },
      languages: { title: "编程语言", blurb: "从产品代码到系统类课程。" },
      tools: { title: "工具与平台", blurb: "项目构建和发布所用的工具。" },
    },
    timeline: [
      { when: "2023 — 至今", title: "技术人员", place: "西哈努克市本地互联网公司", text: "负责网络基础设施，业余时间打造数字产品。" },
      { when: "2019 — 2023", title: "计算机科学学士", place: "中国天津大学", text: "操作系统、计算机网络、计算机体系结构以及异构计算实验。" },
      { when: "2017 — 2018", title: "预科", place: "柬埔寨理工学院" },
      { when: "2014 — 2016", title: "高中毕业", place: "洪森友谊高中" },
    ],
  };


  const PACK = { km: { UI: UI_KM, PAGE: PAGE_KM, DATA: DATA_KM }, zh: { UI: UI_ZH, PAGE: PAGE_ZH, DATA: DATA_ZH } }[LANG];
  const t = (s) => (PACK && PACK.UI[s]) || s;

  function applyPage() {
    if (!PACK) return;
    for (const [sel, html, all] of PACK.PAGE) {
      const els = all ? document.querySelectorAll(sel) : [document.querySelector(sel)];
      els.forEach((el) => { if (el) el.innerHTML = html; });
    }
    document.title = LANGS[LANG].title;
  }

  function applyData() {
    if (!PACK) return;
    const D = PACK.DATA, S = window.SITE;
    if (S) {
      S.roles = D.roles;
      if (S.availability) S.availability.label = D.availability;
    }
    (window.PROJECTS || []).forEach((p) => Object.assign(p, D.projects[p.id] || {}));
    (window.ARCHIVE || []).forEach((a) => Object.assign(a, D.archive[a.title] || {}));
    (window.SKILLS || []).forEach((c) => Object.assign(c, D.skills[c.id] || {}));
    (window.TIMELINE || []).forEach((e, i) => Object.assign(e, D.timeline[i] || {}));
  }

  function go(code) {
    if (code === LANG) return;
    set(code);
    // Drop ?lang and any #section, then do a real reload from the top.
    // (Replacing a URL that only differs by its #hash just scrolls, it never reloads.)
    const u = new URL(location.href); u.searchParams.delete("lang"); u.hash = "";
    history.replaceState(null, "", u.pathname + u.search);
    try { history.scrollRestoration = "manual"; } catch {}
    scrollTo(0, 0);
    location.reload();
  }

  function addSwitch() {
    const GLOBE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
    // Desktop / top bar: button + small menu
    const wrap = document.createElement("div");
    wrap.className = "lang-pick";
    wrap.innerHTML = `<button type="button" class="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="Language: ${LANGS[LANG].name}">${GLOBE}<span>${LANGS[LANG].label}</span></button>
      <div class="lang-menu" role="menu" hidden>${Object.entries(LANGS).map(([c, l]) => `<button type="button" role="menuitemradio" aria-checked="${c === LANG}" lang="${l.html}" data-lang="${c}">${l.name}</button>`).join("")}</div>`;
    const btn = wrap.querySelector(".lang-btn"), menu = wrap.querySelector(".lang-menu");
    const close = () => { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); };
    btn.addEventListener("click", (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute("aria-expanded", String(!menu.hidden)); });
    document.addEventListener("click", close);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    menu.addEventListener("click", (e) => { const b = e.target.closest("[data-lang]"); if (b) go(b.dataset.lang); });
    document.getElementById("themeBtn")?.before(wrap);
    // Phone menu: three buttons in a row
    const seg = document.createElement("div");
    seg.className = "lang-seg";
    seg.setAttribute("role", "group");
    seg.setAttribute("aria-label", "Language");
    seg.innerHTML = Object.entries(LANGS).map(([c, l]) => `<button type="button" lang="${l.html}" data-lang="${c}" aria-pressed="${c === LANG}">${l.label}</button>`).join("");
    seg.addEventListener("click", (e) => { const b = e.target.closest("[data-lang]"); if (b) go(b.dataset.lang); });
    document.querySelector(".mobile-menu-foot")?.prepend(seg);
  }

  window.I18N = { t, applyPage, applyData, addSwitch };
  window.t = t;
})();
