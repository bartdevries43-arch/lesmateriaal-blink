/* Thermometer: rekenen met negatieve getallen. Warmer en kouder worden, en het verschil tussen twee temperaturen. */
const rndT = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const gr = (t) => (t < 0 ? "−" + -t : String(t)) + " °C";
const VERANDER = [
  { s: [-10, 8], d: [3, 12], r: 1, t: (s, d) => "'s Ochtends is het " + gr(s) + ". In de middag wordt het " + d + " graden warmer. Hoe warm is het dan?" },
  { s: [-6, 9], d: [3, 12], r: -1, t: (s, d) => "Het is " + gr(s) + ". 's Nachts wordt het " + d + " graden kouder. Hoeveel graden is het dan?" },
  { s: [-20, -12], d: [4, 14], r: 1, t: (s, d) => "In de vriezer is het " + gr(s) + ". De stroom valt uit en het wordt " + d + " graden warmer. Hoe warm is het nu in de vriezer?" },
  { s: [-12, -2], d: [4, 12], r: 1, t: (s, d) => "Boven op de berg is het " + gr(s) + ". Beneden in het dal is het " + d + " graden warmer. Hoe warm is het in het dal?" },
  { s: [-8, 2], d: [3, 10], r: -1, t: (s, d) => "In Lapland is het " + gr(s) + ". De volgende dag is het " + d + " graden kouder. Hoeveel graden is het dan?" },
  { s: [-9, -1], d: [5, 14], r: 1, t: (s, d) => "Het ijs op de vijver is " + gr(s) + ". Als de zon gaat schijnen, wordt het " + d + " graden warmer. Hoeveel graden is het dan?" },
  { s: [1, 8], d: [5, 14], r: -1, t: (s, d) => "Om 6 uur 's avonds is het " + gr(s) + ". Om middernacht is het " + d + " graden kouder. Hoeveel graden is het om middernacht?" },
];
const VERSCHIL = [
  { a: [2, 15], b: [-10, -1], t: (a, b) => "Overdag is het " + gr(a) + ". 's Nachts is het " + gr(b) + ". Hoeveel graden scheelt dat?" },
  { a: [5, 20], b: [-12, -1], t: (a, b) => "In Rome is het " + gr(a) + ". In Oslo is het " + gr(b) + ". Hoeveel graden is het in Rome warmer?" },
  { a: [3, 6], b: [-20, -16], t: (a, b) => "De koelkast is " + gr(a) + ". De vriezer is " + gr(b) + ". Hoeveel graden is de vriezer kouder?" },
  { a: [-6, -1], b: [-15, -8], t: (a, b) => "In Amsterdam is het " + gr(a) + ". In Moskou is het " + gr(b) + ". Hoeveel graden is het in Amsterdam warmer?" },
  { a: [1, 9], b: [-9, -1], t: (a, b) => "Binnen in de iglo is het " + gr(a) + ". Buiten is het " + gr(b) + ". Hoeveel graden is het binnen warmer?" },
  { a: [-4, 4], b: [-16, -8], t: (a, b) => "Op maandag was het " + gr(a) + ". Op dinsdag " + gr(b) + ". Hoeveel graden is het kouder geworden?" },
];

function vraagThermo(niveau) {
  const soort = niveau === "mix" ? kies(["verander", "verschil"]) : niveau;
  for (let p = 0; p < 200; p++) {
    let v;
    if (soort === "verander") {
      const sit = kies(VERANDER), s = rndT(...sit.s), d = rndT(...sit.d), r = s + sit.r * d;
      if (s === 0 || r === 0 || (s > 0 && r > 0) || r < -25 || r > 25) continue;   // altijd met getallen onder nul
      v = { soort, s, d, r: sit.r, goed: r, tekst: sit.t(s, d), kand: [s - sit.r * d, -r, r + 2 * sit.r, r - 2 * sit.r] };
    } else {
      const sit = kies(VERSCHIL), a = rndT(...sit.a), b = rndT(...sit.b), g = a - b;
      if (a === 0 || g < 3) continue;
      v = { soort, a, b, goed: g, tekst: sit.t(a, b), kand: [Math.abs(Math.abs(a) - Math.abs(b)), Math.abs(a) + Math.abs(b), g + 2, g - 2] };
    }
    const o = [v.goed];
    for (const x of v.kand) if (o.length < 3 && !o.includes(x) && (soort === "verander" || x > 0)) o.push(x);
    if (o.length < 3) continue;
    return { ...v, id: v.tekst, opties: hussel(o) };
  }
}
const fmtT = (v, x) => (v.soort === "verander" ? gr(x) : x + " graden");

/* thermometer: rechtop, rood vloeistof tot de begintemperatuur */
function thermo(v, klaar) {
  const waarden = v.soort === "verander" ? [v.s, v.goed] : [v.a, v.b];
  const lo = Math.min(-10, Math.floor((Math.min(...waarden) - 2) / 5) * 5), hi = Math.max(10, Math.ceil((Math.max(...waarden) + 2) / 5) * 5);
  const k = 300 / (hi - lo), Y = (t) => 20 + (hi - t) * k, onder = Y(lo) + 14;
  let s = '<rect x="96" y="8" width="28" height="' + (onder - 4) + '" rx="14" class="thbuis"/><circle cx="110" cy="' + (onder + 22) + '" r="26" class="thbol"/>';
  const vul = v.soort === "verander" ? (klaar ? v.goed : v.s) : v.a;
  s += '<rect x="103" y="' + Y(vul) + '" width="14" height="' + (onder + 10 - Y(vul)) + '" class="thvloei"/>';
  for (let t = lo; t <= hi; t++) {
    const groot = t % 5 === 0;
    s += '<path d="M' + (groot ? 72 : 82) + " " + Y(t) + 'H94" class="thstreep' + (t === 0 ? " nul" : "") + '"/>';
    if (groot) s += '<text x="66" y="' + (Y(t) + 7) + '" class="thgetal' + (t === 0 ? " nul" : "") + '">' + (t < 0 ? "−" + -t : t) + "</text>";
  }
  const merk = (t, kl, tekst, kant) => '<path d="M128 ' + Y(t) + 'h16" class="thmerk ' + kl + '"/><circle cx="128" cy="' + Y(t) + '" r="5" class="thpunt ' + kl + '"/><text x="150" y="' + (Y(t) + 8) + '" class="thlabel ' + kl + '">' + tekst + "</text>";
  if (v.soort === "verander") {
    s += merk(v.s, "begin", gr(v.s));
    if (klaar) s += '<path d="M190 ' + Y(v.s) + " C 236 " + Y(v.s) + " 236 " + Y(v.goed) + " 190 " + Y(v.goed) + '" class="thsprong"/><text x="244" y="' + ((Y(v.s) + Y(v.goed)) / 2 + 7) + '" class="thlabel sprong">' + (v.r > 0 ? "+" : "−") + v.d + "</text>" + merk(v.goed, "eind", gr(v.goed));
  } else {
    s += merk(v.a, "begin", gr(v.a)) + merk(v.b, "koud", gr(v.b));
    if (klaar) s += '<path d="M232 ' + Y(v.a) + "h10V" + Y(v.b) + 'h-10" class="thsprong"/><text x="250" y="' + ((Y(v.a) + Y(v.b)) / 2 + 7) + '" class="thlabel sprong">' + v.goed + "</text>";
  }
  return '<svg class="thsvg" viewBox="0 0 300 ' + (onder + 54) + '">' + s + "</svg>";
}
function uitlegT(v) {
  if (v.soort === "verander") {
    const s = v.s, g = v.goed;
    if ((s < 0) !== (g < 0)) return v.r > 0 ? "Van " + gr(s) + " naar 0 is " + -s + " graden. Dan nog " + (v.d + s) + " erbij: " + gr(g) + "."
      : "Van " + gr(s) + " naar 0 is " + s + " graden. Dan nog " + (v.d - s) + " eronder: " + gr(g) + ".";
    return v.r > 0 ? "Warmer is omhoog op de thermometer: " + gr(s) + " + " + v.d + " = " + gr(g) + "." : "Kouder is omlaag op de thermometer: " + gr(s) + " − " + v.d + " = " + gr(g) + ".";
  }
  if (v.a > 0) return "Van " + gr(v.b) + " naar 0 is " + -v.b + " graden, van 0 naar " + gr(v.a) + " is " + v.a + " graden. Samen " + v.goed + " graden.";
  return "Van " + gr(v.b) + " omhoog naar " + gr(v.a) + " is " + v.goed + " graden.";
}

function tekenThermo(v, veld) {
  veld.innerHTML = '<div class="thrij"><div id="thmeter" class="thmeter">' + thermo(v, false) + '</div><div class="threchts"><div class="thsoort">'
    + (v.soort === "verander" ? "🌡️ warmer of kouder" : "↕️ hoeveel verschil?") + '</div><div class="vraagtekst klein thvraag">' + esc(v.tekst) + " " + E.spreekKnop(v.tekst.replace(/−/g, "min ")) + '</div><div id="thkeuzes"></div></div></div>';
  $("thkeuzes").appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: fmtT(v, o), goed: o === v.goed })),
    () => { $("thmeter").innerHTML = thermo(v, true); E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + fmtT(v, v.goed) + "</b><small>" + uitlegT(v) + "</small>"); },
    (o) => { const x = v.opties.find((y) => fmtT(v, y) === o.tekst);
      E.fout(v.soort === "verander"
        ? (x === v.s - v.r * v.d ? "Kijk goed: wordt het warmer (omhoog) of kouder (omlaag)?" : x === -v.goed ? "Bijna! Ligt het antwoord boven of onder de 0?" : "Tel op de thermometer in stappen: eerst naar 0, dan verder.")
        : (x === Math.abs(Math.abs(v.a) - Math.abs(v.b)) ? "Pas op: tel van de ene temperatuur naar de andere. " + (v.a > 0 ? "Ga via de 0." : "") : "Tel op de thermometer hoeveel streepjes ertussen zitten.")); },
    "getallen thermo"));
}

E.init({
  id: "thermometer",
  papierOpdracht: (n) => (n === "verschil" ? "Hoeveel graden verschil is er? Teken het eventueel op de thermometer." : n === "verander" ? "Hoeveel graden is het? Gebruik de thermometer als hulp." : "Reken uit. Gebruik de thermometer als hulp.")
    + '<span class="pthlijn">' + Array.from({ length: 41 }, (_, i) => i - 20).map((t) => '<span class="' + (t % 5 ? "s" : "s g") + (t === 0 ? " n" : "") + '"><i>' + (t % 5 ? "" : t < 0 ? "−" + -t : t) + "</i></span>").join("") + "</span>",
  papierAantal: 10,
  papierKolommen: 2,
  papier: (v) => '<div class="pth"><p>' + esc(v.tekst) + '</p><p class="pthant">Antwoord: ' + pLijn("70px") + (v.soort === "verander" ? " °C" : " graden") + "</p></div>",
  antwoord: (v) => "<b>" + fmtT(v, v.goed) + "</b>",
  niveaus: {
    verander: { naam: "Warmer en kouder", klein: "groep 7", tekst: "Het is −3 °C en het wordt 5 graden warmer. Hoe warm is het dan?" },
    verschil: { naam: "Verschil", klein: "groep 7-8", tekst: "Overdag 6 °C, 's nachts −4 °C. Hoeveel graden scheelt dat?" },
    mix: { naam: "Door elkaar", klein: "groep 7-8", tekst: "Warmer, kouder en verschil door elkaar." },
  },
  standaard: "verander",
  groepNaarNiveau: { "6": "verander", "7": "verander", "8": "mix" },
  vraag: vraagThermo,
  teken: tekenThermo,
  onthoud: 20,
});
