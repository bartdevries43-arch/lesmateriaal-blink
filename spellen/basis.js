/* Gezamenlijke basis voor de taalspellen: 10 vragen, puntjes, sterren, spelstand voor het digibord. */
const $ = (id) => document.getElementById(id);
const RONDES = 10;
const hussel = (l) => { const u = [...l]; for (let i = u.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [u[i], u[j]] = [u[j], u[i]]; } return u; };
const kies = (l) => l[Math.floor(Math.random() * l.length)];
const pKeuzes = (l, rij) => '<div class="pkeuzes' + (rij ? " rij" : "") + '">' + l.map((o) => '<span class="pk">' + o + "</span>").join("") + "</div>";
const pLijn = (breed) => '<span class="plijn"' + (breed ? ' style="min-width:' + breed + '"' : "") + "></span>";
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const E = {
  cfg: null, niveau: null, digibord: false, groot: false,
  spel: { aan: false, uitslagen: [], mis: false, eind: false, klaar: false },
  vraag: null, recent: [], stem: null,

  init(cfg) {
    this.cfg = cfg;
    let st = {};
    try { st = JSON.parse(localStorage.getItem("blink-" + cfg.id) || "{}"); } catch (e) {}
    this.digibord = !!st.digibord;
    if (st.niveau in cfg.niveaus) this.niveau = st.niveau;
    else {
      let g = ""; try { g = JSON.parse(localStorage.getItem("blink-groep") || '""'); } catch (e) {}
      this.niveau = (cfg.groepNaarNiveau || {})[g] || cfg.standaard;
    }
    $("niveauSeg").innerHTML = Object.entries(cfg.niveaus).map(([k, n]) =>
      '<button type="button" data-niveau="' + k + '">' + n.naam + "<small>" + n.klein + "</small></button>").join("");
    $("niveauSeg").addEventListener("click", (e) => {
      const b = e.target.closest("[data-niveau]"); if (!b) return;
      this.niveau = b.dataset.niveau; this.recent = []; this.bewaar(); this.zetNiveau();
    });
    this.zetNiveau();
    if (this.digibord) document.body.classList.add("digibord");
    this.zetDigibordKnop();
    $("digibordKnop").addEventListener("click", () => { this.digibord = !this.digibord; document.body.classList.toggle("digibord", this.digibord); this.zetDigibordKnop(); this.bewaar(); });
    $("schermKnop").addEventListener("click", () => this.volledig());
    $("startKnop").addEventListener("click", () => this.start());
    $("stopje").addEventListener("click", () => this.stop());
    $("stopKnop").addEventListener("click", () => this.stop());
    $("opnieuwKnop").addEventListener("click", () => this.start());
    $("volgendeKnop").addEventListener("click", () => this.volgende());
    $("spelSchermKnop").addEventListener("click", () => this.volledig());
    $("uitlegOke").addEventListener("click", () => this.sluitUitleg());
    if (cfg.papier) {
      $("werkbladKnop").addEventListener("click", () => { this.werkblad(); window.print(); });
      // ook met Ctrl+P komt er een werkblad uit de printer
      window.addEventListener("beforeprint", () => { if (!$("printblad").innerHTML) this.werkblad(); });
      const q = new URLSearchParams(location.search);
      if (q.has("werkblad")) { if (q.get("niveau") in cfg.niveaus) this.niveau = q.get("niveau"); this.werkblad(q.has("antwoorden")); }
    } else document.body.classList.add("geenpapier");
    $("uitlegScherm").addEventListener("click", (e) => { if (e.target.id === "uitlegScherm") this.sluitUitleg(); });
    $("speelveld").addEventListener("click", (e) => { const s = e.target.closest("[data-spreek]"); if (s) this.spreek(s.dataset.spreek); });
    document.addEventListener("keydown", (e) => {
      if (!$("uitlegScherm").classList.contains("uit") && (e.key === "Enter" || e.key === "Escape")) { e.preventDefault(); this.sluitUitleg(); return; }
      if (e.key === "Escape" && this.spel.aan) { this.stop(); return; }
      if ((e.key === "Enter" || e.code === "Space") && this.spel.aan && this.spel.klaar && !e.target.closest("input")) { e.preventDefault(); this.volgende(); }
    });
    // Nederlandse voorleesstem, als de computer er een heeft
    const zoekStem = () => {
      try { const v = speechSynthesis.getVoices().filter((s) => /^nl/i.test(s.lang)); this.stem = v.find((s) => /nl-NL/i.test(s.lang)) || v[0] || null; } catch (e) { this.stem = null; }
      document.body.classList.toggle("metstem", !!this.stem);
    };
    if ("speechSynthesis" in window) { zoekStem(); speechSynthesis.onvoiceschanged = zoekStem; }
  },
  // Werkblad op A4: vragen van het gekozen niveau, op papier gezet door cfg.papier(v)
  werkblad(metAntwoorden) {
    const c = this.cfg, n = (typeof c.papierAantal === "function" ? c.papierAantal(this.niveau) : c.papierAantal) || 10, lijst = [], ids = new Set();
    if (metAntwoorden === undefined) metAntwoorden = $("antwKeuze").checked;
    for (let p = 0; p < 600 && lijst.length < n; p++) { const v = c.vraag(this.niveau); const k = c.papierSleutel ? c.papierSleutel(v) : v.id; if (!ids.has(k)) { ids.add(k); lijst.push(v); } }
    const niv = c.niveaus[this.niveau];
    const opdracht = typeof c.papierOpdracht === "function" ? c.papierOpdracht(this.niveau) : c.papierOpdracht;
    let h = '<div class="pblad"><div class="pkop"><div><div class="ptitel">' + esc(document.querySelector(".startkaart h2").textContent) + '</div><div class="psub">' + esc(niv.naam) + " · " + esc(niv.klein) + '</div></div>'
      + '<div class="pnaam"><span>Naam</span><span>Datum</span></div></div>'
      + '<p class="popdracht">' + opdracht + "</p>"
      + '<div class="pgrid k' + ((typeof c.papierKolommen === "function" ? c.papierKolommen(this.niveau) : c.papierKolommen) || 2) + '">' + lijst.map((v, i) => '<div class="pv"><span class="pnr">' + (i + 1) + '</span><div class="pin">' + c.papier(v, i) + "</div></div>").join("") + "</div>"
      + '<div class="pvoet">Lesmateriaal Blink · ' + esc(document.querySelector(".startkaart h2").textContent) + "</div></div>";
    if (metAntwoorden) h += '<div class="pantw"><div class="ptitel">Antwoorden</div><div class="psub">' + esc(document.querySelector(".startkaart h2").textContent) + " · " + esc(niv.naam) + "</div><ol>"
      + lijst.map((v) => "<li>" + c.antwoord(v) + "</li>").join("") + "</ol></div>";
    $("printblad").innerHTML = h;
    return lijst;
  },
  bewaar() { try { localStorage.setItem("blink-" + this.cfg.id, JSON.stringify({ niveau: this.niveau, digibord: this.digibord })); } catch (e) {} },
  zetNiveau() {
    document.querySelectorAll("#niveauSeg button").forEach((b) => b.classList.toggle("aan", b.dataset.niveau === this.niveau));
    $("niveauUitleg").textContent = this.cfg.niveaus[this.niveau].tekst;
  },
  zetDigibordKnop() { $("digibordKnop").textContent = this.digibord ? "☀️ Gewoon" : "🌙 Digibord"; },
  volledig() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); },
  spreek(t) {
    if (!this.stem) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = this.stem; u.lang = this.stem.lang; u.rate = .85; speechSynthesis.speak(u); } catch (e) {}
  },
  spreekKnop(t) { return '<button class="spreek" type="button" data-spreek="' + esc(t) + '" aria-label="Lees voor">🔊</button>'; },

  start() {
    this.spel = { aan: true, uitslagen: [], mis: false, eind: false, klaar: false };
    document.body.classList.add("spelt");
    $("spelkaart").classList.remove("uit");
    window.scrollTo(0, 0);
    this.nieuweVraag();
    this.toonUitlegEenKeer();
  },
  stop() {
    this.spel.aan = false;
    document.body.classList.remove("spelt");
    $("spelkaart").classList.add("uit");
    $("uitlegScherm").classList.add("uit");
  },
  nieuweVraag() {
    let v;
    for (let p = 0; p < 40; p++) { v = this.cfg.vraag(this.niveau); if (!this.recent.includes(v.id)) break; }
    this.recent.push(v.id); if (this.recent.length > (this.cfg.onthoud || 15)) this.recent.shift();
    this.vraag = v; this.spel.mis = false; this.spel.klaar = false;
    this.melding("", "");
    const veld = $("speelveld");
    veld.innerHTML = ""; veld.classList.remove("in"); void veld.offsetWidth; veld.classList.add("in");
    this.cfg.teken(v, veld);
    this.toonSpel();
  },
  goed(tekst) {
    if (this.spel.klaar) return;
    this.spel.klaar = true;
    this.spel.uitslagen.push(this.spel.mis ? "fout" : "goed");
    this.melding(tekst || (this.spel.mis ? "Goed zo, nu heb je hem!" : kies(["Goed zo!", "Super!", "Knap gedaan!", "Helemaal goed!", "Top!"])), "goed");
    this.piep(true); if (!this.spel.mis) this.feest();
    this.toonSpel();
    setTimeout(() => $("volgendeKnop").focus({ preventScroll: true }), 50);
  },
  fout(tekst) {
    if (this.spel.klaar) return;
    this.spel.mis = true;
    this.melding(tekst || "Nog niet. Probeer het nog eens!", "fout");
    this.piep(false); this.schud();
    this.toonSpel();
  },
  volgende() {
    if (!this.spel.aan || !this.spel.klaar) return;
    if (this.spel.uitslagen.length >= RONDES) this.toonEind(); else this.nieuweVraag();
  },
  melding(t, soort) { $("melding").className = "melding " + soort; $("melding").innerHTML = t; },
  toonSpel() {
    const s = this.spel;
    $("eind").classList.toggle("uit", !s.eind);
    $("spelInhoud").classList.toggle("uit", s.eind);
    const nr = Math.min(s.uitslagen.length + (s.klaar ? 0 : 1), RONDES);
    $("rondeTekst").textContent = s.eind ? "Klaar!" : "Vraag " + nr + " van " + RONDES;
    let p = "";
    for (let i = 0; i < RONDES; i++) p += '<i class="' + (s.uitslagen[i] || (!s.eind && i === s.uitslagen.length ? "nu" : "")) + '"></i>';
    $("puntjes").innerHTML = p;
    $("volgendeKnop").classList.toggle("onzichtbaar", !s.klaar);
    $("volgendeKnop").textContent = s.uitslagen.length >= RONDES ? "⭐ Bekijk je sterren" : "Volgende →";
  },
  toonEind() {
    this.spel.eind = true;
    const n = this.spel.uitslagen.filter((u) => u === "goed").length;
    const sterren = n >= 9 ? 3 : n >= 6 ? 2 : 1;
    $("sterren").innerHTML = [1, 2, 3].map((i) => '<span class="' + (i <= sterren ? "" : "leeg") + '">⭐</span>').join("");
    $("eindTekst").textContent = n === RONDES ? "Wauw! Alle 10 in één keer goed!"
      : n >= 9 ? n + " van de 10 in één keer goed. Topper!"
      : n >= 6 ? n + " van de 10 in één keer goed. Goed bezig!"
      : n + " van de 10 in één keer goed. Oefen nog een rondje!";
    this.toonSpel();
    if (sterren === 3) setTimeout(() => this.feest(), 250);
    this.piep(true);
  },
  toonUitlegEenKeer() {
    const sleutel = "blink-" + this.cfg.id + "-uitleg";
    try { if (localStorage.getItem(sleutel)) return; localStorage.setItem(sleutel, "1"); } catch (e) {}
    $("uitlegScherm").classList.remove("uit"); $("uitlegOke").focus();
  },
  sluitUitleg() { $("uitlegScherm").classList.add("uit"); },
  feest() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vak = $("spelkaart"), kleuren = ["#22c55e", "#f6b93b", "#4f46e5", "#0e9f9e", "#e45b5b", "#f29bb8"];
    for (let i = 0; i < 30; i++) {
      const c = document.createElement("i");
      c.className = "confetti";
      const hoek = Math.random() * Math.PI * 2, afstand = 110 + Math.random() * 180;
      c.style.setProperty("--x", Math.cos(hoek) * afstand + "px");
      c.style.setProperty("--y", Math.sin(hoek) * afstand * .8 - 30 + "px");
      c.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
      c.style.background = kleuren[i % kleuren.length];
      c.style.animationDelay = Math.random() * .12 + "s";
      vak.appendChild(c);
      setTimeout(() => c.remove(), 1400);
    }
  },
  schud(el) { const v = el || $("speelveld"); v.classList.remove("schud"); void v.offsetWidth; v.classList.add("schud"); },
  piep(hoog) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = hoog ? 700 : 250;
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(.1, ctx.currentTime + .015);
      gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + (hoog ? .18 : .26));
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + .3);
      setTimeout(() => ctx.close(), 700);
    } catch (e) {}
  },
};

/* Veelgebruikt: keuzeknoppen. opties = [{tekst, goed, uitleg?}] */
function keuzeKnoppen(opties, opGoed, opFout, klasse) {
  const div = document.createElement("div");
  div.className = "keuzes " + (klasse || "");
  opties.forEach((o) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "keuze"; b.innerHTML = o.html || esc(o.tekst);
    b.addEventListener("click", () => {
      if (E.spel.klaar) return;
      if (o.goed) { b.classList.add("juist"); div.querySelectorAll(".keuze").forEach((x) => { if (x !== b) x.classList.add("rest"); }); opGoed(o); }
      else { b.classList.add("weg"); opFout(o); }
    });
    div.appendChild(b);
  });
  return div;
}
