/* Tafelvisser: vang alle vissen die in de tafel horen. */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const TAFELS = { makkelijk: [2, 5, 10], middel: [3, 4], moeilijk: [6, 7, 8, 9], alles: [2, 3, 4, 5, 6, 7, 8, 9] };
const VISKLEUR = ["#f08a5d", "#f6b93b", "#f29bb8", "#8a6fd1", "#4fb38a", "#5b9ee8", "#e45b5b", "#0e9f9e"];

let vangst = null;

function vraagVis(niveau) {
  const t = kies(TAFELS[niveau]);
  const nGoed = rnd(3, 4);
  const goed = hussel([...Array(10)].map((_, i) => (i + 1) * t)).slice(0, nGoed);
  // foute vissen: getallen die net naast een tafelgetal liggen, of in een buurtafel zitten
  const kand = new Set();
  for (let i = 1; i <= 10; i++) { const x = i * t; [x - 1, x + 1, x + 2, x - 2, i * (t + 1), i * (t - 1)].forEach((y) => kand.add(y)); }
  const fout = hussel([...kand].filter((y) => y > 1 && y <= 10 * t + 2 && y % t !== 0)).slice(0, 8 - nGoed);
  return { id: t + ":" + goed.sort((a, b) => a - b).join(","), t, goed, getallen: hussel([...goed, ...fout]) };
}

function tekenVis(v, veld) {
  vangst = { gevangen: 0 };
  veld.innerHTML = '<div class="vraagtekst">Vang alle vissen uit de <span class="tafelnaam">tafel van ' + v.t + "</span></div>"
    + '<div class="emmer" id="emmer">🎣 <b id="teller">0</b> van ' + v.goed.length + "</div>"
    + '<div class="vijver" id="vijver">' + v.getallen.map((g, i) => '<button type="button" class="vis" style="--k:' + VISKLEUR[i % 8] + ";--d:" + (i * .37).toFixed(2) + 's" data-g="' + g + '"><span>' + g + "</span></button>").join("")
    + "</div>";
  veld.querySelectorAll(".vis").forEach((b) => b.addEventListener("click", () => {
    if (E.spel.klaar || b.classList.contains("gevangen") || b.classList.contains("weg")) return;
    const g = +b.dataset.g;
    if (g % v.t === 0) {
      b.classList.add("gevangen");
      vangst.gevangen++; $("teller").textContent = vangst.gevangen;
      $("emmer").classList.remove("plons"); void $("emmer").offsetWidth; $("emmer").classList.add("plons");
      E.piep(true);
      if (vangst.gevangen === v.goed.length) {
        veld.querySelectorAll(".vis:not(.gevangen)").forEach((x) => x.classList.add("rest"));
        const rij = [...Array(10)].map((_, i) => (i + 1) * v.t).map((x) => (v.goed.includes(x) ? "<b>" + x + "</b>" : x)).join(", ");
        E.goed((E.spel.mis ? "Alle vissen gevangen! " : "Wat een vangst! ") + "<small>De tafel van " + v.t + ": " + rij + "</small>");
      } else E.melding("Goed zo, " + g + " = " + g / v.t + " × " + v.t + ". Er zwemmen er nog " + (v.goed.length - vangst.gevangen) + ".", "goed");
    } else {
      b.classList.add("weg");
      const onder = Math.floor(g / v.t) * v.t, boven = onder + v.t;
      E.fout("<b>" + g + "</b> zit niet in de tafel van " + v.t + "." + (onder > 0 ? "<small>" + onder / v.t + " × " + v.t + " = " + onder + " en " + boven / v.t + " × " + v.t + " = " + boven + "</small>" : ""));
    }
  }));
}

E.init({
  id: "tafelvisser",
  papierOpdracht: "Omcirkel alle getallen die in de tafel horen. Pas op: niet alle getallen horen erbij!",
  papierAantal: 10,
  papier: (v) => "Tafel van " + v.t + ":" + pKeuzes(v.getallen.map(String)),
  antwoord: (v) => "tafel van " + v.t + ": " + [...v.goed].sort((a, b) => a - b).join(", "),
  niveaus: {
    makkelijk: { naam: "2, 5 en 10", klein: "groep 4", tekst: "De tafels van 2, 5 en 10." },
    middel: { naam: "3 en 4", klein: "groep 4-5", tekst: "De tafels van 3 en 4." },
    moeilijk: { naam: "6, 7, 8 en 9", klein: "groep 5", tekst: "De lastige tafels: 6, 7, 8 en 9." },
    alles: { naam: "Alle tafels", klein: "groep 5-8", tekst: "Alle tafels van 2 tot en met 9 door elkaar." },
  },
  standaard: "middel",
  groepNaarNiveau: { "4": "makkelijk", "5": "moeilijk", "6": "alles", "7": "alles", "8": "alles" },
  vraag: vraagVis,
  teken: tekenVis,
  onthoud: 4,
});
