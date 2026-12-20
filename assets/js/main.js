/* =====================================================================
   MEKA — scripts du site
   - En-tête et pied de page communs (injectés dans chaque page)
   - Transitions de page, écran « feux de départ », animations au scroll
   - Formulaires (Formspree, avec repli par e-mail)
   ===================================================================== */

/* ---------- Réglages à modifier ---------- */
const CONFIG = {
  // Adresse Formspree (ex. "https://formspree.io/f/abcdwxyz").
  // Tant qu'elle est vide, les formulaires ouvrent la messagerie avec le message pré-rempli.
  formEndpoint: "https://formspree.io/f/xoewkeyg",
  email: "meka@estaca.eu",
  helloassoAdhesion: "https://www.helloasso.com/associations/meka/adhesions/inscription-meka-2026-2027-1",
  helloasso: "https://www.helloasso.com/associations/meka",
  driversRoom: "/DriversRoom/",
  socials: {
    instagram: "https://www.instagram.com/asso_meka",
    tiktok: "https://www.tiktok.com/@asso_meka",
    youtube: "https://www.youtube.com/@asso_meka",
    twitch: "https://twitch.tv/asso_meka",
    discord: "https://discord.gg/jB6yDhQFyw",
    linkedin: "https://linkedin.com/company/association-meka",
    linktree: "https://linktr.ee/asso_meka"
  }
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");

/* ---------- Icônes ---------- */
const ICONS = {
  faq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.5a8 8 0 0 1-11.7 7.1L4 20l1.3-4.4a8 8 0 1 1 15.2-4.1z"/><path d="M10 9.4a2.2 2.2 0 0 1 4.2.8c0 1.5-2.1 1.9-2.1 3.1"/><path d="M12.1 15.9h.01"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.4 2.2 1.7 3.6 4 3.8v3.1c-1.5.1-2.8-.3-4-1.1v6.4c0 3.6-2.6 5.8-5.7 5.8A5.7 5.7 0 0 1 5.2 15c0-3.4 2.9-6 6.6-5.5v3.2c-1.7-.4-3.4.6-3.4 2.3 0 1.4 1.1 2.4 2.5 2.4 1.6 0 2.5-1 2.5-3V3h3.2Z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 8.2c-.2-1.5-1-2.6-2.5-2.8C17 5 12 5 12 5s-5 0-7.5.4C3 5.6 2.2 6.7 2 8.2 1.8 9.4 1.8 12 1.8 12s0 2.6.2 3.8c.2 1.5 1 2.6 2.5 2.8C7 19 12 19 12 19s5 0 7.5-.4c1.5-.2 2.3-1.3 2.5-2.8.2-1.2.2-3.8.2-3.8s0-2.6-.2-3.8ZM10 15V9l5.2 3L10 15Z"/></svg>',
  twitch: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.3 2 3 5.3v13.4h4.6V21h2.6l2.4-2.3h3.7L21 14V2H4.3Zm15 11.2-2.9 2.8h-4.6l-2.4 2.3V16H5.5V3.7h13.8v9.5ZM16 7v5h-1.7V7H16Zm-4.6 0v5H9.7V7h1.7Z"/></svg>',
  discord: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.3 5.3A16.6 16.6 0 0 0 15.2 4l-.5 1a15.4 15.4 0 0 0-5.4 0L8.8 4a16.6 16.6 0 0 0-4.1 1.3C2.1 9.2 1.4 13 1.8 16.7a16.7 16.7 0 0 0 5 2.5l1.1-1.7c-.6-.2-1.2-.5-1.7-.9l.4-.3a11.9 11.9 0 0 0 10.8 0l.4.3c-.5.4-1.1.7-1.7.9l1.1 1.7a16.6 16.6 0 0 0 5-2.5c.5-4.3-.8-8-2.9-11.4ZM8.7 14.4c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9.5Z"/></svg>',
  linktree: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 6.6 16.8 3l1.9 2-3.5 3.3h4.9v2.8h-5l3.6 3.4-2 2-4.7-4.7-4.7 4.7-2-2 3.6-3.4h-5V8.3h4.9L5.3 5l1.9-2 3.3 3.6V1.8h3v4.8ZM10.5 15h3v7.2h-3V15Z"/></svg>'
};

/* ---------- Données de navigation ---------- */
const PROJECTS = [
  { href: "kfs.html", num: "01", name: "KFS", desc: "Championnat de France d'endurance karting" },
  { href: "sparkross.html", num: "02", name: "Sparkross", desc: "Kart-cross 100 % électrique" },
  { href: "simracing.html", num: "03", name: "SimRacing", desc: "ESTACUP et équipe eSport" },
  { href: "evenementiel.html", num: "04", name: "Événementiel", desc: "Estakart, Sprint Series, sorties" },
  { href: "initiations.html", num: "05", name: "Initiations", desc: "Mécanique, data et pilotage (LOKA)" }
];

const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
const isProject = PROJECTS.some(p => p.href === page);
const cur = (href) => (href === page ? ' aria-current="page"' : "");

function socialLinks() {
  const labels = { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", twitch: "Twitch", discord: "Discord", linkedin: "LinkedIn", linktree: "Linktree" };
  return Object.entries(CONFIG.socials)
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${labels[k]}" title="${labels[k]}">${ICONS[k]}</a>`)
    .join("");
}

/* ---------- En-tête ---------- */
function renderHeader() {
  const slot = document.querySelector("[data-site-header]");
  if (!slot) return;
  slot.outerHTML = `
  <a class="skip-link" href="#main">Aller au contenu</a>
  <div class="lap-progress" aria-hidden="true"></div>
  <header class="site-header" id="site-header">
    <div class="wrap">
      <a href="index.html" class="brand" aria-label="MEKA, accueil">
        <img src="assets/img/meka.svg" alt="MEKA – Mécanique du Karting" width="140" height="35">
      </a>
      <nav class="nav" id="nav" aria-label="Navigation principale">
        <a href="index.html"${cur("index.html")}>Accueil</a>
        <a href="association.html"${cur("association.html")}>L'association</a>
        <div class="nav-drop${isProject ? " is-current" : ""}">
          <button type="button" aria-expanded="false" aria-controls="dd-projets">Nos projets ${ICONS.chevron}</button>
          <div class="dropdown" id="dd-projets">
            ${PROJECTS.map(p => `<a href="${p.href}"${cur(p.href)}><span class="num">${p.num}</span><span><strong>${p.name}</strong><small>${p.desc}</small></span></a>`).join("")}
          </div>
        </div>
        <a href="partenaires.html"${cur("partenaires.html")}>Partenaires</a>
        <a href="contact.html"${cur("contact.html")}>Contact</a>
        <a href="faq.html" class="nav-faq" title="Questions fréquentes" aria-label="FAQ, questions fréquentes"${cur("faq.html")}>${ICONS.faq}<span>FAQ</span></a>
        <a href="rejoindre.html" class="btn btn--sm"${cur("rejoindre.html")}>Nous rejoindre ${ICONS.arrow}</a>
      </nav>
      <button class="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>
    </div>
  </header>`;
}

/* ---------- Pied de page ---------- */
function renderFooter() {
  const slot = document.querySelector("[data-site-footer]");
  if (!slot) return;
  const year = new Date().getFullYear();
  slot.outerHTML = `
  <footer class="site-footer">
    <div class="footer-big" aria-hidden="true">
      <div class="marquee"><div class="marquee__track" style="--speed:30s">
        <span>Mécanique du karting&nbsp;<span class="outline">·&nbsp;Depuis 2016&nbsp;·&nbsp;</span></span>
        <span>Mécanique du karting&nbsp;<span class="outline">·&nbsp;Depuis 2016&nbsp;·&nbsp;</span></span>
      </div></div>
    </div>
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <img src="assets/img/meka.svg" alt="MEKA" class="footer-logo" width="160" height="40">
          <p class="muted" style="color:var(--text-inv-soft);max-width:34ch">L'association étudiante de l'ESTACA Laval dédiée au karting, au kart-cross et au sport automobile.</p>
          <div class="socials" style="margin-top:22px">${socialLinks()}</div>
        </div>
        <div>
          <h4>Explorer</h4>
          <ul>
            <li><a href="association.html">L'association</a></li>
            <li><a href="partenaires.html">Partenaires</a></li>
            <li><a href="rejoindre.html">Nous rejoindre</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="faq.html">Questions fréquentes</a></li>
            <li><a href="${CONFIG.driversRoom}">Driver's Room (simracing)</a></li>
          </ul>
        </div>
        <div>
          <h4>Nos projets</h4>
          <ul>${PROJECTS.map(p => `<li><a href="${p.href}">${p.name}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h4>Nous trouver</h4>
          <address>
            MEKA – Mécanique du Karting<br>
            ESTACA Campus Ouest<br>
            Parc Universitaire Laval Changé<br>
            12 boulevard Henri Becquerel<br>
            53000 Laval
          </address>
          <p style="margin-top:12px"><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${year} Association MEKA · Association loi 1901</span>
        <nav aria-label="Liens légaux">
          <a href="mentions-legales.html">Mentions légales</a>
          <a href="confidentialite.html">Confidentialité</a>
          <button type="button" class="to-top" data-to-top>Haut de page ${ICONS.up}</button>
        </nav>
      </div>
    </div>
  </footer>`;
}

/* ---------- Comportement de l'en-tête ---------- */
function initHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;
  const progress = document.querySelector(".lap-progress");
  const burger = header.querySelector(".burger");
  const drop = header.querySelector(".nav-drop");
  const solidAt = document.querySelector(".hero") ? 60 : -1;
  let lastY = window.scrollY;

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-solid", y > solidAt);
    lastY = y;
    if (progress) {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  });
  const dropBtn = drop.querySelector("button");
  dropBtn.addEventListener("click", () => {
    const open = drop.classList.toggle("is-open");
    dropBtn.setAttribute("aria-expanded", open);
  });
  document.addEventListener("click", (e) => { if (!drop.contains(e.target)) { drop.classList.remove("is-open"); dropBtn.setAttribute("aria-expanded", false); } });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      drop.classList.remove("is-open");
      if (document.body.classList.contains("menu-open")) burger.click();
    }
  });
  document.querySelectorAll("[data-to-top]").forEach(b => b.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })));
}

/* ---------- Transition entre les pages ---------- */
function initPageTransitions() {
  // Kart vu de profil (dessin simplifié), orienté vers la droite
  // Nos trois projets prennent le départ : Sparkross, KFS et SimRacing (vue du dessus)
  const VEHICLES = { 3: "kfs", 4: "sparkross", 5: "sim", 7: "kfs", 8: "sparkross", 9: "sim" };
  const KART = (v) => `<img class="pt__kart pt__kart--${v}" src="assets/img/pt-${v}.webp" alt="" decoding="async">`;
  const LANES = 13;
  const CENTER = 6;
  // Grille de départ : couloirs visibles autour du centre, karts décalés
  const grid = { 3: "47%", 4: "55%", 5: "44%", 7: "53%", 8: "45%", 9: "56%" };
  let lanes = "";
  for (let i = 0; i < LANES; i++) {
    const x = grid[i];
    const kart = x ? `<span class="pt__trail"></span>${KART(VEHICLES[i])}` : "";
    lanes += `<div class="pt__lane${i === CENTER ? " is-accent" : ""}" style="--i:${i};${x ? `--x:${x};--k:${(i % 3) * 60}ms` : ""}">${kart}</div>`;
  }
  const pt = document.createElement("div");
  pt.className = "pt";
  pt.setAttribute("aria-hidden", "true");
  pt.innerHTML = `<div class="pt__track">${lanes}</div><img class="pt__logo" src="assets/img/meka.svg" alt="">`;
  document.body.appendChild(pt);

  let arrived = false;
  try { arrived = sessionStorage.getItem("meka-pt") === "1"; sessionStorage.removeItem("meka-pt"); } catch (e) {}
  if (arrived && !reduceMotion) {
    pt.classList.add("is-instant");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      pt.classList.remove("is-instant");
      pt.classList.add("is-leave");
      setTimeout(() => pt.classList.remove("is-leave"), 1300);
    }));
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || reduceMotion) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;          // ancre sur la même page
    if (!/\.html?$|\/$/.test(url.pathname)) return;                      // PDF, images…
    e.preventDefault();
    try { sessionStorage.setItem("meka-pt", "1"); } catch (err) {}
    pt.classList.add("is-cover");
    setTimeout(() => { location.href = url.href; }, 900);
  });
  // Retour arrière depuis le cache : on enlève le rideau
  window.addEventListener("pageshow", (e) => { if (e.persisted) pt.classList.remove("is-cover", "is-leave"); });
}

/* ---------- Écran « feux de départ » (une fois par session) ---------- */
function startLights() {
  return new Promise((resolve) => {
    let seen = false;
    try { seen = sessionStorage.getItem("meka-lights") === "1"; sessionStorage.setItem("meka-lights", "1"); } catch (e) {}
    let fromLink = false;
    try { fromLink = sessionStorage.getItem("meka-pt") === "1"; } catch (e) {}
    if (seen || fromLink || reduceMotion) return resolve();

    const el = document.createElement("div");
    el.className = "lights";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<img src="assets/img/meka.svg" alt=""><div class="lights__row"><i></i><i></i><i></i><i></i><i></i></div><div class="lights__txt">Prêts…</div>';
    document.body.appendChild(el);
    document.body.style.overflow = "hidden";
    const bulbs = el.querySelectorAll("i");
    const txt = el.querySelector(".lights__txt");
    bulbs.forEach((b, i) => setTimeout(() => b.classList.add("on"), 350 + i * 260));
    setTimeout(() => {
      bulbs.forEach(b => b.classList.remove("on"));
      txt.textContent = "Lights out!";
      setTimeout(() => {
        el.classList.add("is-go");
        document.body.style.overflow = "";
        resolve();
        setTimeout(() => el.remove(), 900);
      }, 260);
    }, 350 + 5 * 260 + 420);
  });
}

/* ---------- Titres découpés en mots ---------- */
function splitTitles() {
  document.querySelectorAll("[data-split]").forEach((el) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const parts = child.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span");
            w.className = "w";
            w.innerHTML = `<span style="--i:${i++}"></span>`;
            w.firstChild.textContent = p;
            frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== "BR") {
          walk(child);
        }
      });
    };
    walk(el);
  });
}

/* ---------- Apparitions au scroll ---------- */
function initReveal() {
  // Décalage automatique pour les enfants de [data-stagger]
  document.querySelectorAll("[data-stagger]").forEach((group) => {
    const step = parseInt(group.dataset.stagger, 10) || 90;
    [...group.children].forEach((child, i) => {
      if (!child.hasAttribute("data-reveal")) child.setAttribute("data-reveal", "");
      child.style.setProperty("--d", `${i * step}ms`);
    });
  });

  const targets = document.querySelectorAll("[data-reveal], [data-split]:not(.hero [data-split]), .stat, .spec, .tl-item");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    targets.forEach(t => t.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        if (e.target.matches("[data-count]") || e.target.querySelector("[data-count]")) countUp(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  targets.forEach(t => io.observe(t));
}

/* Le titre du haut de page démarre juste après l'arrivée */
function playHero() {
  document.querySelectorAll(".hero [data-split]").forEach(el => el.classList.add("is-in"));
}

/* ---------- Compteurs ---------- */
function countUp(scope) {
  const els = scope.matches("[data-count]") ? [scope] : scope.querySelectorAll("[data-count]");
  els.forEach((el) => {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const end = parseFloat(el.dataset.count);
    const dec = (el.dataset.count.split(".")[1] || "").length;
    const dur = 1600;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = (end * eased).toFixed(dec).replace(".", ",");
      if (p < 1) requestAnimationFrame(tick);
    };
    if (reduceMotion) el.textContent = String(end).replace(".", ","); else requestAnimationFrame(tick);
  });
}

/* ---------- Parallaxe ---------- */
function initParallax() {
  if (reduceMotion) return;
  const items = [...document.querySelectorAll("[data-parallax]")];
  const heroImg = document.querySelector(".hero__media img, .hero__media video");
  if (!items.length && !heroImg) return;
  let ticking = false;
  const update = () => {
    const vh = innerHeight;
    items.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const speed = parseFloat(el.dataset.parallax) || 0.12;
      const center = r.top + r.height / 2 - vh / 2;
      el.style.transform = `translate3d(0, ${(-center * speed).toFixed(1)}px, 0) scale(1.12)`;
    });
    if (heroImg && scrollY < vh * 1.2) heroImg.parentElement.style.transform = `translate3d(0, ${(scrollY * 0.3).toFixed(1)}px, 0)`;
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ---------- Bandeaux défilants : on double le contenu pour la boucle ---------- */
function initMarquees() {
  document.querySelectorAll(".marquee[data-clone] .marquee__track").forEach((track) => {
    track.innerHTML += track.innerHTML;
    [...track.children].slice(track.children.length / 2).forEach(c => c.setAttribute("aria-hidden", "true"));
  });
}

/* ---------- FAQ : filtres par thème, recherche, une seule réponse ouverte ---------- */
function initFaq() {
  const root = document.querySelector(".faq");
  if (!root) return;
  const items = [...root.querySelectorAll(".faq__item")];
  const groups = [...root.querySelectorAll(".faq__group")];
  const tabs = [...root.querySelectorAll(".faq__tab")];
  const search = root.querySelector("[data-faq-search]");
  const empty = root.querySelector(".faq__empty");
  let filter = "all";
  const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function apply() {
    const q = norm(search ? search.value.trim() : "");
    let shown = 0;
    items.forEach((it) => {
      const ok = (filter === "all" || it.dataset.cat === filter) && (!q || norm(it.textContent).includes(q));
      it.hidden = !ok; if (ok) shown++;
    });
    groups.forEach((g) => { g.hidden = !g.querySelector(".faq__item:not([hidden])"); });
    if (empty) empty.hidden = shown > 0;
  }
  tabs.forEach((t) => t.addEventListener("click", () => {
    filter = t.dataset.filter;
    tabs.forEach((x) => x.classList.toggle("is-active", x === t));
    apply();
  }));
  if (search) search.addEventListener("input", apply);
  items.forEach((it) => it.addEventListener("toggle", () => {
    if (it.open) items.forEach((o) => { if (o !== it) o.open = false; });
  }));
  // ouvrir une question depuis un lien faq.html#q05
  const m = location.hash.match(/^#q(\d+)$/);
  if (m && items[m[1] - 1]) { items[m[1] - 1].open = true; setTimeout(() => items[m[1] - 1].scrollIntoView({ block: "center" }), 400); }
}

/* ---------- Blocs d'appel à l'action : panneau « pit board » avec feux de départ ---------- */
function initCtaHud() {
  document.querySelectorAll(".cta").forEach((cta) => {
    if (cta.querySelector(".cta__hud")) return;
    const body = document.createElement("div");
    body.className = "cta__body";
    [...cta.children].filter((c) => !c.classList.contains("deco")).forEach((c) => body.appendChild(c));
    cta.prepend(body);
    const hud = document.createElement("div");
    hud.className = "cta__hud";
    hud.setAttribute("aria-hidden", "true");
    hud.innerHTML = `<div class="cta__hud-top"><span>Pit board</span><span>MEKA</span></div>
      <div class="cta__lights">${"<i></i>".repeat(5)}</div>
      <div class="cta__hud-go"><span>Feu vert</span><b>GO</b></div>
      <div class="cta__hud-bar"><span></span></div>`;
    cta.appendChild(hud);
    cta.classList.add("has-hud");
  });
}

/* ---------- Bandeau des partenaires : défilement continu + glisser / swiper ----------
   Le bandeau défile tout seul. On peut l'attraper à la souris ou au doigt pour
   aller plus vite (avec de l'élan au lâcher), utiliser la molette horizontale
   ou les flèches. Un clic sans glisser ouvre le site du partenaire. */
function initDragMarquees() {
  document.querySelectorAll(".marquee[data-drag]").forEach((box) => {
    const track = box.querySelector(".marquee__track");
    if (!track) return;
    box.classList.add("is-js");
    const secs = parseFloat(getComputedStyle(track).getPropertyValue("--speed")) || 40;
    let half = 0, base = 0, x = 0, vel = 0, last = performance.now();
    let down = false, moved = 0, startX = 0, prevX = 0, prevT = 0, pid = null;
    const measure = () => { half = track.scrollWidth / 2; base = reduceMotion ? 0 : half / secs; };
    measure();
    addEventListener("resize", measure);
    track.querySelectorAll("img").forEach((i) => i.addEventListener("load", measure, { once: true }));

    const wrap = () => { if (half > 0) { while (x <= -half) x += half; while (x > 0) x -= half; } };
    const frame = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (!down) {
        x += (vel - base) * dt;
        vel *= Math.pow(0.04, dt);           // l'élan retombe en ~1 s
        if (Math.abs(vel) < 2) vel = 0;
      }
      wrap();
      track.style.transform = `translate3d(${x}px,0,0)`;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);

    box.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      down = true; moved = 0; startX = prevX = e.clientX; prevT = performance.now(); vel = 0; pid = e.pointerId;
    });
    box.addEventListener("pointermove", (e) => {
      if (!down || e.pointerId !== pid) return;
      const now = performance.now(), dx = e.clientX - prevX;
      x += dx; moved = Math.max(moved, Math.abs(e.clientX - startX));
      if (moved > 6 && !box.classList.contains("is-dragging")) {
        box.classList.add("is-dragging");
        try { box.setPointerCapture(pid); } catch (_) {}
      }
      const dt = Math.max(1, now - prevT);
      vel = 0.8 * (dx / dt * 1000) + 0.2 * vel;
      prevX = e.clientX; prevT = now;
    });
    const release = () => {
      if (!down) return;
      down = false;
      if (performance.now() - prevT > 80) vel = 0;  // relâché sans élan
      vel = Math.max(-4000, Math.min(4000, vel));
      setTimeout(() => box.classList.remove("is-dragging"), 0);
    };
    box.addEventListener("pointerup", release);
    box.addEventListener("pointercancel", release);
    box.addEventListener("click", (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    box.addEventListener("dragstart", (e) => e.preventDefault());

    box.addEventListener("wheel", (e) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
      if (!d) return;
      e.preventDefault();
      x -= d;
    }, { passive: false });

    const nav = document.createElement("div");
    nav.className = "marquee__nav";
    nav.innerHTML = `<button type="button" data-d="1" aria-label="Faire défiler vers la gauche"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><button type="button" data-d="-1" aria-label="Faire défiler vers la droite"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>`;
    box.after(nav);
    nav.querySelectorAll("button").forEach((b) => {
      b.addEventListener("pointerdown", (e) => e.stopPropagation());
      b.addEventListener("click", () => { vel += Number(b.dataset.d) * 1400; });
    });
  });
}

/* ---------- Inclinaison des cartes projets ---------- */
function initTilt() {
  if (reduceMotion || !matchMedia("(hover: hover)").matches) return;
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

/* ---------- Frise : la ligne se remplit au scroll ---------- */
function initTimeline() {
  document.querySelectorAll(".timeline").forEach((tl) => {
    const bar = document.createElement("div");
    bar.className = "timeline__progress";
    tl.prepend(bar);
    const update = () => {
      const r = tl.getBoundingClientRect();
      const p = Math.min(Math.max((innerHeight * 0.7 - r.top) / r.height, 0), 1);
      bar.style.height = `${(p * (r.height - 12)).toFixed(0)}px`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  });
}

/* ---------- Boutons « magnétiques » ---------- */
function initMagnetic() {
  if (reduceMotion || !matchMedia("(hover: hover)").matches) return;
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* ---------- Formulaires ---------- */
function initForms() {
  // Pré-remplissage depuis l'adresse (ex. partenaires.html?dossier=kfs)
  const params = new URLSearchParams(location.search);
  document.querySelectorAll("[data-prefill]").forEach((field) => {
    const v = params.get(field.dataset.prefill);
    if (v) field.value = v;
  });

  document.querySelectorAll("form[data-form]").forEach((form) => {
    const status = form.querySelector(".form__status");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.querySelector(".hp input")?.value) return; // anti-spam
      const tu = form.dataset.form === "Rejoindre MEKA"; // tutoiement sur « Nous rejoindre », vouvoiement ailleurs
      if (!form.checkValidity()) { // champs obligatoires et e-mail valide
        status.className = "form__status err";
        status.textContent = tu ? "Il manque une information : vérifie les champs signalés." : "Il manque une information : vérifiez les champs signalés.";
        form.reportValidity();
        return;
      }
      const data = new FormData(form);
      const subject = `[Site MEKA] ${form.dataset.form}${data.get("sujet") ? " – " + data.get("sujet") : ""}`;
      const btn = form.querySelector("button[type=submit]");

      if (!CONFIG.formEndpoint) {
        // Repli : ouvrir la messagerie avec le message pré-rempli
        const lines = [];
        for (const [k, v] of data.entries()) if (k !== "_gotcha" && v) lines.push(`${k.charAt(0).toUpperCase() + k.slice(1)} : ${v}`);
        location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
        status.className = "form__status ok";
        status.textContent = tu ? "Ta messagerie s'ouvre avec le message prêt à envoyer." : "Votre messagerie s'ouvre avec le message prêt à envoyer.";
        return;
      }
      data.append("_subject", subject);
      btn.disabled = true;
      status.className = "form__status";
      status.textContent = "Envoi en cours…";
      try {
        const res = await fetch(CONFIG.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error();
        form.reset();
        status.className = "form__status ok";
        status.textContent = tu ? "Message envoyé, merci ! On te répond au plus vite." : "Message envoyé, merci ! Nous vous répondons au plus vite.";
      } catch (err) {
        status.className = "form__status err";
        status.innerHTML = `L'envoi n'a pas marché. ${tu ? "Écris" : "Écrivez"}-nous directement à <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>.`;
      } finally {
        btn.disabled = false;
      }
    });
  });
}

/* ---------- Carte Google Maps chargée seulement sur demande ---------- */
function initMap() {
  document.querySelectorAll("[data-map]").forEach((box) => {
    const btn = box.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", () => {
      box.innerHTML = `<iframe title="Plan d'accès à l'ESTACA Laval" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(box.dataset.map)}&output=embed"></iframe>`;
    });
  });
}

/* ---------- Vidéo YouTube chargée seulement au clic ---------- */
function initYouTube() {
  document.querySelectorAll("[data-yt]").forEach((box) => {
    const btn = box.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const id = encodeURIComponent(box.dataset.yt);
      box.classList.add("is-playing");
      box.innerHTML = `<iframe title="${box.dataset.ytTitle || "Vidéo YouTube"}" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    });
  });
}

/* ---------- Liens de configuration (HelloAsso, Driver's Room…) ---------- */
function fillConfigLinks() {
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = CONFIG[a.dataset.link];
    if (url) a.href = url;
  });
  document.querySelectorAll("[data-socials]").forEach((el) => { el.innerHTML = socialLinks(); });
  document.querySelectorAll("[data-icon]").forEach((el) => { el.insertAdjacentHTML("beforeend", ICONS[el.dataset.icon] || ""); });
}


/* ---------- Sections : bords en biais entre couleurs différentes ---------- */
function initSlants() {
  // Indicateur « faites défiler » sur chaque haut de page
  document.querySelectorAll(".hero").forEach((h) => {
    if (!h.querySelector(".scroll-cue")) h.insertAdjacentHTML("beforeend", '<div class="scroll-cue" aria-hidden="true"></div>');
  });
  const blocks = [...document.querySelectorAll("main > section, main > .ticker, .site-footer")];
  let flip = false;
  blocks.forEach((el, i) => {
    const prev = el.previousElementSibling;
    if (!prev || !blocks.includes(prev)) return;
    if (prev.classList.contains("ticker") || el.classList.contains("ticker")) return;
    const bg = (n) => getComputedStyle(n).backgroundColor;
    if (bg(prev) === bg(el) && !el.classList.contains("photo-band")) return;
    el.classList.add("cut-top");
    if (flip) el.classList.add("cut-rev");
    flip = !flip;
  });
}

/* ---------- Grand mot en filigrane derrière chaque section ---------- */
function initBgWords() {
  const words = [];
  document.querySelectorAll("main > .section").forEach((sec, i) => {
    const eb = sec.querySelector(".eyebrow");
    if (!eb || sec.querySelector(".cta")) return;
    const txt = eb.textContent.replace(/^\s*\d+\s*[—-]\s*/, "").trim();
    if (!txt) return;
    const w = document.createElement("div");
    w.className = "bg-word";
    w.setAttribute("aria-hidden", "true");
    w.textContent = `${txt} · ${txt} · ${txt}`;
    sec.prepend(w);
    words.push({ el: w, sec, dir: i % 2 ? 1 : -1 });
  });
  if (!words.length || reduceMotion) return;
  let ticking = false;
  const update = () => {
    const vh = innerHeight;
    words.forEach(({ el, sec, dir }) => {
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (vh - r.top) / (vh + r.height);           // 0 → 1 pendant la traversée
      el.style.transform = `translate3d(${(dir * (p - 0.5) * 35 - 10).toFixed(2)}vw, 0, 0)`;
    });
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ---------- Textes d'intro qui s'allument mot à mot ---------- */
function initScrubText() {
  if (reduceMotion) return;
  const items = [...document.querySelectorAll("main > .section .lead")].filter(el => !el.closest(".cta"));
  items.forEach((el) => {
    el.classList.add("scrub");
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="sw">${w}</span>`).join(" ");
  });
  if (!items.length) return;
  let ticking = false;
  const update = () => {
    const vh = innerHeight;
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max((vh * 0.88 - r.top) / (vh * 0.5), 0), 1);
      const spans = el.children;
      const n = Math.round(p * spans.length);
      for (let i = 0; i < spans.length; i++) spans[i].classList.toggle("on", i < n);
    });
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ---------- Lumière qui suit la souris sur les cartes ---------- */
function initSpotlight() {
  if (!matchMedia("(hover: hover)").matches) return;
  document.querySelectorAll(".card").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

/* ---------- Démarrage ---------- */
function boot() {
  renderHeader();
  renderFooter();
  fillConfigLinks();
  initBgWords();
  initScrubText();
  splitTitles();
  initHeader();
  initSlants();
  initSpotlight();
  initMarquees();
  initDragMarquees();
  initCtaHud();
  initFaq();
  initPageTransitions();
  initReveal();
  initParallax();
  initTilt();
  initTimeline();
  initMagnetic();
  initForms();
  initMap();
  initYouTube();

  const start = () => startLights().then(() => setTimeout(playHero, 120));
  // Si la page est verrouillée par le mot de passe provisoire, on attend le déverrouillage
  if (document.documentElement.classList.contains("locked")) {
    document.addEventListener("meka:unlocked", start, { once: true });
  } else {
    start();
  }
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
