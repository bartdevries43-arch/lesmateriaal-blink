/* Honderdveld: getallen zoeken, buren vinden en stukjes van het honderdveld invullen. */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nr = (r, c) => r * 10 + c + 1;   // rij 0-9, kolom 0-9
const RICHTING = { boven: [-1, 0], onder: [1, 0], links: [0, -1], rechts: [0, 1] };
const STUKJES = [[[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2]],
  [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1]], [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]], [[0, 2], [1, 2], [1, 1], [1, 0], [2, 0]]];

function vraagHonderd(niveau) {
  if (niveau === "zoek") { const n = rnd(11, 99); return { id: "z" + n, soort: "zoek", n, ant: n }; }
  if (niveau === "buren") {
    const r = rnd(1, 8), c = rnd(1, 8), mid = nr(r, c), kant = kies(Object.keys(RICHTING));
    const cellen = [[0, 0, mid, "gegeven"]];
    Object.entries(RICHTING).forEach(([k, [dr, dc]]) => cellen.push([dr, dc, nr(r + dr, c + dc), k === kant ? "vraag" : "leeg"]));
    const ant = nr(r + RICHTING[kant][0], c + RICHTING[kant][1]);
    const anderen = hussel(cellen.filter((x) => x[3] === "leeg").map((x) => x[2])).slice(0, 2);
    return { id: "b" + mid + kant, soort: "buren", cellen, ant, kant, mid, opties: hussel([ant, ...anderen]) };
  }
  // stukje: een stuk uit het honderdveld, één getal staat er al
  const vorm = kies(STUKJES), hR = Math.max(...vorm.map((x) => x[0])), hC = Math.max(...vorm.map((x) => x[1]));
  const r0 = rnd(0, 9 - hR), c0 = rnd(0, 9 - hC), [gi, vi] = hussel([...vorm.keys()]).slice(0, 2);
  const cellen = vorm.map(([dr, dc], i) => [dr, dc, nr(r0 + dr, c0 + dc), i === gi ? "gegeven" : i === vi ? "vraag" : "leeg"]);
  const ant = cellen[vi][2], geg = cellen[gi][2], opties = new Set([ant]);
  for (const d of hussel([1, -1, 10, -10, 11, -9, 9, -11])) { const o = ant + d; if (opties.size < 3 && o >= 1 && o <= 100 && o !== geg) opties.add(o); }
  return { id: "s" + ant + "|" + geg, soort: "stukje", cellen, ant, geg, opties: hussel([...opties]) };
}

function stukHtml(cellen, papier) {
  const minR = Math.min(...cellen.map((x) => x[0])), minC = Math.min(...cellen.map((x) => x[1]));
  return '<div class="' + (papier ? "phstuk" : "hstuk") + '">' + cellen.map(([dr, dc, n, s]) => '<span class="' + s + '" style="grid-row:' + (dr - minR + 1) + ";grid-column:" + (dc - minC + 1) + '">'
    + (s === "gegeven" ? n : s === "vraag" && !papier ? "?" : "") + "</span>").join("") + "</div>";
}

function tekenHonderd(v, veld) {
  if (v.soort === "zoek") {
    veld.innerHTML = '<div class="vraagtekst">Tik op <b>' + v.n + "</b>. " + E.spreekKnop("Tik op " + v.n) + '</div><div class="hveld">'
      + [...Array(100)].map((_, i) => '<button type="button" data-n="' + (i + 1) + '">' + (i + 1) + "</button>").join("") + "</div>";
    veld.querySelectorAll(".hveld button").forEach((b) => b.addEventListener("click", () => {
      if (E.spel.klaar) return;
      const n = +b.dataset.n;
      if (n === v.n) { b.classList.add("juist"); E.goed((E.spel.mis ? "Ja, daar staat hij! " : "Gevonden! ") + "<small>" + v.n + " staat in de rij die begint met " + (Math.floor((v.n - 1) / 10) * 10 + 1) + ".</small>"); }
      else { b.classList.add("mis"); E.fout("Dat is " + n + ". " + (Math.floor((n - 1) / 10) === Math.floor((v.n - 1) / 10) ? "Goede rij! Kijk nog eens naar de eenheden." : "Zoek eerst de goede rij: kijk naar de tientallen.")); }
    }));
    return;
  }
  const vraag = v.soort === "buren" ? "Welk getal staat " + ({ boven: "boven", onder: "onder", links: "links van", rechts: "rechts van" }[v.kant]) + " " + v.mid + "?" : "Dit is een stukje van het honderdveld. Welk getal hoort op het vraagteken?";
  veld.innerHTML = '<div class="vraagtekst klein">' + vraag + " " + E.spreekKnop(vraag) + "</div>" + stukHtml(v.cellen);
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: String(o), goed: o === v.ant })),
    () => {
      veld.querySelectorAll(".hstuk span").forEach((s, i) => { s.textContent = v.cellen[i][2]; if (v.cellen[i][3] === "vraag") s.classList.add("ingevuld"); });
      E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + v.ant + "</b><small>Eén naar rechts is 1 erbij, één naar onder is 10 erbij.</small>");
    },
    () => E.fout("Nog niet. Een stap naar rechts is <b>+1</b>, naar links <b>−1</b>, naar onder <b>+10</b> en naar boven <b>−10</b>."),
    "getallen"));
}

E.init({
  id: "honderdveld",
  papierOpdracht: (n) => (n === "buren" ? "Schrijf de buren rond het getal in de lege hokjes: erboven, eronder, links en rechts." : "Dit zijn stukjes van het honderdveld. Vul alle lege hokjes in."),
  papierAantal: 12, papierKolommen: 3,
  papierSleutel: (v) => v.id,
  papier: (v) => stukHtml(v.soort === "zoek" ? rijStuk(v.n) : v.cellen, true),
  antwoord: (v) => { const c = v.soort === "zoek" ? rijStuk(v.n) : v.cellen; return [...c].sort((a, b) => a[2] - b[2]).map((x) => (x[3] === "gegeven" ? x[2] : "<b>" + x[2] + "</b>")).join(", "); },
  niveaus: {
    zoek: { naam: "Zoeken", klein: "groep 4", tekst: "Tik het getal aan in het honderdveld. Zoek eerst de rij, dan de plek." },
    buren: { naam: "Buren", klein: "groep 4", tekst: "Welk getal staat erboven, eronder, links of rechts? 10 minder, 10 meer, 1 minder, 1 meer." },
    stukje: { naam: "Puzzelstukjes", klein: "groep 4-5", tekst: "Een stukje van het honderdveld met één getal erop. Welk getal hoort op het vraagteken?" },
  },
  standaard: "buren",
  groepNaarNiveau: { "3": "zoek", "4": "buren", "5": "stukje" },
  vraag: vraagHonderd,
  teken: tekenHonderd,
  onthoud: 15,
});
// voor het werkblad bij "Zoeken": een rijtje van 5 met één getal erin
function rijStuk(n) {
  const c = (n - 1) % 10, start = Math.min(Math.max(0, c - 2), 5), r = Math.floor((n - 1) / 10);
  return [0, 1, 2, 3, 4].map((i) => [0, i, nr(r, start + i), nr(r, start + i) === n ? "gegeven" : "leeg"]);
}
