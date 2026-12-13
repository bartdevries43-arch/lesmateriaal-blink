/* Tel maar! Hoeveel zie je? Tik op de plaatjes om mee te tellen. */
const DINGEN = ["🍎", "🐞", "⭐", "🐟", "🎈", "🍓", "🐥", "🌸", "⚽", "🍪", "🚗", "🦋"];
const TELWOORD = ["nul", "één", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen", "tien", "elf", "twaalf", "dertien",
  "veertien", "vijftien", "zestien", "zeventien", "achttien", "negentien", "twintig"];
// stippen zoals op een dobbelsteen (posities in een 3x3 rooster)
const DOBBEL = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };

let geteld = 0;

function vraagTel(niveau) {
  let n;
  if (niveau === "dobbel") n = 1 + Math.floor(Math.random() * 6);
  else if (niveau === "tien") n = 3 + Math.floor(Math.random() * 8);
  else n = 11 + Math.floor(Math.random() * 10);
  const ding = kies(DINGEN);
  return { id: niveau + n, n, ding, niveau };
}

function keuzesRond(n, max) {
  const set = new Set([n]);
  const kand = hussel([n - 1, n + 1, n - 2, n + 2, n + 10 <= max ? n + 10 : n - 3]).filter((x) => x >= 1 && x <= max);
  for (const k of kand) { if (set.size >= 3) break; set.add(k); }
  return [...set].sort((a, b) => a - b);
}

function tekenTel(v, veld) {
  geteld = 0;
  let html = '<div class="vraagtekst">Hoeveel ' + (v.niveau === "dobbel" ? "stippen" : "zie je") + "?</div>";
  if (v.niveau === "dobbel") {
    html += '<div class="dobbel">' + [...Array(9)].map((_, i) => '<span class="' + (DOBBEL[v.n].includes(i) ? "stip tik" : "") + '"></span>').join("") + "</div>";
  } else if (v.niveau === "tien") {
    // losse plaatjes in een rooster van 4 x 3 vakken, elk met een beetje speling
    const vakken = hussel([...Array(12).keys()]).slice(0, v.n).sort((a, b) => a - b);
    html += '<div class="veld10">' + [...Array(12)].map((_, i) => {
      if (!vakken.includes(i)) return "<span></span>";
      const dx = Math.round(Math.random() * 30 - 15), dy = Math.round(Math.random() * 24 - 12), r = Math.round(Math.random() * 30 - 15);
      return '<span><button type="button" class="ding tik" style="transform:translate(' + dx + "px," + dy + "px) rotate(" + r + 'deg)">' + v.ding + "</button></span>";
    }).join("") + "</div>";
  } else {
    // tienstructuur: een volle rij van 10 (5 + 5) en daaronder de rest
    const rij = (k) => '<div class="rij20">' + [...Array(10)].map((_, i) =>
      (i === 5 ? '<i class="tussen"></i>' : "") + (i < k ? '<button type="button" class="ding tik">' + v.ding + "</button>" : '<span class="leegvak"></span>')).join("") + "</div>";
    html += '<div class="veld20">' + rij(10) + rij(v.n - 10) + "</div>";
  }
  veld.innerHTML = html + '<div class="telhulp" id="telhulp">Tik op elk plaatje als je telt.</div>';
  veld.querySelectorAll(".tik").forEach((d) => d.addEventListener("click", () => {
    if (E.spel.klaar || d.dataset.nr) return;
    geteld++; d.dataset.nr = geteld; d.classList.add("geteld");
    const b = document.createElement("b"); b.className = "nr"; b.textContent = geteld; d.appendChild(b);
    $("telhulp").textContent = "Geteld: " + geteld;
    E.spreek(TELWOORD[geteld] || String(geteld));
  }));
  const max = v.niveau === "dobbel" ? 6 : v.niveau === "tien" ? 12 : 20;
  veld.appendChild(keuzeKnoppen(keuzesRond(v.n, max).map((k) => ({ tekst: String(k), goed: k === v.n })),
    () => {
      E.goed((E.spel.mis ? "Ja! " : "Goed geteld! ") + "Het zijn er <b>" + v.n + "</b>."
        + (v.niveau === "twintig" ? "<small>Een volle rij is 10. Daarbij nog " + (v.n - 10) + ": samen " + v.n + ".</small>" : ""));
      E.spreek(TELWOORD[v.n]);
    },
    (o) => E.fout(+o.tekst < v.n ? "Het zijn er meer dan " + o.tekst + ". Tel nog eens, tik op elk plaatje." : "Het zijn er minder dan " + o.tekst + ". Tel nog eens, tik op elk plaatje."),
    "getallen"));
}

E.init({
  id: "telmaar",
  papierOpdracht: (n) => (n === "dobbel" ? "Tel de stippen." : "Tel de plaatjes. Zet een streepje bij elk plaatje dat je telt.") + " Schrijf het getal op de lijn.",
  papierAantal: (n) => (n === "twintig" ? 8 : 10),
  papier: (v) => '<div class="ptel">' + (v.niveau === "dobbel"
    ? '<div class="pdobbel">' + [...Array(9)].map((_, i) => "<span" + (DOBBEL[v.n].includes(i) ? ' class="stip"' : "") + "></span>").join("") + "</div>"
    : [...Array(Math.ceil(v.n / 5))].map((_, r) => "<span>" + v.ding.repeat(Math.min(5, v.n - r * 5)) + "</span>").join("")) + "</div>"
    + '<div class="pklein">Hoeveel? ' + pLijn("60px") + "</div>",
  antwoord: (v) => v.n,
  niveaus: {
    dobbel: { naam: "Dobbelsteen", klein: "groep 1-2", tekst: "Stippen tot 6, zoals op een dobbelsteen. Zie je het in één keer?" },
    tien: { naam: "Tot 10", klein: "groep 1-2 / 3", tekst: "3 tot 10 losse plaatjes. Tik op elk plaatje om mee te tellen." },
    twintig: { naam: "Tot 20", klein: "groep 3", tekst: "11 tot 20 plaatjes in rijen van 10, met een gaatje na de 5. Tel slim: 10 en nog ..." },
  },
  standaard: "tien",
  groepNaarNiveau: { "12": "dobbel", "3": "twintig", "4": "twintig" },
  vraag: vraagTel,
  teken: tekenTel,
  onthoud: 3,
});
