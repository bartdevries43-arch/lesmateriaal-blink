/* Woordgaatjes: welke klank mist er in het woord? Vooral de klinker in het midden: kip of kap, maan of man. */
const KORT5 = ["a", "e", "i", "o", "u"], LANG4 = ["aa", "ee", "oo", "uu"], TWEE5 = ["ie", "oe", "ui", "ei", "eu"];
const PARTNER = { aa: "a", ee: "e", oo: "o", uu: "u", a: "aa", e: "ee", o: "oo", u: "uu" };
const GAT_NIVEAU = {
  kort: (x) => KORT5.includes(x),
  lang: (x) => LANG4.includes(x),
  kortlang: (x) => x in PARTNER && x !== "i",
  twee: (x) => TWEE5.includes(x),
};

function vraagGat(niveau) {
  const kandidaten = [];
  W3.filter((w) => w.k.length > 1).forEach((w) => w.k.forEach((x, i) => { if (GAT_NIVEAU[niveau](x)) kandidaten.push([w, i]); }));
  const [w, i] = kies(kandidaten), x = w.k[i];
  let anderen;
  if (niveau === "kort") anderen = hussel(KORT5.filter((y) => y !== x)).slice(0, 2);
  else if (niveau === "lang") anderen = hussel(LANG4.filter((y) => y !== x)).slice(0, 2);
  else if (niveau === "kortlang") anderen = [PARTNER[x], kies((x.length === 2 ? LANG4 : KORT5).filter((y) => y !== x))];
  else anderen = hussel(TWEE5.filter((y) => y !== x)).slice(0, 2);
  return { id: w.w + i, w, i, x, opties: hussel([x, ...anderen]) };
}
const gatWoord = (v, vul) => v.w.k.map((k, j) => (j === v.i ? '<span class="gat' + (vul ? " ingevuld" : "") + '">' + (vul ? k : "") + "</span>" : "<span>" + k + "</span>")).join("");

function tekenGat(v, veld) {
  veld.innerHTML = '<div class="wgplaatje">' + v.w.e + '</div><div class="wgwoord" id="wgwoord">' + gatWoord(v, false) + "</div>"
    + '<div class="vraagtekst klein">Welke klank mist er? ' + E.spreekKnop(v.w.w) + "</div>";
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: o, goed: o === v.x })),
    () => { $("wgwoord").innerHTML = gatWoord(v, true); E.goed((E.spel.mis ? "Ja! " : "Goed gehoord! ") + "<b>" + v.w.w + "</b> <small>" + v.w.k.join(" - ") + "</small>"); E.spreek(v.w.w); },
    (o) => { const w = v.w.k.map((k, j) => (j === v.i ? o.tekst : k)).join(""); E.fout("Dan staat er <b>" + esc(w) + "</b>. Zeg het woord bij het plaatje heel langzaam. Wat hoor je in het midden?"); },
    "letters wgkeuze"));
}

E.init({
  id: "woordgaatjes",
  papierOpdracht: "Zeg het woord bij het plaatje. Welke klank mist er? Zet een kringetje om de goede klank en schrijf hem in het hokje.",
  papierAantal: 10,
  papier: (v) => '<div class="pgat"><span class="pgatplaat">' + v.w.e + '</span><span class="pgatwoord">' + v.w.k.map((k, j) => (j === v.i ? '<span class="leeg"></span>' : "<span>" + k + "</span>")).join("") + "</span>"
    + '<span class="pgatkeus">' + v.opties.map((o) => '<span class="pk">' + o + "</span>").join("") + "</span></div>",
  antwoord: (v) => v.w.e + " " + v.w.k.map((k, j) => (j === v.i ? "<b>" + k + "</b>" : k)).join(""),
  niveaus: {
    kort: { naam: "a e i o u", klein: "groep 3", tekst: "De korte klank mist: k_p, b_s, p_n. Is het a, e, i, o of u?" },
    lang: { naam: "aa ee oo uu", klein: "groep 3", tekst: "De lange klank mist: m__n, b__m, p__r." },
    kortlang: { naam: "Kort of lang?", klein: "groep 3", tekst: "Hoor je a of aa? o of oo? Kat of kaat, maan of man." },
    twee: { naam: "ie oe ui ei eu", klein: "groep 3", tekst: "De klanken van twee letters: m__s, b__k, g__t, n__s." },
  },
  standaard: "kort",
  groepNaarNiveau: { "3": "kort", "4": "twee" },
  vraag: vraagGat,
  teken: tekenGat,
  onthoud: 15,
});
