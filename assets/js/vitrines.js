/* =====================================================================
   MEKA — vitrines et décor
   - Éléments flottants dans les sections de couleur
   - Effet de profondeur à la souris ([data-mouse], frises, partenaires)
   - Frises « étape par étape » (.timeline[data-tlv])
   - Vitrine des partenaires (.partner-list[data-pv])
   Le contenu reste écrit dans le HTML : ce script ne fait que le mettre en scène.
   ===================================================================== */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover)").matches;
  const NEXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const PREV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const DECO = '<div class="deco" aria-hidden="true"><span class="d d1"></span><span class="d d2"></span><span class="d d3"></span><span class="d d4"></span><span class="d d5"></span></div>';

  /* ---------- Profondeur à la souris ---------- */
  function mouse(el) {
    if (reduce || !canHover) return;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    el.addEventListener("pointerleave", () => { el.style.setProperty("--mx", 0); el.style.setProperty("--my", 0); });
  }

  /* ---------- Éléments flottants (à tester) ---------- */
  function decorate() {
    const targets = document.querySelectorAll(
      "body[data-theme] main > .section--dark, main > .section--color, main > .section--dark, .specs, .cta"
    );
    targets.forEach((el) => {
      if (el.querySelector(":scope > .deco")) return;
      el.insertAdjacentHTML("afterbegin", DECO);
      mouse(el);
    });
    document.querySelectorAll("[data-mouse]").forEach(mouse);
  }

  /* ---------- Outil commun : glisser + flèches clavier ---------- */
  function swipe(el, onSwipe) {
    let x = null, y = null;
    el.addEventListener("pointerdown", (e) => { if (!e.target.closest("a, button")) { x = e.clientX; y = e.clientY; } });
    el.addEventListener("pointerup", (e) => {
      if (x === null) return;
      const dx = e.clientX - x, dy = e.clientY - y; x = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) onSwipe(dx < 0 ? 1 : -1);
    });
    el.addEventListener("pointercancel", () => { x = null; });
    el.tabIndex = 0;
    el.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") onSwipe(1);
      if (e.key === "ArrowLeft") onSwipe(-1);
    });
  }

  /* ---------- Frise étape par étape ---------- */
  function buildTimeline(src) {
    const steps = [...src.querySelectorAll(".tl-item")].map((it) => ({
      date: it.querySelector(".tl-date")?.textContent.trim() || "",
      title: it.querySelector("h3")?.innerHTML || "",
      text: it.querySelector("p")?.innerHTML || "",
      img: it.dataset.img || "",
      color: it.dataset.color || "#2B45F0"
    }));
    if (!steps.length) return;
    const total = steps.length;
    let i = 0, busy = false;

    const box = document.createElement("div");
    box.className = "tlv";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Frise chronologique, à parcourir avec les flèches");
    box.innerHTML = `
      ${DECO}
      <div class="tlv__slide">
        <div class="tlv__text" aria-live="polite"></div>
        <div class="tlv__img"></div>
      </div>
      <div class="tlv__bar">
        <button type="button" class="tlv__arrow" data-d="-1" aria-label="Étape précédente">${PREV}</button>
        <div class="tlv__track"><div class="tlv__fill"></div>
          ${steps.map((s, k) => `<button type="button" class="tlv__dot" data-k="${k}" aria-label="${s.date}"><span>${s.date}</span></button>`).join("")}
        </div>
        <button type="button" class="tlv__arrow" data-d="1" aria-label="Étape suivante">${NEXT}</button>
      </div>`;
    src.hidden = true;
    src.after(box);

    const text = box.querySelector(".tlv__text");
    const imgBox = box.querySelector(".tlv__img");
    const dots = [...box.querySelectorAll(".tlv__dot")];
    const fill = box.querySelector(".tlv__fill");

    function render() {
      const s = steps[i];
      box.style.setProperty("--c", s.color);
      text.innerHTML = `<div class="tlv__date">${s.date}</div><span class="tlv__step">Étape ${String(i + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span><h3>${s.title}</h3><p>${s.text}</p>`;
      dots.forEach((d, k) => { d.classList.toggle("is-active", k === i); d.classList.toggle("is-done", k < i); });
      fill.style.width = total > 1 ? `${(i / (total - 1)) * 100}%` : "0";
      // Image : la nouvelle arrive par-dessus l'ancienne
      if (s.img) {
        const old = imgBox.querySelector("img");
        const img = new Image();
        img.src = s.img; img.alt = "";
        if (old) { img.classList.add("is-old"); }
        imgBox.appendChild(img);
        requestAnimationFrame(() => requestAnimationFrame(() => img.classList.remove("is-old")));
        if (old) setTimeout(() => old.remove(), 700);
      }
    }

    function go(n, dir) {
      n = Math.max(0, Math.min(total - 1, n));
      if (busy || n === i) return;
      dir = dir || (n > i ? 1 : -1);
      if (reduce) { i = n; render(); return; }
      busy = true;
      box.style.setProperty("--dir", dir);
      box.classList.add("is-switching");
      setTimeout(() => {
        i = n; render();
        box.classList.remove("is-switching"); box.classList.add("is-arriving");
        requestAnimationFrame(() => requestAnimationFrame(() => box.classList.remove("is-arriving")));
        busy = false;
      }, 360);
    }

    box.querySelectorAll(".tlv__arrow").forEach((b) => b.addEventListener("click", () => go(i + Number(b.dataset.d), Number(b.dataset.d))));
    dots.forEach((d) => d.addEventListener("click", () => go(Number(d.dataset.k))));
    swipe(box, (d) => go(i + d, d));
    mouse(box);
    // Démarre sur l'étape marquée « en cours » si elle existe, sinon la première
    const cur = [...src.querySelectorAll(".tl-item")].findIndex((it) => it.classList.contains("is-current"));
    i = 0; render();
    if (cur > 0 && src.dataset.start === "current") go(cur);
    steps.forEach((s) => { if (s.img) { const p = new Image(); p.src = s.img; } });
  }

  /* ---------- Vitrine des partenaires ---------- */
  function buildPartners(src) {
    const items = [...src.querySelectorAll(".partner-row")].map((row) => ({
      logo: row.querySelector(".logo-chip img")?.getAttribute("src") || "",
      name: row.querySelector("h3")?.childNodes[0]?.textContent.trim() || "",
      slogan: row.querySelector("h3 small")?.textContent.trim() || "",
      text: row.querySelector("p")?.innerHTML || "",
      tags: [...row.querySelectorAll(".tag")].map((t) => t.textContent),
      color: row.dataset.color || "#2B45F0",
      url: row.dataset.url || ""
    }));
    if (!items.length) return;
    let i = 0, busy = false, timer = null, stopped = false;

    const box = document.createElement("div");
    box.className = "pv";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Nos partenaires, à parcourir avec les flèches");
    box.innerHTML = `
      ${DECO}
      <div class="pv__name-bg" aria-hidden="true"></div>
      <div class="pv__slide">
        <a class="pv__logo" target="_blank" rel="noopener noreferrer"><img alt=""></a>
        <div class="pv__text" aria-live="polite"></div>
      </div>
      <div class="pv__nav">
        <button type="button" class="tlv__arrow" data-d="-1" aria-label="Partenaire précédent">${PREV}</button>
        ${items.map((p, k) => `<button type="button" class="pv__thumb" data-k="${k}" aria-label="${p.name}"><img src="${p.logo}" alt=""></button>`).join("")}
        <button type="button" class="tlv__arrow" data-d="1" aria-label="Partenaire suivant">${NEXT}</button>
      </div>`;
    src.hidden = true;
    src.after(box);

    const logo = box.querySelector(".pv__logo img");
    const logoLink = box.querySelector(".pv__logo");
    const text = box.querySelector(".pv__text");
    const bg = box.querySelector(".pv__name-bg");
    const thumbs = [...box.querySelectorAll(".pv__thumb")];

    const tpl = (p, k) => `<p class="pv__count">Partenaire ${String(k + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}</p>
        <h3>${p.name}</h3>${p.slogan ? `<p class="pv__slogan">${p.slogan}</p>` : ""}<p>${p.text}</p>
        <div class="pv__tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        ${p.url ? `<a class="pv__site" href="${p.url}" target="_blank" rel="noopener noreferrer">Visiter le site de ${p.name} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></a>` : ""}`;

    function render() {
      const p = items[i];
      box.style.setProperty("--c", p.color);
      logo.src = p.logo; logo.alt = p.name;
      if (p.url) { logoLink.href = p.url; logoLink.title = `${p.name} : voir le site`; } else { logoLink.removeAttribute("href"); }
      bg.textContent = p.name;
      text.innerHTML = tpl(p, i);
      thumbs.forEach((t, k) => t.classList.toggle("is-active", k === i));
      // le bloc ne rétrécit jamais (évite les petits sauts restants)
      requestAnimationFrame(() => { const h = box.offsetHeight; if (h > boxH) { boxH = h; box.style.minHeight = h + "px"; } });
    }
    let boxH = 0;
    // Hauteur constante : on mesure le texte le plus long et on réserve sa place
    function lockHeight() {
      const probe = text.cloneNode(false);
      probe.removeAttribute("aria-live");
      probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:${text.clientWidth}px;min-height:0;transition:none;`;
      text.parentElement.appendChild(probe);
      let max = 0;
      items.forEach((p, k) => { probe.innerHTML = tpl(p, k); max = Math.max(max, probe.offsetHeight); });
      probe.remove();
      text.style.minHeight = max + "px";
      boxH = 0; box.style.minHeight = "";
    }
    function go(n, dir) {
      n = (n + items.length) % items.length;
      if (busy || n === i) return;
      dir = dir || (n > i ? 1 : -1);
      if (reduce) { i = n; render(); return; }
      busy = true;
      box.style.setProperty("--dir", dir);
      box.classList.add("is-switching");
      setTimeout(() => {
        i = n; render();
        box.classList.remove("is-switching"); box.classList.add("is-arriving");
        requestAnimationFrame(() => requestAnimationFrame(() => box.classList.remove("is-arriving")));
        busy = false;
      }, 360);
    }
    const stop = () => { stopped = true; clearInterval(timer); timer = null; };
    box.querySelectorAll(".tlv__arrow").forEach((b) => b.addEventListener("click", () => { stop(); go(i + Number(b.dataset.d), Number(b.dataset.d)); }));
    thumbs.forEach((t) => t.addEventListener("click", () => { stop(); go(Number(t.dataset.k)); }));
    swipe(box, (d) => { stop(); go(i + d, d); });
    mouse(box);
    render();
    lockHeight();
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(lockHeight, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(lockHeight);
    // Défile tout seul tant que personne n'y touche
    if (!reduce && "IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !stopped && !timer) timer = setInterval(() => go(i + 1, 1), 5500);
        if (!e.isIntersecting) { clearInterval(timer); timer = null; }
      }, { threshold: 0.4 }).observe(box);
    }
  }


  /* ---------- Frise au scroll : la photo à gauche suit l'étape en cours ---------- */
  function buildScrollTimeline(tl) {
    const items = [...tl.querySelectorAll(".tl-item")];
    const box = tl.parentElement.querySelector(".tl-photo");
    if (!items.length || !box) return;
    const date = box.querySelector(".tl-photo__date");
    let current = -1;
    function show(k) {
      if (k === current) return;
      current = k;
      items.forEach((it, j) => it.classList.toggle("is-active", j === k));
      const it = items[k];
      date.textContent = it.querySelector(".tl-date")?.textContent || "";
      const src = it.dataset.img;
      const old = box.querySelector("img:last-of-type");
      if (!src || (old && old.getAttribute("src") === src)) return;
      const previous = [...box.querySelectorAll("img")];
      const img = new Image(); img.src = src; img.alt = ""; img.classList.add("is-old");
      box.insertBefore(img, date);
      requestAnimationFrame(() => requestAnimationFrame(() => img.classList.remove("is-old")));
      setTimeout(() => previous.forEach((x) => x.remove()), 700);
    }
    let ticking = false;
    const update = () => {
      const line = innerHeight * 0.55;
      let k = 0;
      items.forEach((it, j) => { if (it.getBoundingClientRect().top < line) k = j; });
      show(k);
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
    items.forEach((it) => { if (it.dataset.img) { const p = new Image(); p.src = it.dataset.img; } });
  }

  function boot() {
    document.querySelectorAll(".timeline[data-tlv]").forEach(buildTimeline);
    document.querySelectorAll(".timeline[data-scrollimg]").forEach(buildScrollTimeline);
    document.querySelectorAll("[data-pv]").forEach(buildPartners);
    decorate();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
