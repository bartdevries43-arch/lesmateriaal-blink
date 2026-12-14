/* Zinnenlijm: signaalwoorden (voegwoorden en verwijswoorden). Per zin één goed woord en twee foute woorden
   die er echt niet passen. Woorden die hetzelfde doen (want/omdat, dus/daarom) staan nooit samen als keuze. */
const ZL = {
  makkelijk: [
    ["Ik neem een paraplu mee, ___ het regent.", "want", "maar", "dus", "reden"],
    ["Lisa wil graag buiten spelen, ___ het regent heel hard.", "maar", "want", "dus", "tegen"],
    ["Het regent heel hard, ___ blijven we binnen.", "dus", "maar", "want", "gevolg"],
    ["Tim is erg moe, ___ hij is laat naar bed gegaan.", "want", "dus", "maar", "reden"],
    ["Ik heb honger, ___ ik pak een appel.", "dus", "want", "maar", "gevolg"],
    ["We gaan naar het strand, ___ het mooi weer is.", "omdat", "maar", "dus", "reden"],
    ["Sam kreeg een nieuwe fiets, ___ hij jarig was.", "omdat", "maar", "dus", "reden"],
    ["Ik ga zwemmen ___ ik ga voetballen. Ik doe allebei!", "en", "want", "dus", "erbij"],
    ["Mila is klein, ___ ze kan heel hoog springen.", "maar", "want", "dus", "tegen"],
    ["Eerst eten we, ___ gaan we afwassen.", "dan", "want", "maar", "tijd"],
    ["___ ik klein was, woonde ik in Utrecht.", "Toen", "Want", "Maar", "tijd"],
    ["De winkel is dicht, ___ we kunnen geen brood kopen.", "dus", "want", "maar", "gevolg"],
    ["Jesse heeft hard geoefend, ___ hij won de wedstrijd niet.", "maar", "want", "dus", "tegen"],
    ["Ik trek mijn jas aan, ___ het is koud buiten.", "want", "dus", "maar", "reden"],
    ["Noor kon niet slapen, ___ ze was te opgewonden.", "want", "dus", "maar", "reden"],
    ["We gaan naar de dierentuin ___ het morgen niet regent.", "als", "maar", "want", "voorwaarde"],
    ["Ik vind spruitjes vies, ___ ik eet ze toch op.", "maar", "want", "dus", "tegen"],
    ["Oma is jarig, ___ we gaan op bezoek.", "dus", "want", "maar", "gevolg"],
    ["Ik kan niet naar je feestje komen, ___ ik ben ziek.", "want", "dus", "maar", "reden"],
    ["Max is heel snel, ___ hij verloor toch de race.", "maar", "want", "dus", "tegen"],
    ["Het is woensdag, ___ we zijn vanmiddag vrij.", "dus", "want", "maar", "gevolg"],
    ["We hadden gegeten. ___ gingen we buiten spelen.", "Daarna", "Want", "Maar", "tijd"],
  ],
  moeilijk: [
    ["___ het hard regende, gingen we toch naar buiten.", "Hoewel", "Omdat", "Zodat", "tegen"],
    ["Ik zet de wekker, ___ ik op tijd wakker word.", "zodat", "hoewel", "doordat", "doel"],
    ["De weg was spiegelglad, ___ het had gevroren.", "doordat", "hoewel", "zodat", "reden"],
    ["Je mag buiten spelen, ___ het gaat onweren.", "tenzij", "zodat", "doordat", "voorwaarde"],
    ["Papa kookt het eten ___ mama de tafel dekt.", "terwijl", "tenzij", "hoewel", "tijd"],
    ["___ de bel gaat, pakken we onze tas in.", "Zodra", "Hoewel", "Tenzij", "tijd"],
    ["Was je handen ___ je gaat eten.", "voordat", "nadat", "doordat", "tijd"],
    ["___ de film was afgelopen, gingen we een ijsje eten.", "Nadat", "Tenzij", "Hoewel", "tijd"],
    ["Het was erg koud. ___ trok Fleur twee truien aan.", "Daarom", "Toch", "Hoewel", "gevolg"],
    ["Het was erg koud. ___ ging Daan in zijn korte broek naar buiten.", "Toch", "Daarom", "Want", "tegen"],
    ["Je krijgt een sticker ___ je je huiswerk af hebt.", "als", "hoewel", "tenzij", "voorwaarde"],
    ["Ruben spaarde zijn zakgeld, ___ hij een nieuw skateboard kon kopen.", "zodat", "doordat", "hoewel", "doel"],
    ["___ Emma verkouden was, ging ze toch naar het verjaardagsfeest.", "Hoewel", "Doordat", "Zodra", "tegen"],
    ["Het ijs smolt snel ___ de zon zo fel scheen.", "doordat", "hoewel", "tenzij", "reden"],
    ["Je mag niet mee met de bus, ___ je een kaartje hebt.", "tenzij", "zodat", "nadat", "voorwaarde"],
    ["Lees de vraag goed ___ je antwoord geeft.", "voordat", "nadat", "tenzij", "tijd"],
    ["Opa luistert naar de radio ___ hij de krant leest.", "terwijl", "zodat", "tenzij", "tijd"],
    ["De trein had vertraging. ___ kwamen we te laat op school.", "Daardoor", "Toch", "Hoewel", "gevolg"],
    ["Zoë oefende elke dag. ___ won ze de wedstrijd niet.", "Toch", "Daarom", "Daardoor", "tegen"],
    ["We wachten met eten ___ iedereen aan tafel zit.", "totdat", "hoewel", "doordat", "tijd"],
    ["Het museum was gesloten. ___ gingen we naar de speeltuin.", "Daarom", "Hoewel", "Tenzij", "gevolg"],
    ["Ik fluister, ___ de baby niet wakker wordt.", "zodat", "hoewel", "doordat", "doel"],
  ],
};
const SOORT = {
  reden: ["reden", "geeft een reden of oorzaak. Het antwoord op: waarom?"],
  gevolg: ["gevolg", "vertelt wat er daardoor gebeurt: het gevolg."],
  tegen: ["tegenstelling", "laat zien dat het anders gaat dan je zou denken."],
  tijd: ["tijd", "vertelt wanneer iets gebeurt of in welke volgorde."],
  voorwaarde: ["voorwaarde", "zegt wat er eerst moet gelden: alleen als ..."],
  erbij: ["opsomming", "plakt twee dingen aan elkaar: het een én het ander."],
  doel: ["doel", "vertelt waarvoor je iets doet: met welk doel."],
};
/* wat een fout gekozen woord doet, om het kind op weg te helpen */
const WOORDSOORT = { want: "reden", omdat: "reden", doordat: "reden", dus: "gevolg", daarom: "gevolg", daardoor: "gevolg", zodat: "doel", maar: "tegen", hoewel: "tegen", toch: "tegen",
  toen: "tijd", dan: "tijd", daarna: "tijd", nadat: "tijd", voordat: "tijd", terwijl: "tijd", zodra: "tijd", totdat: "tijd", als: "voorwaarde", tenzij: "voorwaarde", en: "erbij" };

function vraagLijm(niveau) {
  const lijst = niveau === "mix" ? [...ZL.makkelijk, ...ZL.moeilijk] : ZL[niveau];
  const [zin, goed, f1, f2, soort] = kies(lijst);
  return { id: zin, zin, goed, soort, opties: hussel([goed, f1, f2]) };
}
const metGat = (zin, inhoud) => esc(zin).replace("___", inhoud);

function tekenLijm(v, veld) {
  const leeszin = v.zin.replace("___", "...");
  veld.innerHTML = '<div class="zlzin" id="zlzin">' + metGat(v.zin, '<span class="zlgat">?</span>') + "</div>"
    + '<div class="vraagtekst klein">Welk woord lijmt de zin goed aan elkaar? ' + E.spreekKnop(leeszin) + '</div><div id="zlsoort" class="zlsoort"></div>';
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: o, goed: o === v.goed })),
    () => { $("zlzin").innerHTML = metGat(v.zin, '<span class="zlgat klaar">' + esc(v.goed) + "</span>");
      $("zlsoort").innerHTML = '<span class="zllabel ' + v.soort + '">' + SOORT[v.soort][0] + "</span>";
      E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "Het woord <b>" + esc(v.goed.toLowerCase()) + "</b> " + SOORT[v.soort][1]); },
    (o) => { const s = WOORDSOORT[o.tekst.toLowerCase()];
      E.fout("Het woord <b>" + esc(o.tekst.toLowerCase()) + "</b> " + (s ? SOORT[s][1] : "past hier niet.") + " Past dat in deze zin? Lees hem nog eens met een ander woord."); },
    "woorden"));
}

E.init({
  id: "zinnenlijm",
  papierOpdracht: "Welk woord past in de zin? Zet er een kring om en schrijf het op de lijn.",
  papierAantal: 10,
  papierKolommen: 1,
  papier: (v) => '<div class="pzl"><span class="pzlzin">' + metGat(v.zin, pLijn("90px")) + "</span>" + pKeuzes(v.opties.map(esc), true) + "</div>",
  antwoord: (v) => metGat(v.zin, "<b>" + esc(v.goed) + "</b>") + " <small>(" + SOORT[v.soort][0] + ")</small>",
  niveaus: {
    makkelijk: { naam: "En, maar, want, dus", klein: "groep 5-6", tekst: "Ik neem een paraplu mee, want het regent. De bekende lijmwoorden." },
    moeilijk: { naam: "Hoewel, zodat, tenzij", klein: "groep 6-7", tekst: "Hoewel, doordat, zodat, tenzij, terwijl, toch, daarom ..." },
    mix: { naam: "Door elkaar", klein: "groep 6-8", tekst: "Alle signaalwoorden door elkaar." },
  },
  standaard: "makkelijk",
  groepNaarNiveau: { "5": "makkelijk", "6": "makkelijk", "7": "moeilijk", "8": "mix" },
  vraag: vraagLijm,
  teken: tekenLijm,
  onthoud: 20,
});
