/* Eerlijk delen: deelsommen met plaatjes, met de keersom als hulp en met rest. */
const LEKKER = [["🍪", "koekjes"], ["🍓", "aardbeien"], ["🧁", "cupcakes"], ["🍬", "snoepjes"], ["🍒", "kersen"], ["🥕", "worteltjes"], ["🍩", "donuts"]];
const rndD = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const stapel = (n, e, kl) => '<div class="edstapel' + (kl ? " " + kl : "") + '">' + e.repeat(n) + "</div>";
const borden = (d, per, e, klein) => '<div class="edborden' + (klein ? " klein" : "") + '">' + [...Array(d)].map(() => '<span class="edbord">' + e.repeat(per) + "</span>").join("") + "</div>";

function vraagDelen(niveau) {
  const [e, naam] = kies(LEKKER);
  if (niveau === "verdelen") {
    const d = rndD(2, 5), q = rndD(2, 6), n = d * q;
    return { id: "v" + n + ":" + d, niveau, e, naam, d, q, n, r: 0, ant: String(q), opties: getalOpties(q, [q - 1, q + 1, d]) };
  }
  if (niveau === "deelsom") {
    const d = rndD(2, 10), q = rndD(2, 10), n = d * q;
    return { id: "s" + n + ":" + d, niveau, d, q, n, r: 0, ant: String(q), opties: getalOpties(q, [q - 1, q + 1, d, n - d].filter((x) => x !== n)) };
  }
  const d = rndD(2, 5), q = rndD(2, 5), r = rndD(1, d - 1), n = d * q + r;
  const goed = q + " rest " + r, fout = new Set();
  if (q > 1) fout.add((q - 1) + " rest " + (r + d));          // niet eerlijk genoeg verdeeld
  fout.add(q + 1 + " rest " + 0);                                 // te veel uitgedeeld
  fout.add(r + 1 < d ? q + " rest " + (r + 1) : (q - 1) + " rest " + (r + d - 1));
  fout.delete(goed);
  return { id: "r" + n + ":" + d, niveau, e, naam, d, q, n, r, ant: goed, opties: hussel([goed, ...[...fout].slice(0, 2)]) };
}
function getalOpties(goed, kandidaten) {
  const o = new Set([goed]);
  for (const k of hussel(kandidaten)) if (o.size < 3 && k > 0) o.add(k);
  for (let k = goed + 2; o.size < 3; k++) o.add(k);
  return [...o].sort((a, b) => a - b).map(String);
}
const somTekst = (v) => v.n + " : " + v.d + " = " + v.q + (v.r ? " rest " + v.r : "");

function tekenDelen(v, veld) {
  if (v.niveau === "deelsom") {
    veld.innerHTML = '<div class="edsom">' + v.n + " : " + v.d + ' = <span class="edgat" id="edgat">?</span></div><div class="edhulp">Denk aan de tafel van ' + v.d + ": ? × " + v.d + " = " + v.n + "</div>";
  } else {
    const vraag = v.niveau === "rest" ? "Verdeel " + v.n + " " + v.naam + " eerlijk over " + v.d + " borden. Hoeveel krijgt elk bord, en hoeveel blijven er over?"
      : "Verdeel " + v.n + " " + v.naam + " eerlijk over " + v.d + " borden. Hoeveel komen er op elk bord?";
    veld.innerHTML = '<div class="vraagtekst klein">' + vraag + " " + E.spreekKnop(vraag) + '</div><div class="edtafel" id="edtafel">' + stapel(v.n, v.e) + borden(v.d, 0, v.e) + "</div>"
      + '<div class="edsom klein">' + v.n + " : " + v.d + ' = <span class="edgat" id="edgat">?</span></div>';
  }
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: o, goed: o === v.ant })),
    () => {
      $("edgat").textContent = v.ant; $("edgat").classList.add("klaar");
      if ($("edtafel")) $("edtafel").innerHTML = (v.r ? stapel(v.r, v.e, "over") : "") + borden(v.d, v.q, v.e);
      E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + somTekst(v) + "</b><small>" + (v.niveau === "deelsom" ? "Want " + v.q + " × " + v.d + " = " + v.n + "." : "Elk bord krijgt " + v.q + (v.r ? ", en er blijven er " + v.r + " over." : ".") + " Controle: " + v.q + " × " + v.d + (v.r ? " + " + v.r : "") + " = " + v.n + ".") + "</small>");
    },
    (o) => {
      const [a, , b] = o.tekst.split(" "), q = +a, r = +(b || 0);
      if (v.niveau === "rest") E.fout(r >= v.d ? "Er blijven er dan " + r + " over. Daarmee kun je nog een rondje uitdelen!" : q * v.d + r > v.n ? q + " × " + v.d + " = " + q * v.d + ". Dat zijn er te veel!" : "Tel nog eens: " + q + " × " + v.d + " + " + r + " = " + (q * v.d + r) + ", niet " + v.n + ".");
      else E.fout(q + " × " + v.d + " = " + q * v.d + (q * v.d > v.n ? ". Dat is te veel." : ". Dat is te weinig.") + " Probeer nog eens.");
    }, "getallen" + (v.niveau === "rest" ? " rest" : "")));
}

E.init({
  id: "eerlijkdelen",
  papierOpdracht: (n) => n === "deelsom" ? "Reken de deelsommen uit. De keersom helpt je." : n === "rest" ? "Verdeel eerlijk. Teken in elk bord evenveel. Hoeveel blijft er over?" : "Verdeel eerlijk. Teken in elk bord evenveel en maak de som af.",
  papierAantal: (n) => (n === "deelsom" ? 16 : 6),
  papierKolommen: (n) => (n === "deelsom" ? 2 : 2),
  papier: (v) => v.niveau === "deelsom"
    ? '<div class="pedsom">' + v.n + " : " + v.d + " = " + pLijn("44px") + '<span class="pedhulp">want ' + pLijn("30px") + " × " + v.d + " = " + v.n + "</span></div>"
    : '<div class="ped">' + stapel(v.n, v.e) + '<div class="pedborden">' + '<span class="pedbord"></span>'.repeat(v.d) + '</div><div class="pedsom">' + v.n + " : " + v.d + " = " + pLijn("40px") + (v.niveau === "rest" ? " rest " + pLijn("34px") : "") + "</div></div>",
  antwoord: (v) => v.n + " : " + v.d + " = <b>" + v.q + (v.r ? " rest " + v.r : "") + "</b>",
  niveaus: {
    verdelen: { naam: "Verdelen", klein: "groep 5", tekst: "Verdeel de koekjes eerlijk over de borden. Hoeveel krijgt elk bord?" },
    deelsom: { naam: "Deelsommen", klein: "groep 5", tekst: "Deelsommen met de tafels tot 10. De keersom helpt: 4 × 6 = 24, dus 24 : 6 = 4." },
    rest: { naam: "Met rest", klein: "groep 5-6", tekst: "Soms blijft er iets over: 14 : 3 = 4 rest 2." },
  },
  standaard: "verdelen",
  groepNaarNiveau: { "4": "verdelen", "5": "deelsom", "6": "rest" },
  vraag: vraagDelen,
  teken: tekenDelen,
  onthoud: 15,
});
