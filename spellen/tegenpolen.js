/* Tegenpolen: tegenstellingen en woorden die (bijna) hetzelfde betekenen.
   Familie (laatste veld) houdt woorden bij elkaar die als foute keuze verwarrend zouden zijn. */
const TEGEN = [
  ["warm", "koud", "bn", "temp"], ["groot", "klein", "bn", "maat"], ["lang", "kort", "bn", "maat"], ["dik", "dun", "bn", "maat"], ["hoog", "laag", "bn", "maat"],
  ["breed", "smal", "bn", "maat"], ["snel", "langzaam", "bn", "tijd"], ["vroeg", "laat", "bn", "tijd"], ["vol", "leeg", "bn", "vol"], ["open", "dicht", "bn", "open"],
  ["nat", "droog", "bn", "nat"], ["blij", "verdrietig", "bn", "gevoel"], ["bang", "moedig", "bn", "gevoel"], ["ziek", "gezond", "bn", "ziek"], ["rijk", "arm", "bn", "geld"],
  ["duur", "goedkoop", "bn", "geld"], ["sterk", "zwak", "bn", "kracht"], ["zacht", "hard", "bn", "kracht"], ["schoon", "vies", "bn", "schoon"], ["makkelijk", "moeilijk", "bn", "moeite"],
  ["slim", "dom", "bn", "slim"], ["zoet", "zuur", "bn", "lief"], ["veel", "weinig", "bw", "tijd"], ["altijd", "nooit", "bw", "tijd"], ["boven", "onder", "vz", "plek"],
  ["binnen", "buiten", "bw", "plek"], ["voor", "achter", "vz", "plek"], ["winnen", "verliezen", "ww", "spel"], ["lachen", "huilen", "ww", "gevoel"], ["kopen", "verkopen", "ww", "geld"],
  ["geven", "krijgen", "ww", "geven"], ["beginnen", "stoppen", "ww", "tijd"], ["vertrekken", "aankomen", "ww", "reis"], ["dag", "nacht", "zn", "tijd"], ["zomer", "winter", "zn", "tijd"],
  ["vriend", "vijand", "zn", "mens"], ["vraag", "antwoord", "zn", "praten"], ["eerste", "laatste", "bn", "tijd"], ["stil", "lawaaierig", "bn", "kracht"], ["licht", "donker", "bn", "licht"],
];
const ZELFDE = [
  ["blij", "vrolijk", "bn", "gevoel"], ["snel", "vlug", "bn", "tijd"], ["mooi", "prachtig", "bn", "mooi"], ["bang", "angstig", "bn", "gevoel"], ["boos", "kwaad", "bn", "gevoel"],
  ["verdrietig", "treurig", "bn", "gevoel"], ["moedig", "dapper", "bn", "gevoel"], ["slim", "knap", "bn", "mooi"], ["raar", "vreemd", "bn", "raar"], ["kapot", "stuk", "bn", "kapot"],
  ["makkelijk", "simpel", "bn", "moeite"], ["moeilijk", "lastig", "bn", "moeite"], ["lief", "aardig", "bn", "lief"], ["praten", "spreken", "ww", "praten"], ["beginnen", "starten", "ww", "tijd"],
  ["stoppen", "ophouden", "ww", "tijd"], ["rennen", "hollen", "ww", "bewegen"], ["gooien", "werpen", "ww", "bewegen"], ["huilen", "janken", "ww", "gevoel"], ["opeens", "plotseling", "bw", "tijd"],
  ["meteen", "direct", "bw", "tijd"], ["vaak", "dikwijls", "bw", "tijd"], ["cadeau", "geschenk", "zn", "geven"], ["dokter", "arts", "zn", "mens"], ["fiets", "rijwiel", "zn", "fiets"],
];
// woorden die hetzelfde betekenen mogen nooit als foute keuze bij elkaar komen
const ZELFDE_ALS = {};
ZELFDE.forEach(([a, b]) => { (ZELFDE_ALS[a] ||= new Set([a])).add(b); (ZELFDE_ALS[b] ||= new Set([b])).add(a); });
const tegenVan = (w) => TEGEN.filter((p) => p[0] === w || p[1] === w).map((p) => (p[0] === w ? p[1] : p[0]));

function vraagTegen(niveau) {
  const soort = niveau === "mix" ? kies(["tegen", "zelfde"]) : niveau;
  const lijst = soort === "tegen" ? TEGEN : ZELFDE, [a, b, wt, fam] = kies(lijst), [w, goed] = Math.random() < .5 ? [a, b] : [b, a];
  const verboden = new Set([w, goed, ...(ZELFDE_ALS[goed] || []), ...(ZELFDE_ALS[w] || [])]);
  const fout = [];
  if (soort === "zelfde" && tegenVan(w).length) fout.push(kies(tegenVan(w)));   // het tegenovergestelde is een mooie valkuil
  tegenVan(w).flatMap((x) => [x, ...(ZELFDE_ALS[x] || [])]).forEach((x) => verboden.add(x));
  const woorden = (f) => hussel([...TEGEN, ...ZELFDE].filter(f).map((p) => kies([p[0], p[1]])));
  for (const x of [...woorden((p) => p[2] === wt && p[3] !== fam), ...woorden((p) => p[3] !== fam)]) if (fout.length < 2 && !verboden.has(x) && !fout.includes(x)) fout.push(x);
  return { id: soort + w, soort, w, goed, opties: hussel([goed, ...fout]) };
}

function tekenTegen(v, veld) {
  const vraag = v.soort === "tegen" ? "Wat is het tegenovergestelde van " + v.w + "?" : "Welk woord betekent (bijna) hetzelfde als " + v.w + "?";
  veld.innerHTML = '<div class="tpsoort ' + v.soort + '">' + (v.soort === "tegen" ? "⇄ het tegenovergestelde" : "= (bijna) hetzelfde") + '</div><div class="tprij"><span class="tpwoord">' + esc(v.w) + '</span><span class="tpteken">'
    + (v.soort === "tegen" ? "↔" : "=") + '</span><span class="tpwoord gat" id="tpgat">?</span></div><div class="vraagtekst klein">' + vraag + " " + E.spreekKnop(vraag) + "</div>";
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: o, goed: o === v.goed })),
    () => { $("tpgat").textContent = v.goed; $("tpgat").classList.add("klaar"); E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + esc(v.w) + (v.soort === "tegen" ? " ↔ " : " = ") + esc(v.goed) + "</b>"); },
    (o) => E.fout(v.soort === "zelfde" && tegenVan(v.w).includes(o.tekst) ? "Pas op: <b>" + esc(o.tekst) + "</b> is juist het <b>tegenovergestelde</b> van " + esc(v.w) + "!" : "Nee, " + esc(o.tekst) + " past niet. " + (v.soort === "tegen" ? "Zoek het woord dat er juist het omgekeerde van is." : "Zoek een woord dat je in de plaats van " + esc(v.w) + " kunt zeggen.")),
    "twee"));
}

E.init({
  id: "tegenpolen",
  papierOpdracht: (n) => n === "tegen" ? "Schrijf het tegenovergestelde op. Zet eerst een kring om het goede woord." : n === "zelfde" ? "Welk woord betekent (bijna) hetzelfde? Zet er een kring om en schrijf het op." : "Let goed op het teken: ↔ is het tegenovergestelde, = is (bijna) hetzelfde.",
  papierAantal: 14,
  papier: (v) => '<div class="pkm"><b>' + esc(v.w) + "</b> " + (v.soort === "tegen" ? "↔" : "=") + " " + pLijn("110px") + "</div>" + pKeuzes(v.opties.map(esc), true),
  antwoord: (v) => esc(v.w) + (v.soort === "tegen" ? " ↔ " : " = ") + "<b>" + esc(v.goed) + "</b>",
  niveaus: {
    tegen: { naam: "Tegenovergesteld", klein: "groep 5", tekst: "warm ↔ koud, winnen ↔ verliezen. Wat is het omgekeerde?" },
    zelfde: { naam: "Hetzelfde", klein: "groep 5", tekst: "snel = vlug, boos = kwaad. Pas op: soms staat het tegenovergestelde ertussen!" },
    mix: { naam: "Door elkaar", klein: "groep 5-6", tekst: "Kijk goed naar het teken: ↔ of =." },
  },
  standaard: "tegen",
  groepNaarNiveau: { "4": "tegen", "5": "tegen", "6": "mix" },
  vraag: vraagTegen,
  teken: tekenTegen,
  onthoud: 20,
});
