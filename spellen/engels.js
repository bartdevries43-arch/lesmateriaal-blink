/* English words: een plaatje en het Nederlandse woord, kies het Engelse woord. De foute keuzes komen uit hetzelfde thema.
   Na een goed antwoord kun je het woord in het Engels horen (als de computer een Engelse stem heeft). */
const EN = {
  eten: [
    ["🍎", "de appel", "apple"], ["🍌", "de banaan", "banana"], ["🍞", "het brood", "bread"], ["🧀", "de kaas", "cheese"],
    ["🥚", "het ei", "egg"], ["🥛", "de melk", "milk"], ["🍓", "de aardbei", "strawberry"], ["🥕", "de wortel", "carrot"],
    ["🍰", "de taart", "cake"], ["🍪", "het koekje", "cookie"], ["🧃", "het sap", "juice"], ["🍦", "het ijsje", "ice cream"],
    ["🥔", "de aardappel", "potato"], ["🍊", "de sinaasappel", "orange"], ["🍐", "de peer", "pear"], ["🍇", "de druiven", "grapes"],
    ["🍯", "de honing", "honey"], ["🍚", "de rijst", "rice"], ["🍲", "de soep", "soup"], ["🍫", "de reep chocola", "chocolate"],
  ],
  dieren: [
    ["🐶", "de hond", "dog"], ["🐱", "de kat", "cat"], ["🐴", "het paard", "horse"], ["🐮", "de koe", "cow"],
    ["🐷", "het varken", "pig"], ["🐑", "het schaap", "sheep"], ["🐔", "de kip", "chicken"], ["🐭", "de muis", "mouse"],
    ["🐰", "het konijn", "rabbit"], ["🐻", "de beer", "bear"], ["🐦", "de vogel", "bird"], ["🐟", "de vis", "fish"],
    ["🐸", "de kikker", "frog"], ["🐍", "de slang", "snake"], ["🦁", "de leeuw", "lion"], ["🐘", "de olifant", "elephant"],
    ["🦋", "de vlinder", "butterfly"], ["🦆", "de eend", "duck"], ["🐝", "de bij", "bee"], ["🐒", "de aap", "monkey"],
  ],
  spullen: [
    ["📚", "het boek", "book"], ["✏️", "het potlood", "pencil"], ["🎒", "de schooltas", "bag"], ["🎁", "het cadeau", "present"],
    ["🚪", "de deur", "door"], ["📱", "de telefoon", "phone"], ["⏰", "de klok", "clock"], ["🏠", "het huis", "house"],
    ["✂️", "de schaar", "scissors"], ["📏", "de liniaal", "ruler"], ["🔑", "de sleutel", "key"], ["⚽", "de bal", "ball"],
    ["🧦", "de sok", "sock"], ["👟", "de schoen", "shoe"], ["🎩", "de hoed", "hat"], ["🌳", "de boom", "tree"],
    ["☀️", "de zon", "sun"], ["🌙", "de maan", "moon"], ["⭐", "de ster", "star"], ["🚲", "de fiets", "bike"],
  ],
  doen: [
    ["🏃", "rennen", "run"], ["🏊", "zwemmen", "swim"], ["😴", "slapen", "sleep"], ["🍽️", "eten", "eat"],
    ["🥤", "drinken", "drink"], ["📖", "lezen", "read"], ["✍️", "schrijven", "write"], ["🎤", "zingen", "sing"],
    ["💃", "dansen", "dance"], ["🚶", "lopen", "walk"], ["🧗", "klimmen", "climb"], ["😂", "lachen", "laugh"],
    ["😢", "huilen", "cry"], ["🍳", "koken", "cook"], ["👂", "luisteren", "listen"], ["🦘", "springen", "jump"],
    ["🎨", "schilderen", "paint"], ["🧹", "vegen", "sweep"], ["👋", "zwaaien", "wave"], ["🛒", "winkelen", "shop"],
  ],
};
const ENTHEMA = { eten: "Food and drinks", dieren: "Animals", spullen: "Things", doen: "Doing things" };
let enStem = null;
function zoekEnStem() { try { const v = speechSynthesis.getVoices().filter((s) => /^en/i.test(s.lang)); enStem = v.find((s) => /en-GB/i.test(s.lang)) || v[0] || null; } catch (e) { enStem = null; } }
try { zoekEnStem(); speechSynthesis.addEventListener("voiceschanged", zoekEnStem); } catch (e) {}
function zegEngels(t) { if (!enStem) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = enStem; u.lang = enStem.lang; u.rate = .8; speechSynthesis.speak(u); } catch (e) {} }

function vraagEn(niveau) {
  const thema = niveau === "mix" ? kies(Object.keys(EN)) : niveau;
  const [e, nl, en] = kies(EN[thema]);
  const fout = hussel(EN[thema].filter((x) => x[2] !== en)).slice(0, 2).map((x) => x[2]);
  return { id: en, e, nl, en, thema, opties: hussel([en, ...fout]) };
}

function tekenEn(v, veld) {
  veld.innerHTML = '<div class="ensoort">' + ENTHEMA[v.thema] + '</div><div class="enplaatje" aria-hidden="true">' + v.e + '</div><div class="ennl">' + esc(v.nl) + "</div>"
    + '<div class="vraagtekst klein">Hoe zeg je dit in het Engels? <span class="envlag">🇬🇧</span></div><div id="enwoord" class="enwoord"></div>';
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: o, goed: o === v.en })),
    () => { $("enwoord").innerHTML = esc(v.en) + (enStem ? ' <button class="enspreek" type="button" aria-label="Luister">🔊</button>' : "");
      const k = $("enwoord").querySelector(".enspreek"); if (k) k.addEventListener("click", () => zegEngels(v.en));
      zegEngels(v.en);
      E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + esc(v.nl) + " = <b>" + esc(v.en) + "</b>"); },
    (o) => { const w = EN[v.thema].find((x) => x[2] === o.tekst); E.fout("<b>" + esc(o.tekst) + "</b> betekent " + (w ? w[0] + " " + esc(w[1]) : "iets anders") + ". Probeer het nog eens!"); },
    "woorden en"));
}

E.init({
  id: "engels",
  papierOpdracht: "Welk Engels woord hoort bij het plaatje? Zet er een kring om en schrijf het netjes op de lijn.",
  papierAantal: 12,
  papierKolommen: 2,
  papier: (v) => '<div class="pen"><span class="pene">' + v.e + '</span><div class="penr"><span class="pennl">' + esc(v.nl) + "</span>" + pKeuzes(v.opties.map(esc)) + pLijn("100%") + "</div></div>",
  antwoord: (v) => v.e + " " + esc(v.nl) + " = <b>" + esc(v.en) + "</b>",
  niveaus: {
    eten: { naam: "Food", klein: "eten en drinken", tekst: "apple, bread, cheese, milk ..." },
    dieren: { naam: "Animals", klein: "dieren", tekst: "dog, horse, rabbit, butterfly ..." },
    spullen: { naam: "Things", klein: "spullen en kleding", tekst: "book, pencil, scissors, shoe ..." },
    doen: { naam: "Doing", klein: "werkwoorden", tekst: "run, swim, sleep, laugh ..." },
    mix: { naam: "Mix", klein: "alles door elkaar", tekst: "Alle woorden door elkaar." },
  },
  standaard: "dieren",
  groepNaarNiveau: { "5": "dieren", "6": "eten", "7": "mix", "8": "mix" },
  vraag: vraagEn,
  teken: tekenEn,
  onthoud: 20,
});
