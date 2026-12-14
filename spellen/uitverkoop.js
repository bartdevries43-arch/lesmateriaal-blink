/* Uitverkoop: procenten en korting. Hoeveel korting, hoeveel betaal je, en hoeveel procent is het? Alle bedragen zijn hele euro's. */
const rndU = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const ggd = (a, b) => (b ? ggd(b, a % b) : a);
const eur = (n) => "€ " + n;
const SPULLEN = [
  ["De schoenen", "kosten", "👟", 30, 120], ["De jas", "kost", "🧥", 40, 160], ["Het spel", "kost", "🎮", 20, 80],
  ["De koptelefoon", "kost", "🎧", 20, 120], ["De voetbal", "kost", "⚽", 10, 40], ["De fiets", "kost", "🚲", 150, 400],
  ["De rugzak", "kost", "🎒", 20, 60], ["Het T-shirt", "kost", "👕", 8, 30], ["Het skateboard", "kost", "🛹", 40, 120],
  ["De knuffel", "kost", "🧸", 8, 40], ["Het horloge", "kost", "⌚", 20, 100], ["De lamp", "kost", "💡", 12, 60],
];
const PCT = { makkelijk: [50, 25, 10], moeilijk: [20, 30, 40, 60, 75, 5, 15], procent: [10, 20, 25, 50, 75, 30, 40] };
const BREUK = { 10: "1/10", 20: "1/5", 25: "¼", 30: "3/10", 40: "2/5", 50: "½", 60: "3/5", 75: "¾" };

function maakPrijs(p) {
  const stap = 100 / ggd(p, 100);        // dan is p% van de prijs een heel bedrag
  for (let i = 0; i < 100; i++) {
    const s = kies(SPULLEN), lo = Math.ceil(s[3] / stap), hi = Math.floor(s[4] / stap);
    if (lo <= hi) return { s, P: rndU(lo, hi) * stap };
  }
}
/* hoe reken je p% van P uit, in kleine stapjes */
function hoe(p, P) {
  const k = (P * p) / 100, t = P / 10;
  if (p === 50) return "50% is de helft. De helft van " + eur(P) + " is " + eur(k) + ".";
  if (p === 25) return "25% is een kwart. " + eur(P) + " : 4 = " + eur(k) + ".";
  if (p === 75) return "75% is driekwart. Een kwart is " + eur(P / 4) + ", dus driekwart is 3 × " + eur(P / 4) + " = " + eur(k) + ".";
  if (p === 10) return "10% is een tiende. " + eur(P) + " : 10 = " + eur(k) + ".";
  if (p === 5) return "10% is " + eur(t) + ". 5% is de helft daarvan: " + eur(k) + ".";
  if (p === 15) return "10% is " + eur(t) + " en 5% is " + eur(t / 2) + ". Samen is 15% = " + eur(k) + ".";
  return "10% is " + eur(t) + ". Dan is " + p + "% = " + p / 10 + " × " + eur(t) + " = " + eur(k) + ".";
}

function vraagUit(niveau) {
  for (let poging = 0; poging < 50; poging++) {
  const soort = niveau === "procent" ? "procent" : niveau === "mix" ? kies(["betaal", "betaal", "korting", "procent"]) : Math.random() < .65 ? "betaal" : "korting";
  const p = kies(soort === "procent" ? PCT.procent : niveau === "mix" ? [...PCT.makkelijk, ...PCT.moeilijk] : PCT[niveau]);
  const { s, P } = maakPrijs(p), k = (P * p) / 100, a = P - k;
  let goed, kand;
  if (soort === "betaal") { goed = a; kand = [k, P - p, P - P / 10, P, a + 5, a - 5, a + 2, a - 2]; }
  else if (soort === "korting") { goed = k; kand = [a, p, P / 10, k * 2, k + 5, k - 5, k + 2, k - 2]; }
  else { goed = p; kand = [100 - p, k, p + 10, p - 5, p + 5]; }
  const o = [goed];
  for (const x of kand) if (o.length < 3 && x > 0 && Number.isInteger(x) && (soort !== "procent" || x < 100) && !o.includes(x)) o.push(x);
  if (o.length < 3) continue;
  return { id: soort + p + "-" + P + s[2], soort, p, P, k, a, s, goed, opties: hussel(o) };
  }
}

const fmtU = (v, x) => (v.soort === "procent" ? x + "%" : eur(x));
function kaartje(v, klaar) {
  const prijs = v.soort === "procent" ? '<span class="uvoud">' + eur(v.P) + '</span><span class="uvnu">' + eur(v.a) + "</span>"
    : klaar && v.soort === "betaal" ? '<span class="uvoud">' + eur(v.P) + '</span><span class="uvnu">' + eur(v.a) + "</span>" : '<span class="uvprijs">' + eur(v.P) + "</span>";
  return '<div class="uvkaart"><span class="uvemoji">' + v.s[2] + '</span><div class="uvlabel">' + prijs + '</div><span class="uvsticker' + (v.soort === "procent" && !klaar ? " vraag" : "") + '">−' + (v.soort === "procent" && !klaar ? "?" : v.p) + "%</span></div>";
}
function vraagTekst(v) {
  const ding = v.s[0], ww = v.s[1];
  if (v.soort === "procent") return ding + " " + ww + " eerst " + eur(v.P) + ". In de uitverkoop is de prijs " + eur(v.a) + ". Hoeveel procent korting is dat?";
  return ding + " " + ww + " " + eur(v.P) + ". Je krijgt " + v.p + "% korting. " + (v.soort === "betaal" ? "Hoeveel betaal je?" : "Hoeveel euro korting krijg je?");
}

function tekenUit(v, veld) {
  const t = vraagTekst(v);
  veld.innerHTML = '<div class="uvsoort">' + (v.soort === "betaal" ? "🛒 Hoeveel betaal je?" : v.soort === "korting" ? "🏷️ Hoeveel korting?" : "❓ Hoeveel procent?") + "</div>"
    + '<div id="uvkaart">' + kaartje(v, false) + '</div><div class="vraagtekst klein uvvraag">' + esc(t) + " " + E.spreekKnop(t) + "</div>";
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: fmtU(v, o), goed: o === v.goed })),
    () => { $("uvkaart").innerHTML = kaartje(v, true);
      const uit = v.soort === "procent" ? "Korting: " + eur(v.P) + " − " + eur(v.a) + " = " + eur(v.k) + ". " + eur(v.k) + " van " + eur(v.P) + " is " + BREUK[v.p] + " deel, en dat is " + v.p + "%."
        : hoe(v.p, v.P) + (v.soort === "betaal" ? " Je betaalt " + eur(v.P) + " − " + eur(v.k) + " = " + eur(v.a) + "." : "");
      E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + fmtU(v, v.goed) + "</b><small>" + uit + "</small>"); },
    (o) => { const x = parseInt(o.tekst.replace(/[^\d]/g, ""), 10);
      E.fout(v.soort === "betaal" && x === v.k ? "Dat is de korting. Hoeveel moet je dan nog betalen?"
        : v.soort === "korting" && x === v.a ? "Dat is wat je betaalt. De vraag is hoeveel korting je krijgt."
        : v.soort !== "procent" && x === v.P - v.p ? v.p + "% is niet hetzelfde als " + eur(v.p) + ". Reken eerst uit hoeveel " + v.p + "% van " + eur(v.P) + " is."
        : v.soort === "procent" && x === 100 - v.p ? "Dat is wat je nog betaalt, in procenten. Hoeveel procent gaat eraf?"
        : v.soort === "procent" && x === v.k ? "Dat is de korting in euro's, niet in procenten. Welk deel van " + eur(v.P) + " is " + eur(v.k) + "?"
        : v.soort === "procent" ? "Reken eerst uit hoeveel euro korting het is. Welk deel van de oude prijs is dat?"
        : "Tip: reken eerst 10% uit. Dat is de prijs gedeeld door 10."); },
    "getallen"));
}

E.init({
  id: "uitverkoop",
  papierOpdracht: (n) => n === "procent" ? "Hoeveel euro korting is het? En hoeveel procent is dat?" : "Reken uit hoeveel korting je krijgt en wat je dan nog betaalt.",
  papierAantal: 10,
  papierKolommen: 2,
  papierSleutel: (v) => v.p + "-" + v.P,
  papier: (v) => '<div class="puv"><span class="puve">' + v.s[2] + "</span><div>" + (v.soort === "procent"
      ? "<p>" + esc(v.s[0]) + ": eerst <b>" + eur(v.P) + "</b>, nu <b>" + eur(v.a) + "</b>.</p><p>Korting: € " + pLijn("50px") + "</p><p>Dat is " + pLijn("50px") + " %</p>"
      : "<p>" + esc(v.s[0]) + ": <b>" + eur(v.P) + "</b> <span class=\"pstick\">−" + v.p + "%</span></p><p>Korting: € " + pLijn("50px") + "</p><p>Je betaalt: € " + pLijn("50px") + "</p>") + "</div></div>",
  antwoord: (v) => v.s[2] + " korting <b>" + eur(v.k) + "</b>, " + (v.soort === "procent" ? "dat is <b>" + v.p + "%</b>" : "je betaalt <b>" + eur(v.a) + "</b>"),
  niveaus: {
    makkelijk: { naam: "50%, 25% en 10%", klein: "groep 6-7", tekst: "De helft, een kwart en een tiende eraf." },
    moeilijk: { naam: "Alle procenten", klein: "groep 7", tekst: "20%, 30%, 75%, 5%, 15% ... Reken via 10%." },
    procent: { naam: "Hoeveel procent?", klein: "groep 7-8", tekst: "Was € 80, nu € 60. Hoeveel procent korting is dat?" },
    mix: { naam: "Door elkaar", klein: "groep 7-8", tekst: "Korting, betalen en procent door elkaar." },
  },
  standaard: "makkelijk",
  groepNaarNiveau: { "6": "makkelijk", "7": "moeilijk", "8": "mix" },
  vraag: vraagUit,
  teken: tekenUit,
  onthoud: 20,
});
