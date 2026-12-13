/* Schatmeester: kies de beste schatting. */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nl = (n) => n.toLocaleString("nl-NL", { maximumFractionDigits: 2 });
const rond1 = (n) => { const p = 10 ** Math.floor(Math.log10(n)); return Math.round(n / p) * p; };   // 1 cijfer dat telt: 389 → 400
const rondOp = (n, r) => Math.round(n / r) * r;

function vraagSchat(niveau) {
  for (let p = 0; p < 200; p++) {
    if (niveau === "plusmin") {
      const plus = Math.random() < .5;
      const a = rnd(2100, 8900), b = plus ? rnd(1100, 9800 - a + 1000) : rnd(1100, a - 1100);
      const T = plus ? a + b : a - b, e = rondOp(T, 1000);
      if (Math.abs(T - e) > 300 || e - 1000 <= 0) continue;   // geen twijfelgevallen
      const ra = rondOp(a, 100), rb = rondOp(b, 100), rs = plus ? ra + rb : ra - rb;
      return { id: a + (plus ? "+" : "-") + b, som: nl(a) + (plus ? " + " : " − ") + nl(b), T, goed: e, opties: [e - 1000, e, e + 1000],
        uitleg: "Rond af: " + nl(a) + " ≈ " + nl(ra) + " en " + nl(b) + " ≈ " + nl(rb) + ". " + nl(ra) + (plus ? " + " : " − ") + nl(rb) + " = " + nl(rs) + "." };
    }
    let a, b, T, som, ra, rb, rs;
    if (niveau === "keer") {
      a = rnd(12, 899); b = rnd(11, 89); T = a * b; som = nl(a) + " × " + nl(b);
      ra = rond1(a); rb = rond1(b); rs = ra * rb;
    } else if (niveau === "delen") {
      b = rnd(12, 89); const q = rnd(12, 480); a = b * q + rnd(0, b - 1); T = a / b; som = nl(a) + " : " + nl(b);
      ra = rond1(a); rb = rond1(b); rs = ra / rb;
    } else {
      a = rnd(11, 99) / 10; b = rnd(101, 999) / 10; if (Number.isInteger(a) || Number.isInteger(b)) continue; T = a * b; som = nl(a) + " × " + nl(b);
      ra = Math.round(a); rb = rond1(b); rs = ra * rb;
    }
    const s = rond1(T);
    // de schatting van het kind moet duidelijk het dichtst bij het goede antwoord liggen
    if (rs / s < .7 || rs / s > 1.45 || !Number.isInteger(rs)) continue;
    return { id: som, som, T, goed: s, opties: [s / 10, s, s * 10],
      uitleg: "Schat: " + nl(a) + " ≈ " + nl(ra) + " en " + nl(b) + " ≈ " + nl(rb) + ". " + nl(ra) + (niveau === "delen" ? " : " : " × ") + nl(rb) + " = " + nl(rs) + "." + (rs !== s ? " Van de drie keuzes ligt " + nl(s) + " daar het dichtst bij." : "") };
  }
  return vraagSchat(niveau);
}

function tekenSchat(v, veld) {
  veld.innerHTML = '<div class="vraagtekst klein">Je hoeft het niet precies uit te rekenen. Welke schatting is het best?</div>'
    + '<div class="schatsom">' + v.som + ' <span class="ong">≈</span> <span class="gat" id="schatVak">?</span></div>';
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: nl(o), goed: o === v.goed })),
    () => {
      $("schatVak").textContent = nl(v.goed); $("schatVak").classList.add("ingevuld");
      E.goed((E.spel.mis ? "Ja: " : "Goed geschat! ") + "ongeveer <b>" + nl(v.goed) + "</b>.<small>" + v.uitleg + " Precies is het " + nl(Math.round(v.T * 100) / 100) + ".</small>");
    },
    (o) => E.fout("Te " + (parseFloat(o.tekst.replace(/\./g, "").replace(",", ".")) > v.goed ? "groot" : "klein") + ". Rond de getallen af en reken het dan uit.<small>" + v.uitleg.split(".")[0] + ".</small>"),
    "schat"));
}

E.init({
  id: "schatmeester",
  papierOpdracht: "Reken niet precies, maar schat: rond af en reken. Omcirkel de beste schatting.",
  papierAantal: 12,
  papier: (v) => v.som + " ≈" + pKeuzes(v.opties.map(nl)),
  antwoord: (v) => v.som + " ≈ <b>" + nl(v.goed) + "</b>",
  niveaus: {
    plusmin: { naam: "Plus en min", klein: "groep 6-7", tekst: "4.879 + 3.112: ongeveer 7.000, 8.000 of 9.000?" },
    keer: { naam: "Keer", klein: "groep 7", tekst: "389 × 21: ongeveer 800, 8.000 of 80.000?" },
    delen: { naam: "Delen", klein: "groep 7-8", tekst: "4.812 : 23: ongeveer 20, 200 of 2.000?" },
    komma: { naam: "Met kommagetallen", klein: "groep 8", tekst: "3,9 × 19,8: ongeveer 8, 80 of 800?" },
  },
  standaard: "keer",
  groepNaarNiveau: { "6": "plusmin", "7": "keer", "8": "delen" },
  vraag: vraagSchat,
  teken: tekenSchat,
  onthoud: 15,
});
