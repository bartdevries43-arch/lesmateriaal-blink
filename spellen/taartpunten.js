/* Taartpunten: eerste breuken. Welk deel is gekleurd, een deel van een aantal en welk stuk is groter. */
const rndT = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const br = (k, n) => '<span class="breuk"><span>' + k + "</span><span>" + n + "</span></span>";
const brTekst = (k, n) => k + "/" + n;
const KLEUR = ["#f59e0b", "#ec4899", "#22c55e", "#6366f1", "#ef4444"];
function taart(n, k, kleur, maat) {
  const r = 46, c = 50, stukken = [];
  if (n === 1) return '<svg class="taart" viewBox="0 0 100 100" style="width:' + (maat || "") + '"><circle cx="50" cy="50" r="46" fill="' + kleur + '" stroke="#5b3a1a" stroke-width="2.5"/></svg>';
  for (let i = 0; i < n; i++) {
    const a1 = (i / n) * 2 * Math.PI - Math.PI / 2, a2 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const p = (a) => (c + r * Math.cos(a)).toFixed(2) + " " + (c + r * Math.sin(a)).toFixed(2);
    stukken.push('<path d="M50 50 L' + p(a1) + " A46 46 0 " + (n === 1 ? 1 : 0) + " 1 " + p(a2) + 'Z" fill="' + (i < k ? kleur : "#fff8ec") + '" stroke="#5b3a1a" stroke-width="2.5" stroke-linejoin="round"/>');
  }
  return '<svg class="taart" viewBox="0 0 100 100"' + (maat ? ' style="width:' + maat + '"' : "") + ">" + stukken.join("") + "</svg>";
}
const GELIJK = [[1, 2, 2, 4], [1, 2, 3, 6], [1, 3, 2, 6], [1, 4, 2, 8], [1, 2, 4, 8], [1, 5, 2, 10]];
const NOEMERS = [2, 3, 4, 5, 6, 8, 10];

function vraagTaart(niveau) {
  if (niveau === "welk") {
    const n = kies(NOEMERS), k = n > 2 && Math.random() >= .55 ? rndT(2, n - 1) : 1;
    const goed = brTekst(k, n), o = new Set([goed]);
    for (const [a, b] of hussel([[n - k, n], [k, n - k], [k, n + 1], [k, n - 1], [k + 1, n], [n, k]])) if (o.size < 3 && a > 0 && b > 1 && a < b && brTekst(a, b) !== goed) o.add(brTekst(a, b));
    for (let b = n + 2; o.size < 3; b++) o.add(brTekst(k, b));
    return { id: "w" + goed, niveau, n, k, kleur: kies(KLEUR), ant: goed, opties: hussel([...o]) };
  }
  if (niveau === "vandeel") {
    const n = kies([2, 3, 4, 5]), m = rndT(2, n === 5 ? 4 : 6), k = n > 2 && Math.random() >= .6 ? kies([2, 3, 4].filter((x) => x < n && x !== n / 2)) : 1, tot = n * m, ant = k * m;
    const o = new Set([ant]);
    for (const x of hussel([m, tot - ant, ant + 1, ant - 1, tot / k, ant + m].filter((x) => Number.isInteger(x)))) if (o.size < 3 && x > 0 && x !== tot) o.add(x);
    return { id: "d" + k + "/" + n + "v" + tot, niveau, n, k, m, tot, ant, e: kies(["🍓", "🍬", "🍪", "🍒", "⚽", "🖍️"]), opties: [...o].sort((a, b) => a - b) };
  }
  // groter: twee taarten vergelijken (soms even groot)
  let a, b;
  const r = Math.random();
  if (r < .25) { const g = kies(GELIJK); [a, b] = hussel([[g[0], g[1]], [g[2], g[3]]]); }
  else if (r < .65) { const [x, y] = hussel(NOEMERS).slice(0, 2); a = [1, x]; b = [1, y]; }
  else { const n = kies([4, 5, 6, 8, 10]), [x, y] = hussel([...Array(n - 1)].map((_, i) => i + 1)).slice(0, 2); a = [x, n]; b = [y, n]; }
  const wa = a[0] / a[1], wb = b[0] / b[1], ant = Math.abs(wa - wb) < 1e-9 ? "even" : wa > wb ? "links" : "rechts";
  return { id: "g" + a + "|" + b, niveau, a, b, ant, kleur: kies(KLEUR) };
}

function tekenTaart(v, veld) {
  if (v.niveau === "welk") {
    veld.innerHTML = '<div class="vraagtekst klein">Welk deel van de taart is gekleurd? ' + E.spreekKnop("Welk deel van de taart is gekleurd?") + '</div><div class="tpbord">' + taart(v.n, v.k, v.kleur) + "</div>";
    veld.appendChild(keuzeKnoppen(v.opties.map((o) => { const [k, n] = o.split("/"); return { html: br(k, n), tekst: o, goed: o === v.ant }; }),
      () => E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + br(v.k, v.n) + "<small>De taart is in " + v.n + " gelijke stukken gesneden. Er " + (v.k === 1 ? "is 1 stuk" : "zijn " + v.k + " stukken") + " gekleurd.</small>"),
      (o) => { const [k, n] = o.tekst.split("/").map(Number);
        E.fout(n !== v.n ? "Tel eerst <b>alle stukken</b>: dat is het getal onder de streep." : k === v.n - v.k ? "Dat zijn de <b>witte</b> stukken. Tel de gekleurde stukken." : "Tel de gekleurde stukken nog eens."); },
      "breuken"));
    return;
  }
  if (v.niveau === "vandeel") {
    const vraag = "Hoeveel is " + v.k + "/" + v.n + " van " + v.tot + "?";
    veld.innerHTML = '<div class="tpsom">' + br(v.k, v.n) + ' van <b>' + v.tot + '</b> = <span class="edgat" id="tpgat">?</span></div><div class="tpgroepen" id="tpgroep"><div class="tpgr">' + v.e.repeat(v.tot) + "</div></div>";
    veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: String(o), goed: o === v.ant })),
      () => { $("tpgat").textContent = v.ant; $("tpgat").classList.add("klaar");
        $("tpgroep").innerHTML = [...Array(v.n)].map((_, i) => '<div class="tpgr' + (i < v.k ? " aan" : "") + '">' + v.e.repeat(v.m) + "</div>").join("");
        E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<small>Verdeel " + v.tot + " in " + v.n + " gelijke groepjes van " + v.m + "." + (v.k > 1 ? " " + v.k + " groepjes is " + v.k + " × " + v.m + " = " + v.ant + "." : "") + "</small>"); },
      (o) => E.fout(+o.tekst === v.m && v.k > 1 ? "Dat is " + br(1, v.n) + ". Je moet er " + v.k + " groepjes hebben!" : "Verdeel " + v.tot + " eerst in " + v.n + " gelijke groepjes. Hoeveel zitten er in één groepje?"),
      "getallen"));
    return;
  }
  veld.innerHTML = '<div class="vraagtekst klein">Welk stuk taart is groter? ' + E.spreekKnop("Welk stuk taart is groter?") + "</div>";
  const opt = [["links", '<span class="tpkeus">' + taart(v.a[1], v.a[0], v.kleur) + br(v.a[0], v.a[1]) + "</span>"], ["even", '<span class="tpeven">even groot</span>'], ["rechts", '<span class="tpkeus">' + taart(v.b[1], v.b[0], v.kleur) + br(v.b[0], v.b[1]) + "</span>"]];
  veld.appendChild(keuzeKnoppen(opt.map(([t, h]) => ({ tekst: t, html: h, goed: t === v.ant })),
    () => E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<small>" + (v.ant === "even" ? br(v.a[0], v.a[1]) + " is evenveel als " + br(v.b[0], v.b[1]) + "." : v.a[0] === 1 && v.b[0] === 1 ? "Hoe <b>meer</b> stukken, hoe <b>kleiner</b> elk stuk." : "Even grote stukken: meer stukken is meer taart.") + "</small>"),
    () => E.fout(v.a[0] === 1 && v.b[0] === 1 ? "Let op: als je een taart in <b>meer</b> stukken snijdt, wordt elk stuk <b>kleiner</b>." : "Kijk goed naar de gekleurde stukken. Welke taart heeft het meest gekleurd?"),
    "tpvergelijk"));
}

E.init({
  id: "taartpunten",
  papierOpdracht: (n) => n === "welk" ? "Welk deel is gekleurd? Schrijf de breuk op." : n === "vandeel" ? "Reken uit. Zet eerst kringetjes om gelijke groepjes." : "Kleur de stukken. Zet een kring om de grootste. Even groot? Zet er = tussen.",
  papierAantal: (n) => (n === "vandeel" ? 8 : 12),
  papierKolommen: (n) => (n === "welk" ? 3 : 2),
  papier: (v) => v.niveau === "welk" ? '<div class="ptp">' + taart(v.n, v.k, "#b8bdcf", "86px") + '<span class="pbreuk"><span></span><i></i><span></span></span></div>'
    : v.niveau === "vandeel" ? '<div class="ptp kolom"><div class="pmsom">' + br(v.k, v.n) + " van " + v.tot + " = " + pLijn("50px") + '</div><div class="ptpe">' + v.e.repeat(v.tot) + "</div></div>"
    : '<div class="ptp">' + taart(v.a[1], 0, "#fff", "74px") + br(v.a[0], v.a[1]) + '<span class="ptpvs"></span>' + taart(v.b[1], 0, "#fff", "74px") + br(v.b[0], v.b[1]) + "</div>",
  antwoord: (v) => v.niveau === "welk" ? "<b>" + v.k + "/" + v.n + "</b>" : v.niveau === "vandeel" ? v.k + "/" + v.n + " van " + v.tot + " = <b>" + v.ant + "</b>"
    : v.a[0] + "/" + v.a[1] + " en " + v.b[0] + "/" + v.b[1] + ": <b>" + (v.ant === "even" ? "even groot" : (v.ant === "links" ? v.a : v.b).join("/") + " is groter") + "</b>",
  niveaus: {
    welk: { naam: "Welk deel?", klein: "groep 5", tekst: "De taart is in gelijke stukken gesneden. Welk deel is gekleurd? 1/4, 3/8 ..." },
    vandeel: { naam: "Deel van een aantal", klein: "groep 5-6", tekst: "1/3 van 12 is 4: verdeel in 3 gelijke groepjes. En 2/3 van 12?" },
    groter: { naam: "Wat is groter?", klein: "groep 5-6", tekst: "1/3 of 1/5? Hoe meer stukken, hoe kleiner elk stuk. Soms zijn ze even groot." },
  },
  standaard: "welk",
  groepNaarNiveau: { "5": "welk", "6": "groter" },
  vraag: vraagTaart,
  teken: tekenTaart,
  onthoud: 15,
});
