/* Afronder: afronden op tientallen, honderdtallen en duizendtallen, met een getallenlijn. Precies in het midden: naar boven. */
const rndA = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nl = (n) => n >= 10000 ? n.toLocaleString("nl-NL") : String(n);   // zoals op school: 2468, maar 36.500
const STAP = { tien: [10, 100, 999, "tientallen"], honderd: [100, 1000, 9999, "honderdtallen"], duizend: [1000, 10000, 99999, "duizendtallen"] };
const rond = (n, s) => Math.floor(n / s + 0.5) * s;

function vraagAf(niveau) {
  const [s, min, max, naam] = STAP[niveau];
  let n;
  if (Math.random() < .2) n = rndA(min / s, max / s - 1) * s + s / 2;      // precies in het midden
  else do n = rndA(min, max); while (n % s === 0 || n % s === s / 2);
  const L = Math.floor(n / s) * s, U = L + s, ant = rond(n, s), o = new Set([L, U]);
  for (const x of [rond(n, s * 10), U + s, L - s]) if (o.size < 3 && x > 0 && !o.has(x)) o.add(x);   // afronden op de verkeerde plaats is de valkuil
  return { id: niveau + n, niveau, n, s, L, U, ant, naam, midden: n - L === s / 2, opties: [...o].sort((a, b) => a - b) };
}
function lijn(v, klaar) {
  const x = (w) => 40 + ((w - v.L) / v.s) * 520, t = [];
  for (let i = 0; i <= 10; i++) t.push('<path d="M' + x(v.L + (i * v.s) / 10) + " " + (i % 5 ? 92 : 84) + "v" + (i % 5 ? 16 : 32) + '" stroke="#1f2540" stroke-width="' + (i % 5 ? 2 : 3) + '"/>');
  const doel = klaar ? '<path d="M' + x(v.n) + " 60 Q " + (x(v.n) + x(v.ant)) / 2 + " 30 " + x(v.ant) + ' 74" fill="none" stroke="#22c55e" stroke-width="4" marker-end="url(#pijl)"/>' : "";
  return '<svg class="aflijn" viewBox="0 0 600 150"><defs><marker id="pijl" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#22c55e"/></marker></defs>'
    + '<path d="M30 100H570" stroke="#1f2540" stroke-width="3"/>' + t.join("")
    + '<text x="' + x(v.L) + '" y="140" class="afl' + (klaar && v.ant === v.L ? " aan" : "") + '">' + nl(v.L) + '</text><text x="' + x(v.U) + '" y="140" class="afl' + (klaar && v.ant === v.U ? " aan" : "") + '">' + nl(v.U) + "</text>"
    + '<text x="300" y="134" class="afm">' + nl(v.L + v.s / 2) + "</text>" + doel
    + '<path d="M' + x(v.n) + " 92 l-9 -16 h18z" + '" fill="#e11d48"/><text x="' + x(v.n) + '" y="64" class="afn">' + nl(v.n) + "</text></svg>";
}

function tekenAf(v, veld) {
  const vraag = "Rond " + nl(v.n) + " af op " + v.naam + ".";
  veld.innerHTML = '<div class="vraagtekst klein">Rond af op <b>' + v.naam + "</b>. " + E.spreekKnop(vraag) + '</div><div class="afgetal">' + nl(v.n) + ' ≈ <span class="edgat" id="afgat">?</span></div><div id="aflijn">' + lijn(v, false) + "</div>";
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: nl(o), goed: o === v.ant })),
    () => { $("afgat").textContent = nl(v.ant); $("afgat").classList.add("klaar"); $("aflijn").innerHTML = lijn(v, true);
      E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + nl(v.n) + " ≈ " + nl(v.ant) + "</b><small>" + (v.midden ? "Precies in het midden? Dan rond je naar boven af." : nl(v.n) + " ligt dichter bij " + nl(v.ant) + " dan bij " + nl(v.ant === v.L ? v.U : v.L) + ".") + "</small>"); },
    (o) => { const k = +o.tekst.replace(/\./g, "");
      E.fout(k !== v.L && k !== v.U ? "Let op: je rondt af op <b>" + v.naam + "</b>. Het getal ligt tussen " + nl(v.L) + " en " + nl(v.U) + "."
        : v.midden ? "Het getal ligt precies in het midden. Dan rond je <b>naar boven</b> af." : "Kijk naar het midden: " + nl(v.L + v.s / 2) + ". Ligt " + nl(v.n) + " daarvoor of daarna?"); },
    "getallen"));
}

E.init({
  id: "afronder",
  papierOpdracht: (n) => "Rond af op " + STAP[n][3] + ". Schrijf eerst op tussen welke getallen het ligt. Precies in het midden? Dan rond je naar boven af.",
  papierAantal: 14,
  papier: (v) => '<div class="paf"><b>' + nl(v.n) + '</b><span>ligt tussen ' + pLijn("56px") + " en " + pLijn("56px") + '</span><span>afgerond: ' + pLijn("70px") + "</span></div>",
  antwoord: (v) => nl(v.n) + ": tussen " + nl(v.L) + " en " + nl(v.U) + ", afgerond <b>" + nl(v.ant) + "</b>",
  niveaus: {
    tien: { naam: "Op tientallen", klein: "groep 5-6", tekst: "347 ≈ 350. Getallen tot 1000." },
    honderd: { naam: "Op honderdtallen", klein: "groep 6", tekst: "2468 ≈ 2500. Getallen tot 10.000." },
    duizend: { naam: "Op duizendtallen", klein: "groep 6-7", tekst: "36.500 ≈ 37.000. Getallen tot 100.000." },
  },
  standaard: "honderd",
  groepNaarNiveau: { "5": "tien", "6": "honderd", "7": "duizend" },
  vraag: vraagAf,
  teken: tekenAf,
  onthoud: 15,
});
