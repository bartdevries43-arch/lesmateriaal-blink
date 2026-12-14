/* Schaalkaart: rekenen met de schaal van een kaart. 1 cm op de kaart is ... in het echt. */
const rndS = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const dz = (n) => (n >= 10000 ? n.toLocaleString("nl-NL") : String(n));   // 50.000, maar 2500
const kmTekst = (m) => (m % 1000 === 0 ? m / 1000 + " km" : m >= 1000 && m % 100 === 0 ? String(m / 1000).replace(".", ",") + " km" : dz(m) + " m");
/* per cm in meters */
const PERCM = [100, 200, 250, 500, 1000, 2000, 5000];
const SCHALEN = [10000, 20000, 25000, 50000, 100000, 200000];
const ROUTES = [["🏠", "🏫", "van huis naar school"], ["🏕️", "🏖️", "van de camping naar het strand"], ["🚉", "🏰", "van het station naar het kasteel"],
  ["🏠", "🏊", "van huis naar het zwembad"], ["⛵", "🏝️", "van de haven naar het eiland"], ["🚲", "🎡", "van de fietsenstalling naar het pretpark"], ["🏡", "🌲", "van de boerderij naar het bos"]];

/* een afstand in meters netjes in m of km, alles in dezelfde eenheid als het goede antwoord */
function eenheid(m) { return m % 1000 === 0 ? "km" : "m"; }
const inE = (m, e) => (e === "km" ? String(m / 1000).replace(".", ",") + " km" : dz(m) + " m");

function vraagSchaal(niveau) {
  const soort = niveau === "mix" ? kies(["cm", "schaal", "terug"]) : niveau;
  for (let p = 0; p < 300; p++) {
    const route = kies(ROUTES), c = rndS(2, 9);
    const metSchaal = soort === "schaal" || (soort === "terug" && Math.random() < .5);
    const S = metSchaal ? kies(SCHALEN) : 0, per = metSchaal ? S / 100 : kies(PERCM);   // meters per cm
    const echt = c * per;
    const v = { soort, route, c, S, per, echt };
    if (soort === "terug") {
      v.goed = c; v.kand = [c * 10, c % 2 === 0 ? c / 2 : c * 2, c + 2, c - 1];
      v.fmt = (x) => String(x).replace(".", ",") + " cm";
    } else {
      const e = eenheid(echt);
      if (e === "km" && echt / 1000 > 99) continue;
      v.goed = echt; v.e = e;
      v.kand = [echt * 10, echt / 10, per, echt * 100].filter((x) => (e === "km" ? x >= 100 && x % 100 === 0 : Number.isInteger(x)) && x <= 5e6);
      v.fmt = (x) => inE(x, e);
    }
    const o = [v.goed];
    for (const x of v.kand) if (o.length < 3 && x > 0 && !o.includes(x)) o.push(x);
    if (o.length < 3) continue;
    v.opties = hussel(o);
    v.schaalTekst = metSchaal ? "schaal 1 : " + dz(S) : "1 cm = " + kmTekst(per);
    const inleiding = metSchaal ? "De kaart heeft schaal 1 : " + dz(S) + "." : "Op de kaart is 1 cm in het echt " + kmTekst(per) + ".";
    v.tekst = soort === "terug"
      ? inleiding + " In het echt is het " + kmTekst(echt) + " " + route[2] + ". Hoeveel cm is dat op de kaart?"
      : inleiding + " Op de kaart is het " + c + " cm " + route[2] + ". Hoe ver is dat in het echt?";
    v.id = v.tekst;
    return v;
  }
}

/* de kaart: een weg met begin en eind, en een liniaal eronder */
function kaart(v, klaar) {
  const cm = 46, x0 = 40, w = v.c * cm, W = Math.max(w + 2 * x0, 360);
  const toonLiniaal = v.soort !== "terug" || klaar;
  let s = '<rect x="2" y="2" width="' + (W - 4) + '" height="176" rx="18" class="skland"/>'
    + '<path d="M' + (W - 90) + ' 2 q 40 30 86 10 V 60 q -50 10 -86 -58z" class="skwater"/>'
    + '<text x="' + (x0 + w * 0.75) + '" y="50" class="skboom">🌳</text><text x="' + (x0 + w / 2 - 30) + '" y="58" class="skboom">🌳</text><text x="20" y="156" class="skboom">🌲</text>'
    + '<path d="M' + x0 + " 110 H" + (x0 + w) + '" class="skweg"/><path d="M' + x0 + " 110 H" + (x0 + w) + '" class="skwegstreep"/>'
    + '<text x="' + x0 + '" y="98" class="skplek">' + v.route[0] + '</text><text x="' + (x0 + w) + '" y="98" class="skplek">' + v.route[1] + "</text>"
    + '<rect x="' + (W - 170) + '" y="140" width="160" height="30" rx="8" class="skschaalbox"/><text x="' + (W - 90) + '" y="161" class="skschaal">' + v.schaalTekst + "</text>";
  if (v.soort === "terug" && !klaar) s += '<rect x="' + (x0 + w / 2 - 34) + '" y="98" width="68" height="25" rx="12" class="skvraagbox"/><text x="' + (x0 + w / 2) + '" y="118" class="skvraag">? cm</text>';
  if (toonLiniaal) {
    s += '<rect x="' + (x0 - 14) + '" y="192" width="' + (w + 28) + '" height="44" rx="6" class="skliniaal"/>';
    for (let i = 0; i <= v.c * 10; i++) { const x = x0 + (i * cm) / 10; s += '<path d="M' + x + " 192v" + (i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 7) + '" class="skstreep"/>'; }
    for (let i = 0; i <= v.c; i++) s += '<text x="' + (x0 + i * cm) + '" y="228" class="skcm">' + i + "</text>";
  }
  const H = toonLiniaal ? 242 : 182;
  return '<svg class="sksvg" viewBox="0 0 ' + W + " " + H + '">' + s + "</svg>";
}
function uitlegS(v) {
  const omreken = v.S ? "1 cm op de kaart is " + dz(v.S) + " cm in het echt. Dat is " + kmTekst(v.per) + ". " : "";
  const u = v.per % 1000 === 0 ? "km" : "m";
  if (v.soort === "terug") return omreken + inE(v.echt, u) + " : " + inE(v.per, u) + " = " + v.c + ". Dus " + v.c + " cm op de kaart.";
  return omreken + v.c + " × " + inE(v.per, u) + " = " + inE(v.echt, u) + (u !== v.e ? " = " + v.fmt(v.echt) : "") + ".";
}

function tekenSchaal(v, veld) {
  const lees = v.tekst.replace(/1 : ([\d.]+)/, (m, g) => "1 op " + g.replace(/\./g, ""));
  veld.innerHTML = '<div class="sksoort">' + (v.soort === "terug" ? "📏 Hoeveel cm op de kaart?" : "🗺️ Hoe ver in het echt?") + '</div><div id="skkaart" class="skkaart">' + kaart(v, false) + "</div>"
    + '<div class="vraagtekst klein skvraagtekst">' + esc(v.tekst) + " " + E.spreekKnop(lees) + "</div>";
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: v.fmt(o), goed: o === v.goed })),
    () => { $("skkaart").innerHTML = kaart(v, true); E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + v.fmt(v.goed) + "</b><small>" + uitlegS(v) + "</small>"); },
    (o) => { const x = v.opties.find((y) => v.fmt(y) === o.tekst);
      E.fout(v.soort !== "terug" && x === v.per ? "Dat is maar 1 cm. Hoeveel cm is de weg op de kaart?"
        : v.S ? "Reken eerst uit hoeveel 1 cm in het echt is: " + dz(v.S) + " cm. Hoeveel meter is dat? (100 cm = 1 m)"
        : v.soort === "terug" ? "Hoe vaak past " + kmTekst(v.per) + " in " + kmTekst(v.echt) + "?" : "Elke cm op de kaart is " + kmTekst(v.per) + ". Hoeveel cm is de weg?"); },
    "getallen"));
}

E.init({
  id: "schaalkaart",
  papierOpdracht: (n) => n === "terug" ? "Hoeveel cm is het op de kaart?" : n === "cm" ? "Hoe ver is het in het echt?" : "Reken uit. Tip: reken eerst uit hoeveel 1 cm in het echt is.",
  papierAantal: 8,
  papierKolommen: 2,
  papier: (v) => '<div class="psk"><p><span class="pskroute">' + v.route[0] + " → " + v.route[1] + "</span> " + esc(v.tekst) + '</p>' + (v.S ? '<p class="pskklad">1 cm op de kaart = ' + pLijn("70px") + " in het echt</p>" : "") + '<p class="pskant">Antwoord: ' + pLijn("90px") + "</p></div>",
  antwoord: (v) => { const u = v.per % 1000 === 0 ? "km" : "m"; return "<b>" + v.fmt(v.goed) + "</b> <small>(" + (v.S ? "1 cm = " + kmTekst(v.per) + ", " : "") + (v.soort === "terug" ? inE(v.echt, u) + " : " + inE(v.per, u) : v.c + " × " + inE(v.per, u)) + ")</small>"; },
  niveaus: {
    cm: { naam: "1 cm is ...", klein: "groep 7", tekst: "1 cm = 500 m. De weg is 4 cm. Hoe ver is dat in het echt?" },
    schaal: { naam: "Schaal 1 : 50.000", klein: "groep 7-8", tekst: "Eerst uitrekenen hoeveel 1 cm in het echt is." },
    terug: { naam: "Terug naar de kaart", klein: "groep 7-8", tekst: "In het echt 3 km. Hoeveel cm is dat op de kaart?" },
    mix: { naam: "Door elkaar", klein: "groep 7-8", tekst: "Alle soorten door elkaar." },
  },
  standaard: "cm",
  groepNaarNiveau: { "6": "cm", "7": "cm", "8": "mix" },
  vraag: vraagSchaal,
  teken: tekenSchaal,
  onthoud: 20,
});
