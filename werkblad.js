/* Werkblad op A4 voor de digibordhulpmiddelen.
   Gebruik: Werkblad.koppel({ knop, titel, sub(), opdracht(), aantal, kolommen, maak() })
   maak() geeft { html, antwoord, sleutel } voor één opgave, met de instellingen die op het scherm gekozen zijn.
   De knop krijgt een klein menu: werkblad, of werkblad met antwoordblad. Ook Ctrl+P geeft het werkblad. */
(function () {
  const CSS = `
  .wbmenu{position:fixed; z-index:9999; background:#fff; border-radius:14px; padding:8px; min-width:230px;
    box-shadow:0 14px 40px rgba(20,24,80,.22), 0 0 0 1px rgba(79,70,229,.12); display:flex; flex-direction:column; gap:4px;
    font-family:-apple-system,system-ui,"Segoe UI",sans-serif;}
  .wbmenu[hidden]{display:none;}
  .wbmenu button{all:unset; box-sizing:border-box; cursor:pointer; padding:10px 12px; border-radius:10px; font-size:15px; font-weight:700; color:#1f2540; display:flex; flex-direction:column; gap:1px;}
  .wbmenu button small{font-size:12.5px; font-weight:600; color:#6b7390;}
  .wbmenu button:hover, .wbmenu button:focus-visible{background:#eef0ff;}
  .wbprint{display:none;}
  @media print{
    @page{size:A4 portrait; margin:13mm 14mm;}
    html, body{background:#fff !important; min-height:0 !important; margin:0 !important; padding:0 !important;}
    body.wbaan > *:not(.wbprint){display:none !important;}
    body.wbaan .wbprint{display:block !important; color:#1f2540; font-family:"Baloo 2",system-ui,sans-serif;}
    .wbblad{min-height:262mm; display:flex; flex-direction:column;}
    .wbkop{display:flex; justify-content:space-between; align-items:flex-end; gap:20px; border-bottom:2.5px solid #1f2540; padding-bottom:6px; margin-bottom:10px;}
    .wbtitel{font-size:26px; font-weight:800; line-height:1.05;}
    .wbsub{font-size:12.5px; font-weight:700; color:#6b7390; letter-spacing:.3px; text-transform:uppercase;}
    .wbnaam{display:flex; gap:22px; font-size:14px; font-weight:700; color:#6b7390;}
    .wbnaam span{display:inline-block; min-width:150px; border-bottom:1.5px solid #9aa1bb; padding-bottom:2px;}
    .wbnaam span + span{min-width:90px;}
    .wbopdracht{font-family:-apple-system,system-ui,sans-serif; font-size:14px; line-height:1.4; margin:0 0 12px; color:#2a3050;}
    .wbgrid{display:grid; gap:10px 16px; flex:1; grid-auto-rows:auto; align-content:stretch;}
    .wbgrid.k1{grid-template-columns:1fr;} .wbgrid.k2{grid-template-columns:1fr 1fr;} .wbgrid.k3{grid-template-columns:1fr 1fr 1fr;}
    .wbv{display:flex; gap:10px; align-items:center; border:1.5px solid #d6d9e6; border-radius:12px; padding:9px 12px; break-inside:avoid;}
    .wbnr{flex:none; width:22px; height:22px; border-radius:50%; background:#1f2540; color:#fff; font-size:13px; font-weight:800; display:grid; place-items:center;}
    .wbin{flex:1; min-width:0; font-size:20px; font-weight:700; line-height:1.35;}
    .wbvoet{margin-top:8px; font-size:10px; color:#9aa1bb; text-align:right; font-family:-apple-system,system-ui,sans-serif;}
    .wbantw{break-before:page;}
    .wbantw ol{margin:12px 0 0 22px; columns:2; column-gap:30px; font-family:-apple-system,system-ui,sans-serif; font-size:15px; line-height:1.9;}
    .wbantw ol li{break-inside:avoid;}
    /* bouwstenen voor de opgaven */
    .wbk{display:inline-block; border:1.5px solid #b9bfd4; border-radius:999px; padding:1px 12px 0; font-weight:700; line-height:1.4;}
    .wbkeuzes{display:flex; flex-wrap:wrap; gap:6px 10px; margin-top:6px; align-items:center;}
    .wblijn{display:inline-block; min-width:70px; border-bottom:1.8px solid #1f2540; height:1.1em; vertical-align:baseline; margin:0 4px;}
    .wbhok{display:inline-grid; place-items:center; width:42px; height:46px; border:1.8px solid #1f2540; border-radius:7px; vertical-align:middle; margin:0 2px; font-size:26px; color:#c9cddb;}
    .wbklein{font-family:-apple-system,system-ui,sans-serif; font-size:13px; font-weight:600; color:#6b7390;}
  }`;

  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  function koppel(c) {
    const st = document.createElement("style"); st.textContent = CSS + (c.css || ""); document.head.appendChild(st);
    const vak = document.createElement("section"); vak.className = "wbprint"; vak.setAttribute("aria-hidden", "true"); document.body.appendChild(vak);
    document.body.classList.add("wbaan");

    function bouw(metAntwoorden) {
      const n = typeof c.aantal === "function" ? c.aantal() : c.aantal || 10;
      const lijst = [], gezien = new Set();
      for (let p = 0; p < 800 && lijst.length < n; p++) {
        const o = c.maak(); const k = o.sleutel || o.html;
        // eerst alleen nieuwe opgaven; zijn er te weinig verschillende, dan mag er een dubbele bij
        if (!gezien.has(k) || p > 500) { gezien.add(k); lijst.push(o); }
      }
      const titel = esc(c.titel), sub = c.sub ? c.sub() : "";
      let h = '<div class="wbblad"><div class="wbkop"><div><div class="wbtitel">' + titel + '</div><div class="wbsub">' + sub + "</div></div>"
        + '<div class="wbnaam"><span>Naam</span><span>Datum</span></div></div>'
        + '<p class="wbopdracht">' + (typeof c.opdracht === "function" ? c.opdracht() : c.opdracht) + "</p>"
        + '<div class="wbgrid k' + ((typeof c.kolommen === "function" ? c.kolommen() : c.kolommen) || 2) + '">'
        + lijst.map((o, i) => '<div class="wbv"><span class="wbnr">' + (i + 1) + '</span><div class="wbin">' + o.html + "</div></div>").join("")
        + '</div><div class="wbvoet">Lesmateriaal Blink · ' + titel + "</div></div>";
      if (metAntwoorden) h += '<div class="wbantw"><div class="wbtitel">Antwoorden</div><div class="wbsub">' + titel + (sub ? " · " + sub : "") + "</div><ol>"
        + lijst.map((o) => "<li>" + o.antwoord + "</li>").join("") + "</ol></div>";
      vak.innerHTML = h;
    }

    // klein menu onder de knop
    const menu = document.createElement("div"); menu.className = "wbmenu"; menu.hidden = true; menu.setAttribute("role", "menu");
    menu.innerHTML = '<button type="button" role="menuitem" data-a="0">🖨 Werkblad printen<small>Een A4 met opgaven, met de instellingen van nu</small></button>'
      + '<button type="button" role="menuitem" data-a="1">🖨 Werkblad met antwoorden<small>Met een antwoordblad op de tweede pagina</small></button>';
    document.body.appendChild(menu);
    let openY = 0;
    const sluit = () => { menu.hidden = true; };
    c.knop.textContent = "🖨 Werkblad";
    c.knop.setAttribute("aria-haspopup", "menu");
    c.knop.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!menu.hidden) { sluit(); return; }
      menu.hidden = false; openY = scrollY;
      const r = c.knop.getBoundingClientRect(), b = menu.offsetWidth;
      menu.style.top = Math.round(r.bottom + 8) + "px";
      menu.style.left = Math.round(Math.max(8, Math.min(innerWidth - b - 8, r.right - b))) + "px";
      menu.querySelector("button").focus();
    });
    menu.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      sluit(); bouw(b.dataset.a === "1"); setTimeout(() => window.print(), 30);
    });
    document.addEventListener("click", (e) => { if (!menu.hidden && !menu.contains(e.target)) sluit(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { e.stopPropagation(); sluit(); c.knop.focus(); } }, true);
    addEventListener("scroll", () => { if (!menu.hidden && Math.abs(scrollY - openY) > 40) sluit(); }, { passive: true });
    addEventListener("beforeprint", () => { if (!vak.innerHTML) bouw(false); });

    // om te testen: ?werkblad=1 (&antwoorden=1) zet het werkblad meteen klaar
    const q = new URLSearchParams(location.search);
    if (q.has("werkblad")) {
      if (q.has("instel") && c.instel) { try { c.instel(JSON.parse(q.get("instel"))); } catch (e) {} }
      bouw(q.has("antwoorden"));
    }
    return { bouw };
  }

  window.Werkblad = { koppel, esc };
})();
