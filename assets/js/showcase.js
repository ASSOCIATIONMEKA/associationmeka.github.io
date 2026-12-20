/* =====================================================================
   MEKA — Vitrine des projets (page d'accueil)
   Un projet à la fois en plein écran : couleur de fond, grand mot,
   véhicule et fiche changent à chaque projet.
   Navigation : flèches, pastilles, glisser (souris ou doigt), clavier.
   ===================================================================== */
(function () {
  const root = document.querySelector("[data-showcase]");
  if (!root) return;

  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const PREV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';

  /* ---------- Contenu : un objet par projet ---------- */
  const PROJECTS = [
    {
      key: "kfs", href: "kfs.html", word: "Endurance",
      bg: "#12205E", accent: "#FFD23F",
      img: "assets/img/sc-kfs.webp", kind: "vehicle",
      tag: "Projet 01 · Compétition FFSA",
      title: "KFS",
      tagline: "L'endurance en vrai.",
      desc: "Quatre manches de 6 heures dans le Championnat de France d'endurance karting, avec une écurie gérée de A à Z par des étudiants.",
      chips: ["KFS 165", "Monotype", "Télémétrie"],
      big: "6 h", bigLabel: "par manche",
      specs: [["Catégorie", "KFS 165"], ["Manches", "4 par saison"], ["Moteur", "125 cc"], ["Vitesse", "120 km/h"]]
    },
    {
      key: "sparkross", href: "sparkross.html", word: "Électrique",
      bg: "#FFC72C", accent: "#1C35C9", light: true,
      img: "assets/img/sc-sparkross.webp", kind: "vehicle",
      tag: "Projet 02 · Ingénierie",
      title: "Sparkross",
      tagline: "Le kart-cross 100 % électrique.",
      desc: "Le premier kart-cross électrique conçu par des étudiants : un moteur de moto électrique greffé dans un châssis tubulaire fait sur mesure.",
      chips: ["Zero SR13", "Haute tension", "Tout-terrain"],
      big: "50 kW", bigLabel: "de puissance",
      specs: [["Couple", "145 Nm"], ["Batterie", "13 kWh"], ["0 – 100 km/h", "6,18 s"], ["Vitesse max", "150 km/h"]]
    },
    {
      key: "sim", href: "simracing.html", word: "Virtuel",
      bg: "#0B4157", accent: "#3FC8FF",
      img: "assets/img/sc-sim.webp", kind: "vehicle",
      tag: "Projet 03 · ESTACUP & eSport",
      title: "SimRacing",
      tagline: "Du simulateur à la vraie course.",
      desc: "L'ESTACUP, notre championnat inter-étudiant diffusé sur Twitch, et une équipe engagée en endurance sur iRacing avec Undercut Racing Team.",
      chips: ["ESTACUP", "iRacing", "Twitch"],
      big: "10", bigLabel: "saisons d'ESTACUP",
      specs: [["Championnat", "ESTACUP"], ["Endurance", "CFE · GOFIR"], ["Courses", "4 à 12 h"], ["Diffusion", "En direct"]]
    },
    {
      key: "events", href: "evenementiel.html", word: "Événements",
      bg: "#B5410E", accent: "#FFD8A8",
      img: "assets/img/sprint-series.webp", kind: "photo",
      tag: "Projet 04 · Courses & sorties",
      title: "Événementiel",
      tagline: "Rassembler autour de la piste.",
      desc: "Estakart, MEKA Sprint Series, sorties à prix réduits sur les grands événements et repas de l'asso : de quoi faire vivre toute la communauté.",
      chips: ["Estakart", "Sprint Series", "Sorties"],
      big: "100+", bigLabel: "pilotes à l'Estakart",
      specs: [["Estakart", "3 h de course"], ["Sprint Series", "3 journées"], ["Sorties", "Tarifs réduits"], ["Repas MEKA", "Chaque hiver"]]
    },
    {
      key: "init", href: "initiations.html", word: "Initiation",
      bg: "#4B1FA0", accent: "#E9D5FF",
      img: "assets/img/loka-2.webp", kind: "photo",
      tag: "Projet 05 · Mécanique, data, LOKA",
      title: "Initiations",
      tagline: "Aucune expérience, juste l'envie.",
      desc: "Démonter un moteur deux-temps, lire une télémétrie, prendre le volant d'un vrai KFS avec le projet LOKA : nos projets ouverts à tous les étudiants.",
      chips: ["Mécanique", "Data", "Pilotage"],
      big: "0", bigLabel: "prérequis",
      specs: [["Mécanique", "Moteur 2-temps"], ["Data", "Télémétrie"], ["Pilotage", "KFS (LOKA)"], ["Pour qui", "Tous les étudiants"]]
    }
  ];

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0;
  let busy = false;

  /* ---------- Construction ---------- */
  root.innerHTML = `
    <div class="sc__word" aria-hidden="true"></div>
    <div class="sc__deco" aria-hidden="true">
      <span class="d d1"></span><span class="d d2"></span><span class="d d3"></span><span class="d d4"></span><span class="d d5"></span>
    </div>
    <div class="sc__inner">
      <div class="sc__text" aria-live="polite"></div>
      <div class="sc__stage"></div>
      <aside class="sc__panel"></aside>
    </div>
    <div class="sc__nav">
      <span class="sc__count"><b>01</b> / 0${PROJECTS.length}</span>
      <button type="button" class="sc__arrow" data-dir="-1" aria-label="Projet précédent">${PREV}</button>
      <div class="sc__thumbs" role="tablist" aria-label="Choisir un projet">
        ${PROJECTS.map((p, i) => `<button type="button" role="tab" class="sc__thumb sc__thumb--${p.kind}" data-i="${i}" aria-label="${p.title}" style="--c:${p.bg}"><img src="${p.img}" alt=""></button>`).join("")}
      </div>
      <button type="button" class="sc__arrow" data-dir="1" aria-label="Projet suivant">${ARROW}</button>
      <span class="sc__hint">Glisser pour explorer</span>
    </div>`;

  const word = root.querySelector(".sc__word");
  const text = root.querySelector(".sc__text");
  const stage = root.querySelector(".sc__stage");
  const panel = root.querySelector(".sc__panel");
  const count = root.querySelector(".sc__count b");
  const thumbs = [...root.querySelectorAll(".sc__thumb")];

  const textHTML = (p) => `
    <p class="sc__tag">${p.tag}</p>
    <h2 class="sc__title${p.title.length > 9 ? " sc__title--long" : ""}">${p.title}</h2>
    <p class="sc__tagline">${p.tagline}</p>
    <p class="sc__desc">${p.desc}</p>
    <div class="sc__chips">${p.chips.map(c => `<span>${c}</span>`).join("")}</div>
    <div class="sc__big"><strong>${p.big}</strong><small>${p.bigLabel}</small></div>`;

  const panelHTML = (p) => `
    <p class="sc__panel-title">Fiche projet</p>
    <dl>${p.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    <a class="sc__cta" href="${p.href}">Voir le projet ${ARROW}</a>`;

  const visualHTML = (p) => p.kind === "vehicle"
    ? `<img class="sc__vehicle" src="${p.img}" alt="${p.title}">`
    : `<div class="sc__photo"><img src="${p.img}" alt="${p.title}"></div>`;

  function apply(p) {
    root.style.setProperty("--sc-bg", p.bg);
    root.style.setProperty("--sc-accent", p.accent);
    root.dataset.project = p.key;
    root.classList.toggle("sc--light", !!p.light);
    word.textContent = `${p.word} · ${p.word}`;
    text.innerHTML = textHTML(p);
    panel.innerHTML = panelHTML(p);
    thumbs.forEach((t, i) => { t.classList.toggle("is-active", i === index); t.setAttribute("aria-selected", i === index); });
    count.textContent = String(index + 1).padStart(2, "0");
  }

  // Premier affichage
  apply(PROJECTS[0]);
  stage.innerHTML = `<div class="sc__visual is-current">${visualHTML(PROJECTS[0])}</div>`;

  /* ---------- Changement de projet ---------- */
  function go(next, dir) {
    if (busy || next === index) return;
    const n = (next + PROJECTS.length) % PROJECTS.length;
    dir = dir || (n > index ? 1 : -1);
    const p = PROJECTS[n];

    if (reduce) {
      index = n; apply(p);
      stage.innerHTML = `<div class="sc__visual is-current">${visualHTML(p)}</div>`;
      return;
    }
    busy = true;
    root.style.setProperty("--dir", dir);

    // Le véhicule actuel part, le nouveau arrive
    const old = stage.querySelector(".sc__visual.is-current");
    const fresh = document.createElement("div");
    fresh.className = "sc__visual is-enter";
    fresh.innerHTML = visualHTML(p);
    stage.appendChild(fresh);
    if (old) { old.classList.remove("is-current"); old.classList.add("is-leave"); }

    // Textes : on fait sortir, on remplace, on fait rentrer
    root.classList.add("is-switching");
    setTimeout(() => {
      index = n;
      apply(p);
      root.classList.remove("is-switching");
      root.classList.add("is-arriving");
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("is-arriving")));
    }, 380);

    requestAnimationFrame(() => requestAnimationFrame(() => {
      fresh.classList.remove("is-enter");
      fresh.classList.add("is-current");
    }));
    setTimeout(() => { if (old) old.remove(); busy = false; }, 900);
  }

  /* ---------- Commandes ---------- */
  root.querySelectorAll(".sc__arrow").forEach(b => b.addEventListener("click", () => { stopAuto(); go(index + Number(b.dataset.dir), Number(b.dataset.dir)); }));
  thumbs.forEach(t => t.addEventListener("click", () => { stopAuto(); go(Number(t.dataset.i)); }));

  // Glisser (souris ou doigt)
  let startX = null, startY = null;
  root.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    startX = e.clientX; startY = e.clientY;
  });
  root.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    startX = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { stopAuto(); go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); }
  });
  root.addEventListener("pointercancel", () => { startX = null; });

  // Clavier quand la vitrine est à l'écran
  let visible = false;
  document.addEventListener("keydown", (e) => {
    if (!visible || e.target.closest("input, textarea, select")) return;
    if (e.key === "ArrowRight") { stopAuto(); go(index + 1, 1); }
    if (e.key === "ArrowLeft") { stopAuto(); go(index - 1, -1); }
  });

  // Effet de profondeur : le véhicule et les éléments suivent la souris
  if (!reduce && matchMedia("(hover: hover)").matches) {
    root.addEventListener("pointermove", (e) => {
      const r = root.getBoundingClientRect();
      root.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      root.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
  }

  // Défilement automatique tant que personne n'a touché à la vitrine
  let timer = null, stopped = false;
  function startAuto() { if (stopped || reduce || timer) return; timer = setInterval(() => go(index + 1, 1), 6500); }
  function stopAuto() { stopped = true; clearInterval(timer); timer = null; }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) startAuto(); else { clearInterval(timer); timer = null; }
    }, { threshold: 0.4 }).observe(root);
  }

  // Précharge les images
  PROJECTS.forEach(p => { const i = new Image(); i.src = p.img; });
})();
