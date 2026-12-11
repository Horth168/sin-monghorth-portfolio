/* ==========================================================================
   LANGUAGE — English (default) and Khmer (ខ្មែរ).
   The Khmer text is a draft: edit any line below to improve the wording.
   Switching language saves the choice and reloads the page.
   - PAGE:  text in index.html, found by CSS selector
   - UI:    labels used by app.js, keyed by their English text
   - DATA:  project / skills / timeline text, keyed by id
   Anything without a Khmer entry simply stays in English.
   ========================================================================== */
(function () {
  const saved = (() => { try { return localStorage.getItem("smh-lang"); } catch { return null; } })();
  const q = new URLSearchParams(location.search).get("lang");
  const LANG = q === "km" || q === "en" ? q : saved === "km" ? "km" : "en";
  if (q === "km" || q === "en") { try { localStorage.setItem("smh-lang", q); } catch {} }
  window.LANG = LANG;
  document.documentElement.lang = LANG === "km" ? "km" : "en";

  if (LANG === "km") {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Khmer:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(l);
  }

  const UI = {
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

  const PAGE = [
    [".nav-links a[data-nav=home]", "ទំព័រដើម"],
    [".nav-links a[data-nav=about]", "អំពីខ្ញុំ"],
    [".nav-links a[data-nav=work]", "គម្រោង"],
    [".nav-links a[data-nav=skills]", "ជំនាញ"],
    [".nav-links a[data-nav=experience]", "បទពិសោធន៍"],
    [".nav-links a[data-nav=contact]", "ទំនាក់ទំនង"],
    [".nav-cta", "តោះនិយាយគ្នា"],
    ["#mobileMenu nav a[href='#home']", "ទំព័រដើម"],
    ["#mobileMenu nav a[href='#about']", "អំពីខ្ញុំ"],
    ["#mobileMenu nav a[href='#work']", "គម្រោង"],
    ["#mobileMenu nav a[href='#skills']", "ជំនាញ"],
    ["#mobileMenu nav a[href='#experience']", "បទពិសោធន៍"],
    ["#mobileMenu nav a[href='#contact']", "ទំនាក់ទំនង"],
    [".mobile-menu-foot .btn-primary", "តោះធ្វើការជាមួយគ្នា"],
    ["[data-cv]", "ទាញយក CV", true],
    [".hn-its", "នេះគឺ"],
    [".typing-pre", "ខ្ញុំជា"],
    [".hero-intro", "ខ្ញុំគឺ <strong>Sin Mong Horth</strong> — អ្នកអភិវឌ្ឍន៍ និងអ្នកបង្កើតផលិតផលឌីជីថលមកពីកម្ពុជា។ ខ្ញុំបង្កើតគេហទំព័រទំនើប កម្មវិធី ហាងអនឡាញ និងឧបករណ៍ឆ្លាតវៃ ចាប់ពីគំនិតដំបូង រហូតដល់ផលិតផលដែលដំណើរការពិតប្រាកដ។"],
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
    [".footer-bottom > span", "© <span id=\"year\">2026</span> Sin Mong Horth។ រក្សាសិទ្ធិគ្រប់យ៉ាង។"],
    ["#installFooter", "ដំឡើងជាកម្មវិធី"],
    [".footer-bottom a[href='#home']", "ត្រឡប់ទៅលើ ↑"],
    ["[data-tab=home] span", "ដើម"],
    ["[data-tab=work] span", "ស្នាដៃ"],
    ["[data-tab=skills] span", "ជំនាញ"],
    ["[data-tab=about] span", "អំពី"],
    ["[data-tab=contact] span", "ទាក់ទង"],
    ["#ios-title", "ដំឡើង Horth លើ iPhone របស់អ្នក"],
    ["#iosSheet li:nth-child(2)", "ជ្រើសរើស <b>Add to Home Screen</b>។"],
    ["#iosSheet li:nth-child(3)", "ចុច <b>Add</b> — វានឹងបើកពេញអេក្រង់ដូចកម្មវិធីមួយ។"],
    ["[data-close-sheet]", "យល់ហើយ"],
  ];

  const DATA = {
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

  const t = (s) => (LANG === "km" && UI[s]) || s;

  function applyPage() {
    if (LANG !== "km") return;
    for (const [sel, html, all] of PAGE) {
      const els = all ? document.querySelectorAll(sel) : [document.querySelector(sel)];
      els.forEach((el) => { if (el) el.innerHTML = html; });
    }
    document.title = "Sin Mong Horth — អ្នកបង្កើតផលិតផលឌីជីថល";
  }

  function applyData() {
    if (LANG !== "km") return;
    const S = window.SITE;
    if (S) {
      S.roles = DATA.roles;
      if (S.availability) S.availability.label = DATA.availability;
    }
    (window.PROJECTS || []).forEach((p) => Object.assign(p, DATA.projects[p.id] || {}));
    (window.ARCHIVE || []).forEach((a) => Object.assign(a, DATA.archive[a.title] || {}));
    (window.SKILLS || []).forEach((c) => Object.assign(c, DATA.skills[c.id] || {}));
    (window.TIMELINE || []).forEach((e, i) => Object.assign(e, DATA.timeline[i] || {}));
  }

  function addSwitch() {
    const make = (cls) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = cls;
      b.lang = LANG === "km" ? "en" : "km";
      b.textContent = LANG === "km" ? "EN" : "ខ្មែរ";
      b.setAttribute("aria-label", LANG === "km" ? "Switch to English" : "ប្តូរទៅភាសាខ្មែរ");
      b.addEventListener("click", () => {
        try { localStorage.setItem("smh-lang", LANG === "km" ? "en" : "km"); } catch {}
        const u = new URL(location.href); u.searchParams.delete("lang"); location.replace(u);
      });
      return b;
    };
    document.getElementById("themeBtn")?.before(make("lang-btn"));
    document.querySelector(".mobile-menu-foot")?.prepend(make("lang-btn lang-btn-wide"));
  }

  window.I18N = { t, applyPage, applyData, addSwitch };
  window.t = t;
})();
