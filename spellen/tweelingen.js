/* Tweelingen: breuk, kommagetal, procent en plaatje met dezelfde waarde. */
const ggd = (a, b) => (b ? ggd(b, a % b) : a);
// rekenen in duizendsten, zodat er geen afrondingsfouten ontstaan
const duiz = (a, b) => (1000 * a) / b;
const komma = (d) => { const s = (d / 1000).toFixed(3).replace(/0+$/, "").replace(/\.$/, ""); return s.replace(".", ","); };
const procent = (d) => { const p = d / 10; return (Number.isInteger(p) ? String(p) : p.toFixed(1)).replace(".", ",") + "%"; };

const BREUKEN = {
  basis: [[1, 2], [1, 4], [3, 4], [1, 10], [3, 10], [7, 10], [9, 10], [1, 5], [2, 5], [3, 5], [4, 5], [1, 100], [2, 4], [5, 10]],
  lastig: [[1, 8], [3, 8], [5, 8], [7, 8], [1, 20], [3, 20], [7, 20], [9, 20], [1, 25], [4, 25], [9, 25], [3, 50], [6, 8], [4, 10], [6, 20], [11, 20], [3, 2], [5, 4]],
};
// komma en procent: de valkuil 0,07 / 7% / 70%
const KOMMAS = [70, 700, 50, 500, 250, 30, 300, 450, 1250, 1500, 750, 80, 800, 125, 600, 60, 90, 900, 10, 100, 2000, 350, 40, 1050];

function breukHtml(a, b) { return '<span class="breuk"><span>' + a + "</span><span>" + b + "</span></span>"; }
function strookHtml(a, b) {
  return '<div class="strook">' + [...Array(b)].map((_, i) => '<span class="' + (i < a ? "vol" : "") + '"></span>').join("") + "</div>";
}
function toon(vorm, w) {
  if (vorm === "breuk") return { html: breukHtml(w.a, w.b), tekst: w.a + "/" + w.b };
  if (vorm === "komma") return { html: komma(w.d), tekst: komma(w.d) };
  if (vorm === "procent") return { html: procent(w.d), tekst: procent(w.d) };
  return { html: strookHtml(w.a, w.b), tekst: w.a + " van de " + w.b + " stukken" };
}
// een waarde zoals een kind hem per ongeluk zou lezen
function foutWaarden(w) {
  const { a, b, d } = w, l = [];
  if (b < 10) l.push(duiz(b, 10));                  // 1/4 → 0,4
  if (a < 10 && b < 10) l.push(duiz(10 * a + b, 100)); // 3/5 → 0,35 of 35%
  l.push(d * 10, d / 10, 1000 - d, d + 50, d - 50, d * 100, d / 100, d + 100);
  if (a < b) l.push(duiz(a, b + 1), duiz(a + 1, b));
  return l.filter((x) => x > 0 && x !== d && Number.isInteger(x) && x <= 10000);
}
function foutBreuken(w) {
  const { a, b, d } = w, l = [[b - a, b], [a, b + 1], [a + 1, b], [1, Math.round(d / 10) || 2], [a, b * 10], [Math.round(d / 10), 10]];
  const s = String(komma(d)).replace("0,", "").replace(",", "");
  if (s.length <= 2 && +s > 1) l.push([1, +s]);       // 0,4 → 1/4
  return l.filter(([x, y]) => x > 0 && y > 1 && x !== y && duiz(x, y) !== d);
}

function vraagTweeling(niveau) {
  let w, van, naar;
  if (niveau === "komma") {
    const d = kies(KOMMAS);
    w = { d, a: null, b: null };
    [van, naar] = kies([["komma", "procent"], ["procent", "komma"]]);
  } else {
    const [a, b] = kies(BREUKEN[niveau]);
    w = { a, b, d: duiz(a, b) };
    const paren = niveau === "basis"
      ? [["plaatje", "breuk"], ["breuk", "komma"], ["komma", "breuk"], ["breuk", "procent"], ["procent", "breuk"], ["plaatje", "procent"]]
      : [["breuk", "komma"], ["komma", "breuk"], ["breuk", "procent"], ["procent", "breuk"], ["komma", "procent"], ["procent", "komma"]];
    [van, naar] = kies(paren.filter(([x]) => x !== "plaatje" || b <= 12));
  }
  // keuzes maken in de vorm "naar"
  const goed = naar === "breuk" ? vereenvoudigd(w) : w;
  const opties = new Map([[toon(naar, goed).tekst, { ...toon(naar, goed), goed: true }]]);
  const kand = naar === "breuk" ? hussel(foutBreuken(w)).map(([a, b]) => ({ a, b, d: duiz(a, b) })) : hussel(foutWaarden(w)).map((d) => ({ d }));
  for (const k of kand) { if (opties.size >= 4) break; const t = toon(naar, k); if (!opties.has(t.tekst) && k.d !== w.d) opties.set(t.tekst, { ...t, goed: false }); }
  return { id: van + w.d + naar, w, van, naar, vraag: toon(van, w), opties: hussel([...opties.values()]), goedTekst: toon(naar, goed).tekst };
}
function vereenvoudigd(w) { const g = ggd(w.a, w.b); return { a: w.a / g, b: w.b / g, d: w.d }; }

const NAAM = { breuk: "breuk", komma: "kommagetal", procent: "procent", plaatje: "plaatje" };
function tekenTweeling(v, veld) {
  veld.innerHTML = '<div class="vraagtekst klein">Zoek de tweeling: welk' + (v.naar === "breuk" ? "e breuk" : v.naar === "procent" ? " percentage" : " kommagetal") + " is precies evenveel?</div>"
    + '<div class="tweelingrij"><div class="kaartje groot vorm-' + v.van + '">' + v.vraag.html + '</div><div class="isteken">=</div><div class="kaartje groot leeg" id="tweeling">?</div></div>';
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ html: o.html, goed: o.goed })),
    () => {
      $("tweeling").innerHTML = v.opties.find((o) => o.goed).html; $("tweeling").classList.remove("leeg"); $("tweeling").classList.add("vol");
      const w = v.w;
      const alle = w.a ? [breukHtml(vereenvoudigd(w).a, vereenvoudigd(w).b), komma(w.d), procent(w.d)] : [komma(w.d), procent(w.d)];
      E.goed((E.spel.mis ? "Ja, " : "Tweeling gevonden! ") + "<small>" + (w.a && (w.a !== vereenvoudigd(w).a) ? w.a + "/" + w.b + " = " : "") + alle.join(" = ")
        + (w.a ? "" : ". Procent betekent: van de honderd. " + procent(w.d) + " = " + komma(w.d) + ".") + "</small>");
    },
    () => E.fout(v.naar === "breuk" || v.van === "breuk" ? "Nog niet. Tip: reken de breuk om naar honderdsten. Hoeveel is het van de 100?" : "Nog niet. Tip: procent betekent \"van de honderd\". 1% = 0,01."),
    "tweeling"));
}

E.init({
  id: "tweelingen",
  papierOpdracht: "Omcirkel de tweeling: de keuze die precies even groot is.",
  papierAantal: 10,
  papier: (v) => '<div class="ptwee"><span class="pvorm">' + v.vraag.html + "</span> =</div>" + pKeuzes(v.opties.map((o) => o.html)),
  antwoord: (v) => v.vraag.tekst + " = <b>" + v.goedTekst + "</b>",
  niveaus: {
    basis: { naam: "Bekende breuken", klein: "groep 6-7", tekst: "½, ¼, ¾, vijfden en tienden, met stroken. ¼ = 0,25 = 25%." },
    komma: { naam: "Komma en procent", klein: "groep 7", tekst: "0,07 is 7% en geen 70%. En 1,25 is 125%." },
    lastig: { naam: "Lastige breuken", klein: "groep 8", tekst: "Achtsten, twintigsten en vijfentwintigsten: 3/8 = 0,375 en 9/25 = 36%." },
  },
  standaard: "basis",
  groepNaarNiveau: { "6": "basis", "7": "komma", "8": "lastig" },
  vraag: vraagTweeling,
  teken: tekenTweeling,
  onthoud: 12,
});
