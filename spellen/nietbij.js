/* Wat hoort er niet bij? Vier plaatjes, één is anders. Sorteren op soort. */
const SOORT = {
  dier: { uitleg: "De andere drie zijn dieren.", l: [["🐶", "de hond"], ["🐱", "de kat"], ["🐮", "de koe"], ["🐷", "het varken"], ["🐴", "het paard"], ["🐑", "het schaap"], ["🐰", "het konijn"], ["🐸", "de kikker"], ["🐻", "de beer"], ["🦁", "de leeuw"], ["🐘", "de olifant"], ["🐒", "de aap"]] },
  fruit: { uitleg: "De andere drie zijn fruit.", l: [["🍎", "de appel"], ["🍌", "de banaan"], ["🍐", "de peer"], ["🍇", "de druiven"], ["🍓", "de aardbei"], ["🍒", "de kersen"], ["🍉", "de meloen"], ["🍋", "de citroen"]] },
  vervoer: { uitleg: "Met de andere drie ga je op reis.", l: [["🚗", "de auto"], ["🚌", "de bus"], ["🚲", "de fiets"], ["🚂", "de trein"], ["✈️", "het vliegtuig"], ["🚜", "de tractor"], ["🚒", "de brandweerauto"], ["⛵", "de boot"]] },
  kleren: { uitleg: "De andere drie zijn kleren: die trek je aan.", l: [["👕", "het shirt"], ["👖", "de broek"], ["👗", "de jurk"], ["🧦", "de sokken"], ["🧢", "de pet"], ["👟", "de schoen"], ["🧤", "de wanten"], ["🧣", "de sjaal"]] },
  boerderij: { uitleg: "De andere drie wonen op de boerderij.", l: [["🐮", "de koe"], ["🐷", "het varken"], ["🐑", "het schaap"], ["🐴", "het paard"], ["🐐", "de geit"]] },
  zee: { uitleg: "De andere drie wonen in de zee.", l: [["🐟", "de vis"], ["🐙", "de inktvis"], ["🐬", "de dolfijn"], ["🐳", "de walvis"], ["🦀", "de krab"]] },
  groente: { uitleg: "De andere drie zijn groente.", l: [["🥕", "de wortel"], ["🥦", "de broccoli"], ["🥒", "de komkommer"], ["🥔", "de aardappel"], ["🍆", "de aubergine"]] },
  weg: { uitleg: "De andere drie rijden op de weg.", l: [["🚗", "de auto"], ["🚌", "de bus"], ["🚲", "de fiets"], ["🚚", "de vrachtwagen"], ["🚜", "de tractor"]] },
  lucht: { uitleg: "De andere drie vliegen door de lucht.", l: [["✈️", "het vliegtuig"], ["🚁", "de helikopter"], ["🚀", "de raket"]] },
  water: { uitleg: "De andere drie varen op het water.", l: [["⛵", "de zeilboot"], ["🚢", "het schip"], ["🛶", "de kano"], ["🚤", "de speedboot"]] },
  koud: { uitleg: "De andere drie trek je aan als het koud is.", l: [["🧣", "de sjaal"], ["🧤", "de wanten"], ["🧥", "de jas"]] },
  warm: { uitleg: "De andere drie gebruik je als het warm is.", l: [["👙", "de bikini"], ["🕶️", "de zonnebril"], ["👒", "de zonnehoed"]] },
};
const MAKKELIJK = ["dier", "fruit", "vervoer", "kleren"];
const PAREN = [["boerderij", "zee"], ["fruit", "groente"], ["weg", "lucht"], ["weg", "water"], ["lucht", "water"], ["koud", "warm"]];
const hoofd = (t) => t.charAt(0).toUpperCase() + t.slice(1);

function vraagNietbij(niveau) {
  const [x, y] = niveau === "makkelijk" ? hussel(MAKKELIJK).slice(0, 2) : hussel(kies(PAREN));
  const drie = hussel(SOORT[x].l).slice(0, 3), een = kies(SOORT[y].l);
  const plaatjes = hussel([...drie.map((d) => ({ e: d[0], n: d[1], goed: false })), { e: een[0], n: een[1], goed: true }]);
  return { id: x + y + een[0], x, y, plaatjes, een };
}

function tekenNietbij(v, veld) {
  const vraag = "Welk plaatje hoort er niet bij?";
  veld.innerHTML = '<div class="vraagtekst klein">' + vraag + " " + E.spreekKnop(vraag) + "</div>";
  veld.appendChild(keuzeKnoppen(v.plaatjes.map((p) => ({ html: p.e, tekst: p.n, goed: p.goed })),
    () => { E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + hoofd(v.een[1]) + "</b> hoort er niet bij.<small>" + SOORT[v.x].uitleg + "</small>"); E.spreek(v.een[1] + " hoort er niet bij"); },
    (o) => E.fout(hoofd(o.tekst) + " hoort er wel bij. Welke drie horen bij elkaar?"),
    "plaatjes vier"));
}

E.init({
  id: "nietbij",
  papierOpdracht: "Welk plaatje hoort er niet bij? Zet er een kruis door. Kun je zeggen waarom?",
  papierAantal: 10,
  papier: (v) => '<div class="pvier">' + v.plaatjes.map((p) => "<span>" + p.e + "</span>").join("") + "</div>",
  antwoord: (v) => "<b>" + v.een[0] + " " + v.een[1] + "</b> <small>(" + SOORT[v.x].uitleg.replace(/\.$/, "").replace(/^./, (c) => c.toLowerCase()) + ")</small>",
  niveaus: {
    makkelijk: { naam: "Makkelijk", klein: "groep 1", tekst: "Dieren, fruit, kleren en voertuigen. Drie van één soort en één van een heel andere soort." },
    moeilijk: { naam: "Moeilijker", klein: "groep 2", tekst: "De soorten lijken meer op elkaar: boerderij of zee, fruit of groente, weg, lucht of water, warm of koud." },
  },
  standaard: "makkelijk",
  groepNaarNiveau: { "12": "makkelijk", "3": "moeilijk" },
  vraag: vraagNietbij,
  teken: tekenNietbij,
  onthoud: 12,
});
