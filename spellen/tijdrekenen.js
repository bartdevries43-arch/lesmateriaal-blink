/* Tijdrekenen: eindtijd, tijdsduur en begintijd met de 24-uursklok. Rekenen gaat via het hele uur (rijgen). */
const rndT = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const klok = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
const duur = (m) => m < 60 ? m + " minuten" : m % 60 === 0 ? m / 60 + " uur" : Math.floor(m / 60) + " uur en " + (m % 60) + " minuten";
const u = (h, m) => h * 60 + m;
/* b = begintijd, d = duur; tijden in minuten na middernacht. bereik in [van, tot] voor de begintijd. */
const SITUATIES = [
  { van: u(13, 0), tot: u(19, 30), d: [85, 145],
    eind: (B, D) => `De film begint om ${B}. Hij duurt ${D}. Hoe laat is de film afgelopen?`,
    duur: (B, E) => `De film begint om ${B} en is om ${E} afgelopen. Hoe lang duurt de film?`,
    begin: (E, D) => `De film is om ${E} afgelopen. Hij duurde ${D}. Hoe laat begon de film?` },
  { van: u(6, 0), tot: u(17, 0), d: [25, 170],
    eind: (B, D) => `De trein vertrekt om ${B}. De reis duurt ${D}. Hoe laat komt de trein aan?`,
    duur: (B, E) => `De trein vertrekt om ${B} en komt om ${E} aan. Hoe lang duurt de reis?`,
    begin: (E, D) => `De trein komt om ${E} aan. De reis duurde ${D}. Hoe laat vertrok de trein?` },
  { van: u(15, 30), tot: u(18, 30), d: [60, 105],
    eind: (B, D) => `De voetbaltraining begint om ${B} en duurt ${D}. Hoe laat is de training klaar?`,
    duur: (B, E) => `De voetbaltraining begint om ${B} en is om ${E} klaar. Hoe lang duurt de training?`,
    begin: (E, D) => `De voetbaltraining is om ${E} klaar. Hij duurde ${D}. Hoe laat begon de training?` },
  { van: u(10, 0), tot: u(16, 30), d: [25, 75],
    eind: (B, D) => `De taart gaat om ${B} in de oven. Hij moet er ${D} in blijven. Hoe laat haal je de taart eruit?`,
    duur: (B, E) => `De taart gaat om ${B} in de oven en komt er om ${E} uit. Hoe lang zat de taart in de oven?`,
    begin: (E, D) => `Om ${E} haal je de taart uit de oven. Hij zat er ${D} in. Hoe laat ging de taart de oven in?` },
  { van: u(6, 0), tot: u(18, 0), d: [100, 175],
    eind: (B, D) => `Het vliegtuig naar Spanje vertrekt om ${B}. De vlucht duurt ${D}. Hoe laat landt het vliegtuig?`,
    duur: (B, E) => `Het vliegtuig naar Spanje vertrekt om ${B} en landt om ${E}. Hoe lang duurt de vlucht?`,
    begin: (E, D) => `Het vliegtuig uit Spanje landt om ${E}. De vlucht duurde ${D}. Hoe laat vertrok het vliegtuig?` },
  { van: u(7, 30), tot: u(9, 30), d: [35, 110],
    eind: (B, D) => `De bus van het schoolreisje vertrekt om ${B}. De rit duurt ${D}. Hoe laat is de bus bij het pretpark?`,
    duur: (B, E) => `De bus van het schoolreisje vertrekt om ${B} en is om ${E} bij het pretpark. Hoe lang duurt de rit?`,
    begin: (E, D) => `De bus van het schoolreisje is om ${E} bij het pretpark. De rit duurde ${D}. Hoe laat vertrok de bus?` },
  { van: u(15, 0), tot: u(18, 30), d: [30, 75],
    eind: (B, D) => `De zwemles begint om ${B} en duurt ${D}. Hoe laat is de zwemles afgelopen?`,
    duur: (B, E) => `De zwemles begint om ${B} en is om ${E} afgelopen. Hoe lang duurt de zwemles?`,
    begin: (E, D) => `De zwemles is om ${E} afgelopen. Hij duurde ${D}. Hoe laat begon de zwemles?` },
  { van: u(19, 0), tot: u(20, 30), d: [70, 130],
    eind: (B, D) => `Het concert begint om ${B} en duurt ${D}. Hoe laat is het concert afgelopen?`,
    duur: (B, E) => `Het concert begint om ${B} en is om ${E} afgelopen. Hoe lang duurt het concert?`,
    begin: (E, D) => `Het concert is om ${E} afgelopen. Het duurde ${D}. Hoe laat begon het concert?` },
];

/* Rijgen: van a naar b (a < b) via het eerstvolgende hele uur, dan hele uren, dan de rest. */
function stappen(a, b) {
  const s = []; let t = a;
  const heel = Math.ceil(t / 60) * 60;
  if (t % 60 && heel <= b) { s.push([t, heel, heel - t]); t = heel; }
  if (b - t >= 60) { const h = Math.floor((b - t) / 60) * 60; s.push([t, t + h, h]); t += h; }
  if (b > t) s.push([t, b, b - t]);
  return s;
}
const stapTekst = (m) => m >= 60 && m % 60 === 0 ? "+ " + m / 60 + " uur" : "+ " + m + " min";

function vraagTijd(niveau) {
  const soort = niveau === "mix" ? kies(["eind", "duur", "begin"]) : niveau;
  let s, b, d, p = 0;
  do {
    s = kies(SITUATIES);
    b = rndT(s.van / 5, s.tot / 5) * 5; d = rndT(s.d[0] / 5, s.d[1] / 5) * 5;
    p++;
  } while (p < 200 && (b % 60 === 0 && Math.random() < .8 || Math.floor((b + d) / 60) === Math.floor(b / 60) || (b + d) % 60 === 0 && Math.random() < .7));
  const e = b + d;
  let tekst, goed, fouten, fmt;
  if (soort === "eind") { tekst = s.eind(klok(b), duur(d)); goed = e; fouten = [e - 60, e + 60, e - 10, e + 10]; fmt = klok; }
  else if (soort === "begin") { tekst = s.begin(klok(e), duur(d)); goed = b; fouten = [b + 60, b - 60, b + 10, b - 10]; fmt = klok; }
  else {
    tekst = s.duur(klok(b), klok(e)); goed = d; fmt = duur;
    // valkuil: rekenen alsof een uur 100 minuten heeft (11:20 − 09:45 = 1.75 → "1 uur en 75 min" = 40 minuten te veel)
    // die fout ontstaat alleen als de minuten van de eindtijd kleiner zijn dan die van de begintijd
    fouten = e % 60 < b % 60 ? [d + 40, d - 60, d + 60, d - 10, d + 10] : [d - 60, d + 60, d - 10, d + 10];
  }
  const o = [goed];
  const eerst = fouten.slice(0, soort === "duur" ? (e % 60 < b % 60 ? 1 : 0) : 2).filter((x) => x > 0 && x < 24 * 60);
  for (const x of [...eerst, ...hussel(fouten)]) if (o.length < 3 && x > 0 && x < 24 * 60 && !o.includes(x)) o.push(x);
  return { id: soort + b + ":" + d, soort, tekst, b, d, e, goed, fmt, opties: hussel(o) };
}

function rijgen(v, klaar) {
  const st = v.soort === "begin" ? stappen(v.b, v.e).reverse() : stappen(v.b, v.e);
  const rij = [];
  if (v.soort === "begin") {
    rij.push('<span class="trtijd">' + klok(v.e) + "</span>");
    st.forEach(([a, , m]) => rij.push('<span class="trstap">− ' + stapTekst(m).slice(2) + '</span><span class="trtijd' + (a === v.b ? " doel" : "") + '">' + (klaar || a !== v.b ? klok(a) : "?") + "</span>"));
  } else {
    rij.push('<span class="trtijd">' + klok(v.b) + "</span>");
    st.forEach(([, b2, m]) => rij.push('<span class="trstap">' + stapTekst(m) + '</span><span class="trtijd' + (b2 === v.e ? " doel" : "") + '">' + (klaar || v.soort !== "eind" || b2 !== v.e ? klok(b2) : "?") + "</span>"));
  }
  return '<div class="trrij">' + rij.join("") + "</div>";
}

function tekenTijd(v, veld) {
  const vraag = v.tekst;
  veld.innerHTML = '<div class="trsoort">' + { eind: "🏁 Hoe laat is het klaar?", duur: "⏱️ Hoe lang duurt het?", begin: "▶️ Hoe laat begon het?" }[v.soort] + '</div>'
    + '<div class="trvraag">' + vraag + " " + E.spreekKnop(vraag) + '</div><div id="trhulp" class="trhulp"></div>';
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: v.fmt(o), goed: o === v.goed })),
    () => { $("trhulp").innerHTML = '<div class="trlabel">Zo reken je het uit, via het hele uur:</div>' + rijgen(v, true) + (v.soort === "duur" ? '<div class="trsom">Samen: <b>' + duur(v.d) + "</b></div>" : "");
      E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + v.fmt(v.goed) + "</b>"); },
    (o) => {
      const eerste = stappen(v.b, v.e)[0];
      let t;
      if (v.soort === "duur" && o.tekst === duur(v.d + 40)) t = "Pas op: een uur heeft <b>60 minuten</b>, niet 100. Reken via het hele uur: van " + klok(v.b) + " naar " + klok(eerste[1]) + " is " + duur(eerste[2]) + ".";
      else if (v.soort === "begin") t = "Reken terug. Begin bij " + klok(v.e) + " en haal er " + duur(v.d) + " af. Tip: eerst terug naar een heel uur.";
      else t = "Reken via het hele uur: van " + klok(v.b) + " naar " + klok(eerste[1]) + " is " + duur(eerste[2]) + ". Hoeveel moet er dan nog bij?";
      E.fout(t);
    },
    "tijden" + (v.soort === "duur" ? " lang" : "")));
}

E.init({
  id: "tijdrekenen",
  papierOpdracht: (n) => (n === "begin" ? "Reken terug in de tijd." : "Reken met de tijd.") + " Schrijf je tussenstappen op, via het hele uur. Een uur heeft 60 minuten!",
  papierAantal: 8,
  papierKolommen: 2,
  papier: (v) => '<div class="ptr"><p>' + v.tekst + '</p><div class="ptrklad">Tussenstappen:</div><div class="ptrant">Antwoord: ' + pLijn(v.soort === "duur" ? "170px" : "90px") + "</div></div>",
  antwoord: (v) => "<b>" + v.fmt(v.goed) + "</b> (" + klok(v.b) + " + " + duur(v.d) + " = " + klok(v.e) + ")",
  niveaus: {
    eind: { naam: "Hoe laat is het klaar?", klein: "groep 5-6", tekst: "14:35 en 1 uur en 40 minuten later? Reken via het hele uur." },
    duur: { naam: "Hoe lang duurt het?", klein: "groep 6", tekst: "Van 09:45 tot 11:20. Hoeveel uur en minuten zit ertussen?" },
    begin: { naam: "Hoe laat begon het?", klein: "groep 6-7", tekst: "Terugrekenen: klaar om 16:15, het duurde 50 minuten." },
    mix: { naam: "Door elkaar", klein: "groep 6-7", tekst: "Lees goed wat er gevraagd wordt: eindtijd, tijdsduur of begintijd." },
  },
  standaard: "eind",
  groepNaarNiveau: { "5": "eind", "6": "duur", "7": "mix", "8": "mix" },
  vraag: vraagTijd,
  teken: tekenTijd,
  onthoud: 20,
});
