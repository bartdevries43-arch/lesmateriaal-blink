/* Eierdozen: tellen met de tienstructuur. Een doos van 10 (2 rijen van 5): hoeveel eieren? Hoeveel passen er nog bij? */
const tussenG = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
let flitsTimer = null;

function vraagEieren(niveau) {
  let dozen, ant;
  if (niveau === "twintig") { const m = tussenG(1, 10); dozen = [10, m]; ant = 10 + m; }
  else if (niveau === "aanvullen") { const n = tussenG(2, 9); dozen = [n]; ant = 10 - n; }
  else { const n = tussenG(niveau === "flits" ? 3 : 1, 10); dozen = [n]; ant = n; }
  const opties = new Set([ant]);
  const max = niveau === "twintig" ? 20 : 10, min = niveau === "twintig" ? 11 : niveau === "aanvullen" ? 1 : 1;
  for (const d of hussel([-1, 1, -2, 2, niveau === "twintig" ? -10 : 3])) { const o = ant + d; if (opties.size < 3 && o >= min && o <= max) opties.add(o); }
  return { id: niveau + dozen.join("-"), niveau, dozen, ant, opties: [...opties].sort((a, b) => a - b) };
}
// een doos: 2 rijen van 5, de eieren eerst in de bovenste rij
const doos = (n, papier) => '<div class="' + (papier ? "pdoos" : "doos") + '">' + [...Array(10)].map((_, i) => '<span class="' + (i < n ? "ei" : "kuil") + '"></span>').join("") + (papier ? "" : '<div class="deksel"></div>') + "</div>";

function tekenEieren(v, veld) {
  clearTimeout(flitsTimer);
  const vraag = v.niveau === "aanvullen" ? "Hoeveel eieren passen er nog in de doos?" : v.niveau === "flits" ? "Kijk goed! Hoeveel eieren zaten er in de doos?" : "Hoeveel eieren zijn het?";
  veld.innerHTML = '<div class="vraagtekst klein">' + vraag + " " + E.spreekKnop(vraag) + '</div><div class="dozen">' + v.dozen.map((n) => doos(n)).join("") + "</div>"
    + (v.niveau === "flits" ? '<button type="button" class="knop nogeens" id="nogEens">👀 Nog één keer kijken</button>' : "");
  if (v.niveau === "flits") {
    const dicht = () => { flitsTimer = setTimeout(() => veld.querySelectorAll(".doos").forEach((d) => d.classList.add("dicht")), 1600); };
    dicht();
    $("nogEens").addEventListener("click", () => { if (E.spel.klaar) return; veld.querySelectorAll(".doos").forEach((d) => d.classList.remove("dicht")); clearTimeout(flitsTimer); dicht(); $("nogEens").disabled = true; });
  }
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: String(o), goed: o === v.ant })),
    () => {
      clearTimeout(flitsTimer); veld.querySelectorAll(".doos").forEach((d) => d.classList.remove("dicht"));
      const u = v.niveau === "twintig" ? "Een volle doos is 10. En nog " + v.dozen[1] + ": samen " + v.ant + "."
        : v.niveau === "aanvullen" ? v.dozen[0] + " en " + v.ant + " is samen 10."
        : v.ant > 5 ? "Een volle rij is 5. En nog " + (v.ant - 5) + ": samen " + v.ant + "." : v.ant === 5 ? "Precies één volle rij: 5." : "";
      E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "Het zijn er <b>" + v.ant + "</b>." + (u ? "<small>" + u + "</small>" : ""));
    },
    (o) => E.fout(+o.tekst < v.ant ? "Het zijn er meer dan " + o.tekst + "." : "Het zijn er minder dan " + o.tekst + ".") ,
    "getallen"));
}

E.init({
  id: "eierdozen",
  papierOpdracht: (n) => (n === "aanvullen" ? "Hoeveel eieren passen er nog in de doos? Schrijf het getal op de lijn." : "Hoeveel eieren zijn het? Tel slim: een rij is 5, een volle doos is 10. Schrijf het getal op de lijn."),
  papierAantal: (n) => (n === "twintig" ? 8 : 10),
  papierKolommen: (n) => (n === "twintig" ? 1 : 2),
  papier: (v) => '<div class="peieren">' + v.dozen.map((n) => doos(n, true)).join("") + '<span class="pklein">' + (v.niveau === "aanvullen" ? "Er passen nog" : "Hoeveel?") + " " + pLijn("54px") + "</span></div>",
  antwoord: (v) => (v.niveau === "aanvullen" ? v.dozen[0] + " + <b>" + v.ant + "</b> = 10" : v.niveau === "twintig" ? "10 + " + v.dozen[1] + " = <b>" + v.ant + "</b>" : "<b>" + v.ant + "</b>"),
  niveaus: {
    tellen: { naam: "Hoeveel?", klein: "groep 3", tekst: "Eén doos met 1 tot 10 eieren. Zie je de volle rij van 5?" },
    flits: { naam: "Flitsen", klein: "groep 3", tekst: "De doos gaat na een tel dicht. Niet tellen, maar zien: 5 en nog 2." },
    aanvullen: { naam: "Hoeveel nog?", klein: "groep 3", tekst: "Hoeveel eieren passen er nog in de doos? 6 + ? = 10." },
    twintig: { naam: "Tot 20", klein: "groep 3", tekst: "Een volle doos en nog wat: 10 + 4 = 14." },
  },
  standaard: "tellen",
  groepNaarNiveau: { "12": "tellen", "3": "flits", "4": "twintig" },
  vraag: vraagEieren,
  teken: tekenEieren,
  onthoud: 6,
});
