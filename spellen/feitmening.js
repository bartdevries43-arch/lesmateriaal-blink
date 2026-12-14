/* Feit of mening: een feit kun je nagaan (opzoeken, meten, tellen). Een mening is wat iemand vindt of denkt.
   Bij een mening staat het signaalwoord erbij. Alle feiten zijn echt waar, zodat er geen verwarring is. */
const FM = {
  makkelijk: [
    ["Amsterdam is de hoofdstad van Nederland.", "f", "opzoeken"],
    ["Een week heeft zeven dagen.", "f", "tellen"],
    ["Een spin heeft acht poten.", "f", "tellen"],
    ["Een jaar heeft twaalf maanden.", "f", "tellen"],
    ["Een gewone fiets heeft twee wielen.", "f", "tellen"],
    ["Pinguïns kunnen niet vliegen.", "f", "opzoeken"],
    ["Nederland heeft twaalf provincies.", "f", "opzoeken"],
    ["Een voetbalteam heeft elf spelers in het veld.", "f", "tellen"],
    ["Een olifant is groter dan een muis.", "f", "meten"],
    ["De zon komt op in het oosten.", "f", "opzoeken"],
    ["IJs smelt als het warm wordt.", "f", "proberen"],
    ["Pizza is het lekkerste eten dat er is.", "m", "lekkerste"],
    ["Ik vind voetbal een saaie sport.", "m", "vind"],
    ["Katten zijn leukere huisdieren dan honden.", "m", "leukere"],
    ["Rood is de mooiste kleur.", "m", "mooiste"],
    ["Rekenen is het leukste vak op school.", "m", "leukste"],
    ["De zomervakantie is veel te kort.", "m", "te kort"],
    ["Ik denk dat jij morgen de wedstrijd wint.", "m", "denk"],
    ["Spruitjes zijn vies.", "m", "vies"],
    ["De winter is het fijnste seizoen.", "m", "fijnste"],
    ["Dit is het beste boek dat ik ken.", "m", "beste"],
    ["Volgens mij gaat het vanmiddag regenen.", "m", "volgens mij"],
  ],
  moeilijk: [
    ["Katten slapen vaak meer dan twaalf uur per dag.", "f", "opzoeken"],
    ["De Efteling ligt in Kaatsheuvel.", "f", "opzoeken"],
    ["Er wonen meer dan zeventien miljoen mensen in Nederland.", "f", "opzoeken"],
    ["Een walvis is een zoogdier.", "f", "opzoeken"],
    ["Je hart pompt bloed door je lichaam.", "f", "opzoeken"],
    ["Een slak heeft geen botten.", "f", "opzoeken"],
    ["In de herfst vallen de bladeren van veel bomen.", "f", "zien"],
    ["De Waddeneilanden liggen in het noorden van Nederland.", "f", "opzoeken op de kaart"],
    ["Water bevriest bij 0 graden.", "f", "meten"],
    ["Een liter is hetzelfde als 1000 milliliter.", "f", "meten"],
    ["Kinderen moeten minder huiswerk krijgen.", "m", "moeten"],
    ["Een schooldag duurt te lang.", "m", "te lang"],
    ["Iedereen zou elke dag moeten sporten.", "m", "zou ... moeten"],
    ["Een hond is het beste huisdier voor een gezin.", "m", "beste"],
    ["Fietsen is de fijnste manier om naar school te gaan.", "m", "fijnste"],
    ["Op vrijdag zou school om twaalf uur uit moeten zijn.", "m", "zou ... moeten"],
    ["Die muziek is veel te hard.", "m", "te hard"],
    ["Italië is het mooiste land van Europa.", "m", "mooiste"],
    ["Het is zonde om oud brood weg te gooien.", "m", "zonde"],
    ["Een tablet is beter dan een boek om mee te leren.", "m", "beter"],
  ],
  /* één signaalwoord per zin: dat woord tikken de kinderen aan */
  signaal: [
    ["Spruitjes zijn vies.", "vies"],
    ["Ik denk dat Sam morgen jarig is.", "denk"],
    ["Dat was een saaie les.", "saaie"],
    ["Onze juf heeft een prachtige jas.", "prachtige"],
    ["Mijn broer heeft een stomme fiets.", "stomme"],
    ["Het museum in Leiden is interessant.", "interessant"],
    ["De film over dinosaurussen was spannend.", "spannend"],
    ["Zij heeft een lieve hond.", "lieve"],
    ["Ik vind dat iedereen de tafel helpt afruimen.", "vind"],
    ["Ons nieuwe huis heeft een mooie tuin.", "mooie"],
    ["Het eten op het schoolreisje was smerig.", "smerig"],
    ["Opa vertelt grappige verhalen over vroeger.", "grappige"],
    ["Dat is een gemene opmerking.", "gemene"],
    ["De nieuwe speeltuin is geweldig.", "geweldig"],
    ["Ik denk dat Lisa de race wint.", "denk"],
    ["Misschien komt oma vandaag op bezoek.", "Misschien"],
    ["Ik denk dat de bus vandaag later komt.", "denk"],
    ["Het nieuwe lied van die band is prachtig.", "prachtig"],
  ],
};
const woorden = (zin) => zin.replace(/[.,!?]/g, "").split(" ");

function vraagFM(niveau) {
  if (niveau === "signaal") { const [zin, sw] = kies(FM.signaal); return { id: zin, zin, soort: "m", sw, signaal: true }; }
  const lijst = niveau === "mix" ? [...FM.makkelijk, ...FM.moeilijk] : FM[niveau];
  const [zin, soort, extra] = kies(lijst);
  return { id: zin, zin, soort, extra, signaal: false };
}

function tekenFM(v, veld) {
  if (v.signaal) {
    veld.innerHTML = '<div class="fmsoort m">💬 mening</div><div class="vraagtekst klein">Deze zin is een mening. Tik op het <b>signaalwoord</b>. ' + E.spreekKnop(v.zin) + "</div>";
    const div = document.createElement("div"); div.className = "fmwoorden";
    woorden(v.zin).forEach((w) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "fmwoord"; b.textContent = w;
      b.addEventListener("click", () => {
        if (E.spel.klaar) return;
        if (w === v.sw) { b.classList.add("juist"); div.querySelectorAll(".fmwoord").forEach((x) => x !== b && x.classList.add("rest"));
          E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + esc(w) + "</b><small>Aan dit woord zie je dat het een mening is. Een ander kan het anders vinden.</small>"); }
        else { b.classList.add("weg"); E.fout("<b>" + esc(w) + "</b> is gewoon een woord in de zin. Welk woord laat zien wat iemand <b>vindt</b> of <b>denkt</b>?"); }
      });
      div.appendChild(b);
    });
    veld.appendChild(div);
    return;
  }
  veld.innerHTML = '<div class="fmzin" id="fmzin">“' + esc(v.zin) + '”</div><div class="vraagtekst klein">Is dit een feit of een mening? ' + E.spreekKnop(v.zin) + "</div>";
  veld.appendChild(keuzeKnoppen([{ html: "✅ Feit", tekst: "feit", goed: v.soort === "f" }, { html: "💬 Mening", tekst: "mening", goed: v.soort === "m" }],
    () => { $("fmzin").classList.add(v.soort === "f" ? "feit" : "mening");
      E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + (v.soort === "f" ? "Een feit" : "Een mening") + "</b><small>"
        + (v.soort === "f" ? "Dit kun je nagaan: " + v.extra + ". Het klopt, wat iemand er ook van vindt." : "Dit vindt iemand. Een ander kan het anders vinden. Signaalwoord: <b>" + esc(v.extra) + "</b>.") + "</small>"); },
    () => E.fout(v.soort === "f" ? "Kun je dit nagaan, bijvoorbeeld door het op te zoeken, te meten of te tellen? Dan is het een feit." : "Kan iemand anders dit anders vinden? Zoek een woord dat laat zien wat iemand vindt."),
    "fmkeuze"));
}

E.init({
  id: "feitmening",
  papierOpdracht: (n) => n === "signaal" ? "Deze zinnen zijn meningen. Onderstreep in elke zin het signaalwoord." : "Is het een feit of een mening? Zet een kring om het goede woord. Onderstreep bij een mening het signaalwoord.",
  papierAantal: 14,
  papierKolommen: 1,
  papier: (v) => '<div class="pfm"><span class="pfmzin">' + esc(v.zin) + "</span>" + (v.signaal ? "" : pKeuzes(["feit", "mening"], true)) + "</div>",
  antwoord: (v) => esc(v.zin) + " <b>" + (v.signaal ? esc(v.sw) : v.soort === "f" ? "feit" : "mening (" + esc(v.extra) + ")") + "</b>",
  niveaus: {
    makkelijk: { naam: "Feit of mening", klein: "groep 6-7", tekst: "Een spin heeft acht poten. Pizza is het lekkerste eten. Feit of mening?" },
    moeilijk: { naam: "Lastiger", klein: "groep 7-8", tekst: "Meningen zonder 'ik vind', zoals: kinderen moeten minder huiswerk krijgen." },
    signaal: { naam: "Signaalwoord", klein: "groep 7-8", tekst: "Tik op het woord dat laat zien dat het een mening is." },
    mix: { naam: "Door elkaar", klein: "groep 7-8", tekst: "Alle zinnen door elkaar." },
  },
  standaard: "makkelijk",
  groepNaarNiveau: { "6": "makkelijk", "7": "makkelijk", "8": "moeilijk" },
  vraag: vraagFM,
  teken: tekenFM,
  onthoud: 20,
});
