/* Snoepzakjes: wat betekent keer? 4 zakjes met 3 snoepjes is 4 × 3. */
const SNOEP = ["🍬", "🍭", "🍪", "🍓", "🍒", "🧁", "🍩"];
const rndS = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const zakjes = (g, s, snoep, klein) => '<div class="zakjes' + (klein ? " klein" : "") + '">' + [...Array(g)].map(() => '<span class="zak"><i></i><span>' + snoep.repeat(s) + "</span></span>").join("") + "</div>";

function vraagZak(niveau) {
  const snoep = kies(SNOEP);
  let g = rndS(2, 6), s = rndS(2, 6);
  if (niveau !== "uitkomst") while (g === s) s = rndS(2, 6);
  const ant = g * s;
  if (niveau === "som") return { id: "s" + g + "x" + s, niveau, g, s, snoep, ant, goed: g + " × " + s, opties: hussel([g + " × " + s, s + " × " + g, g + " + " + s]) };
  if (niveau === "uitkomst") {
    const o = new Set([ant]); for (const d of hussel([s, -s, 1, -1, 2])) if (o.size < 3 && ant + d > 0) o.add(ant + d);
    return { id: "u" + g + "x" + s, niveau, g, s, snoep, ant, opties: [...o].sort((a, b) => a - b) };
  }
  // andersom: bij de som het goede plaatje zoeken
  const fout3 = kies([[g, s + 1], [g, s - 1], [g + 1, s], [g - 1, s]].filter(([a, b]) => a >= 2 && b >= 2 && b <= 6 && a <= 6 && !(a === s && b === g)));
  return { id: "a" + g + "x" + s, niveau, g, s, snoep, ant, opties: hussel([[g, s], [s, g], fout3]) };
}

function tekenZak(v, veld) {
  const uitleg = v.g + " zakjes met " + v.s + " snoepjes: " + v.g + " × " + v.s + " = " + v.ant + ".";
  if (v.niveau === "andersom") {
    veld.innerHTML = '<div class="vraagtekst">Welk plaatje hoort bij <b>' + v.g + " × " + v.s + "</b>?</div>";
    veld.appendChild(keuzeKnoppen(v.opties.map(([a, b]) => ({ html: zakjes(a, b, v.snoep, true), tekst: a + "x" + b, goed: a === v.g && b === v.s })),
      () => E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<small>" + uitleg + "</small>"),
      (o) => { const [a, b] = o.tekst.split("x"); E.fout("Daar zie je " + a + " zakjes met " + b + ". Dat is " + a + " × " + b + "." + (+a === v.s ? " De eerste is het aantal zakjes!" : "")); },
      "zakkeuze"));
    return;
  }
  const vraag = v.niveau === "som" ? "Welke som hoort bij het plaatje?" : "Hoeveel snoepjes zijn het samen?";
  veld.innerHTML = '<div class="vraagtekst klein">' + vraag + " " + E.spreekKnop(vraag) + "</div>" + zakjes(v.g, v.s, v.snoep)
    + (v.niveau === "uitkomst" ? '<div class="zaksom">' + v.g + " × " + v.s + " = ?</div>" : "");
  const opties = v.niveau === "som" ? v.opties.map((o) => ({ tekst: o, goed: o === v.goed })) : v.opties.map((o) => ({ tekst: String(o), goed: o === v.ant }));
  veld.appendChild(keuzeKnoppen(opties,
    () => E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<small>" + uitleg + "</small>"),
    (o) => E.fout(v.niveau === "som" ? (o.tekst.includes("+") ? "Plus is niet goed: je telt niet " + v.g + " en " + v.s + " bij elkaar." : "Bijna! Eerst het aantal zakjes, dan hoeveel er in elk zakje zitten.") : "Tel per zakje: " + [...Array(v.g)].map((_, i) => (i + 1) * v.s).join(", ") + " ..."),
    v.niveau === "som" ? "zaksommen" : "getallen"));
}

E.init({
  id: "snoepzakjes",
  papierOpdracht: (n) => (n === "andersom" ? "Teken de zakjes met snoepjes die bij de som horen. Reken de som uit." : "Kijk naar de zakjes. Schrijf de keersom en het antwoord op. Eerst het aantal zakjes!"),
  papierAantal: 8,
  papier: (v) => v.niveau === "andersom"
    ? '<div class="pzak"><div class="pzaksom">' + v.g + " × " + v.s + " = " + pLijn("50px") + '</div><div class="ptekenvak"></div></div>'
    : '<div class="pzak">' + zakjes(v.g, v.s, v.snoep, true) + '<div class="pzaksom">' + pLijn("34px") + " × " + pLijn("34px") + " = " + pLijn("46px") + "</div></div>",
  antwoord: (v) => v.g + " × " + v.s + " = <b>" + v.ant + "</b>",
  niveaus: {
    som: { naam: "Welke som?", klein: "groep 4", tekst: "4 zakjes met 3 snoepjes: is dat 4 × 3, 3 × 4 of 4 + 3?" },
    uitkomst: { naam: "Hoeveel samen?", klein: "groep 4", tekst: "Hoeveel snoepjes zijn het in totaal? Tel slim: 3, 6, 9, 12." },
    andersom: { naam: "Andersom", klein: "groep 4-5", tekst: "Je ziet de som. Welk plaatje hoort erbij?" },
  },
  standaard: "som",
  groepNaarNiveau: { "4": "som", "5": "andersom" },
  vraag: vraagZak,
  teken: tekenZak,
  onthoud: 10,
});
