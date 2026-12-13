/* Spreekwoordenspel: wat betekent deze uitdrukking? [uitdrukking, betekenis, fout, fout, plaatje] */
const UITDR = {
  bekend: [
    ["met de deur in huis vallen", "meteen zeggen waar het om gaat", "struikelen als je binnenkomt", "onverwacht op bezoek komen", "🚪"],
    ["de kat uit de boom kijken", "eerst afwachten hoe iets loopt", "nieuwsgierig naar iets kijken", "iemand stiekem bespieden", "🐈"],
    ["iemand een hart onder de riem steken", "iemand moed geven", "verliefd worden op iemand", "iemand een cadeautje geven", "❤️"],
    ["twee vliegen in één klap slaan", "met één ding twee doelen bereiken", "heel snel boos worden", "twee keer hetzelfde doen", "🦟"],
    ["door de mand vallen", "betrapt worden, zodat blijkt hoe het echt zit", "per ongeluk iets kapotmaken", "ergens niet meer bij horen", "🧺"],
    ["iets door de vingers zien", "iets wat fout is niet bestraffen", "iets niet goed kunnen zien", "iets stiekem pakken", "🖐️"],
    ["een oogje in het zeil houden", "goed opletten", "even een dutje doen", "gaan zeilen op een meer", "👀"],
    ["uit de lucht vallen", "heel verbaasd zijn", "van een trap vallen", "plotseling heel moe zijn", "☁️"],
    ["iemand in de maling nemen", "iemand voor de gek houden", "iemand ergens mee naartoe nemen", "iemand helpen met een klusje", "🤡"],
    ["de spijker op de kop slaan", "precies zeggen hoe het zit", "iets kapot maken", "heel hard werken", "🔨"],
    ["iets onder de knie hebben", "iets goed kunnen", "pijn aan je knie hebben", "iets verstoppen", "🦵"],
    ["van een mug een olifant maken", "iets veel erger maken dan het is", "een heel mooie tekening maken", "dieren verzorgen", "🐘"],
    ["in de wolken zijn", "heel blij zijn", "heel hoog wonen", "in een vliegtuig zitten", "☁️"],
    ["ergens geen kaas van gegeten hebben", "ergens niets van weten", "geen honger hebben", "ergens niet van houden", "🧀"],
    ["je beste beentje voorzetten", "heel erg je best doen", "een stap naar voren zetten", "goed kunnen dansen", "🦶"],
    ["het hoofd boven water houden", "het nog net redden", "goed kunnen zwemmen", "niet bang zijn", "🏊"],
    ["boter op je hoofd hebben", "zelf doen waar je een ander op aanspreekt", "je haar niet gewassen hebben", "heel slim zijn", "🧈"],
    ["water naar de zee dragen", "iets nutteloos doen", "heel hard werken", "de zee schoonmaken", "🌊"],
    ["een kat in de zak kopen", "iets kopen dat tegenvalt", "een huisdier kopen", "iets heel goedkoop kopen", "🐈"],
    ["op je tenen lopen", "je zo inspannen dat het eigenlijk te veel is", "heel zachtjes lopen", "je groter voordoen dan je bent", "👣"],
  ],
  lastig: [
    ["roet in het eten gooien", "iemands plannen bederven", "slecht kunnen koken", "de schoorsteen vegen", "🍲"],
    ["iemand de wind uit de zeilen nemen", "iemand voor zijn, zodat zijn plan niet meer werkt", "iemand helpen met zeilen", "iemand rustig maken", "⛵"],
    ["tussen wal en schip vallen", "nergens bij horen, zodat niemand je helpt", "in het water vallen", "net op tijd zijn", "🚢"],
    ["de kool en de geit sparen", "iedereen tevreden willen houden", "zuinig zijn met eten", "goed voor dieren zorgen", "🐐"],
    ["zijn hart op de tong hebben", "zeggen wat je denkt en voelt", "heel zenuwachtig zijn", "veel snoep eten", "👅"],
    ["iemand het hemd van het lijf vragen", "iemand heel veel vragen stellen", "iemand om kleren vragen", "iemand iets heel duurs vragen", "👕"],
    ["met de handen in het haar zitten", "niet weten wat je moet doen", "je haar aan het kammen zijn", "heel moe zijn", "😩"],
    ["achter het net vissen", "te laat zijn en iets mislopen", "slecht kunnen vissen", "iets verkeerd doen", "🎣"],
    ["de klok horen luiden, maar niet weten waar de klepel hangt", "iets een beetje weten, maar niet precies", "altijd te laat komen", "slecht kunnen horen", "🔔"],
    ["het ijzer smeden als het heet is", "een kans meteen grijpen", "heel hard werken als het warm is", "snel boos worden", "⚒️"],
    ["een appeltje voor de dorst", "spaargeld voor later", "gezond tussendoortje", "een beloning na het sporten", "🍎"],
    ["over koetjes en kalfjes praten", "over gewone, onbelangrijke dingen praten", "over boerderijdieren praten", "ruzie maken", "🐄"],
    ["hoge bomen vangen veel wind", "wie bekend of belangrijk is, krijgt veel kritiek", "lange mensen hebben het snel koud", "bij storm vallen bomen om", "🌳"],
    ["ieder huisje heeft zijn kruisje", "iedereen heeft wel zorgen", "elk huis heeft een adres", "in elk dorp staat een kerk", "🏠"],
    ["zo gewonnen, zo geronnen", "wat je makkelijk krijgt, ben je ook makkelijk weer kwijt", "wie wint, mag een rondje rennen", "winnen is heel makkelijk", "💰"],
    ["wie niet waagt, die niet wint", "zonder iets te durven bereik je niets", "je moet altijd eerlijk spelen", "verliezen is niet erg", "🎲"],
    ["beter een goede buur dan een verre vriend", "aan iemand dichtbij heb je meer dan aan iemand ver weg", "buren zijn altijd aardig", "je moet niet verhuizen", "🏘️"],
    ["oost west, thuis best", "thuis is het het fijnst", "je moet de windrichtingen kennen", "op vakantie is het het leukst", "🧭"],
    ["de appel valt niet ver van de boom", "kinderen lijken op hun ouders", "fruit moet je snel opeten", "je moet dicht bij huis blijven", "🍏"],
    ["als de kat van huis is, dansen de muizen", "als de baas weg is, doet iedereen wat hij wil", "muizen houden van feestjes", "katten jagen 's nachts", "🐭"],
  ],
};

function vraagSpreek(niveau) {
  const bron = niveau === "mix" ? [...UITDR.bekend, ...UITDR.lastig] : UITDR[niveau];
  const [u, goed, f1, f2, p] = kies(bron);
  return { id: u, u, goed, fout: [f1, f2], p };
}

function tekenSpreek(v, veld) {
  veld.innerHTML = '<div class="plaatje klein">' + v.p + '</div><div class="vraagtekst klein">Wat betekent:</div><div class="uitdr">"' + esc(v.u) + '"</div>';
  veld.appendChild(keuzeKnoppen(hussel([{ tekst: v.goed, goed: true }, ...v.fout.map((f) => ({ tekst: f }))]),
    () => E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<small>\"" + esc(v.u) + "\" betekent: " + esc(v.goed) + ".</small>"),
    () => E.fout("Nee. Let op: de woorden betekenen het hier niet letterlijk."),
    "zinnen"));
}

E.init({
  id: "spreekwoorden",
  papierOpdracht: "Wat betekent de uitdrukking? Omcirkel de goede betekenis.",
  papierKolommen: 1, papierAantal: 6,
  papier: (v) => '"' + esc(v.u) + '"' + '<div class="pkeuzes lijst">' + hussel([v.goed, ...v.fout]).map((o) => '<span class="pk">' + esc(o) + "</span>").join("") + "</div>",
  antwoord: (v) => esc(v.u) + ": <b>" + esc(v.goed) + "</b>",
  niveaus: {
    bekend: { naam: "Bekend", klein: "groep 6-7", tekst: "Uitdrukkingen die je vaak hoort: de kat uit de boom kijken, iets onder de knie hebben." },
    lastig: { naam: "Lastig", klein: "groep 7-8", tekst: "Spreekwoorden en uitdrukkingen: roet in het eten gooien, achter het net vissen." },
    mix: { naam: "Door elkaar", klein: "groep 8", tekst: "Alle 40 door elkaar." },
  },
  standaard: "bekend",
  groepNaarNiveau: { "6": "bekend", "7": "bekend", "8": "lastig" },
  vraag: vraagSpreek,
  teken: tekenSpreek,
  onthoud: 20,
});
