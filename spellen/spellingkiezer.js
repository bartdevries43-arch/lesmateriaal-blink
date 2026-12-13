/* Spellingkiezer: ei of ij, au of ou, ng of nk, d of t, g of ch. Het stukje tussen [ ] mist. */
const SK = {
  eij: { keus: ["ei", "ij"], uitleg: "Dit is een weetwoord: dat moet je onthouden.", l: [["tr[ei]n", "🚂"], ["t[ij]ger", "🐯"], ["[ij]s", "🍦"], ["[ei]", "🥚"], ["r[ij]st", "🍚"],
    ["g[ei]t", "🐐"], ["b[ij]", "🐝"], ["m[ei]sje", "👧"], ["[ei]land", "🏝️"], ["k[ij]ken", "👀"], ["schr[ij]ven", "✍️"], ["bl[ij]", "😊"], ["pr[ij]s", "🏆"], ["z[ei]l", "⛵"], ["r[ei]s", "🧳"]] },
  auou: { keus: ["au", "ou"], uitleg: "Dit is een weetwoord: dat moet je onthouden.", l: [["k[ou]d", "🥶"], ["g[ou]d", "🥇"], ["z[ou]t", "🧂"], ["[au]to", "🚗"], ["p[au]w", "🦚"],
    ["bl[au]w", "🔵"], ["[ou]d", "👴"], ["vr[ou]w", "👩"], ["b[ou]t", "🔩"], ["f[ou]t", "❌"], ["tr[ou]wen", "💒"], ["p[au]ze", "⏸️"], ["b[ou]wen", "🏗️"]] },
  ngnk: { keus: ["ng", "nk"], uitleg: "", l: [["koni[ng]", "🤴"], ["ri[ng]", "💍"], ["ba[nk]", "🛋️"], ["sla[ng]", "🐍"], ["dri[nk]en", "🥤"], ["ba[ng]", "😨"],
    ["zi[ng]en", "🎤"], ["de[nk]en", "🤔"], ["jo[ng]en", "👦"], ["vi[ng]er", "☝️"], ["to[ng]", "👅"], ["spri[nk]haan", "🦗"]] },
  dt: { keus: ["d", "t"], uitleg: "", l: [["hon[d]", "🐶", "honden"], ["be[d]", "🛏️", "bedden"], ["hoe[d]", "🎩", "hoeden"], ["broo[d]", "🍞", "broden"], ["paar[d]", "🐴", "paarden"],
    ["han[d]", "✋", "handen"], ["kin[d]", "🧒", "kinderen"], ["baar[d]", "🧔", "baarden"], ["tan[d]", "🦷", "tanden"], ["bor[d]", "🍽️", "borden"],
    ["voe[t]", "🦶", "voeten"], ["boo[t]", "⛵", "boten"], ["her[t]", "🦌", "herten"], ["taar[t]", "🎂", "taarten"], ["plan[t]", "🌱", "planten"], ["ten[t]", "⛺", "tenten"], ["gei[t]", "🐐", "geiten"], ["ka[t]", "🐱", "katten"]] },
  gch: { keus: ["g", "ch"], uitleg: "", l: [["li[ch]t", "💡"], ["na[ch]t", "🌃"], ["la[ch]en", "😂"], ["vlie[g]tuig", "✈️", "vliegen"], ["ber[g]", "⛰️", "bergen"], ["oo[g]", "👁️", "ogen"],
    ["vla[g]", "🚩", "vlaggen"], ["vo[g]el", "🐦"], ["re[g]en", "🌧️"], ["vra[ch]tauto", "🚛"] ] },
};
const SOORTEN = Object.keys(SK);

function vraagSpel(niveau) {
  const soort = niveau === "mix" ? kies(SOORTEN) : niveau, [woord, e, lang] = kies(SK[soort].l);
  const m = woord.match(/^(.*)\[(.+)\](.*)$/);
  return { id: woord, soort, voor: m[1], stuk: m[2], na: m[3], heel: m[1] + m[2] + m[3], e, lang, keus: SK[soort].keus };
}
function skUitleg(v) {
  if (v.soort === "dt") return "Maak het woord langer: <b>" + v.lang + "</b>. Dan hoor je een " + v.stuk + ".";
  if (v.soort === "gch" && v.lang) return (v.lang.startsWith(v.voor + v.stuk + v.na) ? "Maak het woord langer: <b>" : "Denk aan <b>") + v.lang + "</b>. Dan hoor je de g.";
  if (v.soort === "gch") return "Dit is een weetwoord met " + v.stuk + ".";
  if (v.soort === "ngnk") return v.stuk === "nk" ? "Na de n hoor je een k: " + v.heel + "." : "Bij ng hoor je geen k: " + v.heel + ".";
  return SK[v.soort].uitleg;
}

function tekenSpel(v, veld) {
  veld.innerHTML = '<div class="skplaat">' + v.e + '</div><div class="skwoord" id="skwoord">' + esc(v.voor) + '<span class="skgat">?</span>' + esc(v.na) + "</div>"
    + '<div class="vraagtekst klein">Welke letters missen er? ' + E.spreekKnop(v.heel) + "</div>";
  veld.appendChild(keuzeKnoppen(v.keus.map((k) => ({ tekst: k, goed: k === v.stuk })),
    () => { $("skwoord").innerHTML = esc(v.voor) + '<span class="skgat ingevuld">' + v.stuk + "</span>" + esc(v.na); E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + v.heel + "</b>" + (skUitleg(v) ? "<small>" + skUitleg(v) + "</small>" : "")); },
    (o) => E.fout("Nee, het is niet " + esc(v.voor + o.tekst + v.na) + "." + (v.soort === "dt" || (v.soort === "gch" && v.lang) ? " Tip: maak het woord langer." : v.soort === "ngnk" ? " Zeg het woord langzaam: hoor je een k?" : "")),
    "twee"));
}

E.init({
  id: "spellingkiezer",
  papierOpdracht: "Welke letters missen er? Zet een kringetje om de goede letters en schrijf het hele woord op de lijn.",
  papierAantal: 12,
  papier: (v) => '<div class="psk"><span class="pplaat">' + v.e + '</span><span class="pskw">' + esc(v.voor) + '<span class="pskgat"></span>' + esc(v.na) + "</span>"
    + pKeuzes(v.keus, true) + '</div><div class="pklein">' + pLijn("150px") + "</div>",
  antwoord: (v) => "<b>" + v.heel + "</b>",
  niveaus: {
    eij: { naam: "ei of ij", klein: "groep 4", tekst: "Trein of trijn? IJs of eis? Weetwoorden: die moet je onthouden." },
    auou: { naam: "au of ou", klein: "groep 4", tekst: "Auto, koud, pauw, goud: ook weetwoorden." },
    ngnk: { naam: "ng of nk", klein: "groep 4", tekst: "Koning of konink? Bank of bang? Zeg het woord langzaam: hoor je een k?" },
    dt: { naam: "d of t", klein: "groep 4", tekst: "Hond of hont? Maak het woord langer: honden. Dan hoor je het." },
    gch: { naam: "g of ch", klein: "groep 4-5", tekst: "Licht, nacht, berg, vogel. Soms helpt langer maken: bergen." },
    mix: { naam: "Alles door elkaar", klein: "groep 4-5", tekst: "Alle lastige letters door elkaar." },
  },
  standaard: "eij",
  groepNaarNiveau: { "4": "eij", "5": "mix" },
  vraag: vraagSpel,
  teken: tekenSpel,
  onthoud: 15,
});
