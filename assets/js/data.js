/* ==========================================================================
   SITE DATA — edit this file to update the portfolio. No build step needed.
   Every project here is a PUBLIC repository on github.com/Horth168.
   Status values: "live" | "in-development" | "released" | "thesis" | "concept"
   ========================================================================== */

window.SITE = {
  name: "Sin Mong Horth",
  shortName: "Horth",
  role: "Digital Product Builder",
  location: "Cambodia",

  /* Availability pill in the hero.
     enabled: show/hide it. state: "available" (green), "limited" (amber), "neutral" (blue).
     Change the label to whatever is true right now. */
  availability: {
    enabled: true,
    state: "neutral",
    label: "Building products in Cambodia",
  },

  /* Put a real PDF at /assets/cv.pdf and set this to "/assets/cv.pdf"
     to show the "Download CV" buttons. Left empty = buttons stay hidden. */
  cvUrl: "",

  /* Contact. Leave email empty to hide the email card and copy button.
     formEndpoint: a form service URL that accepts POST JSON (e.g. Formspree:
     "https://formspree.io/f/xxxxxxx"). Empty = the form prepares your message,
     copies it, and opens Facebook Messenger so the visitor can send it. */
  email: "monghorth@gmail.com",
  formEndpoint: "",
  messengerUrl: "https://m.me/Monghorth",

  socials: [
    { id: "github", label: "GitHub", handle: "@Horth168", url: "https://github.com/Horth168" },
    { id: "linkedin", label: "LinkedIn", handle: "Sin Monghorth", url: "https://www.linkedin.com/in/sin-monghorth-929075374/" },
    { id: "facebook", label: "Facebook", handle: "Monghorth", url: "https://www.facebook.com/Monghorth" },
    { id: "instagram", label: "Instagram", handle: "@__horth__", url: "https://www.instagram.com/__horth__/" },
  ],

  /* Typed one after another in the hero ("I'm a ..."). */
  roles: ["Web Developer", "App Developer", "Product Builder", "AI Enthusiast", "Network Technician"],

  specialties: [
    "business web apps",
    "e-commerce stores",
    "Telegram Mini Apps",
    "payment flows with KHQR",
    "trading tools",
    "installable PWAs",
  ],
};

/* --------------------------------------------------------------------------
   PROJECTS — order here = order on the page. `featured: true` = large layout.
   visual: which mockup the page draws ("nexcv" | "ticketnest" | "iceq" |
   "lagom" | "tpo" | "khmerdub"). Images live in /assets/img/projects/.
   `illustrative: true` on a gallery item marks a drawn mockup, not a screenshot.
   -------------------------------------------------------------------------- */
window.PROJECTS = [
  {
    id: "nexcv",
    title: "NexCV",
    tagline: "Your Career. Your Next Move.",
    category: "Career technology · SaaS",
    status: "in-development",
    year: "2026",
    accent: "#6E8EF5",
    visual: "nexcv",
    summary:
      "A multilingual CV and cover-letter builder made for Cambodia — one backend serving a website, a Telegram Mini App and a Telegram bot.",
    overview:
      "NexCV lets people write a professional CV in Khmer, English or Chinese, switch between 22 template designs without retyping anything, and download a print-quality PDF. The website, the Telegram Mini App and the bot share one account, one database and one API.",
    problem:
      "Most CV tools are built for English only and break Khmer text in PDFs. Job seekers in Cambodia also live inside Telegram, not in desktop browsers.",
    solution:
      "Content and design are separated: a CV is JSON content, a template is design config, so switching templates never touches content. One server-side renderer produces the live preview, the share link and the PDF (headless Chromium), so the preview is exactly what you download — with correct Khmer shaping.",
    features: [
      "22 CV template designs, rendered server-side",
      "Khmer · English · 中文 interface and documents",
      "PDF export with embedded fonts and selectable text",
      "Guest editing first — drafts kept offline in IndexedDB",
      "Autosave with optimistic locking (no lost edits)",
      "Premium unlocked only on the server (ABA KHQR or Telegram Stars)",
      "Telegram Mini App with automatic sign-in",
      "Private share links and an admin dashboard",
    ],
    stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "FastAPI", "PostgreSQL", "Alembic", "Cloudflare R2", "Telegram Bot API", "Chromium PDF"],
    repo: "https://github.com/Horth168/nexcv",
    live: "",
    cover: "assets/img/projects/nexcv-cover.webp",
    gallery: [
      { src: "assets/img/projects/nexcv-aurum.webp", caption: "Template render — Aurum" },
      { src: "assets/img/projects/nexcv-meridian.webp", caption: "Template render — Meridian" },
      { src: "assets/img/projects/nexcv-cobalt.webp", caption: "Template render — Cobalt" },
      { src: "assets/img/projects/nexcv-executive-gold.webp", caption: "Template render — Executive Gold" },
    ],
    featured: true,
  },
  {
    id: "ticketnest",
    title: "TicketNest",
    tagline: "Your seat at the show, from fans who can't go.",
    category: "Ticket marketplace · E-commerce",
    status: "live",
    year: "2026",
    accent: "#B07CFF",
    visual: "ticketnest",
    summary:
      "A K-pop concert ticket resale marketplace for Cambodia. Fans pay with KHQR and receive their ticket on Telegram.",
    overview:
      "TicketNest connects fans who can't attend with fans who want a seat. Sellers list tickets with proof, the owner approves them, buyers check out with a KHQR code, and the ticket is delivered through Telegram. One backend serves the website, admin dashboard, bot and Mini App.",
    problem:
      "Fan-to-fan resale usually happens in chat groups with no verification, no held stock and screenshots as 'proof of payment' — easy to scam, hard to trust.",
    solution:
      "Every listing is reviewed before it goes on sale. Tickets are held at checkout so nothing is oversold. Payments are confirmed only from the bank's own message: the amount must match exactly one open order and each transaction ID can be used once (a database UNIQUE constraint).",
    features: [
      "Buyer and seller accounts with Google / Telegram sign-in",
      "Seat map, concert pages and 'Notify me' alerts",
      "KHQR payment per order (EMVCo, CRC-16)",
      "Automatic payment matching from ABA PayWay messages",
      "Invoice PDFs, email receipts and Telegram notifications",
      "Seller wallet with pending → available earnings and withdrawals",
      "Telegram bot and Telegram Mini App",
      "Admin dashboard: listings review, orders, payouts, reports",
    ],
    stack: ["React 18", "Vite", "Tailwind CSS", "Python", "FastAPI", "SQLAlchemy", "PostgreSQL (Neon)", "Cloudflare R2", "Telegram Bot API", "Brevo"],
    repo: "https://github.com/Horth168/ticketnest",
    live: "https://ticketnest-web.onrender.com",
    cover: "assets/img/projects/ticketnest-cover.webp",
    gallery: [
      { src: "assets/img/projects/shot-ticketnest-home.webp", caption: "Real screenshot — home page" },
      { src: "assets/img/projects/shot-ticketnest-concerts.webp", caption: "Real screenshot — concert listings with filters" },
      { src: "assets/img/projects/shot-ticketnest-event.webp", caption: "Real screenshot — concert page with ticket categories" },
      { src: "assets/img/projects/shot-ticketnest-event-phone.webp", caption: "Real screenshot — concert page on a phone" },
      { src: "assets/img/projects/ticketnest-event-demo.webp", caption: "Demo event artwork (marked 'not for sale')" },
      { src: "assets/img/projects/ticketnest-banner.webp", caption: "TicketNest brand banner" },
    ],
    featured: true,
  },
  {
    id: "iceq",
    title: "IceQ Sole",
    tagline: "A complete sneaker shop — online, in-store and in Telegram.",
    category: "E-commerce · Point of sale",
    status: "live",
    year: "2026",
    accent: "#8FD6F5",
    visual: "iceq",
    summary:
      "An installable sneaker store with a point of sale, an admin dashboard and KHQR payments that confirm themselves. English and Khmer, light and dark.",
    overview:
      "IceQ Sole is a full shop built on free-tier services: a React PWA storefront, a separate owner dashboard with POS, and a FastAPI backend that handles stock, orders and payments. Customers can also shop inside a Telegram Mini App.",
    problem:
      "Official payment gateways need a registered company and fees, which a small shop doesn't have — yet customers expect instant confirmation and the owner needs real stock control.",
    solution:
      "The shop uploads its own ABA merchant QR. A listener reads the bank's payment messages and matches each one to its order, so the customer's page turns 'Paid' by itself and the owner gets a Telegram alert — no human step.",
    features: [
      "Catalogue with brands, colours, sizes and reviews",
      "Bag, discount codes, guest or account checkout",
      "ABA KHQR, bank transfer and cash on delivery",
      "Google and Telegram sign-in, wish list, order tracking",
      "Khmer and English, light and dark mode",
      "Installable PWA and Telegram Mini App",
      "Owner dashboard with sales reports and Excel export",
      "In-store POS: barcode scan, USD/riel change, 80 mm receipts",
    ],
    stack: ["React 18", "Vite", "Tailwind CSS", "PWA", "FastAPI", "PostgreSQL (Neon)", "Cloudflare R2", "Recharts", "Telegram Bot API", "Docker"],
    repo: "https://github.com/Horth168/iceq-sole",
    live: "https://iceq-sole-store.onrender.com",
    cover: "assets/img/projects/iceq-hero.webp",
    gallery: [
      { src: "assets/img/projects/shot-iceq-home.webp", caption: "Real screenshot — store home page" },
      { src: "assets/img/projects/shot-iceq-shop.webp", caption: "Real screenshot — catalogue with filters" },
      { src: "assets/img/projects/shot-iceq-product.webp", caption: "Real screenshot — product page" },
      { src: "assets/img/projects/shot-iceq-product-phone.webp", caption: "Real screenshot — product page on a phone" },
      { src: "assets/img/projects/iceq-court.webp", caption: "Catalogue photo — Air Jordan 1 (store seed data)" },
      { src: "assets/img/projects/iceq-j1-red.webp", caption: "Catalogue photo — Air Jordan 1 Low" },
      { src: "assets/img/projects/iceq-dunk-mint.webp", caption: "Catalogue photo — Dunk Low" },
      { src: "assets/img/projects/iceq-runner-blue.webp", caption: "Catalogue photo — running shoe" },
      { src: "assets/img/projects/iceq-samba.webp", caption: "Catalogue photo — Samba OG" },
      { src: "assets/img/projects/iceq-j4.webp", caption: "Catalogue photo — Jordan 4" },
    ],
    featured: true,
  },
  {
    id: "lagom",
    title: "LAGOM",
    tagline: "Just the right amount. · Food · Drinks · Moments",
    category: "Restaurant tech · QR ordering · POS",
    status: "in-development",
    year: "2026",
    accent: "#C58B50",
    visual: "lagom",
    summary:
      "A restaurant ordering, POS and management platform: customers scan the table QR, order and pay; staff run the kitchen display, POS and admin.",
    overview:
      "LAGOM is one React PWA split by route — customer ordering at the table, a Telegram Mini App for pickup, a cashier POS, live kitchen displays per station, and an owner dashboard for menu, inventory and finance — backed by FastAPI with live updates over WebSockets.",
    problem:
      "Small restaurants juggle paper orders, a separate POS and chat messages to the kitchen. Customers wait to order and wait again to pay.",
    solution:
      "Each table gets a QR code. Orders flow straight to the right kitchen station in real time, payment happens on the customer's phone with KHQR, and the owner sees orders, stock and money in one dashboard.",
    features: [
      "QR table ordering with live order tracking",
      "Digital menu with photos, prices and deals",
      "Cashier POS with discounts and 80 mm receipts",
      "Kitchen display per station (kitchen, drinks, dessert)",
      "Menu, inventory and finance management",
      "ABA KHQR and cash payments",
      "Telegram alerts and a Telegram Mini App",
      "Staff roles, permissions and languages",
    ],
    stack: ["React 19", "Vite", "Tailwind CSS 4", "PWA", "FastAPI", "WebSockets", "PostgreSQL (Neon)", "Cloudflare R2", "Telegram Bot API"],
    repo: "https://github.com/Horth168/lagom-restaurant",
    live: "",
    cover: "assets/img/projects/lagom-lort-cha.webp",
    gallery: [
      { src: "assets/img/projects/lagom-lort-cha.webp", caption: "Menu photo used in the app — Lort Cha" },
      { src: "assets/img/projects/lagom-bai-sach-chrouk.webp", caption: "Menu photo used in the app — Bai Sach Chrouk" },
    ],
    featured: false,
  },
  {
    id: "tpo",
    title: "TPO Market Profile",
    tagline: "Market Profile for TradingView, free and open source.",
    category: "Trading analytics · Pine Script",
    status: "released",
    year: "2026",
    accent: "#E3B341",
    visual: "tpo",
    summary:
      "An open-source TPO / Market Profile indicator for TradingView with POC, value area, single prints, Initial Balance, a dashboard and alerts.",
    overview:
      "A TradingView indicator (Pine Script v6) that draws a letter profile for every session — useful for reading auction structure on markets like XAUUSD. It works on the free TradingView plan.",
    problem:
      "Market Profile tools are usually paid or locked to specific platforms, and most free scripts skip the details traders actually read: single prints, naked POCs and Initial Balance.",
    solution:
      "A carefully specified profile: one row size for the whole chart, 30-minute letter periods, a 70 % value area built outward from the POC with clear tie rules, and alerts for the events a TPO trader watches.",
    features: [
      "Letter profiles for the live session and up to 30 past sessions",
      "POC, VAH, VAL with tags and optional value-area shading",
      "Single prints and naked POCs, extended until traded through",
      "Initial Balance with extensions, session open / close",
      "Dashboard: VA width, IB, TPO count, day type and shape",
      "Alerts: POC / VAH / VAL crosses, IB breakout, retests",
    ],
    stack: ["Pine Script v6", "TradingView"],
    repo: "https://github.com/Horth168/tpo-market-profile",
    live: "",
    cover: "assets/img/projects/tpo-poster.webp",
    gallery: [
      { src: "assets/img/projects/tpo-demo.webp", caption: "Demo recording from the repository (animated)" },
    ],
    note: "An analysis tool only. It does not give trading advice or promise any result.",
    featured: false,
  },
  {
    id: "khmerdub",
    title: "Khmer Dub Studio",
    tagline: "Turn a video into a Khmer-dubbed video with subtitles.",
    category: "Desktop app · Speech & video AI",
    status: "released",
    year: "2026",
    accent: "#3B82F6",
    visual: "khmerdub",
    summary:
      "A Windows desktop editor that transcribes, translates and dubs videos into Khmer with burned-in Khmer subtitles, then exports for each social platform.",
    overview:
      "Khmer Dub Studio (v3.8.0) is a PyQt6 + FFmpeg editor. It reads on-screen subtitles with OCR or transcribes speech, translates to Khmer, generates male and female Khmer voices, mixes the audio and exports one file per platform in a single click.",
    problem:
      "Dubbing a series into Khmer by hand means transcribing, translating, recording and re-timing every line — hours of work per episode.",
    solution:
      "An editor that automates the pipeline end to end while keeping the editor in control: every line can be reviewed, layouts are saved as templates for a whole series, and exports are sized for YouTube, TikTok, Instagram and Facebook.",
    features: [
      "Speech-to-text with faster-whisper and FunASR engines",
      "Reads on-screen Chinese subtitles with OCR (ONNX)",
      "Translation to Khmer and Khmer voices (male / female)",
      "Burned-in Khmer subtitles with style control",
      "Layout templates for a whole series, undo for everything",
      "One-click export for several platforms at once",
      "GPU acceleration with CPU fallback",
    ],
    stack: ["Python 3.11", "PyQt6", "FFmpeg", "faster-whisper", "ONNX Runtime", "OpenCV"],
    repo: "https://github.com/Horth168/KhmerDubStudio",
    live: "",
    cover: "",
    gallery: [],
    illustrativeOnly: true,
    featured: false,
  },
  {
    id: "facemask",
    title: "Face Mask Detection",
    tagline: "My graduation thesis, built during COVID-19 — real-time mask detection with deep learning.",
    category: "Computer vision · Deep learning",
    status: "thesis",
    year: "2023",
    accent: "#A855F7",
    visual: "facemask",
    summary:
      "My Computer Science thesis project at Tianjin University: a MobileNetV2 model that detects whether people are wearing face masks in photos and live video.",
    overview:
      "A face mask detection system built with OpenCV, Keras/TensorFlow and deep learning. A face detector finds every face in the frame, then a MobileNetV2-based classifier labels each one Mask or No Mask with a confidence score. It runs on single images and real-time video, and a Streamlit web app lets anyone upload an image to test it.",
    problem:
      "I built this while the world was living through COVID-19 and masks were required almost everywhere. Checking mask use at entrances by hand was slow and inconsistent. An automatic checker had to be accurate yet light enough for low-power devices.",
    solution:
      "Transfer learning on MobileNetV2 — a compact network designed for mobile and embedded hardware — trained on with-mask / without-mask images, combined with an OpenCV face detector. The trained model is also exported to ONNX so it can run outside TensorFlow.",
    features: [
      "Detects multiple faces per image or video frame",
      "Mask / No Mask label with confidence score",
      "Real-time detection from a webcam video stream",
      "MobileNetV2 transfer learning (Keras / TensorFlow)",
      "Evaluation with scikit-learn classification reports",
      "Streamlit web app for image upload",
      "Model export to ONNX",
    ],
    facts: [["1,376", "training images (690 mask · 686 no mask)"], ["224×224", "input size"], ["35", "epochs"], ["80 / 20", "train / test split"]],
    stack: ["Python", "TensorFlow / Keras", "MobileNetV2", "OpenCV", "scikit-learn", "Streamlit", "ONNX"],
    repo: "https://github.com/Horth168/Face-Mask-Detection-Project",
    live: "",
    cover: "assets/img/projects/fm-selfie-detect.webp",
    gallery: [
      { src: "assets/img/projects/fm-real-app-result.webp", caption: "Real screenshot — Streamlit web app after processing an image" },
      { src: "assets/img/projects/fm-real-webcam-mixed.webp", caption: "Real webcam test — one mask, two no mask" },
      { src: "assets/img/projects/fm-real-webcam-group.webp", caption: "Real webcam test — two people with masks" },
      { src: "assets/img/projects/fm-real-webcam-single.webp", caption: "Real webcam test — single face" },
      { src: "assets/img/projects/fm-real-app-home.webp", caption: "Real screenshot — Streamlit web app home page" },
      { src: "assets/img/projects/facemask-team.webp", caption: "Real output from the repository — group photo" },
      { src: "assets/img/projects/fm-selfie-detect.webp", caption: "Illustration — Unsplash photo, labels drawn for this portfolio" },
    ],
    featured: false,
  },
];

/* More public work — compact list under the featured projects. */
window.ARCHIVE = [
  { title: "Fetchly", category: "Installable PWA", desc: "Media saver PWA for content you own or may download, with a Flask API.", stack: ["React", "Flask", "PWA"], repo: "https://github.com/Horth168/media-downloader", live: "", img: "" },
];

/* --------------------------------------------------------------------------
   SKILLS — only technologies used in the public repositories above.
   icon = Simple Icons slug (https://simpleicons.org), or "" for a text badge.
   -------------------------------------------------------------------------- */
window.SKILLS = [
  { id: "frontend", title: "Frontend", blurb: "Fast, responsive interfaces and design systems.", items: [
    ["React", "react"], ["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Vite", "vite"], ["Tailwind CSS", "tailwindcss"], ["HTML5", "html5"], ["CSS3", "css"], ["React Router", "reactrouter"] ] },
  { id: "backend", title: "Backend", blurb: "APIs that handle money, stock and accounts safely.", items: [
    ["Python", "python"], ["FastAPI", "fastapi"], ["SQLAlchemy", "sqlalchemy"], ["Pydantic", "pydantic"], ["Flask", "flask"], ["WebSockets", ""], ["JWT auth", "jsonwebtokens"] ] },
  { id: "mobile", title: "Mobile & Apps", blurb: "App-like experiences without an app store.", items: [
    ["Progressive Web Apps", "pwa"], ["Telegram Mini Apps", "telegram"], ["Telegram Bots", "telegram"], ["PyQt6 desktop", "qt"] ] },
  { id: "design", title: "UI / UX & Brand", blurb: "Product branding, logos and mobile-first UI.", items: [
    ["Mobile-first UI", ""], ["Design systems", ""], ["Logo & brand kits", ""], ["Dark / light themes", ""], ["Bilingual UX (KM · EN · 中文)", ""] ] },
  { id: "data", title: "Database & Cloud", blurb: "Free-tier friendly infrastructure that scales.", items: [
    ["PostgreSQL", "postgresql"], ["Neon", ""], ["SQLite", "sqlite"], ["Cloudflare R2", "cloudflare"], ["Render", "render"], ["Vercel", "vercel"], ["Firebase", "firebase"], ["Docker", "docker"] ] },
  { id: "languages", title: "Languages", blurb: "From product code to systems coursework.", items: [
    ["Python", "python"], ["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Pine Script", "tradingview"], ["C / C++", "cplusplus"], ["CUDA", "nvidia"], ["SQL", ""] ] },
  { id: "tools", title: "Tools & Platforms", blurb: "What the projects are built and shipped with.", items: [
    ["Git & GitHub", "github"], ["GitHub Actions", "githubactions"], ["Cloudflare Workers", "cloudflareworkers"], ["FFmpeg", "ffmpeg"], ["OpenCV", "opencv"], ["TradingView", "tradingview"], ["KHQR / ABA PayWay", ""] ] },
];

/* Education & experience — from the previous version of this site. */
window.TIMELINE = [
  { when: "2023 — Present", title: "Technical Staff", place: "Local ISP company, Sihanoukville", kind: "work", text: "Working on network infrastructure while building digital products on the side." },
  { when: "2019 — 2023", title: "B.Sc. Computer Science", place: "Tianjin University, China", kind: "edu", text: "Operating systems, networking, computer architecture and heterogeneous computing labs." },
  { when: "2017 — 2018", title: "Foundation Year", place: "Institute of Technology of Cambodia", kind: "edu", text: "" },
  { when: "2014 — 2016", title: "High School Diploma", place: "HunSen Mitthapheap High School", kind: "edu", text: "" },
];
