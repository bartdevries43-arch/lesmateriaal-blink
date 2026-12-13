/* Kleinmaker: verkleinwoorden. [woord, plaatje, goed, fout, fout]. De foute vormen zijn gecontroleerd: het zijn geen bestaande woorden. */
const KLEIN = {
  je: { regel: "Na de meeste medeklinkers komt er <b>-je</b> achter.", l: [
    ["boek", "📖", "boekje", "boektje", "boekpje"], ["huis", "🏠", "huisje", "huistje", "huissetje"], ["kat", "🐱", "katje", "kattje", "kattetje"],
    ["hond", "🐶", "hondje", "hondtje", "hondetje"], ["vis", "🐟", "visje", "vistje", "vissetje"], ["schaap", "🐑", "schaapje", "schaaptje", "schaapetje"],
    ["pet", "🧢", "petje", "pettje", "pettetje"], ["boot", "⛵", "bootje", "boottje", "bootetje"], ["sok", "🧦", "sokje", "soktje", "sokketje"], ["tas", "👜", "tasje", "tastje", "tassetje"]] },
  tje: { regel: "Eindigt het woord op een klinker, of op l, n of r na een lange klank of na een toonloze e? Dan komt er <b>-tje</b> achter.", l: [
    ["koe", "🐄", "koetje", "koeje", "koepje"], ["ei", "🥚", "eitje", "eije", "eipje"], ["stoel", "🪑", "stoeltje", "stoelje", "stoelletje"],
    ["deur", "🚪", "deurtje", "deurje", "deurretje"], ["schoen", "👟", "schoentje", "schoenje", "schoennetje"], ["trein", "🚂", "treintje", "treinje", "treinnetje"],
    ["vogel", "🐦", "vogeltje", "vogelje", "vogelletje"], ["maan", "🌙", "maantje", "maanje", "maannetje"], ["bij", "🐝", "bijtje", "bijje", "bijpje"], ["uil", "🦉", "uiltje", "uilje", "uilletje"]] },
  pje: { regel: "Eindigt het woord op een <b>m</b> na een lange klank of een medeklinker? Dan komt er <b>-pje</b> achter.", l: [
    ["boom", "🌳", "boompje", "boomtje", "boommetje"], ["raam", "🪟", "raampje", "raamtje", "raammetje"], ["bloem", "🌸", "bloempje", "bloemtje", "bloemje"],
    ["duim", "👍", "duimpje", "duimtje", "duimje"], ["arm", "💪", "armpje", "armtje", "armmetje"], ["film", "🎬", "filmpje", "filmtje", "filmje"], ["bezem", "🧹", "bezempje", "bezemtje", "bezemmetje"]] },
  etje: { regel: "Korte klank met l, m, n, r of ng aan het eind? Dan wordt de laatste letter dubbel en komt er <b>-etje</b> achter (bij ng alleen -etje).", l: [
    ["bal", "⚽", "balletje", "baltje", "baletje"], ["pen", "🖊️", "pennetje", "pentje", "penetje"], ["ster", "⭐", "sterretje", "stertje", "steretje"],
    ["ring", "💍", "ringetje", "ringje", "ringgetje"], ["bel", "🔔", "belletje", "beltje", "beletje"], ["zon", "☀️", "zonnetje", "zontje", "zonetje"],
    ["kom", "🥣", "kommetje", "kompje", "kometje"], ["kar", "🛒", "karretje", "kartje", "karetje"], ["slang", "🐍", "slangetje", "slangje", "slanggetje"]] },
  kje: { regel: "Woorden op <b>-ing</b> waar de klemtoon niet op -ing valt, krijgen <b>-kje</b>: de g wordt een k.", l: [
    ["koning", "🤴", "koninkje", "koningetje", "koningje"], ["ketting", "📿", "kettinkje", "kettingetje", "kettingje"], ["haring", "🐟", "harinkje", "haringetje", "haringje"]] },
};
const ALLE_KLEIN = Object.entries(KLEIN).flatMap(([soort, o]) => o.l.map(([w, e, goed, f1, f2]) => ({ w, e, goed, fout: [f1, f2], soort })));
const NIV_KLEIN = { jetje: ["je", "tje"], pjeetje: ["pje", "etje"], alles: ["je", "tje", "pje", "etje", "kje"] };

function vraagKlein(niveau) {
  const x = kies(ALLE_KLEIN.filter((x) => NIV_KLEIN[niveau].includes(x.soort)));
  return { id: x.w, ...x, opties: hussel([x.goed, ...x.fout]) };
}
function tekenKlein(v, veld) {
  veld.innerHTML = '<div class="kmrij"><div class="kmkaart"><span class="kme">' + v.e + '</span><span class="kmw">één ' + v.w + '</span></div><span class="kmpijl">→</span>'
    + '<div class="kmkaart klein" id="kmklein"><span class="kme">' + v.e + '</span><span class="kmw">een klein ?</span></div></div>'
    + '<div class="vraagtekst klein">Hoe schrijf je het verkleinwoord? ' + E.spreekKnop("één " + v.w + ", een klein ...") + "</div>";
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: o, goed: o === v.goed })),
    () => { $("kmklein").querySelector(".kmw").textContent = "een " + v.goed; $("kmklein").classList.add("klaar"); E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + v.goed + "</b><small>" + KLEIN[v.soort].regel + "</small>"); },
    () => E.fout("Nee, dat is niet goed. Kijk naar het eind van <b>" + v.w + "</b>: " + KLEIN[v.soort].regel),
    "kmkeuze"));
}

E.init({
  id: "kleinmaker",
  papierOpdracht: "Maak het woord klein. Zet een kring om het goede verkleinwoord en schrijf het op de lijn.",
  papierAantal: 12,
  papier: (v) => '<div class="pkm"><span class="pplaat">' + v.e + '</span><b>' + v.w + "</b> → " + pLijn("120px") + "</div>" + pKeuzes(v.opties, true),
  antwoord: (v) => v.w + " → <b>" + v.goed + "</b>",
  niveaus: {
    jetje: { naam: "-je of -tje", klein: "groep 5", tekst: "boekje, huisje, maar koetje en schoentje." },
    pjeetje: { naam: "-pje of -etje", klein: "groep 5", tekst: "boompje en armpje, maar balletje en ringetje." },
    alles: { naam: "Alles door elkaar", klein: "groep 5-6", tekst: "Alle verkleinwoorden, ook koninkje en kettinkje." },
  },
  standaard: "jetje",
  groepNaarNiveau: { "5": "jetje", "6": "alles" },
  vraag: vraagKlein,
  teken: tekenKlein,
  onthoud: 15,
});
