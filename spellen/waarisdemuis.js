/* Waar is de muis? Ruimtelijke begrippen: op, onder, naast, in, voor, achter, tussen. */
const ZIN = {
  tafel: { op: "op de tafel", onder: "onder de tafel", naast: "naast de tafel" },
  doos: { in: "in de doos", naast: "naast de doos", voor: "voor de doos", achter: "achter de doos" },
  dozen: { tussen: "tussen de dozen", naast: "naast de dozen", op: "op een doos" },
};
const NIVEAU_OBJ = { tafel: ["tafel"], doos: ["doos"], alles: ["tafel", "doos", "dozen"] };
const LIJN = "#6b4a2b", EMOJI = "font-family=\"Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\"";
const muis = (x, y, s) => '<text x="' + x + '" y="' + y + '" font-size="' + s + '" ' + EMOJI + ">🐭</text>";
const doosVoor = '<rect x="52" y="62" width="56" height="46" rx="2" fill="#e0a96d" stroke="' + LIJN + '" stroke-width="2"/><path d="M60 76h40" stroke="#c48a4f" stroke-width="2"/>';
const doosAchter = '<path d="M52 56 38 44 52 40 62 56z M108 56 122 44 108 40 98 56z" fill="#d4955a" stroke="' + LIJN + '" stroke-width="2" stroke-linejoin="round"/>'
  + '<rect x="52" y="54" width="56" height="9" fill="#7a4f2a" stroke="' + LIJN + '" stroke-width="2"/>';
const dichteDoos = (x) => '<rect x="' + x + '" y="70" width="38" height="38" rx="2" fill="#e0a96d" stroke="' + LIJN + '" stroke-width="2"/><path d="M' + x + ' 79h38" stroke="' + LIJN + '" stroke-width="1.6"/>';

function scene(obj, pos, kant) {
  const s = kant ? 1 : -1;   // links of rechts, voor naast en achter
  let h = '<path d="M4 108h152" stroke="#c9bfae" stroke-width="2.5" stroke-linecap="round"/>';
  if (obj === "tafel") {
    h += '<rect x="46" y="66" width="7" height="42" fill="#c98a58" stroke="' + LIJN + '" stroke-width="2"/><rect x="107" y="66" width="7" height="42" fill="#c98a58" stroke="' + LIJN + '" stroke-width="2"/>'
      + '<rect x="38" y="57" width="84" height="10" rx="2" fill="#c98a58" stroke="' + LIJN + '" stroke-width="2"/>';
    h += pos === "op" ? muis(80, 44, 26) : pos === "onder" ? muis(80, 94, 24) : muis(80 + s * 58, 94, 26);
  } else if (obj === "doos") {
    if (pos === "achter") h += muis(80 + s * 31, 88, 26) + doosAchter + doosVoor;
    else if (pos === "in") h += doosAchter + muis(80, 59, 26) + doosVoor;
    else if (pos === "voor") h += doosAchter + doosVoor + muis(80, 103, 34);
    else h += doosAchter + doosVoor + muis(80 + s * 58, 94, 26);
  } else {
    h += dichteDoos(24) + dichteDoos(98);
    h += pos === "tussen" ? muis(80, 95, 22) : pos === "op" ? muis(kant ? 117 : 43, 59, 22) : muis(80 + s * 68, 95, 22);
  }
  return '<svg class="muisscene" viewBox="0 28 160 92" role="img" aria-label="de muis ' + ZIN[obj][pos] + '">' + h + "</svg>";
}

function vraagMuis(niveau) {
  const obj = kies(NIVEAU_OBJ[niveau]), posities = Object.keys(ZIN[obj]);
  const doel = kies(posities), rest = hussel(posities.filter((p) => p !== doel)).slice(0, 2);
  const opties = hussel([doel, ...rest]).map((p) => ({ pos: p, kant: Math.random() < .5 }));
  return { id: obj + doel, obj, doel, opties };
}
const zinVet = (v) => { const z = ZIN[v.obj][v.doel], w = z.split(" "); return "<b>" + w[0] + "</b> " + w.slice(1).join(" "); };

function tekenMuis(v, veld) {
  const gesproken = "Tik op de muis die " + ZIN[v.obj][v.doel] + " zit.";
  veld.innerHTML = '<div class="vraagtekst">De muis zit ' + zinVet(v) + ". " + E.spreekKnop(gesproken) + "</div>";
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ html: scene(v.obj, o.pos, o.kant), tekst: o.pos, goed: o.pos === v.doel })),
    () => { E.goed((E.spel.mis ? "Ja, daar zit hij! " : "Goed zo! ") + "De muis zit " + zinVet(v) + "."); E.spreek("De muis zit " + ZIN[v.obj][v.doel]); },
    (o) => E.fout("Hier zit de muis <b>" + ZIN[v.obj][o.tekst] + "</b>. Zoek de muis die " + zinVet(v) + " zit."),
    "scenes"));
}

E.init({
  id: "waarisdemuis",
  papierOpdracht: "Lees de zin voor. Zet een kringetje om het plaatje dat bij de zin past.",
  papierAantal: 5, papierKolommen: 1,
  // dezelfde zin mag terugkomen, maar dan met de plaatjes in een andere volgorde
  papierSleutel: (v) => v.id + v.opties.map((o) => o.pos).join(),
  papier: (v) => '<div class="pmuis"><div class="pzin">De muis zit ' + zinVet(v) + '.</div><div class="pscenes">' + v.opties.map((o) => "<span>" + scene(v.obj, o.pos, o.kant) + "</span>").join("") + "</div></div>",
  antwoord: (v) => "De muis zit " + zinVet(v) + ": <b>het " + (v.opties.findIndex((o) => o.pos === v.doel) + 1) + "e plaatje</b>",
  niveaus: {
    tafel: { naam: "Op, onder, naast", klein: "groep 1", tekst: "Een tafel en een muis: zit hij op de tafel, onder de tafel of ernaast?" },
    doos: { naam: "In, voor, achter", klein: "groep 1-2", tekst: "Een doos en een muis: in de doos, voor de doos, achter de doos of ernaast." },
    alles: { naam: "Alles door elkaar", klein: "groep 2", tekst: "Alle woorden door elkaar, en ook tussen: de muis tussen twee dozen." },
  },
  standaard: "tafel",
  groepNaarNiveau: { "12": "tafel", "3": "alles" },
  vraag: vraagMuis,
  teken: tekenMuis,
  onthoud: 4,
});
