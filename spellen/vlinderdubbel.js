/* Vlinderdubbel: een vlinder is aan twee kanten precies hetzelfde. Dubbelen, halveren en bijna-dubbelen. */
const VLKLEUR = [["#f6b93b", "#f08a5d"], ["#8fd3f4", "#5b9ee8"], ["#f29bb8", "#e45b8b"], ["#a7e3a1", "#4fb38a"], ["#c9b6f2", "#8a6fd1"]];
// stippen zoals op een dobbelsteen; bovenvleugel tot 5, de rest op de ondervleugel
const DOB = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]] };

function vleugel(n, rechts, kleur, leeg, papier) {
  const m = (x) => (rechts ? 200 - x : x);
  const boven = Math.min(n, 5), onder = Math.max(0, n - 5);
  const stroke = papier ? "#1f2540" : "rgba(31,37,64,.55)";
  let h = '<ellipse cx="' + m(58) + '" cy="60" rx="44" ry="38" transform="rotate(' + (rechts ? 18 : -18) + " " + m(58) + ' 60)" fill="' + (papier ? "#fff" : kleur[0]) + '" stroke="' + stroke + '" stroke-width="2.5"' + (leeg ? ' stroke-dasharray="7 6"' : "") + "/>"
    + '<ellipse cx="' + m(66) + '" cy="122" rx="32" ry="28" transform="rotate(' + (rechts ? -20 : 20) + " " + m(66) + ' 122)" fill="' + (papier ? "#fff" : kleur[1]) + '" stroke="' + stroke + '" stroke-width="2.5"' + (leeg ? ' stroke-dasharray="7 6"' : "") + "/>";
  if (!leeg) {
    (DOB[boven] || []).forEach(([dx, dy]) => { h += '<circle cx="' + m(58 + dx * 17) + '" cy="' + (60 + dy * 15) + '" r="7.5" fill="#1f2540"/>'; });
    (DOB[onder] || []).forEach(([dx, dy]) => { h += '<circle cx="' + m(66 + dx * 12) + '" cy="' + (122 + dy * 11) + '" r="6" fill="#1f2540"/>'; });
  }
  return h;
}
function vlinder(links, rechts, kleur, opts) {
  const o = opts || {};
  return '<svg class="vlinder" viewBox="0 0 200 165" aria-hidden="true">'
    + vleugel(links, false, kleur, o.linksLeeg, o.papier) + vleugel(rechts, true, kleur, o.rechtsLeeg, o.papier)
    + '<path d="M96 30c-6-14-14-20-22-22M104 30c6-14 14-20 22-22" fill="none" stroke="#1f2540" stroke-width="2.5" stroke-linecap="round"/>'
    + '<ellipse cx="100" cy="92" rx="' + (o.label ? 15 : 8) + '" ry="58" fill="#3b3f5c"/><circle cx="100" cy="32" r="10" fill="#3b3f5c"/>'
    + (o.label ? '<text x="100" y="100" text-anchor="middle" font-family="Baloo 2,system-ui,sans-serif" font-weight="800" font-size="22" fill="#fff">' + o.label + "</text>" : "") + "</svg>";
}

function vraagVlinder(niveau) {
  const kleur = kies(VLKLEUR);
  let n, ant, links, rechts, vraag, opts = {};
  if (niveau === "dubbel5") { n = 1 + Math.floor(Math.random() * 5); ant = 2 * n; links = n; rechts = 0; opts.rechtsLeeg = true; vraag = "Hoeveel stippen heeft de vlinder samen?"; }
  else if (niveau === "dubbel10") { n = 2 + Math.floor(Math.random() * 9); ant = 2 * n; links = n; rechts = 0; opts.rechtsLeeg = true; vraag = "Hoeveel stippen heeft de vlinder samen?"; }
  else if (niveau === "helft") { n = 1 + Math.floor(Math.random() * 10); ant = n; links = 0; rechts = 0; opts = { linksLeeg: true, rechtsLeeg: true, label: 2 * n }; vraag = "Deze vlinder heeft " + 2 * n + " stippen. Hoeveel op elke kant?"; }
  else { n = 2 + Math.floor(Math.random() * 8); ant = 2 * n + 1; const om = Math.random() < .5; links = om ? n + 1 : n; rechts = om ? n : n + 1; vraag = "Bijna dubbel! Hoeveel stippen samen?"; }
  const opties = new Set([ant]);
  for (const d of hussel([-1, 1, -2, 2])) { const o = ant + d; if (opties.size < 3 && o >= 1 && o <= 21) opties.add(o); }
  return { id: niveau + n + (links > rechts ? "l" : ""), niveau, n, ant, links, rechts, kleur, opts, vraag, opties: [...opties].sort((a, b) => a - b) };
}
const vlUitleg = (v) => v.niveau === "helft" ? "De helft van " + 2 * v.n + " is " + v.n + ": " + v.n + " en " + v.n + " is " + 2 * v.n + "."
  : v.niveau === "bijna" ? v.links + " + " + v.rechts + ": dubbel " + v.n + " is " + 2 * v.n + ", en nog 1 erbij is " + v.ant + "."
  : "Dubbel " + v.n + " is " + v.ant + ": " + v.n + " + " + v.n + " = " + v.ant + ".";

function tekenVlinder(v, veld) {
  veld.innerHTML = '<div class="vraagtekst klein">' + v.vraag + " " + E.spreekKnop(v.vraag) + '</div><div class="vlvak" id="vlvak">' + vlinder(v.links, v.rechts, v.kleur, v.opts) + "</div>";
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: String(o), goed: o === v.ant })),
    () => {
      const l = v.niveau === "bijna" ? v.links : v.n, r = v.niveau === "bijna" ? v.rechts : v.n;
      $("vlvak").innerHTML = vlinder(l, r, v.kleur, { label: v.niveau === "helft" ? 2 * v.n : "" }); $("vlvak").classList.add("klaar");
      E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + v.ant + "</b><small>" + vlUitleg(v) + "</small>");
    },
    (o) => E.fout(v.niveau === "helft" ? "Dan heeft hij " + o.tekst + " + " + o.tekst + " = " + 2 * +o.tekst + " stippen. Dat zijn er " + (2 * +o.tekst < 2 * v.n ? "te weinig." : "te veel.")
      : "Nog niet. " + (v.niveau === "bijna" ? "Tip: doe eerst dubbel " + v.n + "." : "Aan de andere kant zitten precies evenveel stippen als hier.")),
    "getallen"));
}

E.init({
  id: "vlinderdubbel",
  papierOpdracht: (n) => (n === "helft" ? "Teken op elke kant evenveel stippen. Hoeveel stippen op elke kant?" : n === "bijna" ? "Hoeveel stippen heeft de vlinder samen? Denk aan dubbel en nog 1." : "Teken de stippen aan de andere kant: precies hetzelfde. Hoeveel stippen samen?"),
  papierAantal: 8,
  papier: (v) => '<div class="pvlinder">' + vlinder(v.links, v.rechts, v.kleur, { ...v.opts, papier: true }) + '<div class="pklein">' + (v.niveau === "helft" ? "Elke kant:" : "Samen:") + " " + pLijn("54px") + "</div></div>",
  antwoord: (v) => (v.niveau === "helft" ? 2 * v.n + " = <b>" + v.n + "</b> + <b>" + v.n + "</b>" : v.links + " + " + (v.niveau === "bijna" ? v.rechts : v.n) + " = <b>" + v.ant + "</b>"),
  niveaus: {
    dubbel5: { naam: "Dubbel tot 10", klein: "groep 3", tekst: "Eén kant heeft 1 tot 5 stippen. De andere kant is precies hetzelfde. Hoeveel samen?" },
    dubbel10: { naam: "Dubbel tot 20", klein: "groep 3", tekst: "Tot 10 stippen op een kant. Zie je 5 boven en de rest onder?" },
    helft: { naam: "De helft", klein: "groep 3-4", tekst: "Je weet hoeveel stippen de vlinder heeft. Hoeveel zitten er op elke kant?" },
    bijna: { naam: "Bijna dubbel", klein: "groep 3-4", tekst: "Eén kant heeft er één meer: 6 + 7 is dubbel 6 en nog 1." },
  },
  standaard: "dubbel5",
  groepNaarNiveau: { "3": "dubbel5", "4": "bijna" },
  vraag: vraagVlinder,
  teken: tekenVlinder,
  onthoud: 6,
});
