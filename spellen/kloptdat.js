/* Klopt dat? Lees de zin en kijk naar het plaatje. Klopt het, of klopt het niet? */
const TEL = ["", "één", "twee", "drie", "vier", "vijf"];
const GEEN_EEN = ["melk", "vuur", "zeep"];   // "een melk" zeg je niet
const hoofdl = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const ander = (w, extra) => kies(W3.filter((x) => x.w !== w.w && x.e !== w.e && !GEEN_EEN.includes(x.w) && (!extra || extra(x))));
const watZie = (w, n) => (n === 1 ? "één " + w.w : TEL[n] + " " + w.mv);

function vraagKlopt(niveau) {
  const klopt = Math.random() < .5;
  if (niveau === "wat") {
    const a = kies(W3.filter((w) => !GEEN_EEN.includes(w.w))), b = klopt ? a : ander(a);
    return { id: "w" + a.w + klopt, klopt, zin: "Dit is een " + a.w + ".", toon: [[b, 1]], echt: "een " + b.w };
  }
  if (niveau === "hoeveel") {
    const a = kies(W3.filter((w) => w.mv)), n = 2 + Math.floor(Math.random() * 4);
    let b = a, m = n;
    if (!klopt) { if (Math.random() < .6) m = n + (n === 5 || (n > 2 && Math.random() < .5) ? -1 : 1); else b = ander(a, (x) => x.mv); }
    return { id: "h" + a.w + n + klopt, klopt, zin: "Ik zie " + TEL[n] + " " + a.mv + ".", toon: [[b, m]], echt: watZie(b, m) };
  }
  const a = kies(W3.filter((w) => !GEEN_EEN.includes(w.w))), b = ander(a);
  const toon = [[a, 1], [b, 1]];
  if (!klopt) toon[Math.random() < .5 ? 0 : 1] = [ander(a, (x) => x.w !== b.w), 1];
  return { id: "t" + a.w + b.w + klopt, klopt, zin: "Ik zie een " + a.w + " en een " + b.w + ".", toon, echt: "een " + toon[0][0].w + " en een " + toon[1][0].w };
}
const kloptPlaat = (v) => v.toon.map(([w, n]) => '<span class="kdgroep">' + w.e.repeat(n) + "</span>").join('<span class="kden">+</span>');

function tekenKlopt(v, veld) {
  veld.innerHTML = '<div class="kdzin">' + v.zin + " " + E.spreekKnop(v.zin) + '</div><div class="kdplaat">' + kloptPlaat(v) + "</div>";
  const uitleg = "Je ziet " + v.echt + ".";
  veld.appendChild(keuzeKnoppen([{ html: "👍 Klopt", tekst: "ja", goed: v.klopt }, { html: "👎 Klopt niet", tekst: "nee", goed: !v.klopt }],
    () => E.goed((E.spel.mis ? "Ja! " : "Goed gelezen! ") + (v.klopt ? "Het klopt." : "Het klopt niet.") + "<small>" + uitleg + "</small>"),
    () => E.fout(v.klopt ? "Lees de zin nog eens goed. Kijk dan naar het plaatje." : "Kijk nog eens goed naar het plaatje. Lees elk woord."),
    "twee kdkeuze"));
}

E.init({
  id: "kloptdat",
  papierOpdracht: "Lees de zin en kijk naar het plaatje. Klopt het? Zet een kringetje om <b>ja</b> of <b>nee</b>.",
  papierAantal: 10,
  papier: (v) => '<div class="pklopt"><div class="pkzin">' + v.zin + '</div><div class="pkrij"><span class="pkplaat">' + kloptPlaat(v) + '</span><span class="pkjn"><span class="pk">ja</span><span class="pk">nee</span></span></div></div>',
  antwoord: (v) => "<b>" + (v.klopt ? "ja" : "nee") + "</b> <small>(" + v.zin.replace(/\.$/, "") + "; je ziet " + v.echt + ")</small>",
  niveaus: {
    wat: { naam: "Wat is het?", klein: "groep 3", tekst: "Korte zinnen: Dit is een kip. Klopt het plaatje?" },
    hoeveel: { naam: "Hoeveel?", klein: "groep 3", tekst: "Ik zie drie vissen. Lees het getal én het woord, en tel." },
    twee: { naam: "Twee dingen", klein: "groep 3", tekst: "Ik zie een kip en een vis. Kloppen allebei de plaatjes?" },
  },
  standaard: "wat",
  groepNaarNiveau: { "3": "wat", "4": "twee" },
  vraag: vraagKlopt,
  teken: tekenKlopt,
  onthoud: 15,
});
