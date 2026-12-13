/* Zinnenbouwer: zet de woorden in de goede volgorde. Een zin begint met een hoofdletter en eindigt met een punt of vraagteken.
   Na | staan andere volgordes die ook goed zijn. */
const ZINNEN = {
  kort: ["Ik eet een appel.", "De kat drinkt melk.", "Wij gaan naar school.", "Mijn fiets is rood.", "Tim heeft een hond.", "Het regent heel hard.", "Ik lees een boek.",
    "De vogel zingt mooi.", "Mama bakt een taart.", "De bus is te laat.", "Ik heb een nieuwe jas.", "De brandweer blust het vuur.", "Het konijn eet een wortel.",
    "De baby slaapt in bed.", "Mijn opa heeft een baard.", "De juf leest een boek voor."],
  lang: ["Na school gaan wij naar de speeltuin.", "In de winter is het vaak koud.", "Mijn broer kan heel hard fietsen.", "De poes ligt lekker in de zon.",
    "Het konijn eet een grote oranje wortel.", "Op het dak zit een zwarte kraai.", "De kinderen bouwen een hut in het bos.|De kinderen bouwen in het bos een hut.",
    "Ik krijg een cadeau voor mijn verjaardag.|Ik krijg voor mijn verjaardag een cadeau.", "Vandaag gaan wij zwemmen in het zwembad.|Vandaag gaan wij in het zwembad zwemmen.",
    "Mijn zus heeft een rode jas met stippen.", "De hond rent achter de bal aan.", "Morgen komt mijn oma bij ons eten."],
  vraag: ["Waar is mijn jas?", "Hoe laat is het?", "Wil je een koekje?", "Heb jij mijn pen gezien?", "Wie heeft er dorst?", "Waarom huilt de baby?", "Mag ik naar buiten?",
    "Hoeveel kinderen zitten in de klas?", "Kun jij mij even helpen?", "Wat eten we vanavond?", "Waar woont jouw opa?", "Ga jij mee naar de markt?|Ga jij naar de markt mee?"],
};

function vraagZin(niveau) {
  const zin = kies(ZINNEN[niveau]), varianten = zin.split("|");
  const teken = varianten[0].slice(-1);
  const orders = [...new Set(varianten)].map((z) => z.slice(0, -1).split(" "));
  let tegels;
  do tegels = hussel(orders[0]); while (tegels.join(" ") === orders[0].join(" "));
  return { id: varianten[0], zin: varianten[0], orders, tegels, teken };
}

function tekenZin(v, veld) {
  const gelegd = [];
  veld.innerHTML = '<div class="vraagtekst klein">Zet de woorden in de goede volgorde.</div><div class="zbzin" id="zbzin"><span class="zbleeg">tik op het eerste woord</span><span class="zbteken">' + v.teken + '</span></div><div class="zbtegels" id="zbtegels"></div>';
  const bak = $("zbtegels");
  v.tegels.forEach((w) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "zbtegel"; b.textContent = w;
    b.addEventListener("click", () => {
      if (E.spel.klaar || b.classList.contains("weg")) return;
      const kan = v.orders.filter((o) => gelegd.every((g, i) => o[i] === g)).map((o) => o[gelegd.length]);
      if (kan.includes(w)) {
        gelegd.push(w); b.classList.add("weg");
        const zin = $("zbzin"); zin.querySelector(".zbleeg")?.remove();
        const s = document.createElement("span"); s.className = "zbwoord"; s.textContent = w; zin.insertBefore(s, zin.querySelector(".zbteken"));
        if (gelegd.length === v.orders[0].length) { zin.classList.add("klaar"); E.goed((E.spel.mis ? "Ja, nu klopt de zin! " : "Goed zo! ") + "<small>" + esc(gelegd.join(" ") + v.teken) + "</small>"); }
      } else {
        E.schud(b);
        E.fout(gelegd.length === 0 ? "Een zin begint met een <b>hoofdletter</b>. Welk woord heeft er een?" : "Dat woord past hier nog niet. Lees wat er al staat: <b>" + esc(gelegd.join(" ")) + " ...</b>");
      }
    });
    bak.appendChild(b);
  });
}

E.init({
  id: "zinnenbouwer",
  papierOpdracht: "Zet de woorden in de goede volgorde. Schrijf de zin op de lijn. Vergeet de hoofdletter en de punt of het vraagteken niet!",
  papierAantal: 8, papierKolommen: 1,
  papier: (v) => '<div class="pzb"><div class="pzbtegels">' + v.tegels.map((w) => '<span class="pk">' + esc(w) + "</span>").join("") + '<span class="pzbteken">' + v.teken + '</span></div><div class="pzblijn"></div></div>',
  antwoord: (v) => esc(v.zin) + (v.orders.length > 1 ? " <small>(ook goed: " + esc(v.orders.slice(1).map((o) => o.join(" ") + v.teken).join(" / ")) + ")</small>" : ""),
  niveaus: {
    kort: { naam: "Korte zinnen", klein: "groep 4", tekst: "Zinnen van 4 tot 6 woorden: De kat drinkt melk." },
    lang: { naam: "Lange zinnen", klein: "groep 4-5", tekst: "Zinnen van 6 tot 8 woorden. Soms is er meer dan één goede volgorde." },
    vraag: { naam: "Vragen", klein: "groep 4", tekst: "Vraagzinnen met een vraagteken: Waar is mijn jas?" },
  },
  standaard: "kort",
  groepNaarNiveau: { "3": "kort", "4": "kort", "5": "lang" },
  vraag: vraagZin,
  teken: tekenZin,
  onthoud: 12,
});
