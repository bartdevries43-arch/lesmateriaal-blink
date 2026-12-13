/* Woordenlijst groep 3: klankzuivere woorden met een plaatje. [woord, plaatje, klanken, meervoud ("" = niet tellen)] */
const W3 = [
  ["kip", "🐔", "k i p", "kippen"], ["vis", "🐟", "v i s", "vissen"], ["bus", "🚌", "b u s", "bussen"], ["kat", "🐱", "k a t", "katten"],
  ["bal", "⚽", "b a l", "ballen"], ["pen", "🖊️", "p e n", "pennen"], ["bed", "🛏️", "b e d", "bedden"], ["zon", "☀️", "z o n", ""],
  ["sok", "🧦", "s o k", "sokken"], ["pet", "🧢", "p e t", "petten"], ["bel", "🔔", "b e l", "bellen"], ["tas", "👜", "t a s", "tassen"],
  ["jas", "🧥", "j a s", "jassen"], ["pan", "🍳", "p a n", "pannen"], ["rat", "🐀", "r a t", "ratten"], ["vos", "🦊", "v o s", "vossen"],
  ["pil", "💊", "p i l", "pillen"], ["mug", "🦟", "m u g", "muggen"],
  ["maan", "🌙", "m aa n", ""], ["boom", "🌳", "b oo m", "bomen"], ["roos", "🌹", "r oo s", "rozen"], ["vuur", "🔥", "v uu r", ""],
  ["beer", "🐻", "b ee r", "beren"], ["peer", "🍐", "p ee r", "peren"], ["kaas", "🧀", "k aa s", ""], ["aap", "🐒", "aa p", "apen"],
  ["neus", "👃", "n eu s", "neuzen"], ["duim", "👍", "d ui m", "duimen"], ["huis", "🏠", "h ui s", "huizen"], ["koe", "🐄", "k oe", "koeien"],
  ["boek", "📖", "b oe k", "boeken"], ["muis", "🐭", "m ui s", "muizen"], ["deur", "🚪", "d eu r", "deuren"], ["geit", "🐐", "g ei t", "geiten"],
  ["ei", "🥚", "ei", "eieren"], ["hoed", "🎩", "h oe d", "hoeden"], ["uil", "🦉", "ui l", "uilen"], ["voet", "🦶", "v oe t", "voeten"],
  ["doos", "📦", "d oo s", "dozen"], ["boot", "⛵", "b oo t", "boten"], ["koek", "🍪", "k oe k", "koeken"], ["mier", "🐜", "m ie r", "mieren"],
  ["zeep", "🧼", "z ee p", ""], ["haas", "🐇", "h aa s", "hazen"],
  ["slak", "🐌", "s l a k", "slakken"], ["vlag", "🚩", "v l a g", "vlaggen"], ["ster", "⭐", "s t e r", "sterren"], ["lamp", "💡", "l a m p", "lampen"],
  ["tent", "⛺", "t e n t", "tenten"], ["wolk", "☁️", "w o l k", "wolken"], ["melk", "🥛", "m e l k", ""], ["kerk", "⛪", "k e r k", "kerken"],
  ["hond", "🐶", "h o n d", "honden"], ["trein", "🚂", "t r ei n", "treinen"], ["taart", "🎂", "t aa r t", "taarten"], ["krab", "🦀", "k r a b", "krabben"],
  ["spin", "🕷️", "s p i n", "spinnen"], ["fiets", "🚲", "f ie t s", "fietsen"], ["step", "🛴", "s t e p", "steppen"], ["hert", "🦌", "h e r t", "herten"],
  ["eend", "🦆", "ee n d", "eenden"], ["bril", "👓", "b r i l", "brillen"], ["jurk", "👗", "j u r k", "jurken"], ["kroon", "👑", "k r oo n", "kronen"],
].map(([w, e, k, mv]) => {
  const kl = k.split(" "), lang = kl.some((x) => /^(aa|ee|oo|uu|ie|oe|ui|ei|eu)$/.test(x));
  return { w, e, k: kl, mv, soort: kl.length >= 4 ? "cluster" : lang ? "lang" : "kort" };
});
const KLINKERS = ["a", "e", "i", "o", "u", "aa", "ee", "oo", "uu", "ie", "oe", "ui", "ei", "eu"];
const isKlinker = (x) => KLINKERS.includes(x);
