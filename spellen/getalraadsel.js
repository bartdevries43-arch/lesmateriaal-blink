/* Wie ben ik? Een getalraadsel met aanwijzingen. Elke foute keuze klopt met alle aanwijzingen op één na. */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const cijfersom = (n) => String(n).split("").reduce((s, c) => s + +c, 0);
const rond = (n, r) => Math.floor(n / r + .5) * r;

const A = {
  meer: (x) => ({ t: "Ik ben meer dan " + x + ".", f: (n) => n > x, nee: (n) => n + " is niet meer dan " + x + "." }),
  minder: (x) => ({ t: "Ik ben minder dan " + x + ".", f: (n) => n < x, nee: (n) => n + " is niet minder dan " + x + "." }),
  even: () => ({ t: "Ik ben een even getal.", f: (n) => n % 2 === 0, nee: (n) => n + " is oneven." }),
  oneven: () => ({ t: "Ik ben een oneven getal.", f: (n) => n % 2 === 1, nee: (n) => n + " is even." }),
  tafel: (k) => ({ s: "tafel", t: "Ik zit in de tafel van " + k + ".", f: (n) => n % k === 0 && n / k >= 1 && n / k <= 10, f2: (n) => n % k === 0, nee: (n) => n + " zit niet in de tafel van " + k + "." }),
  deel: (k) => ({ t: "Je kunt mij precies delen door " + k + ".", f: (n) => n % k === 0, nee: (n) => n + " kun je niet precies delen door " + k + "." }),
  eind: (c) => ({ s: "eind", t: "Mijn laatste cijfer is een " + c + ".", f: (n) => n % 10 === c, nee: (n) => "Het laatste cijfer van " + n + " is een " + (n % 10) + "." }),
  begin: (c) => ({ s: "plek", t: "Mijn eerste cijfer is een " + c + ".", f: (n) => +String(n)[0] === c, nee: (n) => "Het eerste cijfer van " + n + " is een " + String(n)[0] + "." }),
  tien: (c) => ({ s: "plek", t: "Ik heb " + c + (c === 1 ? " tiental." : " tientallen."), f: (n) => n < 100 && Math.floor(n / 10) === c,
    nee: (n) => n + " heeft " + Math.floor(n / 10) + (Math.floor(n / 10) === 1 ? " tiental." : " tientallen.") }),
  som: (s) => ({ t: "Als je mijn cijfers optelt, krijg je " + s + ".", f: (n) => cijfersom(n) === s, nee: (n) => "De cijfers van " + n + " samen zijn " + cijfersom(n) + "." }),
  rond10: (r) => ({ t: "Afgerond op tientallen ben ik " + r + ".", f: (n) => rond(n, 10) === r, nee: (n) => n + " afgerond op tientallen is " + rond(n, 10) + "." }),
  rond100: (r) => ({ t: "Afgerond op honderdtallen ben ik " + r + ".", f: (n) => rond(n, 100) === r, nee: (n) => n + " afgerond op honderdtallen is " + rond(n, 100) + "." }),
  kwadraat: () => ({ t: "Ik ben een getal keer zichzelf.", f: (n) => Number.isInteger(Math.sqrt(n)), nee: (n) => n + " is geen getal keer zichzelf." }),
};

const BEREIK = { twintig: [1, 20], honderd: [1, 100], duizend: [100, 999] };
const MIN = { twintig: 2, honderd: 3, duizend: 3 }, MAX = { twintig: 3, honderd: 4, duizend: 4 };

function aanwijzingen(t, niveau) {
  const l = [];
  const w = niveau === "twintig" ? [2, 5] : niveau === "honderd" ? [3, 12] : [20, 150];
  const [lo, hi] = BEREIK[niveau];
  const x = t - rnd(w[0], w[1]), y = t + rnd(w[0], w[1]);
  if (x >= lo) l.push(A.meer(x));
  if (y <= hi + 1) l.push(A.minder(y));
  l.push(t % 2 ? A.oneven() : A.even());
  if (niveau === "twintig") {
    if (t >= 10) l.push(A.eind(t % 10));
    if (t >= 10 && t < 20) l.push(A.tien(1));
  } else if (niveau === "honderd") {
    [2, 3, 4, 5, 6, 7, 8, 9, 10].filter((k) => t % k === 0 && t / k <= 10).forEach((k) => l.push(A.tafel(k)));
    if (t >= 10 && t < 100) { l.push(A.tien(Math.floor(t / 10))); l.push(A.eind(t % 10)); l.push(A.som(cijfersom(t))); }
    if (t > 5) l.push(A.rond10(rond(t, 10)));
  } else {
    [3, 4, 5, 9, 10, 25].filter((k) => t % k === 0).forEach((k) => l.push(A.deel(k)));
    l.push(A.begin(+String(t)[0]), A.eind(t % 10), A.som(cijfersom(t)), A.rond100(rond(t, 100)));
    if (Number.isInteger(Math.sqrt(t))) l.push(A.kwadraat());
  }
  return l;
}

function vraagRaadsel(niveau) {
  const [lo, hi] = BEREIK[niveau];
  const alle = [...Array(hi - lo + 1)].map((_, i) => lo + i);
  for (let poging = 0; poging < 400; poging++) {
    const t = rnd(lo, hi);
    const kand = hussel(aanwijzingen(t, niveau));
    // aanwijzingen toevoegen tot alleen t nog overblijft
    let gekozen = [];
    for (const a of kand) { gekozen.push(a); if (alle.filter((n) => gekozen.every((g) => g.f(n))).length === 1) break; }
    if (alle.filter((n) => gekozen.every((g) => g.f(n))).length !== 1) continue;
    // overbodige aanwijzingen weer weghalen
    for (const a of [...gekozen]) { const z = gekozen.filter((g) => g !== a); if (z.length && alle.filter((n) => z.every((g) => g.f(n))).length === 1) gekozen = z; }
    if (gekozen.length < MIN[niveau] || gekozen.length > MAX[niveau]) continue;
    // nooit twee tafels, en het raadsel moet ook kloppen voor een kind dat denkt dat de tafel na 10 x doorgaat
    if (gekozen.filter((g) => g.s === "tafel").length > 1) continue;
    const ruim = (n) => gekozen.every((g) => (g.f2 || g.f)(n));
    if (alle.filter(ruim).length !== 1) continue;
    // "4 tientallen" en "laatste cijfer 7" samen verraadt het getal meteen
    if (niveau !== "twintig" && gekozen.some((g) => g.s === "plek") && gekozen.some((g) => g.s === "eind")) continue;
    // foute keuzes: kloppen met alle aanwijzingen op één na, liefst elk bij een andere aanwijzing
    const perA = gekozen.map((a) => hussel(alle.filter((n) => n !== t && !a.f(n) && !(a.f2 || a.f)(n) && gekozen.every((g) => g === a || g.f(n)))));
    const fout = [];
    for (let ronde = 0; fout.length < 3 && ronde < 5; ronde++) for (const lijst of hussel(perA)) { const n = lijst.find((x) => !fout.includes(x)); if (n !== undefined && fout.length < 3) fout.push(n); }
    if (fout.length < 3) continue;
    // volgorde: eerst meer/minder, dan de rest
    gekozen.sort((a, b) => (/^Ik ben (meer|minder)/.test(b.t) ? 1 : 0) - (/^Ik ben (meer|minder)/.test(a.t) ? 1 : 0));
    return { id: niveau + t, t, aanw: gekozen, keuzes: hussel([t, ...fout]) };
  }
  throw new Error("geen raadsel gevonden");
}

function tekenRaadsel(v, veld) {
  veld.innerHTML = '<div class="vraagtekst">Wie ben ik?</div><ol class="aanw" id="aanw">'
    + v.aanw.map((a) => "<li><span class=\"vink\"></span>" + esc(a.t) + "</li>").join("") + "</ol>";
  veld.appendChild(keuzeKnoppen(v.keuzes.map((k) => ({ tekst: String(k), goed: k === v.t })),
    () => {
      document.querySelectorAll("#aanw li").forEach((li, i) => setTimeout(() => li.classList.add("klopt"), i * 180));
      E.goed((E.spel.mis ? "Ja, ik ben " : "Geraden! Ik ben ") + "<b>" + v.t + "</b>.");
    },
    (o) => {
      const n = +o.tekst, mis = v.aanw.findIndex((a) => !a.f(n));
      const li = document.querySelectorAll("#aanw li")[mis];
      li.classList.remove("botst"); void li.offsetWidth; li.classList.add("botst");
      E.fout("Nee: " + v.aanw[mis].nee(n));
    }, "getallen"));
}

E.init({
  id: "getalraadsel",
  papierOpdracht: "Lees de aanwijzingen. Welk getal ben ik? Omcirkel het goede getal.",
  papierAantal: 8,
  papier: (v) => '<ul class="paanw">' + v.aanw.map((a) => "<li>" + a.t + "</li>").join("") + "</ul>" + pKeuzes(v.keuzes.map(String)),
  antwoord: (v) => String(v.t),
  niveaus: {
    twintig: { naam: "Tot 20", klein: "groep 3-4", tekst: "Meer dan, minder dan, even en oneven. Twee of drie aanwijzingen." },
    honderd: { naam: "Tot 100", klein: "groep 4-6", tekst: "Ook tientallen, tafels, afronden en de cijfers optellen." },
    duizend: { naam: "Tot 1000", klein: "groep 6-8", tekst: "Delen door, afronden op honderdtallen en getallen keer zichzelf." },
  },
  standaard: "honderd",
  groepNaarNiveau: { "3": "twintig", "4": "twintig", "5": "honderd", "6": "honderd", "7": "duizend", "8": "duizend" },
  vraag: vraagRaadsel,
  teken: tekenRaadsel,
  onthoud: 15,
});
