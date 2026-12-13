/* Werkwoordenkraker: kies de goede vorm. [zin met ___, hele werkwoord, goed, fout, fout, uitleg] */
const KOF = "Zit de laatste letter van de stam in <b>'t kofschip</b> (t, k, f, s, ch, p)? ";
const WW = {
  tt: [
    ["Ik ___ het een mooi boek.", "vinden", "vind", "vindt", "vint", "<b>ik</b> + stam: ik vind."],
    ["Hij ___ later dokter.", "worden", "wordt", "word", "wort", "<b>hij</b> + stam + t: word + t = wordt."],
    ["Zij ___ elke dag naar school.", "fietsen", "fietst", "fiets", "fietsd", "<b>zij</b> + stam + t: zij fietst."],
    ["Jij ___ heel hard.", "lopen", "loopt", "loop", "loopd", "<b>jij</b> + stam + t: jij loopt."],
    ["Mijn moeder ___ de auto.", "rijden", "rijdt", "rijd", "rijt", "mijn moeder = <b>zij</b>: stam + t. rijd + t = rijdt."],
    ["Ik ___ van pannenkoeken.", "houden", "houd", "houdt", "hout", "<b>ik</b> + stam: ik houd."],
    ["Het ___ al donker.", "worden", "wordt", "word", "wort", "<b>het</b> + stam + t: word + t = wordt."],
    ["Opa ___ elke ochtend de krant.", "lezen", "leest", "lees", "leesd", "opa = <b>hij</b>: stam + t. Hij leest."],
    ["De juf ___ een spannend verhaal.", "vertellen", "vertelt", "verteld", "vertel", "de juf = <b>zij</b>: stam + t. Verteld met een d is het voltooid deelwoord."],
    ["Hij ___ zijn gum niet.", "vinden", "vindt", "vind", "vint", "<b>hij</b> + stam + t: vind + t = vindt."],
    ["Ik ___ al tien minuten op de bus.", "wachten", "wacht", "wachtt", "wachd", "<b>ik</b> + stam: ik wacht. De stam eindigt al op een t."],
    ["De hond ___ naar de postbode.", "blaffen", "blaft", "blaf", "blafd", "de hond = <b>hij</b>: stam + t. Hij blaft."],
    ["Ik ___ in een groot huis.", "wonen", "woon", "woont", "woond", "<b>ik</b> + stam: ik woon."],
    ["Het ___ de hele dag.", "regenen", "regent", "regen", "regend", "<b>het</b> + stam + t: het regent."],
    ["Mijn broer ___ me met mijn huiswerk.", "helpen", "helpt", "help", "helpd", "mijn broer = <b>hij</b>: stam + t. Hij helpt."],
    ["Ik ___ nu naar huis.", "rijden", "rijd", "rijdt", "rijt", "<b>ik</b> + stam: ik rijd."],
    ["Jij ___ altijd het hardst.", "lachen", "lacht", "lach", "lachd", "<b>jij</b> + stam + t: jij lacht."],
    ["Zij ___ een brief aan haar oma.", "schrijven", "schrijft", "schrijf", "schrijfd", "<b>zij</b> + stam + t: zij schrijft."],
  ],
  inv: [
    ["___ jij later ook dokter?", "worden", "Word", "Wordt", "Wort", "<b>jij</b> staat achter het werkwoord: dan géén t. Word jij?"],
    ["Wat ___ jij van dit boek?", "vinden", "vind", "vindt", "vint", "<b>jij</b> staat achter het werkwoord: geen t. Vind jij?"],
    ["Morgen ___ jij twaalf jaar.", "worden", "word", "wordt", "wort", "<b>jij</b> staat achter het werkwoord: geen t."],
    ["Waarom ___ jij zo hard?", "lopen", "loop", "loopt", "loopd", "<b>jij</b> staat achter het werkwoord: geen t. Loop jij?"],
    ["Waar ___ jij?", "wonen", "woon", "woont", "woond", "<b>jij</b> staat achter het werkwoord: geen t. Woon jij?"],
    ["Vanavond ___ jij een film.", "kijken", "kijk", "kijkt", "kijkd", "<b>jij</b> staat achter het werkwoord: geen t."],
    ["Hoe laat ___ jij met de les?", "beginnen", "begin", "begint", "beginnd", "<b>jij</b> staat achter het werkwoord: geen t. Begin jij?"],
    ["Jij ___ morgen bij opa.", "slapen", "slaapt", "slaap", "slaapd", "Hier staat <b>jij vóór</b> het werkwoord: dan wél een t. Jij slaapt."],
    ["Wat ___ jouw broer later?", "worden", "wordt", "word", "wort", "Pas op: <b>jouw broer</b> is hij. Dus wél een t: wordt jouw broer?"],
    ["Waar ___ je zus?", "wonen", "woont", "woon", "woond", "<b>je zus</b> is zij, niet jij. Dus wél een t: woont je zus?"],
    ["___ hij ook mee naar het feest?", "komen", "Komt", "Kom", "Komd", "Bij <b>hij</b> komt er altijd een t bij, ook als hij achter het werkwoord staat."],
    ["Waarom ___ hij niet?", "antwoorden", "antwoordt", "antwoord", "antwoort", "Bij <b>hij</b> komt er altijd een t bij: antwoord + t = antwoordt."],
    ["___ jij je jas niet?", "vinden", "Vind", "Vindt", "Vint", "<b>jij</b> staat achter het werkwoord: geen t."],
    ["Dan ___ jij de winnaar!", "worden", "word", "wordt", "wort", "<b>jij</b> staat achter het werkwoord: geen t."],
    ["Jij ___ de mooiste tekening.", "maken", "maakt", "maak", "maakd", "Hier staat <b>jij vóór</b> het werkwoord: dan wél een t. Jij maakt."],
    ["Hoe ___ jij die som op?", "oplossen", "los", "lost", "losd", "<b>jij</b> staat achter het werkwoord: geen t. Los jij?"],
  ],
  vt: [
    ["Gisteren ___ ik naar school.", "fietsen", "fietste", "fietsde", "fietsten", KOF + "De s wel, dus <b>-te</b>: fietste."],
    ["Vorige week ___ wij voetbal.", "spelen", "speelden", "speelten", "speelde", KOF + "De l niet, dus -de. Bij <b>wij</b>: <b>-den</b>."],
    ["Hij ___ zijn huiswerk.", "maken", "maakte", "maakde", "maakten", KOF + "De k wel, dus <b>-te</b>: maakte."],
    ["Ik ___ heel lang op de bus.", "wachten", "wachtte", "wachte", "wachtde", "Stam <b>wacht</b> + te = wachtte, met twee keer t."],
    ["Mijn zus ___ om de grap.", "lachen", "lachte", "lachde", "lachten", KOF + "De ch wel, dus <b>-te</b>: lachte."],
    ["De hond ___ de hele nacht.", "blaffen", "blafte", "blafde", "blaften", KOF + "De f wel, dus <b>-te</b>: blafte."],
    ["Ik ___ mijn oma.", "bellen", "belde", "belte", "belden", KOF + "De l niet, dus <b>-de</b>: belde."],
    ["Hij ___ niet op mijn vraag.", "antwoorden", "antwoordde", "antwoorde", "antwoordte", "Stam <b>antwoord</b> + de = antwoordde, met twee keer d."],
    ["Wij ___ een hut in het bos.", "bouwen", "bouwden", "bouwten", "bouwde", KOF + "De w niet, dus -de. Bij <b>wij</b>: <b>-den</b>."],
    ["Vroeger ___ ik in Utrecht.", "wonen", "woonde", "woonte", "woonden", KOF + "De n niet, dus <b>-de</b>: woonde."],
    ["Vorig jaar ___ wij naar Groningen.", "verhuizen", "verhuisden", "verhuisten", "verhuizden", "Kijk naar het hele werkwoord: verhui<b>z</b>en. De z zit niet in 't kofschip, dus <b>-den</b>."],
    ["Mijn opa ___ in Amerika.", "leven", "leefde", "leefte", "leevde", "Kijk naar het hele werkwoord: le<b>v</b>en. De v zit niet in 't kofschip, dus <b>-de</b>."],
    ["De juf ___ ons een verhaal.", "vertellen", "vertelde", "vertelte", "vertelden", KOF + "De l niet, dus <b>-de</b>: vertelde."],
    ["Ik ___ de bal uit de sloot.", "pakken", "pakte", "pakde", "pakten", KOF + "De k wel, dus <b>-te</b>: pakte."],
    ["Gisteren ___ wij pannenkoeken.", "bakken", "bakten", "bakden", "bakte", KOF + "De k wel, dus -te. Bij <b>wij</b>: <b>-ten</b>."],
    ["Het ___ de hele dag.", "regenen", "regende", "regente", "regenden", KOF + "De n niet, dus <b>-de</b>: regende."],
    ["Ik ___ de hele middag.", "dansen", "danste", "dansde", "dansten", KOF + "De s wel, dus <b>-te</b>: danste."],
    ["Hij ___ tegen de deur.", "duwen", "duwde", "duwte", "duwden", KOF + "De w niet, dus <b>-de</b>: duwde."],
  ],
  vd: [
    ["Ik heb mijn huiswerk ___.", "maken", "gemaakt", "gemaakd", "gemaak", KOF + "De k wel, dus <b>t</b>: gemaakt."],
    ["Hij heeft een brief ___.", "versturen", "verstuurd", "verstuurt", "verstuurdt", "Maak het langer: de verstuur<b>d</b>e brief. Dus met een d."],
    ["Wij hebben buiten ___.", "spelen", "gespeeld", "gespeelt", "gespeeldt", KOF + "De l niet, dus <b>d</b>: gespeeld."],
    ["Ze heeft het raam ___.", "openen", "geopend", "geopent", "geopendt", "Maak het langer: het geopen<b>d</b>e raam. Dus met een d."],
    ["De juf heeft het ons ___.", "vertellen", "verteld", "vertelt", "verteldt", "Maak het langer: het vertel<b>d</b>e verhaal. Dus met een d."],
    ["Het is gisteren ___.", "gebeuren", "gebeurd", "gebeurt", "gebeurdt", "Maak het langer: het gebeur<b>d</b>e ongeluk. Dus met een d."],
    ["Wij hebben lang ___.", "wachten", "gewacht", "gewachtt", "gewachd", "Ge + stam <b>wacht</b>. De t zit er al, er komt geen tweede t bij."],
    ["Ik ben naar huis ___.", "fietsen", "gefietst", "gefietsd", "gefiets", KOF + "De s wel, dus <b>t</b>: gefietst."],
    ["Opa heeft me ___.", "bellen", "gebeld", "gebelt", "gebeldt", KOF + "De l niet, dus <b>d</b>: gebeld."],
    ["We zijn vorig jaar ___.", "verhuizen", "verhuisd", "verhuist", "verhuizd", "Kijk naar verhui<b>z</b>en: de z zit niet in 't kofschip, dus <b>d</b>. Je schrijft wel een s."],
    ["Hij heeft de bal ___.", "pakken", "gepakt", "gepakd", "gepak", KOF + "De k wel, dus <b>t</b>: gepakt."],
    ["De hond heeft de hele nacht ___.", "blaffen", "geblaft", "geblafd", "geblaf", KOF + "De f wel, dus <b>t</b>: geblaft."],
    ["Ik heb een hut ___.", "bouwen", "gebouwd", "gebouwt", "gebouwdt", KOF + "De w niet, dus <b>d</b>: gebouwd."],
    ["Ze heeft het goed ___.", "antwoorden", "geantwoord", "geantwoordt", "geantwoordd", "Ge + stam <b>antwoord</b>. De d zit er al, er komt geen tweede d bij."],
    ["Ik heb het je ___.", "beloven", "beloofd", "belooft", "beloofdt", "Kijk naar belo<b>v</b>en: de v zit niet in 't kofschip, dus <b>d</b>. Je schrijft wel een f."],
    ["Mama heeft de hele dag ___.", "werken", "gewerkt", "gewerkd", "gewerk", KOF + "De k wel, dus <b>t</b>: gewerkt."],
    ["Hij heeft zijn kamer ___.", "verven", "geverfd", "geverft", "geverfdt", "Kijk naar ver<b>v</b>en: de v zit niet in 't kofschip, dus <b>d</b>."],
    ["Het heeft de hele dag ___.", "regenen", "geregend", "geregent", "geregendt", KOF + "De n niet, dus <b>d</b>: geregend."],
  ],
};

function vraagWW(niveau) {
  const bron = niveau === "mix" ? kies([WW.tt, WW.inv, WW.vt, WW.vd]) : WW[niveau];
  const [zin, inf, goed, f1, f2, uitleg] = kies(bron);
  return { id: zin, zin, inf, goed, fout: [f1, f2], uitleg };
}

function tekenWW(v, veld) {
  const [voor, na] = v.zin.split("___");
  veld.innerHTML = '<div class="vraagtekst klein">Kies de goede vorm van <b class="inf">' + esc(v.inf) + "</b></div>"
    + '<div class="wwzin">' + esc(voor) + '<span class="gat" id="wwVak">?</span>' + esc(na) + "</div>";
  veld.appendChild(keuzeKnoppen(hussel([{ tekst: v.goed, goed: true }, ...v.fout.map((f) => ({ tekst: f }))]),
    () => {
      $("wwVak").textContent = v.goed; $("wwVak").classList.add("ingevuld");
      E.goed((E.spel.mis ? "Ja, het is <b>" : "Gekraakt! Het is <b>") + esc(v.goed) + "</b>.<small>" + v.uitleg + "</small>");
    },
    () => E.fout("Nog niet. Wie doet het? En is het nu, vroeger of al klaar?"), "drie ww"));
}

E.init({
  id: "werkwoorden",
  papierOpdracht: "Schrijf het werkwoord in de goede vorm op de lijn. Het hele werkwoord staat tussen haakjes.",
  papierKolommen: 1, papierAantal: 14,
  papier: (v) => esc(v.zin).replace("___", pLijn("120px")) + ' <span class="pklein">(' + esc(v.inf) + ")</span>",
  antwoord: (v) => esc(v.zin).replace("___", "<b>" + esc(v.goed) + "</b>"),
  niveaus: {
    tt: { naam: "Nu", klein: "groep 6", tekst: "Tegenwoordige tijd: ik vind, hij vindt, het wordt." },
    inv: { naam: "Jij achteraan", klein: "groep 6-7", tekst: "Word jij? Vind jij? En pas op: wordt jouw broer?" },
    vt: { naam: "Vroeger", klein: "groep 7", tekst: "Verleden tijd met 't kofschip: fietste, belde, verhuisde." },
    vd: { naam: "Al klaar", klein: "groep 7-8", tekst: "Voltooid deelwoord: gemaakt, verteld, gebeurd." },
    mix: { naam: "Alles door elkaar", klein: "groep 8", tekst: "Alle soorten door elkaar, zoals in een echte toets." },
  },
  standaard: "tt",
  groepNaarNiveau: { "6": "tt", "7": "vt", "8": "mix" },
  vraag: vraagWW,
  teken: tekenWW,
  onthoud: 25,
});
