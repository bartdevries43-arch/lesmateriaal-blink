/* Meervoud: één ..., twee ... Kies de goede schrijfwijze. */
// [enkelvoud, meervoud, plaatje, fout1, fout2, regel]
const R_EN = "Na deze klanken komt er <b>-en</b> achter.";
const R_S = "Woorden op <b>-el, -em, -en, -er</b> en <b>-je</b> krijgen meestal een <b>-s</b>.";
const R_DUB = "Korte klank (zoals de <b>a</b> in bal)? Dan schrijf je de laatste letter <b>dubbel</b>: bal - bal<b>l</b>en.";
const R_ENK = "Lange klank (zoals de <b>oo</b> in boom)? In het meervoud schrijf je die klank met <b>één letter</b>: boom - bo-men.";
const R_FV = "Hoor je in het meervoud een <b>v</b>? Dan schrijf je een <b>v</b>: wolf - wol<b>v</b>en.";
const R_SZ = "Hoor je in het meervoud een <b>z</b>? Dan schrijf je een <b>z</b>: huis - hui<b>z</b>en.";
const R_AP = "Eindigt het woord op een <b>a, i, o, u</b> of <b>y</b>? Dan komt er <b>'s</b> achter: auto - auto<b>'s</b>.";

const MEERVOUD = {
  een: [
    ["boek", "boeken", "📖", "boeks", "boekken"], ["hond", "honden", "🐶", "hondden", "honds"], ["kerk", "kerken", "⛪", "kerks", "kerkken"],
    ["fiets", "fietsen", "🚲", "fietses", "fiets'en"], ["trein", "treinen", "🚆", "treins", "treinnen"], ["paard", "paarden", "🐴", "paards", "paardden"],
    ["tent", "tenten", "⛺", "tents", "tentten"], ["stoel", "stoelen", "🪑", "stoels", "stoellen"], ["bloem", "bloemen", "🌸", "bloems", "bloemmen"],
    ["koek", "koeken", "🍪", "koeks", "koekken"], ["hand", "handen", "✋", "hands", "handden"], ["bord", "borden", "🍽️", "bords", "bordden"],
    ["vork", "vorken", "🍴", "vorks", "vorkken"], ["lamp", "lampen", "💡", "lamps", "lammpen"], ["broek", "broeken", "👖", "broeks", "broekken"],
    ["appel", "appels", "🍎", "appel's", "appells"], ["tafel", "tafels", "", "tafel's", "tafells"], ["vogel", "vogels", "🐦", "vogel's", "vogells"],
    ["kikker", "kikkers", "🐸", "kikkeren", "kikkerren"], ["lepel", "lepels", "🥄", "lepel's", "lepells"], ["sleutel", "sleutels", "🔑", "sleutel's", "sleutells"],
    ["varken", "varkens", "🐷", "varkenen", "varkennen"], ["tijger", "tijgers", "🐯", "tijgeren", "tijgerren"], ["vlinder", "vlinders", "🦋", "vlinderen", "vlinderren"],
    ["meisje", "meisjes", "👧", "meisjen", "meisjens"], ["bezem", "bezems", "🧹", "bezemen", "bezemmen"], ["deken", "dekens", "", "dekenen", "dekennen"],
    ["wortel", "wortels", "🥕", "wortel's", "wortells"], ["emmer", "emmers", "", "emmeren", "emmerren"],
  ],
  twee: [
    ["bal", "ballen", "⚽", "balen", "bals"], ["kat", "katten", "🐱", "katen", "kats"], ["pen", "pennen", "🖊️", "penen", "pens"],
    ["pet", "petten", "🧢", "peten", "pets"], ["vis", "vissen", "🐟", "visen", "viszen"], ["kip", "kippen", "🐔", "kipen", "kips"],
    ["bus", "bussen", "🚌", "busen", "buzen"], ["pan", "pannen", "🍳", "panen", "pans"], ["pop", "poppen", "", "popen", "pops"],
    ["mug", "muggen", "🦟", "mugen", "mugs"], ["bel", "bellen", "🔔", "belen", "bels"], ["sok", "sokken", "🧦", "soken", "soks"],
    ["slak", "slakken", "🐌", "slaken", "slaks"], ["ster", "sterren", "⭐", "steren", "sters"], ["bed", "bedden", "🛏️", "beden", "beds"],
    ["boom", "bomen", "🌳", "boomen", "bommen"], ["maan", "manen", "🌙", "maanen", "mannen"], ["boot", "boten", "⛵", "booten", "botten"],
    ["schaap", "schapen", "🐑", "schaapen", "schappen"], ["peer", "peren", "🍐", "peeren", "perren"], ["muur", "muren", "🧱", "muuren", "murren"],
    ["been", "benen", "🦵", "beenen", "bennen"], ["haan", "hanen", "🐓", "haanen", "hannen"],
    ["traan", "tranen", "😢", "traanen", "trannen"], ["kroon", "kronen", "👑", "kroonen", "kronnen"], ["raam", "ramen", "", "raamen", "rammen"],
    ["taak", "taken", "", "taaken", "takken"], ["raket", "raketten", "🚀", "raketen", "rakets"], ["kam", "kammen", "", "kamen", "kams"],
  ],
  drie: [
    ["wolf", "wolven", "🐺", "wolfen", "wolfs"], ["brief", "brieven", "✉️", "briefen", "brievven"], ["duif", "duiven", "🕊️", "duifen", "duivven"],
    ["druif", "druiven", "🍇", "druifen", "druifs"], ["kloof", "kloven", "", "kloofen", "klooven"],
    ["neef", "neven", "", "neefen", "neeven"], ["golf", "golven", "🌊", "golfen", "golfs"], ["korf", "korven", "🧺", "korfen", "korfs"],
    ["huis", "huizen", "🏠", "huisen", "huissen"], ["muis", "muizen", "🐭", "muisen", "muissen"], ["roos", "rozen", "🌹", "roosen", "roossen"],
    ["kaas", "kazen", "🧀", "kaasen", "kaazen"], ["neus", "neuzen", "👃", "neusen", "neussen"], ["reus", "reuzen", "", "reusen", "reussen"],
    ["vaas", "vazen", "🏺", "vaasen", "vaazen"], ["gans", "ganzen", "", "gansen", "ganssen"],
    ["auto", "auto's", "🚗", "autos", "autoos"], ["oma", "oma's", "👵", "omas", "omaas"], ["opa", "opa's", "👴", "opas", "opaas"],
    ["foto", "foto's", "📷", "fotos", "fotoos"], ["baby", "baby's", "👶", "babys", "babies"], ["menu", "menu's", "", "menus", "menuus"],
    ["pyjama", "pyjama's", "", "pyjamas", "pyjamaas"], ["pizza", "pizza's", "🍕", "pizzas", "pizzaas"], ["kano", "kano's", "🛶", "kanos", "kanoos"],
    ["radio", "radio's", "📻", "radios", "radioos"], ["paraplu", "paraplu's", "☂️", "paraplus", "parapluus"], ["kiwi", "kiwi's", "🥝", "kiwis", "kiwies"],
    ["zebra", "zebra's", "🦓", "zebras", "zebraas"], ["panda", "panda's", "🐼", "pandas", "pandaas"],
  ],
};

function regelVoor(en, mv) {
  if (mv.endsWith("'s")) return R_AP;
  if (/s$/.test(mv)) return R_S;
  const stam = mv.replace(/en$/, "");
  if (/v$/.test(stam) && /f$/.test(en)) return R_FV;
  if (/z$/.test(stam) && /s$/.test(en)) return R_SZ;
  if (stam.length > en.length) return R_DUB;
  if (stam.length < en.length) return R_ENK;
  return R_EN;
}

function vraagMeervoud(niveau) {
  const [en, mv, p, f1, f2] = kies(MEERVOUD[niveau]);
  return { id: en, en, mv, p, fout: [f1, f2], regel: regelVoor(en, mv) };
}

function tekenMeervoud(v, veld) {
  veld.innerHTML = '<div class="tweekant">'
    + '<div class="kant"><div class="hoeveel">één</div>' + (v.p ? '<div class="plaatjes">' + v.p + "</div>" : '<div class="plaatjes leeg">1</div>') + '<div class="woordgroot">' + esc(v.en) + "</div></div>"
    + '<div class="pijl">→</div>'
    + '<div class="kant"><div class="hoeveel">twee</div>' + (v.p ? '<div class="plaatjes">' + v.p + v.p + "</div>" : '<div class="plaatjes leeg">2</div>') + '<div class="woordgroot gat" id="mvVak">?</div></div>'
    + "</div>";
  veld.appendChild(keuzeKnoppen(hussel([{ tekst: v.mv, goed: true }, ...v.fout.map((f) => ({ tekst: f }))]),
    () => { $("mvVak").textContent = v.mv; $("mvVak").classList.add("ingevuld"); E.goed((E.spel.mis ? "Ja: " : "Goed zo: ") + "één " + esc(v.en) + ", twee <b>" + esc(v.mv) + "</b><small>" + v.regel + "</small>"); E.spreek("twee " + v.mv); },
    () => E.fout("Nog niet. Zeg het meervoud hardop en luister: hoor je een korte of een lange klank?"), "drie"));
}

E.init({
  id: "meervoud",
  papierOpdracht: "Eén, twee... Omcirkel hoe je het meervoud goed schrijft.",
  papierAantal: 12,
  papier: (v) => (v.p ? '<span class="pplaat">' + v.p + "</span> " : "") + "één " + esc(v.en) + ", twee ..." + pKeuzes(hussel([v.mv, ...v.fout]).map(esc)),
  antwoord: (v) => esc(v.mv),
  niveaus: {
    een: { naam: "-en of -s", klein: "groep 4", tekst: "Er komt -en of -s achter. Aan het woord zelf verandert niets: boek - boeken, appel - appels." },
    twee: { naam: "Dubbel of enkel", klein: "groep 4-5", tekst: "bal - ballen (korte klank: dubbele letter) en boom - bomen (lange klank: één letter)." },
    drie: { naam: "f/v, s/z en 's", klein: "groep 5", tekst: "wolf - wolven, huis - huizen en auto - auto's." },
  },
  standaard: "een",
  groepNaarNiveau: { "4": "een", "5": "twee", "6": "drie", "7": "drie", "8": "drie" },
  vraag: vraagMeervoud,
  teken: tekenMeervoud,
  onthoud: 20,
});
