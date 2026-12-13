/* Getallentrein: welk getal hoort in de lege wagon? */
const fmt = (n) => (Math.abs(n) >= 10000 ? n.toLocaleString("nl-NL") : String(n));
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

function vraagTrein(niveau) {
  let stap, start, aantal = 6, max;
  if (niveau === "tien") { stap = 1; aantal = 5; max = 10; start = rnd(0, max - (aantal - 1)); }
  else if (niveau === "twintig") {
    stap = kies([1, 1, 1, -1, -1, 2]); max = 20;
    if (stap === 2) start = 2 * rnd(0, 4);
    else start = stap > 0 ? rnd(4, max - 5) : rnd(9, max);
  } else if (niveau === "honderd") {
    stap = kies([1, -1, 2, 5, 10, -10]); max = 100;
    if (stap === 1) start = 10 * rnd(1, 9) - rnd(2, 4);           // over het tiental: 37, 38, 39, 40, 41, 42
    else if (stap === -1) start = 10 * rnd(1, 9) + rnd(2, 3);      // terug over het tiental: 43, 42, 41, 40, 39 ...
    else if (stap === 2) start = 2 * rnd(5, 44);
    else if (stap === 5) start = 5 * rnd(1, 13);
    else if (stap === 10) start = rnd(1, 9) + 10 * rnd(0, 3);     // 7, 17, 27 ...
    else start = rnd(1, 9) + 10 * rnd(6, 9);                        // 96, 86, 76 ...
  } else if (niveau === "tafels") {
    stap = kies([3, 4, 6, 7, 8, 9]); max = 10 * stap; start = stap * rnd(0, 4);
  } else {
    stap = kies([10, 25, 50, 100, -10, -100, 250]); max = 1000;
    if (stap === 10) start = rnd(1, 8) * 100 + rnd(6, 8) * 10 + (Math.random() < .5 ? 0 : rnd(1, 9));   // over het honderdtal
    else if (stap === -10) start = rnd(2, 9) * 100 + rnd(2, 3) * 10;
    else if (stap === 25) start = 25 * rnd(0, 34);
    else if (stap === 50) start = 50 * rnd(0, 14);
    else if (stap === 100) start = rnd(0, 4) * 100 + rnd(1, 99);
    else if (stap === -100) start = rnd(6, 9) * 100 + rnd(1, 99);
    else { start = 0; aantal = 5; }
  }
  const rij = [...Array(aantal)].map((_, i) => start + i * stap);
  // de lege wagon: bij de makkelijkste niveaus nooit de eerste
  const leeg = rnd(1, aantal - 1);
  return { id: rij.join(","), rij, stap, leeg, goed: rij[leeg], max, niveau };
}

function keuzesTrein(v) {
  const g = v.goed, s = Math.abs(v.stap);
  // buurgetallen, een sprong te veel of te weinig, en een fout van 10 (of 100) bij over het tiental
  const kand = s === 1 ? [g - 1, g + 1, g + 10, g - 10] : s === 2 ? [g + 1, g - 1, g + 2, g - 2]
    : [g + 1, g - 1, g + s, g - s, g + 10, g - 10, g + 100, g - 100];
  const set = new Set([g]);
  for (const k of hussel(kand.filter((x) => x >= 0 && x <= v.max && x !== g))) { if (set.size >= 3) break; set.add(k); }
  return hussel([...set]);
}

const KLEUR = ["#f6b93b", "#4fb38a", "#5b9ee8", "#f29bb8", "#8a6fd1", "#f08a5d"];
function tekenTrein(v, veld) {
  const wagons = v.rij.map((g, i) => '<div class="wagon' + (i === v.leeg ? " leeg" : "") + '" style="--k:' + KLEUR[i % KLEUR.length] + '">'
    + '<span class="getal" ' + (i === v.leeg ? 'id="leegVak"' : "") + ">" + (i === v.leeg ? "?" : fmt(g)) + "</span><i></i><i></i></div>").join("");
  veld.innerHTML = '<div class="vraagtekst klein">Welk getal hoort in de lege wagon?</div>'
    + '<div class="spoor"><div class="trein">' + '<div class="loc"><span class="rook"></span><span class="ketel"></span><span class="cabine"></span><i></i><i></i></div>' + wagons + "</div></div>";
  veld.appendChild(keuzeKnoppen(keuzesTrein(v).map((k) => ({ tekst: fmt(k), goed: k === v.goed })),
    () => {
      $("leegVak").textContent = fmt(v.goed); $("leegVak").parentElement.classList.add("vol");
      document.querySelector(".trein").classList.add("rijdt");
      const s = v.stap;
      E.goed((E.spel.mis ? "Ja, " : "Tjoek tjoek, goed! ") + "het is <b>" + fmt(v.goed) + "</b>.<small>De trein gaat steeds " + (s > 0 ? "+" : "−") + " " + Math.abs(s) + ": " + v.rij.map(fmt).join(", ") + ".</small>");
    },
    (o) => E.fout("Nog niet. Kijk naar twee wagons naast elkaar: hoeveel komt er steeds bij" + (v.rij[1] < v.rij[0] ? " of gaat er af" : "") + "?"),
    "getallen"));
}

E.init({
  id: "getallentrein",
  papierOpdracht: "Welk getal hoort in het lege hokje? Kijk hoeveel er steeds bij komt of af gaat.",
  papierKolommen: 1, papierAantal: 10,
  papier: (v) => '<div class="ptrein">' + v.rij.map((g, i) => "<span" + (i === v.leeg ? ' class="leeg">' : ">" + fmt(g)) + "</span>").join("") + "</div>",
  antwoord: (v) => fmt(v.goed) + ' <span class="pklein">(' + (v.stap > 0 ? "+" : "−") + " " + Math.abs(v.stap) + ")</span>",
  niveaus: {
    tien: { naam: "Tot 10", klein: "groep 1-2 / 3", tekst: "Tellen tot 10, steeds één verder: 3, 4, 5, ?, 7." },
    twintig: { naam: "Tot 20", klein: "groep 3", tekst: "Verder en terug tellen tot 20, en sprongen van 2." },
    honderd: { naam: "Tot 100", klein: "groep 4", tekst: "Over het tiental (38, 39, 40), sprongen van 2, 5 en 10, en terug met 10." },
    tafels: { naam: "Tafelrijen", klein: "groep 4-5", tekst: "De rij van een tafel: 0, 7, 14, 21, ?" },
    duizend: { naam: "Tot 1000", klein: "groep 5-6", tekst: "Sprongen van 10, 25, 50, 100 en 250, ook over het honderdtal en terug." },
  },
  standaard: "honderd",
  groepNaarNiveau: { "12": "tien", "3": "twintig", "4": "honderd", "5": "tafels", "6": "duizend", "7": "duizend", "8": "duizend" },
  vraag: vraagTrein,
  teken: tekenTrein,
  onthoud: 15,
});
