/* De of het? Woorden met plaatje, woorden zonder plaatje, en verkleinwoorden. */
const PLAATJES = {
  de: { kat: "🐱", hond: "🐶", vis: "🐟", bal: "⚽", zon: "☀️", maan: "🌙", boom: "🌳", bloem: "🌸", auto: "🚗", fiets: "🚲",
    trein: "🚆", boot: "⛵", appel: "🍎", banaan: "🍌", peer: "🍐", koe: "🐄", muis: "🐭", beer: "🐻", vogel: "🐦", slang: "🐍",
    deur: "🚪", stoel: "🪑", tas: "👜", jas: "🧥", broek: "👖", sok: "🧦", pet: "🧢", klok: "🕐", lamp: "💡", sleutel: "🔑",
    schaar: "✂️", kaars: "🕯️", ster: "⭐", wolk: "☁️", regenboog: "🌈", aardbei: "🍓", wortel: "🥕", taart: "🎂", pizza: "🍕",
    kaas: "🧀", tomaat: "🍅", citroen: "🍋", olifant: "🐘", giraf: "🦒", leeuw: "🦁", aap: "🐒", slak: "🐌", spin: "🕷️",
    vlinder: "🦋", bij: "🐝", kikker: "🐸", schildpad: "🐢", raket: "🚀", gitaar: "🎸", ballon: "🎈", kroon: "👑", tent: "⛺",
    kerk: "⛪", uil: "🦉", eend: "🦆", pinguïn: "🐧", trommel: "🥁", tractor: "🚜", brug: "🌉" },
  het: { huis: "🏠", boek: "📖", paard: "🐴", schaap: "🐑", varken: "🐷", konijn: "🐰", hert: "🦌", ei: "🥚", brood: "🍞",
    bed: "🛏️", vuur: "🔥", hart: "❤️", oog: "👁️", oor: "👂", been: "🦵", kasteel: "🏰", vliegtuig: "✈️", schip: "🚢",
    potlood: "✏️", cadeau: "🎁", geld: "💰", blad: "🍃", feest: "🎉", slot: "🔒", kompas: "🧭", anker: "⚓", bord: "🍽️",
    schilderij: "🖼️", ziekenhuis: "🏥", station: "🚉", strand: "🏖️", eiland: "🏝️", kuiken: "🐤", zwaard: "🗡️", spook: "👻",
    web: "🕸️", bot: "🦴", zout: "🧂", ijsje: "🍦", snoepje: "🍬", kopje: "☕" },
};

const WOORDEN = {
  de: ["jongen", "juf", "meester", "klas", "gym", "vraag", "les", "zin", "rekensom", "tijd", "week", "maand", "minuut", "vakantie",
    "verjaardag", "straat", "stad", "wereld", "zee", "lucht", "nacht", "familie", "groep", "mening", "oplossing", "stem", "muziek",
    "soep", "lunch", "school", "tafel", "kast", "keuken", "kamer", "trap", "tuin", "wind", "regen", "sneeuw", "winter", "zomer",
    "herfst", "lente", "tand", "hand", "neus", "mond", "buik", "rug", "arm", "vinger", "dokter", "politie", "brandweer", "bakker",
    "winkel", "markt", "bibliotheek", "computer", "telefoon", "televisie", "film", "foto", "krant", "brief", "bladzijde", "kleur",
    "vorm", "cirkel", "lijn", "hoek", "agenda", "pauze", "toets"],
  het: ["meisje", "kind", "lokaal", "schoolplein", "antwoord", "verhaal", "woord", "werkwoord", "nieuws", "weer", "jaar", "uur",
    "begin", "einde", "dorp", "land", "water", "licht", "gezin", "team", "idee", "probleem", "geluid", "lied", "eten", "ontbijt",
    "toetje", "raam", "dak", "plafond", "park", "bos", "veld", "gras", "zand", "ijs", "weekend", "spel", "schrift", "bureau",
    "papier", "gedicht", "alfabet", "getal", "cijfer", "rapport", "bezoek", "gesprek", "geheim", "avontuur", "museum", "theater",
    "zwembad", "kantoor", "werk", "leven", "gevoel", "plan", "doel", "verkeer", "fruit", "vlees", "dier", "lichaam", "gezicht",
    "haar", "huiswerk", "bericht"],
};

// verkleinwoorden: [woord, lidwoord, verkleinwoord, plaatje]
const VERKLEIN = [["kat", "de", "katje", "🐱"], ["hond", "de", "hondje", "🐶"], ["boom", "de", "boompje", "🌳"], ["bal", "de", "balletje", "⚽"],
  ["zon", "de", "zonnetje", "☀️"], ["bloem", "de", "bloemetje", "🌸"], ["huis", "het", "huisje", "🏠"], ["boek", "het", "boekje", "📖"],
  ["paard", "het", "paardje", "🐴"], ["auto", "de", "autootje", "🚗"], ["fiets", "de", "fietsje", "🚲"], ["vis", "de", "visje", "🐟"],
  ["muis", "de", "muisje", "🐭"], ["ster", "de", "sterretje", "⭐"], ["deur", "de", "deurtje", "🚪"], ["schip", "het", "scheepje", "🚢"],
  ["kip", "de", "kippetje", "🐔"], ["appel", "de", "appeltje", "🍎"], ["ei", "het", "eitje", "🥚"], ["brood", "het", "broodje", "🍞"],
  ["raam", "het", "raampje", ""], ["tafel", "de", "tafeltje", ""], ["stoel", "de", "stoeltje", "🪑"], ["koe", "de", "koetje", "🐄"],
  ["vogel", "de", "vogeltje", "🐦"], ["konijn", "het", "konijntje", "🐰"], ["bed", "het", "bedje", "🛏️"], ["sok", "de", "sokje", "🧦"],
  ["slak", "de", "slakje", "🐌"], ["varken", "het", "varkentje", "🐷"], ["eend", "de", "eendje", "🦆"], ["taart", "de", "taartje", "🎂"]];

const LIJST = {};
["de", "het"].forEach((lw) => { Object.entries(PLAATJES[lw]).forEach(([w, p]) => (LIJST[w] = { lw, p })); });

function vraagDeHet(niveau) {
  if (niveau === "plaatje") {
    const lw = Math.random() < .5 ? "de" : "het";
    const w = kies(Object.keys(PLAATJES[lw]));
    return { id: w, woord: w, lw, plaatje: PLAATJES[lw][w] };
  }
  if (niveau === "woorden") {
    const lw = Math.random() < .5 ? "de" : "het";
    const w = kies(WOORDEN[lw]);
    return { id: w, woord: w, lw, plaatje: (LIJST[w] || {}).p || "" };
  }
  const [w, lw, vk, p] = kies(VERKLEIN);
  return Math.random() < .55
    ? { id: vk, woord: vk, lw: "het", plaatje: p, verklein: true, basis: w, basisLw: lw }
    : { id: w, woord: w, lw, plaatje: p, isBasis: true, vk };
}

function tekenDeHet(v, veld) {
  veld.innerHTML = (v.plaatje ? '<div class="plaatje">' + v.plaatje + "</div>" : '<div class="vraagtekst klein">Is het de of het?</div>')
    + '<div class="woordregel"><span class="lw" id="lwVak">?</span> <span class="woordgroot">' + esc(v.woord) + "</span> " + E.spreekKnop(v.woord) + "</div>";
  const tip = v.verklein ? "Een verkleinwoord krijgt altijd <b>het</b>: het " + v.woord + (v.basisLw === "de" ? ", ook al is het <b>de</b> " + v.basis : "") + "."
    : v.isBasis ? (v.lw === "de" ? "Pas op: het verkleinwoord is wel <b>het</b> " + v.vk + "." : "En klein: het " + v.vk + ".")
    : "";
  veld.appendChild(keuzeKnoppen([{ tekst: "de", goed: v.lw === "de" }, { tekst: "het", goed: v.lw === "het" }],
    () => {
      $("lwVak").textContent = v.lw; $("lwVak").classList.add("ingevuld");
      E.goed((E.spel.mis ? "Ja: " : "Goed zo: ") + "<b>" + v.lw + " " + esc(v.woord) + "</b>" + (tip ? "<small>" + tip + "</small>" : ""));
      E.spreek(v.lw + " " + v.woord);
    },
    () => E.fout("Zeg het eens hardop: " + (v.lw === "de" ? "het" : "de") + " " + esc(v.woord) + "? Klinkt dat goed?" + (v.verklein ? "<small>Tip: kijk naar het eind van het woord.</small>" : "")),
    "twee"));
}

E.init({
  id: "dehet",
  papierOpdracht: "Omcirkel <b>de</b> of <b>het</b>. Zeg het woord hardop: wat klinkt goed?",
  papierAantal: 14,
  papier: (v) => (v.plaatje ? '<span class="pplaat">' + v.plaatje + "</span>" : "") + pKeuzes(["de", "het"], true) + "<b>" + esc(v.woord) + "</b>",
  antwoord: (v) => v.lw + " " + esc(v.woord),
  niveaus: {
    plaatje: { naam: "Met plaatjes", klein: "groep 3-4", tekst: "Dingen en dieren met een plaatje erbij: de kat, het huis." },
    woorden: { naam: "Lastige woorden", klein: "groep 5-6", tekst: "Woorden uit de klas en de wereld, meestal zonder plaatje: het lokaal, de vraag." },
    verklein: { naam: "Verkleinwoorden", klein: "groep 4-6", tekst: "Woord of verkleinwoord? Een verkleinwoord krijgt altijd het: de kat, het katje." },
  },
  standaard: "plaatje",
  groepNaarNiveau: { "12": "plaatje", "3": "plaatje", "4": "plaatje", "5": "woorden", "6": "woorden", "7": "woorden", "8": "woorden" },
  vraag: vraagDeHet,
  teken: tekenDeHet,
  onthoud: 25,
});
