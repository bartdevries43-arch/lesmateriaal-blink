/* Kralenketting: welke kraal komt hierna? Patronen herkennen en doortrekken. */
const THEMA = [["🍎", "🍌", "🍇", "🍐"], ["🐶", "🐱", "🐭", "🐰"], ["⭐", "🌙", "☀️", "❤️"], ["🚗", "🚌", "🚲", "🚂"],
  ["🌸", "🍄", "🌳", "🌵"], ["⚽", "🎈", "🧸", "🎁"], ["🐟", "🐙", "🐢", "🦀"]];
const PATRONEN = { ab: ["AB"], aab: ["AAB", "ABB", "AABB"], abc: ["ABC", "AABC", "ABCC"], gat: ["AB", "AAB", "ABB", "ABC", "AABB"] };

function vraagKralen(niveau) {
  const pat = kies(PATRONEN[niveau]), p = pat.length;
  const thema = hussel(kies(THEMA)), letters = [...new Set(pat)], map = {};
  letters.forEach((l, i) => { map[l] = thema[i]; });
  const gat = niveau === "gat";
  const L = gat ? Math.max(8, 2 * p + 1) + Math.floor(Math.random() * (p === 4 ? 2 : 3)) : Math.min(10, 2 * p + 2 + Math.floor(Math.random() * 3));
  const plek = gat ? p + Math.floor(Math.random() * (L - p - 1)) : L;   // waar het vraagteken komt
  const kralen = [...Array(gat ? L : L + 1)].map((_, i) => (i === plek ? null : map[pat[i % p]]));
  const ant = map[pat[plek % p]];
  const anderen = hussel([...letters.map((l) => map[l]), thema[letters.length]].filter((k) => k !== ant)).slice(0, 2);
  return { id: pat + thema[0] + L + "|" + plek, pat, kralen, ant, gat, opties: hussel([ant, ...anderen]), patroon: [...pat].map((l) => map[l]).join(" ") };
}

function tekenKralen(v, veld) {
  const vraag = v.gat ? "Welke kraal mist er?" : "Welke kraal komt hierna?";
  veld.innerHTML = '<div class="vraagtekst klein">' + vraag + " " + E.spreekKnop(vraag) + "</div>"
    + '<div class="ketting">' + v.kralen.map((k) => '<span class="kraal' + (k ? "" : " leeg") + '">' + (k || "?") + "</span>").join("") + "</div>";
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ html: o, tekst: o, goed: o === v.ant })),
    () => {
      const leeg = veld.querySelector(".kraal.leeg"); leeg.textContent = v.ant; leeg.classList.replace("leeg", "ingevuld");
      E.goed((E.spel.mis ? "Ja, nu klopt de ketting! " : "Goed gezien! ") + "<small>Het patroon gaat steeds: " + v.patroon + "</small>");
    },
    () => E.fout("Die past niet. Wijs de kralen aan en zeg ze hardop. Wat komt er steeds terug?"),
    "plaatjes"));
}

E.init({
  id: "kralenketting",
  papierOpdracht: (n) => (n === "gat" ? "Welke kraal mist er in de ketting?" : "Welke kraal komt hierna?") + " Zet een kringetje om het goede plaatje. Je mag de kraal ook tekenen.",
  papierAantal: 8, papierKolommen: 1,
  papier: (v) => '<div class="pkralen"><span class="pketting">' + v.kralen.map((k) => '<span class="' + (k ? "" : "leeg") + '">' + (k || "") + "</span>").join("") + "</span>"
    + '<span class="popties">' + v.opties.map((o) => "<span>" + o + "</span>").join("") + "</span></div>",
  antwoord: (v) => "<b>" + v.ant + "</b> <small>(het patroon is " + v.patroon + ")</small>",
  niveaus: {
    ab: { naam: "AB", klein: "groep 1", tekst: "Twee plaatjes om en om: 🍎 🍌 🍎 🍌 ... Welke komt hierna?" },
    aab: { naam: "AAB", klein: "groep 1-2", tekst: "Patronen als 🍎 🍎 🍌, 🍎 🍌 🍌 en 🍎 🍎 🍌 🍌." },
    abc: { naam: "ABC", klein: "groep 2", tekst: "Drie verschillende plaatjes in het patroon: 🍎 🍌 🍇 ..." },
    gat: { naam: "Wat mist er?", klein: "groep 2", tekst: "Er mist een kraal midden in de ketting. Welke hoort op het vraagteken?" },
  },
  standaard: "ab",
  groepNaarNiveau: { "12": "ab", "3": "gat" },
  vraag: vraagKralen,
  teken: tekenKralen,
  onthoud: 12,
});
