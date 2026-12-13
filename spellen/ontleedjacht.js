/* Ontleedjacht: tik de persoonsvorm, het onderwerp of het lijdend voorwerp aan.
   Zinnen in stukjes: [tekst, soort]. pv = persoonsvorm, o = onderwerp, lv = lijdend voorwerp, ww = rest van het gezegde, x = ander zinsdeel. */
const ZINNEN = [
  [["De juf", "o"], ["leest", "pv"], ["een spannend boek", "lv"], ["voor", "ww"], [".", ""]],
  [["Gisteren", "x"], ["won", "pv"], ["ons team", "o"], ["de finale", "lv"], [".", ""]],
  [["Mijn broer", "o"], ["heeft", "pv"], ["een nieuwe fiets", "lv"], ["gekocht", "ww"], [".", ""]],
  [["In de pauze", "x"], ["speelden", "pv"], ["de kinderen", "o"], ["buiten", "x"], [".", ""]],
  [["De hond van de buren", "o"], ["blafte", "pv"], ["de hele nacht", "x"], [".", ""]],
  [["Heb", "pv"], ["jij", "o"], ["mijn gum", "lv"], ["gezien", "ww"], ["?", ""]],
  [["Wij", "o"], ["gaan", "pv"], ["morgen", "x"], ["naar de dierentuin", "x"], [".", ""]],
  [["Oma", "o"], ["bakt", "pv"], ["elke zondag", "x"], ["een appeltaart", "lv"], [".", ""]],
  [["Na school", "x"], ["maakt", "pv"], ["Sam", "o"], ["zijn huiswerk", "lv"], [".", ""]],
  [["De leerlingen van groep 8", "o"], ["oefenen", "pv"], ["de musical", "lv"], ["in de gymzaal", "x"], [".", ""]],
  [["Het oude kasteel", "o"], ["staat", "pv"], ["op een heuvel", "x"], [".", ""]],
  [["Volgende week", "x"], ["krijgen", "pv"], ["we", "o"], ["een toets", "lv"], ["over Europa", "x"], [".", ""]],
  [["De kat", "o"], ["vangt", "pv"], ["een muis", "lv"], [".", ""]],
  [["Wil", "pv"], ["jij", "o"], ["de ramen", "lv"], ["openzetten", "ww"], ["?", ""]],
  [["Mijn moeder", "o"], ["werkt", "pv"], ["in het ziekenhuis", "x"], [".", ""]],
  [["Op het schoolplein", "x"], ["lag", "pv"], ["een verloren handschoen", "o"], [".", ""]],
  [["De burgemeester", "o"], ["opende", "pv"], ["de nieuwe brug", "lv"], [".", ""]],
  [["Waarom", "x"], ["huilt", "pv"], ["die baby", "o"], ["zo hard", "x"], ["?", ""]],
  [["Twee meisjes uit mijn klas", "o"], ["schreven", "pv"], ["een gedicht", "lv"], [".", ""]],
  [["In de zomer", "x"], ["eten", "pv"], ["wij", "o"], ["vaak", "x"], ["ijs", "lv"], [".", ""]],
  [["De trein naar Utrecht", "o"], ["had", "pv"], ["twintig minuten vertraging", "lv"], [".", ""]],
  [["De wind", "o"], ["blies", "pv"], ["mijn pet", "lv"], ["van mijn hoofd", "x"], [".", ""]],
  [["Morgen", "x"], ["komt", "pv"], ["mijn opa", "o"], ["op bezoek", "x"], [".", ""]],
  [["Jullie", "o"], ["mogen", "pv"], ["een boek", "lv"], ["uitkiezen", "ww"], [".", ""]],
  [["Het publiek", "o"], ["klapte", "pv"], ["heel hard", "x"], [".", ""]],
  [["Vanochtend", "x"], ["hebben", "pv"], ["de vogels", "o"], ["al het brood", "lv"], ["opgegeten", "ww"], [".", ""]],
  [["De nieuwe leerling", "o"], ["zit", "pv"], ["naast mij", "x"], [".", ""]],
  [["Tijdens de les", "x"], ["vertelde", "pv"], ["de meester", "o"], ["een grap", "lv"], [".", ""]],
];
const NAAM = { pv: "persoonsvorm", o: "onderwerp", lv: "lijdend voorwerp" };
const TIP = {
  pv: "Verander de tijd van de zin: het woord dat dan verandert, is de persoonsvorm. Of maak er een vraag van: de persoonsvorm komt vooraan.",
  o: "Vraag: wie of wat doet het? Het onderwerp past bij de persoonsvorm: maak je het meervoud, dan verandert de persoonsvorm mee.",
  lv: "Vraag: wie of wat + gezegde + onderwerp? Bijvoorbeeld: wat leest de juf? Een spannend boek.",
};

function vraagOntleed(niveau) {
  const zoek = niveau === "mix" ? kies(["pv", "o", "lv"]) : niveau;
  const bron = ZINNEN.filter((z) => z.some(([, s]) => s === zoek));
  const zin = kies(bron);
  return { id: zoek + zin.map(([t]) => t).join(" "), zin, zoek, losseWoorden: zoek === "pv" };
}

// "Wat leest de juf voor? Een spannend boek."
function lvVraag(zin) {
  const deel = (soort) => zin.find(([, s]) => s === soort);
  const klein = (t, i) => (i === 0 ? t.charAt(0).toLowerCase() + t.slice(1) : t);
  const groot = (t) => (/^ij/.test(t) ? "IJ" + t.slice(2) : t.charAt(0).toUpperCase() + t.slice(1));
  const o = deel("o"), ww = deel("ww"), lv = deel("lv");
  return "Wat " + esc(deel("pv")[0].toLowerCase()) + " " + esc(klein(o[0], zin.indexOf(o))) + (ww ? " " + esc(ww[0]) : "") + "? " + esc(groot(lv[0])) + ".";
}

function tekenOntleed(v, veld) {
  veld.innerHTML = '<div class="vraagtekst klein">Tik op ' + (v.zoek === "o" ? "het" : v.zoek === "lv" ? "het" : "de") + ' <span class="doel doel-' + v.zoek + '">' + NAAM[v.zoek] + "</span></div>"
    + '<div class="zin ontleed" id="ozin"></div>';
  const doos = $("ozin");
  v.zin.forEach(([tekst, soort], i) => {
    if (!soort) { doos.lastChild.appendChild(document.createTextNode(tekst)); return; }
    // bij de persoonsvorm is elk woord apart aan te tikken, anders elk zinsdeel als geheel
    const delen = v.losseWoorden ? tekst.split(" ") : [tekst];
    delen.forEach((d, j) => {
      const span = document.createElement("span"); span.className = "zw";
      const b = document.createElement("button"); b.type = "button"; b.className = "woord" + (v.losseWoorden ? "" : " deel"); b.textContent = d;
      b.addEventListener("click", () => {
        if (E.spel.klaar || b.classList.contains("oke")) return;
        if (soort === v.zoek) {
          doos.querySelectorAll(".woord").forEach((x) => x.classList.add("rest"));
          b.classList.remove("rest"); b.classList.add("gevonden", "s-" + soort);
          E.goed((E.spel.mis ? "Gevonden! " : "Goed ontleed! ") + "<b>" + esc(tekst) + "</b> is " + (v.zoek === "pv" ? "de " : "het ") + NAAM[v.zoek] + "."
            + (v.zoek === "lv" ? "<small>" + lvVraag(v.zin) + "</small>" : ""));
        } else {
          b.classList.add("oke");
          E.fout("<b>" + esc(d) + "</b> is niet " + (v.zoek === "pv" ? "de " : "het ") + NAAM[v.zoek] + ".<small>" + TIP[v.zoek] + "</small>");
        }
      });
      span.appendChild(b); doos.appendChild(span);
    });
  });
}

E.init({
  id: "ontleedjacht",
  papierOpdracht: (n) => n === "mix" ? "Onderstreep wat er achter de zin staat: de persoonsvorm (pv), het onderwerp (o) of het lijdend voorwerp (lv)."
    : "Onderstreep " + (n === "pv" ? "de persoonsvorm" : n === "o" ? "het onderwerp" : "het lijdend voorwerp") + " in elke zin." + (n === "pv" ? "" : " Een zinsdeel kan uit meer woorden bestaan."),
  papierKolommen: 1, papierAantal: 12, papierSleutel: (v) => v.zin.map(([t]) => t).join(" "),
  papier: (v) => v.zin.map(([t, s], i) => (s && i ? " " : "") + esc(t)).join("") + (E.niveau === "mix" ? ' <span class="pklein">(' + v.zoek + ")</span>" : ""),
  antwoord: (v) => v.zin.map(([t, s], i) => (s && i ? " " : "") + (s === v.zoek ? "<u><b>" + esc(t) + "</b></u>" : esc(t))).join(""),
  niveaus: {
    pv: { naam: "Persoonsvorm", klein: "groep 6-7", tekst: "Tik op het ene woord dat de persoonsvorm is." },
    o: { naam: "Onderwerp", klein: "groep 7", tekst: "De zin staat in zinsdelen. Tik op het onderwerp." },
    lv: { naam: "Lijdend voorwerp", klein: "groep 8", tekst: "Tik op het lijdend voorwerp: wie of wat + gezegde + onderwerp?" },
    mix: { naam: "Door elkaar", klein: "groep 8", tekst: "Persoonsvorm, onderwerp en lijdend voorwerp door elkaar." },
  },
  standaard: "pv",
  groepNaarNiveau: { "6": "pv", "7": "o", "8": "mix" },
  vraag: vraagOntleed,
  teken: tekenOntleed,
  onthoud: 15,
});
