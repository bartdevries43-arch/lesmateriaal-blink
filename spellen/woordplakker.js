/* Woordplakker: plak twee woorden aan elkaar. voet + bal = voetbal. [eerste, plaatje, tweede, plaatje, uitkomst-plaatje, [fout, plaatje], [fout, plaatje]]
   De foute keuzes zijn steeds gecontroleerd: daarmee maak je geen bestaand woord. */
const PLAK = [
  ["voet", "🦶", "bal", "⚽", "⚽", ["boom", "🌳"], ["kat", "🐱"]],
  ["regen", "🌧️", "boog", "🏹", "🌈", ["kat", "🐱"], ["lamp", "💡"]],
  ["appel", "🍎", "taart", "🎂", "🥧", ["hond", "🐶"], ["schoen", "👟"]],
  ["zee", "🌊", "ster", "⭐", "", ["hoed", "🎩"], ["boek", "📖"]],
  ["kerst", "🎄", "boom", "🌳", "🎄", ["kat", "🐱"], ["schoen", "👟"]],
  ["ijs", "🧊", "beer", "🐻", "", ["lamp", "💡"], ["pen", "🖊️"]],
  ["hand", "✋", "schoen", "👟", "🧤", ["boom", "🌳"], ["maan", "🌙"]],
  ["zand", "🏖️", "kasteel", "🏰", "", ["boek", "📖"], ["trein", "🚂"]],
  ["melk", "🥛", "tand", "🦷", "", ["ster", "⭐"], ["bal", "⚽"]],
  ["school", "🏫", "tas", "👜", "🎒", ["koe", "🐄"], ["maan", "🌙"]],
  ["bad", "🛁", "eend", "🦆", "", ["boom", "🌳"], ["fiets", "🚲"]],
  ["vuur", "🔥", "werk", "", "🎆", ["kat", "🐱"], ["maan", "🌙"]],
  ["regen", "🌧️", "jas", "🧥", "", ["hond", "🐶"], ["ster", "⭐"]],
  ["sneeuw", "❄️", "pop", "", "☃️", ["boek", "📖"], ["fiets", "🚲"]],
  ["tand", "🦷", "pasta", "", "", ["boom", "🌳"], ["fiets", "🚲"]],
  ["sleutel", "🔑", "bos", "", "", ["kat", "🐱"], ["maan", "🌙"]],
  ["boom", "🌳", "hut", "", "", ["maan", "🌙"], ["pen", "🖊️"]],
  ["huis", "🏠", "werk", "", "📚", ["maan", "🌙"], ["vis", "🐟"]],
  ["hoofd", "👤", "pijn", "", "🤕", ["fiets", "🚲"], ["kat", "🐱"]],
  ["vis", "🐟", "kom", "", "", ["boom", "🌳"], ["bed", "🛏️"]],
  ["zon", "☀️", "licht", "", "", ["kat", "🐱"], ["boek", "📖"]],
  ["nacht", "🌙", "lamp", "💡", "", ["hond", "🐶"], ["koe", "🐄"]],
  ["water", "💧", "val", "", "", ["boek", "📖"], ["kat", "🐱"]],
  ["bloem", "🌸", "pot", "", "", ["muis", "🐭"], ["trein", "🚂"]],
  ["slaap", "😴", "zak", "", "", ["boom", "🌳"], ["maan", "🌙"]],
  ["kaas", "🧀", "schaaf", "", "", ["kat", "🐱"], ["maan", "🌙"]],
].map(([a, ae, b, be, ue, f1, f2]) => ({ a, ae, b, be, ue, fout: [f1, f2] }));

function vraagPlak(niveau) {
  const p = kies(PLAK), voor = niveau === "voor";
  const goed = voor ? [p.a, p.ae] : [p.b, p.be];
  return { id: p.a + p.b, p, voor, opties: hussel([goed, ...p.fout]).map(([w, e]) => ({ w, e, goed: w === goed[0] })) };
}
const deel = (w, e) => '<span class="wpdeel">' + (e ? '<span class="wpe">' + e + "</span>" : "") + "<b>" + w + "</b></span>";
const gat = '<span class="wpdeel wpgat">?</span>';

function tekenPlak(v, veld) {
  const p = v.p;
  veld.innerHTML = '<div class="vraagtekst klein">' + (v.voor ? "Welk woord hoort ervoor?" : "Welk woord kun je erachter plakken?") + '</div><div class="wpsom" id="wpsom">'
    + (v.voor ? gat + "<i>+</i>" + deel(p.b, p.be) : deel(p.a, p.ae) + "<i>+</i>" + gat) + "<i>=</i>" + '<span class="wpdeel wpgat">?</span></div>';
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ html: (o.e ? '<span class="wpe">' + o.e + "</span>" : "") + o.w, tekst: o.w, goed: o.goed })),
    () => {
      $("wpsom").innerHTML = deel(p.a, p.ae) + "<i>+</i>" + deel(p.b, p.be) + "<i>=</i>" + '<span class="wpdeel klaar">' + (p.ue ? '<span class="wpe">' + p.ue + "</span>" : "") + "<b>" + p.a + p.b + "</b></span>";
      E.goed((E.spel.mis ? "Ja! " : "Goed geplakt! ") + "<b>" + p.a + " + " + p.b + " = " + p.a + p.b + "</b>");
    },
    (o) => E.fout("<b>" + (v.voor ? o.tekst + p.b : p.a + o.tekst) + "</b>? Dat woord bestaat niet. Probeer een ander woord."),
    "wpkeuze"));
}

E.init({
  id: "woordplakker",
  papierOpdracht: "Welk woord past erbij? Zet er een kringetje om. Schrijf het nieuwe woord op de lijn.",
  papierAantal: 10,
  papier: (v) => '<div class="pwp"><div class="pwpsom">' + (v.voor ? '<span class="pskgat"></span> + ' + v.p.b : v.p.a + ' + <span class="pskgat"></span>') + " = " + pLijn("120px") + "</div>"
    + pKeuzes(v.opties.map((o) => o.w)) + "</div>",
  antwoord: (v) => v.p.a + " + " + v.p.b + " = <b>" + v.p.a + v.p.b + "</b>",
  niveaus: {
    achter: { naam: "Erachter", klein: "groep 4", tekst: "voet + ? Welk woord kun je erachter plakken? bal, boom of kat?" },
    voor: { naam: "Ervoor", klein: "groep 4-5", tekst: "? + bal. Welk woord hoort ervoor?" },
  },
  standaard: "achter",
  groepNaarNiveau: { "4": "achter", "5": "voor" },
  vraag: vraagPlak,
  teken: tekenPlak,
  onthoud: 12,
});
