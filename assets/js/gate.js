/* =====================================================================
   MOT DE PASSE PROVISOIRE — le temps de construire le site.

   ⚠️ Ce n'est PAS une vraie sécurité : le repo est public, donc le code
   et les pages sont lisibles par tout le monde. Ça évite seulement que
   des curieux tombent sur le chantier.

   POUR OUVRIR LE SITE AU PUBLIC :
   1. supprimer ce fichier (assets/js/gate.js) ;
   2. supprimer la ligne <script src="assets/js/gate.js"></script> de chaque page ;
   3. supprimer la balise <meta name="robots" content="noindex"> de chaque page.
   ===================================================================== */
(function () {
  // Empreinte SHA-256 du mot de passe (pas le mot de passe lui-même)
  var PASSWORD_HASH = "273501424844c4311c2ec714c1c948cad8a8132140c1c2fd92915f70f1ac74d2";
  var KEY = "meka-chantier-ok";

  var ok = false;
  try { ok = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  if (ok) return;

  var root = document.documentElement;
  root.classList.add("locked");

  var css = document.createElement("style");
  css.textContent =
    "html.locked body > *:not(.gate){visibility:hidden!important}" +
    "html.locked body{overflow:hidden!important}" +
    ".gate{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:24px;background:#0E1014;color:#F4F2ED;font-family:'DM Sans',system-ui,sans-serif;overflow:hidden}" +
    ".gate::before{content:'';position:absolute;inset:-20%;background:repeating-linear-gradient(-62deg,transparent 0 60px,rgba(255,255,255,.03) 60px 61px)}" +
    ".gate::after{content:'';position:absolute;left:0;right:0;bottom:0;height:16px;background:conic-gradient(#0E1014 25%,#F4F2ED 0 50%,#0E1014 0 75%,#F4F2ED 0) 0 0/16px 16px}" +
    ".gate__box{position:relative;width:min(420px,100%);text-align:center;animation:gateIn .7s cubic-bezier(.2,.7,.1,1) both}" +
    "@keyframes gateIn{from{opacity:0;transform:translateY(16px)}}" +
    ".gate img{width:240px;max-width:70%;margin:0 auto 28px;display:block}" +
    ".gate__tag{display:inline-flex;align-items:center;gap:8px;font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:#FFB400;margin-bottom:14px}" +
    ".gate__tag::before{content:'';width:8px;height:8px;border-radius:50%;background:#FFB400;animation:gateBlink 1.4s infinite}" +
    "@keyframes gateBlink{50%{opacity:.3}}" +
    ".gate h1{font-family:'Archivo',sans-serif;font-weight:800;font-stretch:115%;text-transform:uppercase;font-size:2rem;line-height:1;margin:0 0 10px}" +
    ".gate p{color:#A7ABB6;font-size:.95rem;margin:0 0 26px}" +
    ".gate form{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;width:100%}" +
    ".gate input{width:100%;min-width:0;padding:14px 16px;background:#171A21;border:1px solid rgba(244,242,237,.16);border-bottom:2px solid #2B45F0;color:#F4F2ED;font:inherit;outline:none}" +
    ".gate input:focus{border-bottom-color:#7088FF}" +
    ".gate input.err{border-bottom-color:#E5332A;animation:gateShake .35s}" +
    "@keyframes gateShake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}" +
    ".gate button{padding:0 22px;background:#2B45F0;color:#fff;border:0;font-family:'Archivo',sans-serif;font-weight:700;font-stretch:110%;text-transform:uppercase;letter-spacing:.06em;cursor:pointer;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}" +
    ".gate button:hover{background:#1A2CB8}" +
    ".gate__msg{min-height:1.3em;margin-top:12px;color:#E5332A;font-size:.88rem}" +
    ".gate__out{margin-top:22px;font-size:.85rem}.gate__out a{color:#7088FF}" +
    ".gate.is-open{transition:transform .8s cubic-bezier(.77,0,.18,1);transform:translateY(-100%)}";
  document.head.appendChild(css);

  function sha256(text) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    });
  }

  function mount() {
    var g = document.createElement("div");
    g.className = "gate";
    g.innerHTML =
      '<div class="gate__box">' +
      '<img src="assets/img/meka.svg" alt="MEKA – Mécanique du Karting">' +
      '<div class="gate__tag">Site en construction</div>' +
      '<h1>Accès bureau</h1>' +
      '<p>Le nouveau site de l\'association MEKA est en préparation.</p>' +
      '<form autocomplete="off"><label class="sr-only" for="gate-pwd">Mot de passe</label>' +
      '<input id="gate-pwd" type="password" placeholder="Mot de passe" required autofocus>' +
      '<button type="submit">Entrer</button></form>' +
      '<div class="gate__msg" role="alert"></div>' +
      '<div class="gate__out">En attendant : <a href="/DriversRoom/">le Driver\'s Room (simracing)</a></div>' +
      "</div>";
    document.body.appendChild(g);
    var form = g.querySelector("form");
    var input = g.querySelector("input");
    var msg = g.querySelector(".gate__msg");
    input.focus();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.textContent = "";
      input.classList.remove("err");
      if (!window.crypto || !crypto.subtle) { msg.textContent = "Navigateur non compatible : essaie Chrome ou Firefox à jour."; return; }
      sha256(input.value.trim()).then(function (h) {
        if (h === PASSWORD_HASH) {
          try { sessionStorage.setItem(KEY, "1"); } catch (err) {}
          root.classList.remove("locked");
          g.classList.add("is-open");
          setTimeout(function () { g.remove(); }, 900);
          document.dispatchEvent(new CustomEvent("meka:unlocked"));
        } else {
          void input.offsetWidth;
          input.classList.add("err");
          msg.textContent = "Mot de passe incorrect.";
          input.select();
        }
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
