/* ==========================================================================
   SIN MONG HORTH — site behaviour (vanilla JS, no build step)
   ========================================================================== */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const I18N = window.I18N || { t: (x) => x, applyPage() {}, applyData() {}, addSwitch() {} };
  const t = I18N.t;
  I18N.applyData();
  I18N.applyPage();
  I18N.addSwitch();
  const SITE = window.SITE || {};
  const PROJECTS = window.PROJECTS || [];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (url) => `href="${esc(url)}" target="_blank" rel="noopener noreferrer"`;

  /* ---------------- Icons ---------------- */
  const ICON = {
    github: '<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/>',
    linkedin: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>',
    facebook: '<path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.6-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/>',
    instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/>',
    mail: '<path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13zm2 .9v.3l8 5.3 8-5.3v-.3H4zm16 2.7-7.4 4.9a1 1 0 0 1-1.2 0L4 9.1V18h16V9.1z"/>',
    messenger: '<path d="M12 0C5.2 0 0 5 0 11.7c0 3.5 1.4 6.5 3.8 8.6.2.2.3.4.3.7l.1 2.1c0 .7.7 1.1 1.3.9l2.4-1c.2-.1.4-.1.6 0 1.1.3 2.3.5 3.5.5 6.8 0 12-5 12-11.7S18.8 0 12 0zm7.2 8.9-3.5 5.6c-.6.9-1.8 1.1-2.6.5l-2.8-2.1a.7.7 0 0 0-.9 0l-3.8 2.9c-.5.4-1.2-.2-.8-.8l3.5-5.6c.6-.9 1.8-1.1 2.6-.5l2.8 2.1c.3.2.6.2.9 0l3.8-2.9c.5-.4 1.2.2.8.8z"/>',
  };
  const svgIcon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[name] || ""}</svg>`;
  const STROKE = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6m0-6L10 14M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
    gh: '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke:none">' + ICON.github + "</svg>",
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  };

  /* ---------------- Toast ---------------- */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg, action) {
    toastEl.innerHTML = `<span>${esc(msg)}</span>`;
    if (action) {
      const b = document.createElement("button");
      b.textContent = action.label;
      b.addEventListener("click", action.onClick);
      toastEl.appendChild(b);
    }
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), action ? 10000 : 2600);
  }

  async function copyText(text, label = t("Copied")) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement("textarea");
      t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch {}
      t.remove();
    }
    toast(label);
  }

  /* ---------------- Theme ---------------- */
  const themeBtn = $("#themeBtn");
  function setTheme(t, save = true) {
    root.dataset.theme = t;
    if (save) { try { localStorage.setItem("smh-theme", t); } catch {} }
    $$('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", t === "light" ? "#F5F6FA" : "#07090C"));
    themeBtn.innerHTML = themeBtn.innerHTML; // restart icon animation
    drawGrid && drawGrid(true);
  }
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(() => setTheme(next));
    else setTheme(next);
  });
  matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
    let saved = null; try { saved = localStorage.getItem("smh-theme"); } catch {}
    if (!saved) setTheme(e.matches ? "light" : "dark", false);
  });

  /* ---------------- Config-driven bits ---------------- */
  // CV buttons
  if (SITE.cvUrl) $$("[data-cv]").forEach((a) => { a.href = SITE.cvUrl; a.hidden = false; });
  // Availability
  const status = $("#status");
  if (SITE.availability && SITE.availability.enabled) {
    status.hidden = false;
    status.dataset.state = SITE.availability.state || "neutral";
    $(".status-label", status).textContent = SITE.availability.label;
  }
  // Socials
  const socialsHTML = (SITE.socials || []).map((s) => `<a ${ext(s.url)} aria-label="${esc(s.label)}" title="${esc(s.label)}">${svgIcon(s.id)}</a>`).join("");
  $$("[data-socials]").forEach((el) => (el.innerHTML = socialsHTML));
  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Hero typing roles ---------------- */
  const typingEl = $("#typing");
  const roles = SITE.roles || [];
  if (typingEl && roles.length) {
    if (reduceMotion) typingEl.textContent = roles[0];
    else {
      let ri = 0, ci = 0, deleting = false;
      const tick = () => {
        const word = roles[ri];
        ci += deleting ? -1 : 1;
        typingEl.textContent = word.slice(0, ci);
        let wait = deleting ? 45 : 85;
        if (!deleting && ci === word.length) { deleting = true; wait = 1700; }
        else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; wait = 350; }
        setTimeout(tick, wait);
      };
      setTimeout(tick, 1200);
    }
  }

  /* ---------------- Marquee ---------------- */
  const tech = ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Tailwind CSS", "Telegram Mini Apps", "KHQR payments", "PWA", "Cloudflare R2", "Pine Script", "PyQt6", "Vite", "Render", "Vercel"];
  const mq = $("#marquee");
  const items = tech.map((t) => `<span class="marquee-item">${esc(t)}</span>`).join("");
  mq.innerHTML = items + items;

  /* ==========================================================================
     MOCKUPS — drawn in HTML/CSS. Real assets where they exist; anything drawn
     to illustrate an interface is labelled "Illustrative".
     ========================================================================== */
  const img = (src, alt = "", extra = "") => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>`;
  const badge = (t) => `<span class="illus-badge">${esc(t)}</span>`;

  const MOCK = {
    nexcv: () => `
      <div class="mock-scale"><div class="mock-stage" data-depth>
        <div class="m-doc float-y2" style="width:30%;aspect-ratio:1/1.414;left:9%;top:16%;transform:rotate(-8deg)">${img("assets/img/projects/nexcv-meridian.webp", "NexCV template Meridian")}</div>
        <div class="m-doc float-y2" style="width:30%;aspect-ratio:1/1.414;right:9%;top:16%;transform:rotate(8deg)">${img("assets/img/projects/nexcv-cobalt.webp", "NexCV template Cobalt")}</div>
        <div class="m-doc float-y" style="width:36%;aspect-ratio:1/1.414;left:32%;top:9%;z-index:2">${img("assets/img/projects/nexcv-aurum.webp", "NexCV template Aurum")}</div>
        <div class="float-card" style="opacity:1;transform:none;left:8%;bottom:9%;z-index:3">
          <span class="fc-icon blue"><svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7zM14 3v5h5"/></svg></span>
          <div><b>22 template designs</b><small>ខ្មែរ · English · 中文</small></div>
        </div>
        <img src="assets/img/projects/nexcv-icon.svg" alt="" style="position:absolute;right:8%;bottom:10%;width:44px;z-index:3;border-radius:10px;box-shadow:0 10px 30px -10px rgba(0,0,0,.6)">
      </div></div>${badge("Real template renders")}`,

    ticketnest: () => `
      <div class="mock-scale"><div class="mock-stage" data-depth>
        <div class="m-browser" style="left:4%;top:11%;width:70%;aspect-ratio:1200/790">
          <div class="bar"><i></i><i></i><i></i><span>ticketnest-web.onrender.com</span></div>
          ${img("assets/img/projects/shot-ticketnest-home.webp", "Real screenshot of the TicketNest home page", 'style="object-position:top"')}
        </div>
        <div class="m-phone float-y" style="right:6%;top:14%;width:27%;z-index:2">
          <div class="screen" style="background:#0F0C24">
            <div class="ui" style="color:#fff">
              <div class="ui-top"><span class="ui-h">Checkout</span><span class="ui-chip" style="background:#2A2160;color:#C9B8FF">Held 10:00</span></div>
              <div class="ui-pad"><div class="ui-card" style="aspect-ratio:16/8">${img("assets/img/projects/ticketnest-event-demo.webp", "Demo event artwork", 'style="width:100%;height:100%;object-fit:cover"')}</div></div>
              <div class="ui-pad" style="margin-top:5px"><div class="ui-row"><span style="opacity:.7">VIP Standing</span><b>× 1</b></div></div>
              <div class="ui-pad" style="margin-top:8px">
                <div class="khqr">
                  <div class="khqr-head"><img src="assets/img/projects/khqr-wordmark-white.webp" alt="KHQR"></div>
                  <div class="khqr-info"><span>TicketNest</span><b>45.00 <small>USD</small></b></div>
                  <div class="khqr-code"><svg viewBox="0 0 29 29" shape-rendering="crispEdges" aria-hidden="true">${qr(29)}</svg><img src="assets/img/projects/khqr-mark.webp" alt=""></div>
                </div>
              </div>
              <div class="ui-btn" style="background:linear-gradient(120deg,#8B5CF6,#EC4899);color:#fff">Waiting for payment…</div>
            </div>
          </div>
        </div>
      </div></div>${badge("Website: real screenshot · checkout phone: illustrative")}`,

    iceq: () => `
      <div class="mock-scale"><div class="mock-stage iq" data-depth>
        <div class="m-browser" style="left:4%;top:9%;width:66%;aspect-ratio:16/11.2;background:#0B0B0D">
          <div class="bar"><i></i><i></i><i></i><span>iceq-sole-store.onrender.com</span></div>
          <div class="iq-shop">
            <div class="iq-nav"><img src="assets/img/projects/iceq-logo.svg" alt="IceQ Sole logo"><span>Men</span><span>Women</span><span>Kids</span><span class="iq-lang">EN · ខ្មែរ</span></div>
            <div class="iq-hero">
              <div class="iq-copy"><small>NEW DROP · 2026</small><b>Built for<br>every step.</b><span class="iq-cta">Shop now</span></div>
              <div class="iq-heroimg">${img("assets/img/projects/iceq-hero.webp", "Sneaker under an orange sunset light", 'class="iq-kb"')}</div>
            </div>
            <div class="iq-row">
              ${[["iceq-j1-red", "Air Jordan 1 Low"], ["iceq-dunk-mint", "Dunk Low"], ["iceq-runner-blue", "Gel Runner"], ["iceq-samba", "Samba OG"]].map(([f, n]) => `<div class="iq-tile">${img("assets/img/projects/" + f + ".webp", "")}<span>${n}</span></div>`).join("")}
            </div>
          </div>
        </div>
        <div class="m-phone float-y" style="right:6%;top:7%;width:27%;z-index:2">
          <div class="screen">${img("assets/img/projects/shot-iceq-product-phone.webp", "Real screenshot of the IceQ Sole product page on a phone", 'style="width:100%;height:100%;object-fit:cover;object-position:top"')}</div>
        </div>
        <div class="iq-toast"><img src="assets/img/projects/khqr-mark.webp" alt=""><div><b>Payment received</b><small>KHQR · order confirmed automatically</small></div><span>✓</span></div>
      </div></div>${badge("Phone: real screenshot · storefront: illustrative with store photos")}`,

    lagom: () => `
      <div class="mock-scale"><div class="mock-stage" data-depth style="background:radial-gradient(90% 80% at 30% 20%, rgba(197,139,80,.22), transparent 60%)">
        <div class="m-desktop" style="left:6%;top:16%;width:54%;aspect-ratio:16/11;background:#F4EEE3;border-color:rgba(38,61,49,.25)">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:#263D31">
            <img src="assets/img/projects/lagom-logo-horizontal-reversed.svg" alt="LAGOM logo" style="height:12px;width:auto">
            <span style="font:600 7px/1 var(--f-mono);color:#E9DCC5">KITCHEN DISPLAY</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px;font-size:7px;color:#263D31">
            ${[["T4", "2 × Lort Cha", "#C58B50"], ["T7", "1 × Bai Sach Chrouk", "#263D31"], ["Pickup", "Iced coffee", "#8A6A3B"]].map(([t, o, c], i) => `
              <div style="background:#fff;border-radius:6px;padding:6px;border-top:3px solid ${c}">
                <b style="font-size:8px">${t}</b><div style="margin-top:4px;opacity:.8">${o}</div>
                <div class="ui-line" style="margin-top:6px;width:80%;color:#263D31"></div><div class="ui-line" style="margin-top:4px;width:55%;color:#263D31"></div>
                <div style="margin-top:6px;font:600 6.5px/1 var(--f-mono);color:${i === 0 ? "#C58B50" : "#263D31"}">${i === 0 ? "COOKING" : "NEW"}</div>
              </div>`).join("")}
          </div>
        </div>
        <div class="m-phone float-y" style="right:8%;top:9%;width:28%;z-index:2">
          <div class="screen" style="background:#F4EEE3">
            <div class="ui" style="color:#263D31">
              <div style="background:#263D31;padding:22px 10px 10px;display:grid;gap:4px">
                <img src="assets/img/projects/lagom-logo-horizontal-reversed.svg" alt="" style="height:11px;width:auto;justify-self:start">
                <span style="font-size:6.5px;color:#E9DCC5;letter-spacing:.14em">TABLE 4 · FOOD · DRINKS · MOMENTS</span>
              </div>
              <div class="ui-pad" style="display:flex;gap:4px;margin:8px 0">${["Mains", "Drinks", "Dessert"].map((c, i) => `<span class="ui-chip" style="background:${i ? "#E9DCC5" : "#263D31"};color:${i ? "#263D31" : "#F4EEE3"}">${c}</span>`).join("")}</div>
              ${[["lagom-lort-cha.webp", "Lort Cha"], ["lagom-bai-sach-chrouk.webp", "Bai Sach Chrouk"]].map(([f, n]) => `
                <div class="ui-pad" style="margin-bottom:6px"><div class="ui-row" style="background:#fff;border-radius:9px;padding:5px">
                  <div style="display:flex;align-items:center;gap:6px">${img("assets/img/projects/" + f, "", 'style="width:30px;height:30px;border-radius:6px;object-fit:cover"')}<b style="font-size:7.5px">${n}</b></div>
                  <span class="ui-chip" style="background:#C58B50;color:#fff">+ Add</span></div></div>`).join("")}
              <div class="ui-btn" style="background:#263D31;color:#F4EEE3">View order · Pay with KHQR</div>
            </div>
          </div>
        </div>
      </div></div>${badge("Illustrative mockup · real brand & menu photos")}`,

    tpo: () => `
      <div class="mock-scale"><div class="mock-stage" data-depth>
        <div class="m-desktop" style="left:6%;top:12%;width:88%;aspect-ratio:16/9">
          <div class="bar" style="display:flex;align-items:center;gap:6px;height:24px;padding:0 10px;background:#161925;border-bottom:1px solid rgba(255,255,255,.06)">
            <i style="width:8px;height:8px;border-radius:50%;background:#F2615A"></i><i style="width:8px;height:8px;border-radius:50%;background:#F5BD4F"></i><i style="width:8px;height:8px;border-radius:50%;background:#58C65A"></i>
            <span style="margin-left:8px;font:500 9px/1 var(--f-mono);color:rgba(255,255,255,.55)">TradingView · TPO Market Profile</span>
          </div>
          ${img("assets/img/projects/tpo-poster.webp", "TPO Market Profile indicator on an XAUUSD chart", 'style="width:100%;height:calc(100% - 24px);object-fit:cover;object-position:left center"')}
        </div>
        <div class="float-card float-y" style="opacity:1;transform:none;right:5%;bottom:8%;z-index:3">
          <span class="fc-icon" style="background:linear-gradient(135deg,#E3B341,#B98914)"><svg viewBox="0 0 24 24"><path d="M4 19V5m0 14h16M8 15l3-4 3 2 5-6"/></svg></span>
          <div><b>POC · VAH · VAL</b><small>Open source · Pine Script v6</small></div>
        </div>
      </div></div>${badge("Frame from the repository demo")}`,

    khmerdub: () => `
      <div class="mock-scale"><div class="mock-stage" data-depth>
        <div class="m-desktop" style="left:6%;top:12%;width:88%;aspect-ratio:16/9.4;background:#11131B">
          <div style="display:flex;align-items:center;gap:8px;height:24px;padding:0 10px;background:#0B0D13;border-bottom:1px solid rgba(255,255,255,.06)">
            <img src="assets/img/projects/khmerdub-icon.webp" alt="Khmer Dub Studio icon" style="width:14px;height:14px;border-radius:3px">
            <span style="font:600 8.5px/1 var(--f-body);color:#cfd3df">Khmer Dub Studio</span>
            <span style="margin-left:auto;font:500 7.5px/1 var(--f-mono);color:#7c8396">v3.8.0</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 2.4fr 1.1fr;gap:6px;padding:6px;height:calc(100% - 24px)">
            <div style="background:#171A24;border-radius:6px;padding:6px;display:grid;gap:5px;align-content:start">
              ${["Transcribe", "Translate → ខ្មែរ", "Voice · Piseth", "Voice · Sreymom", "Subtitles", "Export"].map((t, i) => `<div style="font-size:6.5px;padding:4px 5px;border-radius:4px;color:${i === 2 ? "#fff" : "#9aa1b5"};background:${i === 2 ? "#2F5BEA" : "transparent"}">${t}</div>`).join("")}
            </div>
            <div style="display:grid;grid-template-rows:1fr auto;gap:6px">
              <div style="position:relative;border-radius:6px;overflow:hidden;background:linear-gradient(135deg,#1d2a4a,#3a2350 60%,#1a1f30)">
                <div style="position:absolute;inset:0;background:radial-gradient(60% 60% at 30% 40%,rgba(255,180,120,.25),transparent 60%)"></div>
                <div style="position:absolute;left:0;right:0;bottom:12%;text-align:center;font:700 clamp(9px,1.4vw,15px)/1.2 'Noto Sans Khmer','Khmer OS',sans-serif;color:#FFE14D;text-shadow:0 1px 3px #000">សួស្តី! តើអ្នកសុខសប្បាយទេ?</div>
                <span style="position:absolute;left:6px;top:6px;font:600 6.5px/1 var(--f-mono);color:#fff;background:rgba(0,0,0,.4);padding:3px 5px;border-radius:3px">9:16 · TikTok</span>
              </div>
              <div style="background:#171A24;border-radius:6px;padding:6px;display:grid;gap:4px">
                ${[["#2F5BEA", "8%", "62%"], ["#E1408C", "20%", "48%"], ["#F5B544", "4%", "86%"], ["#34D399", "12%", "70%"]].map(([c, l, w]) => `<div style="height:7px;border-radius:3px;background:rgba(255,255,255,.04);position:relative"><span style="position:absolute;left:${l};width:${w};top:0;bottom:0;border-radius:3px;background:${c};opacity:.85"></span></div>`).join("")}
              </div>
            </div>
            <div style="background:#171A24;border-radius:6px;padding:6px;display:grid;gap:6px;align-content:start;color:#9aa1b5;font-size:6.5px">
              <b style="color:#cfd3df;font-size:7px">Inspector</b>
              ${["Canvas", "Subtitle style", "Audio mixer", "Layout template"].map((t) => `<div><div>${t}</div><div class="ui-line" style="margin-top:3px;color:#fff;opacity:.15"></div></div>`).join("")}
              <div style="margin-top:4px;padding:5px;border-radius:4px;background:#2F5BEA;color:#fff;text-align:center;font-weight:700">Export all</div>
            </div>
          </div>
        </div>
      </div></div>${badge("Illustrative mockup — not a screenshot")}`,
  };

  const FM_BOXES = [[57, 26, 31, 50, 0, "98.7"], [45, 28, 11, 21, 1, "97.4"], [24, 27, 10, 18, 1, "99.6"], [39, 12, 10, 16, 1, "99.2"], [57, 12, 9, 15, 1, "96.5"]];
  MOCK.facemask = () => `
      <div class="mock-scale"><div class="mock-stage fm" data-depth>
        <div class="m-desktop" style="left:4%;top:8%;width:66%;aspect-ratio:1200/880">
          <div class="fm-bar"><i class="fm-rec"></i><span>Webcam · detect_mask_video.py</span><span class="fm-fps">FPS 24</span></div>
          <div class="fm-view">
            ${img("assets/img/projects/fm-selfie.webp", "Group photo with faces checked for masks")}
            <div class="fm-scan"></div>
            ${FM_BOXES.map(([x, y, w, h, m, c], i) => `<div class="fm-box ${m ? "ok" : "no"}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;--d:${i * 0.35}s"><span>${m ? "Mask" : "No Mask"} ${c}%</span></div>`).join("")}
          </div>
        </div>
        <div class="m-desktop float-y" style="right:3%;top:16%;width:40%;aspect-ratio:600/470;z-index:2">
          <div class="fm-bar"><i class="fm-rec"></i><span>Real test · my webcam</span></div>
          ${img("assets/img/projects/fm-real-webcam-mixed.webp", "Real webcam test from the thesis: one person with a mask, two without", 'style="width:100%;height:calc(100% - 20px);object-fit:cover"')}
        </div>
        <div class="fm-stats">
          <div><b>5</b><small>faces</small></div><div><b class="g">4</b><small>mask</small></div><div><b class="r">1</b><small>no mask</small></div>
        </div>
        <div class="float-card" style="opacity:1;transform:none;right:5%;bottom:7%;z-index:3">
          <span class="fc-icon" style="background:linear-gradient(135deg,#A855F7,#7C3AED)"><svg viewBox="0 0 24 24"><path d="M12 3 2 8l10 5 10-5zM6 10v5c3 2 9 2 12 0v-5"/></svg></span>
          <div><b>Graduation thesis</b><small>Tianjin University · 2023</small></div>
        </div>
      </div></div>${badge("Left: illustration · Right: real webcam test from the repo")}`;

  // Deterministic decorative QR-style pattern (not a real payment code).
  function qr(n = 21) {
    let s = "", seed = 7;
    const e = n - 7, c0 = Math.floor(n / 2) - 3, c1 = c0 + 6;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#111"/>`;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const inF = (x < 8 && y < 8) || (x >= e - 1 && y < 8) || (x < 8 && y >= e - 1) || (n > 21 && x >= c0 && x <= c1 && y >= c0 && y <= c1);
      if (!inF && rnd() > 0.52) s += `<rect x="${x}" y="${y}" width="1" height="1" fill="#111"/>`;
    }
    return s + finder(0, 0) + finder(e, 0) + finder(0, e);
  }

  /* Mockups are drawn on a fixed 600x412 canvas and scaled to fit their frame. */
  const MOCK_W = 600, MOCK_H = 412;
  const fitObs = new ResizeObserver((entries) => entries.forEach((en) => {
    const { width, height } = en.contentRect;
    if (width && height) en.target.style.setProperty("--s", Math.min(width / MOCK_W, height / MOCK_H).toFixed(4));
  }));
  const fitMocks = (scope = document) => $$(".project-visual", scope).forEach((v) => fitObs.observe(v));

  /* ---------------- Projects ---------------- */
  const STATUS = { live: t("Live"), released: t("Released"), "in-development": t("In development"), thesis: t("Thesis · Completed"), concept: t("Concept") };
  const projWrap = $("#projects");
  projWrap.innerHTML = PROJECTS.map((p, i) => {
    const flip = p.featured && PROJECTS.filter((x, j) => x.featured && j < i).length % 2 === 1;
    return `
    <article class="project reveal ${p.featured ? "is-featured" : ""} ${flip ? "flip" : ""}" data-status="${esc(p.status)}" data-id="${esc(p.id)}" style="--pa:${esc(p.accent)}">
      <div class="project-visual tilt-card" role="button" tabindex="-1" aria-label="Open ${esc(p.title)} case study">${(MOCK[p.visual] || (() => ""))()}</div>
      <div class="project-body">
        <div class="project-meta">
          <span class="project-num">${String(i + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")}</span>
          <span class="status ${esc(p.status)}">${STATUS[p.status] || p.status}</span>
        </div>
        <span class="project-cat">${esc(p.category)}</span>
        <h3 class="project-title">${esc(p.title)}</h3>
        <p class="project-tagline">${esc(p.tagline)}</p>
        <p class="project-summary">${esc(p.summary)}</p>
        <ul class="stack" aria-label="Technologies">${p.stack.slice(0, p.featured ? 8 : 6).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <div class="project-actions">
          <button class="btn btn-primary magnetic" data-open="${esc(p.id)}">${t("Case study")} ${STROKE.arrow}</button>
          ${p.live ? `<a class="btn btn-ghost" ${ext(p.live)}>${t("Live demo")} ${STROKE.ext}</a>` : ""}
          ${p.repo ? `<a class="btn btn-ghost" ${ext(p.repo)} aria-label="${esc(p.title)} on GitHub">${STROKE.gh} GitHub</a>` : ""}
        </div>
      </div>
    </article>`;
  }).join("");

  fitMocks(projWrap);

  // filters
  $$(".filters .chip").forEach((chip) => chip.addEventListener("click", () => {
    $$(".filters .chip").forEach((c) => { c.classList.toggle("is-active", c === chip); c.setAttribute("aria-pressed", c === chip); });
    const f = chip.dataset.filter;
    $$(".project", projWrap).forEach((card) => card.classList.toggle("is-hidden", f !== "all" && card.dataset.status !== f));
  }));

  // archive
  $("#archive").innerHTML = (window.ARCHIVE || []).map((a, i) => `
    <article class="arch reveal" style="--d:${(i % 3) * 0.06}s">
      <div class="arch-top"><span class="project-cat">${esc(a.category)}</span>${a.live ? '<span class="status live">Live</span>' : ""}</div>
      <h4>${esc(a.title)}</h4>
      <p>${esc(a.desc)}</p>
      <ul class="stack">${a.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <div class="arch-links"><a ${ext(a.repo)}>GitHub ↗</a>${a.live ? `<a ${ext(a.live)}>Live demo ↗</a>` : ""}</div>
    </article>`).join("") + `
    <a class="arch arch-all reveal" href="https://github.com/Horth168?tab=repositories" target="_blank" rel="noopener noreferrer">
      <span class="project-cat">GitHub</span>
      <h4>${t("Browse all repositories ↗")}</h4>
      <p>University labs, bots, experiments and everything else I've published on github.com/Horth168.</p>
    </a>`;

  /* ---------------- Case study dialog ---------------- */
  const dialog = $("#case");
  const caseInner = $("#caseInner");
  let currentIdx = -1, lastFocus = null;

  function renderCase(p, idx) {
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    const gallery = (p.gallery || []).map((g) => {
      const tall = /nexcv-(aurum|meridian|cobalt|executive|nova|atlas)|-phone\./.test(g.src);
      const wide = /tpo-demo|banner|cover|facemask-team|fm-selfie|fm-friends|fm-real-app|iceq-court|shot-ticketnest-home|shot-iceq-home/.test(g.src);
      return `<figure class="${tall ? "tall" : ""} ${wide ? "wide" : ""}">${img(g.src, g.caption)}<figcaption>${esc(g.caption)}</figcaption></figure>`;
    }).join("");
    caseInner.innerHTML = `
      <button class="case-close" data-close aria-label="Close case study">${STROKE.close}</button>
      <div class="case-hero" style="--pa:${esc(p.accent)}"><div class="project-visual">${MOCK[p.visual]()}</div></div>
      <div class="case-body">
        <div class="case-head">
          <span class="status ${esc(p.status)}">${STATUS[p.status]}</span>
          <span class="project-cat">${esc(p.category)} · ${esc(p.year)}</span>
        </div>
        <h2 class="case-title" id="case-title">${esc(p.title)}</h2>
        <p class="case-tagline">${esc(p.tagline)}</p>
        <div class="case-links">
          ${p.live ? `<a class="btn btn-primary" ${ext(p.live)}>${t("Open live demo")} ${STROKE.ext}</a>` : ""}
          ${p.repo ? `<a class="btn ${p.live ? "btn-ghost" : "btn-primary"}" ${ext(p.repo)}>${STROKE.gh} ${t("View on GitHub")}</a>` : ""}
        </div>
        <div class="case-grid">
          ${window.LANG === "km" ? `<p class="case-note case-lang">${t("The details below are in English.")}</p>` : ""}<section class="case-block wide"><h3>${t("01 · Overview")}</h3><p>${esc(p.overview)}</p></section>
          <section class="case-block"><h3>${t("02 · Problem & objective")}</h3><p>${esc(p.problem)}</p></section>
          <section class="case-block"><h3>${t("03 · Solution")}</h3><p>${esc(p.solution)}</p></section>
          ${p.facts ? `<section class="case-block wide"><h3>${t("From the training script")}</h3><div class="case-facts">${p.facts.map(([v, l]) => `<div><b>${esc(v)}</b><small>${esc(l)}</small></div>`).join("")}</div></section>` : ""}
          <section class="case-block wide"><h3>${t("04 · Key features")}</h3><ul class="feature-list">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></section>
          <section class="case-block wide"><h3>${t("05 · Technologies")}</h3><ul class="stack">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></section>
          <section class="case-block wide"><h3>${t("06 · Product visuals")}</h3>
            ${gallery ? `<div class="gallery">${gallery}</div>` : ""}
            <p class="case-note">${p.illustrativeOnly ? "No screenshots are published in this repository, so the interface above is an illustrative mockup drawn for this portfolio." : "Images come from the project's public repository. Interfaces drawn inside device frames are illustrative mockups, marked on the image."}</p>
            ${p.note ? `<p class="case-note">${esc(p.note)}</p>` : ""}
          </section>
          <section class="case-block wide"><h3>${t("07 · Links")}</h3>
            <div class="case-links" style="margin-top:0">
              ${p.repo ? `<a class="text-link" ${ext(p.repo)}>${esc(p.repo.replace("https://", ""))} ↗</a>` : ""}
              ${p.live ? `<a class="text-link" ${ext(p.live)}>${esc(p.live.replace("https://", ""))} ↗</a>` : '<span class="text-link">No public live demo yet</span>'}
            </div>
          </section>
        </div>
        <nav class="case-nav" aria-label="Other projects">
          <button data-go="${idx - 1}"><small>${t("← Previous")}</small><b>${esc(prev.title)}</b></button>
          <button data-go="${idx + 1}"><small>${t("Next →")}</small><b>${esc(next.title)}</b></button>
        </nav>
      </div>`;
    caseInner.scrollTop = 0;
    fitMocks(caseInner);
  }

  function openCase(idx, push = true) {
    idx = (idx + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[idx];
    if (!p) return;
    currentIdx = idx;
    renderCase(p, idx);
    if (!dialog.open) {
      lastFocus = document.activeElement;
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
    caseInner.scrollTop = 0;
    const hash = `#project/${p.id}`;
    if (push && location.hash !== hash) history.pushState({ case: p.id }, "", hash);
    else if (!push) history.replaceState({ case: p.id }, "", hash);
    document.title = `${p.title} — Sin Mong Horth`;
    $(".case-close", caseInner).focus({ preventScroll: true });
  }

  function closeCase(fromHistory = false) {
    if (!dialog.open) return;
    dialog.classList.add("is-closing");
    setTimeout(() => {
      dialog.classList.remove("is-closing");
      dialog.close();
      document.body.style.overflow = "";
      document.title = "Sin Mong Horth — Digital Product Builder";
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 280);
    if (!fromHistory && location.hash.startsWith("#project/")) history.back();
  }

  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    if (open) { openCase(PROJECTS.findIndex((p) => p.id === open.dataset.open)); return; }
    const vis = e.target.closest(".project .project-visual");
    if (vis) { openCase(PROJECTS.findIndex((p) => p.id === vis.closest(".project").dataset.id)); return; }
    if (e.target.closest("[data-close]")) { closeCase(); return; }
    const go = e.target.closest("[data-go]");
    if (go) { openCase(Number(go.dataset.go), false); }
  });
  dialog.addEventListener("click", (e) => { if (e.target === dialog) closeCase(); });
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); closeCase(); });
  window.addEventListener("popstate", () => {
    const m = location.hash.match(/^#project\/(.+)$/);
    if (m) { const i = PROJECTS.findIndex((p) => p.id === m[1]); if (i > -1) openCase(i, false); }
    else closeCase(true);
  });
  // swipe down to close on phones
  let sy = null;
  caseInner.addEventListener("touchstart", (e) => { sy = caseInner.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  caseInner.addEventListener("touchmove", (e) => {
    if (sy === null) return;
    const dy = e.touches[0].clientY - sy;
    if (dy > 0) dialog.style.transform = `translateY(${dy * 0.6}px)`;
  }, { passive: true });
  caseInner.addEventListener("touchend", (e) => {
    if (sy === null) return;
    const dy = e.changedTouches[0].clientY - sy;
    dialog.style.transform = "";
    sy = null;
    if (dy > 120) closeCase();
  });

  /* ---------------- Skills ---------------- */
  const SK = window.SKILLS || [];
  const tabs = $("#skillTabs"), panels = $("#skillPanels");
  tabs.innerHTML = SK.map((c, i) => `<button class="skill-tab" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(c.title)}</button>`).join("");
  const monoIcons = new Set(["vercel", "github", "flask", "jsonwebtokens", "render"]);
  panels.innerHTML = SK.map((c, i) => `
    <div class="skill-panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" ${i ? "hidden" : ""}>
      <div class="skill-intro"><span class="kicker" style="margin:0">${String(i + 1).padStart(2, "0")} / ${String(SK.length).padStart(2, "0")}</span><h3>${esc(c.title)}</h3><p>${esc(c.blurb)}</p></div>
      <div class="skill-grid">${c.items.map(([name, slug], j) => `
        <div class="skill-card" style="--i:${j}">
          <span class="skill-icon">${slug ? `<img src="https://cdn.simpleicons.org/${esc(slug)}${monoIcons.has(slug) ? "/000000" : ""}" alt="" width="20" height="20" loading="lazy" ${monoIcons.has(slug) ? 'class="mono-icon"' : ""} onerror="this.replaceWith(document.createTextNode('${esc(name).slice(0, 2)}'))">` : esc(name.replace(/[^A-Za-z]/g, "").slice(0, 2))}</span>
          <span>${esc(name)}</span>
        </div>`).join("")}
      </div>
    </div>`).join("");
  function selectTab(btn) {
    $$(".skill-tab", tabs).forEach((b) => { const on = b === btn; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    $$(".skill-panel", panels).forEach((p) => {
      const on = p.id === btn.getAttribute("aria-controls");
      p.hidden = !on;
      if (on) $$(".skill-card", p).forEach((c) => { c.style.animation = "none"; void c.offsetWidth; c.style.animation = ""; });
    });
    btn.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  }
  tabs.addEventListener("click", (e) => { const b = e.target.closest(".skill-tab"); if (b) selectTab(b); });
  tabs.addEventListener("keydown", (e) => {
    const all = $$(".skill-tab", tabs), i = all.indexOf(document.activeElement);
    if (i < 0) return;
    let n = null;
    if (e.key === "ArrowRight") n = all[(i + 1) % all.length];
    if (e.key === "ArrowLeft") n = all[(i - 1 + all.length) % all.length];
    if (e.key === "Home") n = all[0];
    if (e.key === "End") n = all[all.length - 1];
    if (n) { e.preventDefault(); n.focus(); selectTab(n); }
  });
  panels.addEventListener("pointermove", (e) => {
    const c = e.target.closest(".skill-card"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`); c.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  /* ---------------- Timeline ---------------- */
  const tl = $("#timeline");
  tl.innerHTML = `<span class="timeline-fill" id="tlFill" aria-hidden="true"></span>` + (window.TIMELINE || []).map((t) => `
    <li class="tl-item reveal">
      <span class="tl-dot" aria-hidden="true"></span>
      <div class="tl-card">
        <span class="tl-when">${esc(t.when)}</span><span class="tl-kind">${t.kind === "work" ? "Work" : "Education"}</span>
        <h3>${esc(t.title)}</h3>
        <div class="tl-place">${esc(t.place)}</div>
        ${t.text ? `<p>${esc(t.text)}</p>` : ""}
      </div>
    </li>`).join("");
  const tlFill = $("#tlFill");

  /* ---------------- Contact ---------------- */
  const channels = [];
  if (SITE.email) channels.push({ icon: "mail", title: t("Email"), sub: SITE.email, href: `mailto:${SITE.email}`, copy: SITE.email });
  if (SITE.messengerUrl) channels.push({ icon: "messenger", title: "Messenger", sub: t("Fastest way to reach me"), href: SITE.messengerUrl });
  (SITE.socials || []).forEach((s) => channels.push({ icon: s.id, title: s.label, sub: s.handle, href: s.url, copy: s.url }));
  $("#channels").innerHTML = channels.map((c, i) => `
    <div class="channel reveal" style="--d:${i * 0.05}s">
      <span class="channel-icon">${svgIcon(c.icon)}</span>
      <a class="channel-text" ${c.href.startsWith("mailto:") ? `href="${esc(c.href)}"` : ext(c.href)}><b>${esc(c.title)}</b><small>${esc(c.sub)}</small></a>
      <span class="channel-act">${c.copy ? `<button class="icon-btn" data-copy="${esc(c.copy)}" aria-label="Copy ${esc(c.title)} ${c.icon === "mail" ? "address" : "link"}" title="Copy">${STROKE.copy}</button>` : ""}</span>
    </div>`).join("");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (b) copyText(b.dataset.copy, b.dataset.copy.includes("@") && !b.dataset.copy.startsWith("http") ? t("Email copied") : t("Link copied"));
  });

  const form = $("#contactForm"), formStatus = $("#formStatus"), sendBtn = $("#sendBtn");
  $("#formNote").textContent = SITE.formEndpoint
    ? t("Your message is sent securely. I never share your details.")
    : SITE.email
      ? t("Sending opens your email app with the message ready to go.")
      : t("No inbox is connected yet: sending copies your message and opens Messenger so you can paste it.");
  const rules = {
    name: (v) => (v.trim().length < 2 ? t("Please enter your name.") : ""),
    email: (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? t("Please enter a valid email address.") : ""),
    subject: (v) => (v.trim().length < 3 ? t("Add a short subject (3+ characters).") : ""),
    message: (v) => (v.trim().length < 10 ? t("Tell me a little more (10+ characters).") : ""),
  };
  function check(el) {
    const msg = rules[el.name] ? rules[el.name](el.value) : "";
    const f = el.closest(".field");
    f.classList.toggle("has-error", !!msg);
    $(".err", f).textContent = msg;
    el.setAttribute("aria-invalid", !!msg);
    return !msg;
  }
  $$("input, textarea", form).forEach((el) => {
    if (!rules[el.name]) return;
    el.addEventListener("blur", () => el.value && check(el));
    el.addEventListener("input", () => el.closest(".field").classList.contains("has-error") && check(el));
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    formStatus.className = "form-status"; formStatus.textContent = "";
    const fields = $$("input[name]:not(.hp), textarea[name]", form);
    const ok = fields.map(check).every(Boolean);
    if (!ok) { fields.find((f) => f.getAttribute("aria-invalid") === "true").focus(); return; }
    if (form._gotcha.value) return; // bot
    const data = Object.fromEntries(fields.map((f) => [f.name, f.value.trim()]));
    sendBtn.classList.add("is-loading");
    try {
      if (SITE.formEndpoint) {
        const r = await fetch(SITE.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error("Request failed");
        formStatus.classList.add("ok");
        formStatus.textContent = t("Thank you — your message was sent. I'll get back to you soon.");
        form.reset();
      } else if (SITE.email) {
        const body = `Hi Horth,\n\n${data.message}\n\n— ${data.name} (${data.email})`;
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
        formStatus.classList.add("ok");
        formStatus.innerHTML = `${t("Your email app should open with the message ready — just press send. Nothing opened? Write to")} <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>.`;
      } else {
        const text = `Hi Horth,\n\n${data.message}\n\n— ${data.name} (${data.email})\nSubject: ${data.subject}`;
        await copyText(text, t("Message copied"));
        formStatus.classList.add("ok");
        formStatus.innerHTML = `${t("Your message is copied.")} <a ${ext(SITE.messengerUrl)}>${t("Open Messenger")}</a> ${t("and paste it to send.")}`;
        window.open(SITE.messengerUrl, "_blank", "noopener");
      }
    } catch {
      formStatus.classList.add("bad");
      formStatus.innerHTML = `${t("Sorry, that didn't go through. Please try again, or message me on")} <a ${ext(SITE.messengerUrl || "https://www.facebook.com/Monghorth")}>Messenger</a>.`;
    } finally {
      sendBtn.classList.remove("is-loading");
    }
  });

  /* ---------------- Navigation ---------------- */
  const nav = $("#nav"), pill = $("#navPill"), menuBtn = $("#menuBtn"), menu = $("#mobileMenu");
  const tabbar = $("#tabbar"), tabInd = $("#tabIndicator");
  const sectionIds = ["home", "about", "work", "skills", "experience", "contact"];
  let activeId = "home";

  function movePill() {
    const a = $(`.nav-links a[data-nav="${activeId}"]`);
    if (!a || !a.offsetParent) { pill.style.opacity = 0; return; }
    pill.style.opacity = 1;
    pill.style.width = a.offsetWidth + "px";
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
  }
  function setActive(id) {
    if (id === activeId) return;
    activeId = id;
    $$(".nav-links a").forEach((a) => { const on = a.dataset.nav === id; a.classList.toggle("is-active", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
    const tabId = id === "experience" ? "about" : id;
    const tabsA = $$("a", tabbar);
    const ti = tabsA.findIndex((a) => a.dataset.tab === tabId);
    tabsA.forEach((a, i) => a.classList.toggle("is-active", i === ti));
    if (ti > -1) tabInd.style.transform = `translateX(${ti * 100}%)`;
    $$("#mobileMenu nav a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id));
    movePill();
  }
  $$(".nav-links a")[0].classList.add("is-active");
  $$("a", tabbar)[0].classList.add("is-active");
  $("#mobileMenu nav a")?.classList.add("is-active");
  const mmMail = $(".mm-mail");
  if (mmMail && SITE.email) { mmMail.hidden = false; mmMail.textContent = SITE.email; mmMail.href = "mailto:" + SITE.email; }

  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sectionIds.forEach((id) => { const s = document.getElementById(id); if (s) secObs.observe(s); });

  function toggleMenu(open) {
    const isOpen = open ?? !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", isOpen);
    menu.setAttribute("aria-hidden", !isOpen);
    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    document.body.style.overflow = isOpen ? "hidden" : "";
    document.body.classList.toggle("menu-open", isOpen);
    if (isOpen) nav.classList.remove("is-hidden");
  }
  menuBtn.addEventListener("click", () => toggleMenu());
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) toggleMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) toggleMenu(false); });
  // tab bar haptic-like feedback
  tabbar.addEventListener("click", () => { if (navigator.vibrate) try { navigator.vibrate(8); } catch {} });

  /* ---------------- Scroll-driven UI ---------------- */
  const progress = $("#progress"), toTop = $("#toTop"), footWord = $(".footer-word");
  let lastY = scrollY, ticking = false;
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    nav.classList.toggle("is-scrolled", y > 30);
    const goingDown = y > lastY + 4, goingUp = y < lastY - 4;
    if (!menu.classList.contains("is-open")) {
      if (goingDown && y > 400) nav.classList.add("is-hidden");
      else if (goingUp) nav.classList.remove("is-hidden");
    }
    lastY = y;
    toTop.classList.toggle("is-shown", y > innerHeight * 1.2);
    // timeline fill
    const r = tl.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
    tlFill.style.height = `${prog * (r.height - 12)}px`;
    // footer parallax
    if (!reduceMotion && footWord) {
      const fr = footWord.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - fr.top) / (innerHeight * 0.8)));
      footWord.style.setProperty("--fy", `${(1 - p) * 60}px`);
    }
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
  addEventListener("resize", movePill, { passive: true });

  /* ---------------- Reveal on scroll ---------------- */
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      revObs.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  function observeReveals() {
    // stagger siblings
    $$(".reveal:not(.is-in)").forEach((el) => {
      if (!el.style.getPropertyValue("--d")) {
        const sibs = Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal"));
        const i = sibs.indexOf(el);
        if (i > 0) el.style.setProperty("--d", `${Math.min(i, 6) * 0.07}s`);
      }
      revObs.observe(el);
    });
  }

  /* ---------------- Counters (verified numbers only) ---------------- */
  function countUp(el) {
    const end = Number(el.dataset.count) || 0;
    if (reduceMotion) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(end * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const statObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { $$("[data-count]", en.target).forEach(countUp); statObs.unobserve(en.target); } });
  }, { threshold: 0.4 });
  statObs.observe($("#stats"));
  // Live public repo count from GitHub (falls back to the number in the HTML).
  (async () => {
    const el = $("#repoCount");
    try {
      const cached = JSON.parse(localStorage.getItem("smh-repos") || "null");
      if (cached && Date.now() - cached.t < 864e5) { el.dataset.count = cached.n; return; }
      const r = await fetch("https://api.github.com/users/Horth168", { headers: { Accept: "application/vnd.github+json" } });
      if (!r.ok) return;
      const j = await r.json();
      if (Number.isInteger(j.public_repos) && j.public_repos > 0) {
        el.dataset.count = j.public_repos;
        if (el.textContent !== "0") el.textContent = j.public_repos;
        localStorage.setItem("smh-repos", JSON.stringify({ n: j.public_repos, t: Date.now() }));
      }
    } catch {}
  })();

  /* ---------------- Tilt + magnetic (desktop only) ---------------- */
  if (finePointer && !reduceMotion) {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".tilt-card, .tilt");
      $$(".tilt-card.is-tilting, .tilt.is-tilting").forEach((c) => { if (c !== card) { c.classList.remove("is-tilting"); resetTilt(c); } });
      if (!card) return;
      card.classList.add("is-tilting");
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      const stage = card.classList.contains("tilt") ? card : $(".mock-stage", card);
      if (stage) stage.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`;
    }, { passive: true });
    function resetTilt(c) { const s = c.classList.contains("tilt") ? c : $(".mock-stage", c); if (s) s.style.transform = ""; }
    document.addEventListener("pointerleave", () => $$(".is-tilting").forEach((c) => { c.classList.remove("is-tilting"); resetTilt(c); }));

    document.addEventListener("pointermove", (e) => {
      $$(".magnetic").forEach((b) => {
        const r = b.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = e.clientX - cx, dy = e.clientY - cy;
        const near = Math.abs(dx) < r.width / 2 + 30 && Math.abs(dy) < r.height / 2 + 30;
        b.style.transform = near ? `translate(${dx * 0.15}px, ${dy * 0.25}px)` : "";
      });
    }, { passive: true });

    // custom cursor
    document.body.classList.add("has-cursor");
    const cur = $("#cursor");
    let cx = -100, cy = -100, tx = -100, ty = -100;
    document.addEventListener("pointermove", (e) => {
      tx = e.clientX; ty = e.clientY;
      cur.classList.toggle("is-hover", !!e.target.closest("a, button, [role=button], .chip, .skill-tab, input, textarea"));
      cur.classList.remove("is-hidden");
    }, { passive: true });
    document.addEventListener("pointerdown", () => cur.classList.add("is-down"));
    document.addEventListener("pointerup", () => cur.classList.remove("is-down"));
    document.documentElement.addEventListener("pointerleave", () => cur.classList.add("is-hidden"));
    (function loop() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- Circuit-board background (upgraded from the original site) ---------------- */
  const cv = $("#circuit"), ctx = cv.getContext("2d");
  const base = document.createElement("canvas"), bctx = base.getContext("2d");
  let traces = [], pulses = [], W = 0, H = 0, DPR = 1, circuitRaf = null, mx = -9999, my = -9999;
  function buildCircuit() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    for (const c of [cv, base]) { c.width = Math.round(W * DPR); c.height = Math.round(H * DPR); }
    const light = root.dataset.theme === "light";
    const cell = W < 600 ? 30 : 38;
    const cols = Math.ceil(W / cell) + 1, rows = Math.ceil(H / cell) + 1;
    const used = new Set();
    let seed = 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    traces = [];
    const count = Math.round((cols * rows) / 9);
    for (let t = 0; t < count; t++) {
      let x = Math.floor(rnd() * cols), y = Math.floor(rnd() * rows);
      if (used.has(x + "," + y)) continue;
      const pts = [[x, y]]; used.add(x + "," + y);
      let dir = Math.floor(rnd() * 4);
      const len = 3 + Math.floor(rnd() * 9);
      for (let i = 0; i < len; i++) {
        if (rnd() < 0.3) dir = (dir + (rnd() < 0.5 ? 1 : 3)) % 4;
        const nx = x + [1, 0, -1, 0][dir], ny = y + [0, 1, 0, -1][dir];
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || used.has(nx + "," + ny)) break;
        x = nx; y = ny; used.add(x + "," + y); pts.push([x, y]);
      }
      if (pts.length > 2) traces.push(pts.map(([a, b]) => [a * cell, b * cell]));
    }
    bctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    bctx.clearRect(0, 0, W, H);
    bctx.lineWidth = 1;
    bctx.strokeStyle = light ? "rgba(8,145,178,.13)" : "rgba(4,255,251,.075)";
    bctx.fillStyle = light ? "rgba(8,145,178,.22)" : "rgba(4,255,251,.16)";
    for (const tr of traces) {
      bctx.beginPath(); bctx.moveTo(tr[0][0], tr[0][1]);
      for (const [px, py] of tr) bctx.lineTo(px, py);
      bctx.stroke();
      for (const p of [tr[0], tr[tr.length - 1]]) { bctx.beginPath(); bctx.arc(p[0], p[1], 2.2, 0, Math.PI * 2); bctx.fill(); }
    }
    pulses = [];
    renderCircuit(0);
  }
  function spawnPulse() {
    const tr = traces[Math.floor(Math.random() * traces.length)];
    if (tr) pulses.push({ tr, d: 0, speed: 1.1 + Math.random() * 1.6, len: tr.length - 1 });
  }
  function pointAt(tr, d) {
    d = Math.max(0, d);
    const i = Math.max(0, Math.min(Math.floor(d), tr.length - 2)), f = Math.min(1, d - i);
    return [tr[i][0] + (tr[i + 1][0] - tr[i][0]) * f, tr[i][1] + (tr[i + 1][1] - tr[i][1]) * f];
  }
  function renderCircuit(dt) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.drawImage(base, 0, 0);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const light = root.dataset.theme === "light";
    const rgb = light ? "8,145,178" : "4,255,251";
    // mouse halo lights up nearby nodes
    if (mx > -999) {
      const g = ctx.createRadialGradient(mx, my, 0, mx, my, 180);
      g.addColorStop(0, `rgba(${rgb},.10)`); g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g; ctx.fillRect(mx - 180, my - 180, 360, 360);
    }
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.d += (p.speed * dt) / 16 * 0.06;
      if (p.d >= p.len) { pulses.splice(i, 1); continue; }
      const tail = Math.max(0, p.d - 1.4);
      ctx.beginPath();
      const [sx, sy] = pointAt(p.tr, tail); ctx.moveTo(sx, sy);
      for (let k = Math.ceil(tail); k <= Math.floor(p.d); k++) ctx.lineTo(p.tr[k][0], p.tr[k][1]);
      const [hx, hy] = pointAt(p.tr, p.d); ctx.lineTo(hx, hy);
      const grad = ctx.createLinearGradient(sx, sy, hx, hy);
      grad.addColorStop(0, `rgba(${rgb},0)`); grad.addColorStop(1, `rgba(${rgb},.9)`);
      ctx.strokeStyle = grad; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath(); ctx.arc(hx, hy, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb},1)`; ctx.shadowColor = `rgba(${rgb},1)`; ctx.shadowBlur = 10; ctx.fill(); ctx.shadowBlur = 0;
    }
  }
  function drawGrid() { buildCircuit(); } // used by theme + resize handlers
  buildCircuit();
  if (!reduceMotion) {
    let last = performance.now();
    const maxPulses = innerWidth < 600 ? 7 : 16;
    const loop = (t) => {
      const dt = Math.max(0, Math.min(64, t - last)); last = t;
      if (!document.hidden) {
        if (pulses.length < maxPulses && Math.random() < 0.06) spawnPulse();
        renderCircuit(dt);
      }
      circuitRaf = requestAnimationFrame(loop);
    };
    circuitRaf = requestAnimationFrame(loop);
    if (finePointer) addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  }
  let resizeT;
  addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(buildCircuit, 150); }, { passive: true });

  /* ---------------- PWA: service worker, updates, install ---------------- */
  // On localhost the worker is off (so edits show up immediately) unless the URL has ?sw.
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const swEnabled = !isLocal || new URLSearchParams(location.search).has("sw");
  if ("serviceWorker" in navigator && location.protocol !== "file:" && swEnabled) {
    addEventListener("load", async () => {
      try {
        // Reload only when the visitor taps "Refresh" on an update — never on the
        // first visit, when the worker simply starts controlling the page.
        let userAskedRefresh = false;
        const reg = await navigator.serviceWorker.register("/sw.js");
        const promptUpdate = (w) => toast("A new version is available.", { label: "Refresh", onClick: () => { userAskedRefresh = true; w.postMessage({ type: "SKIP_WAITING" }); } });
        if (reg.waiting && navigator.serviceWorker.controller) promptUpdate(reg.waiting);
        reg.addEventListener("updatefound", () => {
          const w = reg.installing;
          w && w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) promptUpdate(w); });
        });
        let refreshing = false;
        navigator.serviceWorker.addEventListener("controllerchange", () => { if (userAskedRefresh && !refreshing) { refreshing = true; location.reload(); } });
        setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000);
      } catch {}
    });
  }
  const installBtns = [$("#installBtn"), $("#installFooter")];
  const isStandalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let deferredPrompt = null;
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredPrompt = e; installBtns.forEach((b) => (b.hidden = false)); });
  addEventListener("appinstalled", () => { installBtns.forEach((b) => (b.hidden = true)); toast("Installed — find Horth on your home screen."); });
  if (isIOS && !isStandalone) installBtns.forEach((b) => (b.hidden = false));
  const sheet = $("#iosSheet");
  installBtns.forEach((b) => b.addEventListener("click", async () => {
    if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; installBtns.forEach((x) => (x.hidden = true)); }
    else if (isIOS) { sheet.hidden = false; $("[data-close-sheet]", sheet).focus(); }
  }));
  sheet.addEventListener("click", (e) => { if (e.target === sheet || e.target.closest("[data-close-sheet]")) sheet.hidden = true; });
  if (isStandalone) root.classList.add("is-standalone");

  /* ---------------- Boot ---------------- */
  const loader = $("#loader");
  let booted = false;
  function boot() {
    if (booted) return; booted = true;
    loader.classList.add("is-done");
    document.body.classList.add("is-ready");
    root.classList.add("is-ready");
    observeReveals();
    onScroll();
    movePill();
    // deep link to a case study
    const m = location.hash.match(/^#project\/(.+)$/);
    if (m) { const i = PROJECTS.findIndex((p) => p.id === m[1]); if (i > -1) { history.replaceState(null, "", "#work"); openCase(i); } }
  }
  let seen = false; try { seen = sessionStorage.getItem("smh-seen") === "1"; sessionStorage.setItem("smh-seen", "1"); } catch {}
  const minDelay = reduceMotion || seen ? 0 : 900;
  const t0 = performance.now();
  const finish = () => setTimeout(boot, Math.max(0, minDelay - (performance.now() - t0)));
  if (document.readyState === "complete") finish(); else addEventListener("load", finish);
  setTimeout(boot, 2600); // never block the page on slow assets
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
})();
