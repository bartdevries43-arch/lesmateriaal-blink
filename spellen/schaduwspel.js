/* Schaduwspel: welke schaduw hoort bij het plaatje? Of andersom. Goed kijken naar vormen. */
const VERSCHILLEND = ["🐘", "🦒", "🐌", "🐟", "🦋", "🐢", "🚲", "✈️", "🎈", "☂️", "🔑", "🍌", "🌵", "🌳", "🏠", "⛵", "🎸", "🦕", "🐇", "🍐"];
const GELIJKEND = [["🐄", "🐖", "🐑", "🐎", "🐕", "🐈", "🐐", "🐓", "🐿️", "🐁"], ["🍎", "🍐", "🍌", "🍇", "🍓", "🍒", "🍋", "🍉"],
  ["🚗", "🚌", "🚲", "🚜", "🚂", "✈️", "🚁", "⛵", "🚀"], ["🌳", "🌲", "🌵", "🌴", "🌻", "🌷", "🍄"]];

function vraagSchaduw(niveau) {
  const drie = hussel(niveau === "makkelijk" ? VERSCHILLEND : kies(GELIJKEND)).slice(0, 3);
  return { id: drie[0], doel: drie[0], opties: hussel(drie), andersom: niveau === "andersom" };
}
const silhouet = (e) => '<span class="silhouet" aria-hidden="true">' + e + "</span>";

function tekenSchaduw(v, veld) {
  const vraag = v.andersom ? "Bij welk plaatje hoort deze schaduw?" : "Welke schaduw hoort bij dit plaatje?";
  veld.innerHTML = '<div class="vraagtekst klein">' + vraag + " " + E.spreekKnop(vraag) + "</div>"
    + '<div class="schvoorbeeld">' + (v.andersom ? silhouet(v.doel) : v.doel) + "</div>";
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ html: v.andersom ? o : silhouet(o), tekst: o, goed: o === v.doel })),
    () => {
      const vb = veld.querySelector(".schvoorbeeld");
      vb.innerHTML = '<span class="schstapel">' + silhouet(v.doel) + "<span>" + v.doel + "</span></span>"; vb.classList.add("klaar");
      E.goed(E.spel.mis ? "Ja, die past precies!" : kies(["Goed gekeken! Die past precies.", "Ja! Dat is de goede schaduw.", "Knap! Precies dezelfde vorm."]));
    },
    () => E.fout("Die vorm past niet. Kijk naar de randjes: de oren, de staart of het steeltje."),
    "plaatjes schaduwkeuze"));
}

E.init({
  id: "schaduwspel",
  papierOpdracht: (n) => (n === "andersom" ? "Bij welk plaatje hoort de schaduw? Zet een kringetje om het goede plaatje." : "Welke schaduw hoort bij het plaatje? Zet een kringetje om de goede schaduw."),
  papierAantal: 10,
  papier: (v) => '<div class="pschaduw"><span class="pdoel">' + (v.andersom ? silhouet(v.doel) : v.doel) + '</span><span class="ppijl">→</span>'
    + v.opties.map((o) => "<span>" + (v.andersom ? o : silhouet(o)) + "</span>").join("") + "</div>",
  antwoord: (v) => "<b>de " + (v.opties.indexOf(v.doel) + 1) + "e</b> " + (v.andersom ? "plaatje" : "schaduw") + " <small>(" + v.doel + ")</small>",
  niveaus: {
    makkelijk: { naam: "Makkelijk", klein: "groep 1", tekst: "Drie schaduwen met heel verschillende vormen: een olifant, een fiets, een sleutel." },
    lastig: { naam: "Lastig", klein: "groep 1-2", tekst: "De schaduwen lijken op elkaar: allemaal dieren, fruit, voertuigen of planten." },
    andersom: { naam: "Andersom", klein: "groep 2", tekst: "Je ziet de schaduw. Bij welk plaatje hoort hij?" },
  },
  standaard: "makkelijk",
  groepNaarNiveau: { "12": "makkelijk", "3": "andersom" },
  vraag: vraagSchaduw,
  teken: tekenSchaduw,
  onthoud: 12,
});
