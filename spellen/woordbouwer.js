/* Woordbouwer: bouw het woord bij het plaatje met klankblokjes. */
// woord: [plaatje, klanken zoals je ze schrijft]
const KORT = {
  kat: ["🐱", "k a t"], vis: ["🐟", "v i s"], bus: ["🚌", "b u s"], zon: ["☀️", "z o n"], jas: ["🧥", "j a s"], tas: ["👜", "t a s"],
  sok: ["🧦", "s o k"], kip: ["🐔", "k i p"], pan: ["🍳", "p a n"], bal: ["⚽", "b a l"], vos: ["🦊", "v o s"], 
  pet: ["🧢", "p e t"], pen: ["🖊️", "p e n"], maan: ["🌙", "m aa n"], boom: ["🌳", "b oo m"], kaas: ["🧀", "k aa s"],
  roos: ["🌹", "r oo s"], boot: ["⛵", "b oo t"], haas: ["🐇", "h aa s"], muis: ["🐭", "m ui s"], huis: ["🏠", "h ui s"], duim: ["👍", "d ui m"],
  geit: ["🐐", "g ei t"], boek: ["📖", "b oe k"], voet: ["🦶", "v oe t"], deur: ["🚪", "d eu r"], zeep: ["🧼", "z ee p"], neus: ["👃", "n eu s"],
  beer: ["🐻", "b ee r"], peer: ["🍐", "p ee r"], vuur: ["🔥", "v uu r"], koek: ["🍪", "k oe k"], koe: ["🐄", "k oe"], 
};
const LANG = {
  melk: ["🥛", "m e l k"], wolk: ["☁️", "w o l k"], slak: ["🐌", "s l a k"], klok: ["🕐", "k l o k"], 
  bloem: ["🌸", "b l oe m"], trein: ["🚆", "t r ei n"], slang: ["🐍", "s l a ng"], kerk: ["⛪", "k e r k"], tent: ["⛺", "t e n t"], bril: ["👓", "b r i l"],
  spin: ["🕷️", "s p i n"], step: ["🛴", "s t e p"], ster: ["⭐", "s t e r"], kroon: ["👑", "k r oo n"],
  broek: ["👖", "b r oe k"], schip: ["🚢", "s ch i p"], stoel: ["🪑", "s t oe l"], fiets: ["🚲", "f ie t s"], lamp: ["💡", "l a m p"], kers: ["🍒", "k e r s"],
  snoep: ["🍬", "s n oe p"], druif: ["🍇", "d r ui f"], schaap: ["🐑", "s ch aa p"], taart: ["🎂", "t aa r t"],
  zwaan: ["🦢", "z w aa n"], jurk: ["👗", "j u r k"], trom: ["🥁", "t r o m"], worst: ["🌭", "w o r s t"], plant: ["🌱", "p l a n t"],
};
const TWEE = {
  banaan: ["🍌", "b a n aa n"], tomaat: ["🍅", "t o m aa t"], raket: ["🚀", "r a k e t"], robot: ["🤖", "r o b o t"],
  ananas: ["🍍", "a n a n a s"], pinda: ["🥜", "p i n d a"], olifant: ["🐘", "o l i f a n t"], giraf: ["🦒", "g i r a f"], tijger: ["🐯", "t ij g e r"],
  zebra: ["🦓", "z e b r a"], kameel: ["🐫", "k a m ee l"], panda: ["🐼", "p a n d a"], vlinder: ["🦋", "v l i n d e r"], paraplu: ["☂️", "p a r a p l u"],
  auto: ["🚗", "au t o"], konijn: ["🐰", "k o n ij n"], varken: ["🐷", "v a r k e n"], appel: ["🍎", "a p p e l"],
  kikker: ["🐸", "k i k k e r"], gitaar: ["🎸", "g i t aa r"], pompoen: ["🎃", "p o m p oe n"],
  wortel: ["🥕", "w o r t e l"], sleutel: ["🔑", "s l eu t e l"], kasteel: ["🏰", "k a s t ee l"], 
};
// lijkt-op-blokjes: voor een extra blokje dat er niet in hoort
const LIJKT = { a: ["aa", "e"], aa: ["a", "ee"], e: ["ee", "i"], ee: ["e", "ie"], i: ["ie", "e"], ie: ["i", "ee"], o: ["oo", "u"], oo: ["o", "oe"],
  u: ["uu", "o"], uu: ["u", "ui"], oe: ["oo", "u"], ui: ["uu", "eu"], eu: ["ui", "uu"], ei: ["ij", "ee"], ij: ["ei", "ie"], au: ["ou", "oo"],
  b: ["p", "d"], p: ["b", "t"], d: ["t", "b"], t: ["d", "k"], k: ["g", "t"], g: ["k", "h"], ch: ["k", "h"], v: ["f", "w"],
  f: ["v", "s"], w: ["v", "f"], s: ["z", "f"], z: ["s", "v"], m: ["n", "w"], n: ["m", "ng"], ng: ["nk", "n"], l: ["r", "n"], r: ["l", "n"],
  j: ["ij", "g"], h: ["g", "ch"] };
const BEGIN = ["b", "d", "f", "g", "h", "j", "k", "l", "m", "n", "p", "r", "s", "t", "v", "w", "z"];

let bouw = null;   // { klanken, pos, plaatje, woord }

function vraagWoord(niveau) {
  const bron = niveau === "twee" ? TWEE : niveau === "lang" ? LANG : KORT;
  let w = kies(Object.keys(bron));
  if (niveau === "mist") while (!BEGIN.includes(bron[w][1].split(" ")[0])) w = kies(Object.keys(bron));
  return { id: w, woord: w, plaatje: bron[w][0], klanken: bron[w][1].split(" "), niveau };
}

function tekenMist(v, veld) {
  const eerste = v.klanken[0], rest = v.klanken.slice(1).join("");
  veld.innerHTML = '<div class="plaatje">' + v.plaatje + "</div>"
    + '<div class="woordregel"><span class="gat" id="gat">?</span><span class="woordgroot">' + esc(rest) + "</span>" + E.spreekKnop(v.woord) + "</div>"
    + '<div class="vraagtekst klein">Welke letter mist er?</div>';
  // klanken die aan het begin bijna hetzelfde klinken, niet samen als keuze
  const KLINKT = { v: "f", f: "v", z: "s", s: "z", g: "h", h: "g" };
  const anders = hussel(BEGIN.filter((b) => b !== eerste && b !== KLINKT[eerste])).slice(0, 2);
  veld.appendChild(keuzeKnoppen(hussel([eerste, ...anders]).map((l) => ({ tekst: l, goed: l === eerste })),
    () => { $("gat").textContent = eerste; $("gat").classList.add("ingevuld"); E.goed("Goed zo! <b>" + esc(v.woord) + "</b> begint met de <b>" + eerste + "</b>."); E.spreek(v.woord); },
    (o) => E.fout("Hoor je een <b>" + o.tekst + "</b> aan het begin? Zeg het woord eens langzaam."), "letters"));
}

function tekenBouw(v, veld) {
  const extra = v.niveau === "kort" ? 0 : 1;
  const blokjes = [...v.klanken];
  if (extra) {
    // bij lange woorden alleen medeklinkers als extra blokje: in "ba-naan" klinkt de a als aa
    const KLINK = /^(a|e|i|o|u|aa|ee|oo|uu|ie|oe|eu|ui|ei|ij|au|ou)$/;
    const kandidaten = v.klanken.filter((k) => v.niveau !== "twee" || !KLINK.test(k)).flatMap((k) => LIJKT[k] || [])
      .filter((k) => !v.klanken.includes(k) && (v.niveau !== "twee" || !KLINK.test(k)));
    if (kandidaten.length) blokjes.push(kies(kandidaten));
  }
  bouw = { klanken: v.klanken, pos: 0, woord: v.woord };
  veld.innerHTML = '<div class="plaatje">' + v.plaatje + "</div>"
    + '<div class="vakjes" id="vakjes">' + v.klanken.map((k, i) => '<span class="vakje' + (i === 0 ? " nu" : "") + '" data-i="' + i + '"></span>').join("") + "</div>"
    + '<div class="tegels" id="tegels">' + hussel(blokjes).map((k) => '<button type="button" class="tegel" data-k="' + esc(k) + '">' + esc(k) + "</button>").join("") + "</div>"
    + '<div class="hulprij">' + E.spreekKnop(v.woord) + '<button type="button" class="rondknop" id="helpKnop">💡 Help</button></div>';
  $("tegels").addEventListener("click", (e) => { const t = e.target.closest(".tegel"); if (t) zet(t); });
  $("helpKnop").addEventListener("click", () => {
    if (E.spel.klaar) return;
    E.spel.mis = true;
    const t = [...document.querySelectorAll(".tegel:not(.op)")].find((x) => x.dataset.k === bouw.klanken[bouw.pos]);
    if (t) zet(t, true);
  });
}
function zet(t, viaHelp) {
  if (E.spel.klaar || t.classList.contains("op")) return;
  const nodig = bouw.klanken[bouw.pos];
  if (t.dataset.k !== nodig) {
    t.classList.remove("schud"); void t.offsetWidth; t.classList.add("schud");
    E.fout(bouw.pos === 0 ? "Welke klank hoor je als eerste?" : "Welke klank hoor je na de <b>" + esc(bouw.klanken[bouw.pos - 1]) + "</b>?");
    return;
  }
  t.classList.add("op");
  const vak = document.querySelector('.vakje[data-i="' + bouw.pos + '"]');
  vak.textContent = nodig; vak.classList.remove("nu"); vak.classList.add("vol");
  bouw.pos++;
  const volgend = document.querySelector('.vakje[data-i="' + bouw.pos + '"]');
  if (volgend) volgend.classList.add("nu");
  if (!viaHelp) E.melding("", "");
  if (bouw.pos === bouw.klanken.length) {
    document.querySelectorAll(".tegel:not(.op)").forEach((x) => x.classList.add("rest"));
    $("vakjes").classList.add("klaar");
    E.goed((E.spel.mis ? "Gelukt! " : "Goed zo! ") + bouw.klanken.join(" - ") + ": <b>" + esc(bouw.woord) + "</b>");
    E.spreek(bouw.woord);
  }
}

E.init({
  id: "woordbouwer",
  papierOpdracht: (n) => n === "mist" ? "Welke letter mist er? Zeg het woord en schrijf de eerste letter in het hokje."
    : "Kijk naar het plaatje. Schrijf het woord: in elk hokje één " + (n === "twee" ? "letter" : "klank") + ".",
  papierAantal: 12,
  papier: (v) => '<span class="pplaat groot">' + v.plaatje + "</span> " + (v.niveau === "mist"
    ? '<span class="phok"></span><span class="pwoord">' + esc(v.klanken.slice(1).join("")) + "</span>"
    : v.klanken.map(() => '<span class="phok"></span>').join("")),
  antwoord: (v) => esc(v.woord),
  niveaus: {
    mist: { naam: "Welke letter mist?", klein: "groep 1-2 / 3", tekst: "Het woord staat er al. Alleen de eerste letter mist: welke is het?" },
    kort: { naam: "Korte woorden", klein: "groep 3", tekst: "Woorden met drie klanken: kat, maan, huis." },
    lang: { naam: "Met twee medeklinkers", klein: "groep 3", tekst: "Woorden als slak, bloem en hond. Er ligt één blokje extra dat er niet in hoort." },
    twee: { naam: "Lange woorden", klein: "groep 3-4", tekst: "Woorden met twee of meer klankgroepen: banaan, olifant, paraplu. Met één blokje extra." },
  },
  standaard: "kort",
  groepNaarNiveau: { "12": "mist", "3": "kort", "4": "twee" },
  vraag: vraagWoord,
  teken: (v, veld) => (v.niveau === "mist" ? tekenMist(v, veld) : tekenBouw(v, veld)),
  onthoud: 20,
});
