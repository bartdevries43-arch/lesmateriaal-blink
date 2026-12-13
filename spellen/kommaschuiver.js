/* Kommaschuiver: keer en gedeeld door 10, 100 en 1000. Getallen als cijfers + plaats van de komma, zodat er nooit afrondingsfouten zijn. */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
// getal = m / 10^d
function fmt(m, d) {
  if (d <= 0) return String(m) + "0".repeat(-d);
  let s = String(m).padStart(d + 1, "0");
  s = s.slice(0, s.length - d) + "," + s.slice(s.length - d);
  return s.replace(/,?0+$/, (x) => (x.startsWith(",") ? "" : "")) || "0";
}
function normaal(m, d) { while (d > 0 && m % 10 === 0) { m /= 10; d--; } return [m, d]; }
const MACHT = { 1: "10", 2: "100", 3: "1000" };

function vraagKomma(niveau) {
  for (let p = 0; p < 100; p++) {
    let m = rnd(11, 9999); if (m % 10 === 0) m += rnd(1, 9);
    const d = rnd(0, 3), k = rnd(1, 3);
    const soort = niveau === "keer" ? "keer" : niveau === "delen" ? "delen" : kies(["keer", "delen", "keer01", "welke"]);
    const nd = soort === "keer" || soort === "welke" ? d - k : d + k;       // keer: komma naar rechts, delen en × 0,1: naar links
    const [m0, d0] = normaal(m, d), [m1, d1] = normaal(m, nd);
    const start = fmt(m0, d0), uit = fmt(m1, d1);
    if (start.split(",")[0].length > 4 || uit.split(",")[0].length > 4 || (uit.split(",")[1] || "").length > 4) continue;   // geen getallen boven 9999 of met meer dan 4 decimalen
    if (soort === "welke") {
      return { id: start + "x?" + uit, soort, k, links: start + " × ", rechts: " = " + uit, vraagGat: true, goed: MACHT[k], opties: ["10", "100", "1000"], start, uit, richting: "rechts" };
    }
    const teken = soort === "keer" ? " × " + MACHT[k] : soort === "delen" ? " : " + MACHT[k] : " × " + (k === 1 ? "0,1" : k === 2 ? "0,01" : "0,001");
    // foute keuzes: komma te ver of niet ver genoeg, of nullen erachter plakken
    const set = new Set([uit]);
    const kand = hussel([nd - 1, nd + 1, nd - 2, nd + 2, soort === "keer" ? d + k : d - k]).map((x) => fmt(...normaal(m, x)));
    if (soort === "keer" && d > 0) kand.unshift(start + "0".repeat(k));     // 3,45 × 100 = 3,4500
    for (const x of kand) { if (set.size >= 3) break; if (x.split(",")[0].length <= 5) set.add(x); }
    if (set.size < 3) continue;
    return { id: start + teken, soort, k, links: start + teken + " = ", rechts: "", goed: uit, opties: hussel([...set]), start, uit,
      richting: soort === "keer" ? "rechts" : "links" };
  }
}

function stappen(v) {
  // laat de komma één plaats per keer springen: 3,45 → 34,5 → 345
  const [m, d] = normaal(...(() => { const [a, b = ""] = v.start.split(","); return [+(a + b), b.length]; })());
  const l = [v.start];
  for (let i = 1; i <= v.k; i++) l.push(fmt(...normaal(m, v.richting === "rechts" ? d - i : d + i)));
  return l;
}

function tekenKomma(v, veld) {
  veld.innerHTML = '<div class="vraagtekst klein">' + (v.vraagGat ? "Met welk getal moet je keer doen?" : "Waar komt de komma?") + "</div>"
    + '<div class="kommasom">' + esc(v.links) + '<span class="gat" id="kVak">?</span>' + esc(v.rechts) + "</div>"
    + '<div class="sprongen" id="sprongen"></div>';
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: o, goed: o === v.goed })),
    () => {
      $("kVak").textContent = v.goed; $("kVak").classList.add("ingevuld");
      const l = stappen(v);
      $("sprongen").innerHTML = l.map((x, i) => (i ? '<span class="pijl">→</span>' : "") + '<span class="stap" style="animation-delay:' + i * .35 + 's">' + x + "</span>").join("");
      const tekst = "De komma schuift <b>" + v.k + (v.k === 1 ? " plaats" : " plaatsen") + " naar " + v.richting + "</b>"
        + (v.soort === "keer01" ? ". Keer " + (v.k === 1 ? "0,1" : v.k === 2 ? "0,01" : "0,001") + " is hetzelfde als gedeeld door " + MACHT[v.k] : "") + ".";
      E.goed((E.spel.mis ? "Ja! " : "Goed geschoven! ") + "<small>" + tekst + "</small>");
    },
    (o) => E.fout(v.vraagGat ? "Nog niet. Tel hoeveel plaatsen de komma is opgeschoven." : /,\d*0$/.test(o.tekst) ? "Nullen achter de komma maken een getal niet groter. Schuif de komma!" : "Nog niet. Keer 10 maakt een getal groter, gedeeld door 10 maakt het kleiner. Hoeveel nullen heeft het getal?"),
    "drie"));
}

E.init({
  id: "kommaschuiver",
  papierOpdracht: "Schrijf het antwoord op de lijn. Keer: de komma schuift naar rechts. Gedeeld door: naar links.",
  papierAantal: 14,
  papier: (v) => v.links + pLijn("90px") + v.rechts,
  antwoord: (v) => v.links + "<b>" + v.goed + "</b>" + v.rechts,
  niveaus: {
    keer: { naam: "Keer 10, 100, 1000", klein: "groep 6-7", tekst: "3,45 × 100 = 345. De komma schuift naar rechts." },
    delen: { naam: "Gedeeld door", klein: "groep 7", tekst: "56 : 1000 = 0,056. De komma schuift naar links." },
    mix: { naam: "Alles door elkaar", klein: "groep 8", tekst: "Ook × 0,1 en 0,01, en: met welk getal keer je? 4,7 × ? = 470." },
  },
  standaard: "keer",
  groepNaarNiveau: { "6": "keer", "7": "delen", "8": "mix" },
  vraag: vraagKomma,
  teken: tekenKomma,
  onthoud: 15,
});
