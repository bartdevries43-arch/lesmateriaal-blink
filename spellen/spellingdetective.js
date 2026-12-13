/* Spellingdetective: in elke zin staat één woord fout. Tik het aan. */
const REGEL = {
  DT: "Aan het eind hoor je een <b>t</b>, maar je schrijft een <b>d</b>. Maak het woord langer, dan hoor je het: {lang}.",
  EIJ: "<b>ei</b> of <b>ij</b> hoor je niet. Dit woord moet je onthouden: <b>{goed}</b>.",
  AUOU: "<b>au</b> of <b>ou</b> hoor je niet. Dit woord moet je onthouden: <b>{goed}</b>.",
  NK: "Maak het woord langer en luister: {lang}.",
  DUB: "Korte klank aan het eind van de klankgroep? Dan schrijf je de medeklinker <b>dubbel</b>: {lang}.",
  ENK: "Lange klank aan het eind van de klankgroep? Dan schrijf je die klank met <b>één letter</b>: {lang}.",
  IG: "Je hoort <i>ug</i> aan het eind, maar je schrijft <b>-ig</b>: {goed}.",
  LIJK: "Je hoort <i>luk</i>, maar je schrijft <b>-lijk</b>: {goed}.",
  VK: "Verkleinwoord: {lang}.",
  AAI: "Na <b>aa, oo</b> en <b>oe</b> schrijf je een <b>i</b>, geen ij: {goed}.",
  SCH: "Hoor je <i>sg</i> aan het begin? Dan schrijf je <b>sch</b>: {goed}.",
  CH: "Je hoort hetzelfde, maar dit woord schrijf je met <b>ch</b>: {lang}.",
  HEID: "Woorden op <b>-heid</b> eindigen altijd op een d: {lang}.",
  WWTT: "Tegenwoordige tijd: {lang}.",
  WWVT: "Verleden tijd: {lang}.",
  WWVD: "Voltooid deelwoord: {lang}.",
  TIE: "Je hoort <i>tsie</i>, maar je schrijft <b>-tie</b>: {goed}.",
  ISCH: "Je hoort <i>ies</i>, maar je schrijft <b>-isch</b>: {goed}.",
  LEEN: "Dit woord komt uit een andere taal ({lang}). Dat moet je onthouden: <b>{goed}</b>.",
};
// [zin met {fout}, goed woord, regel, extra uitleg]
const ZINNEN = {
  g4: [
    ["De {hont} blaft naar de kat.", "hond", "DT", "hon-<b>d</b>en"],
    ["Mijn {paart} staat in de wei.", "paard", "DT", "paar-<b>d</b>en"],
    ["Opa is al heel {out}.", "oud", "DT", "ou-<b>d</b>e"],
    ["Ik heb een ketting van {gout}.", "goud", "DT", "gou-<b>d</b>en"],
    ["Mijn {hant} doet pijn.", "hand", "DT", "han-<b>d</b>en"],
    ["We gaan op {rijs} naar Frankrijk.", "reis", "EIJ"],
    ["De {trijn} rijdt naar Utrecht.", "trein", "EIJ"],
    ["Ik heb een {klijne} broer.", "kleine", "EIJ"],
    ["In de dierentuin zag ik een {teiger}.", "tijger", "EIJ"],
    ["Ik eet een {eisje} op het strand.", "ijsje", "EIJ"],
    ["De {pouw} heeft een mooie staart.", "pauw", "AUOU"],
    ["De lucht is mooi {blouw} vandaag.", "blauw", "AUOU"],
    ["De {mauw} van mijn trui is te lang.", "mouw", "AUOU"],
    ["Wij {bauwen} een hut in het bos.", "bouwen", "AUOU"],
    ["Ik zit op een {bang} in het park.", "bank", "NK", "ban-<b>k</b>en: je hoort een k, dus <b>nk</b>"],
    ["Ik draag een {rink} om mijn vinger.", "ring", "NK", "rin-gen: je hoort geen k, dus <b>ng</b>"],
    ["We gaan naar de {wingkel} op de hoek.", "winkel", "NK", "win-kel: je hoort <i>ngk</i> en schrijft <b>nk</b>"],
    ["De {koninkin} draagt een kroon.", "koningin", "NK", "ko-ning: je hoort geen k, dus <b>ng</b>"],
    ["De {baker} bakt vers brood.", "bakker", "DUB", "bak-ker"],
    ["Mijn zus is een snelle {zwemer}.", "zwemmer", "DUB", "zwem-mer"],
    ["Ik ga {slaapen}, ik ben moe.", "slapen", "ENK", "sla-pen"],
    ["De kinderen {maaken} een tekening.", "maken", "ENK", "ma-ken"],
    ["Wij {loopen} samen naar huis.", "lopen", "ENK", "lo-pen"],
    ["Er groeien twee grote {boomen} in de tuin.", "bomen", "ENK", "bo-men"],
    ["Ik hoor de {kipen} in het hok.", "kippen", "DUB", "kip-pen"],
  ],
  g56: [
    ["Het was een {gezellug} feest.", "gezellig", "IG"],
    ["Ik heb {twintug} knikkers.", "twintig", "IG"],
    ["De nieuwe juf is erg {aardug}.", "aardig", "IG"],
    ["Wat ben je {nieuwsgierug}!", "nieuwsgierig", "IG"],
    ["Dat is {eerluk} gezegd.", "eerlijk", "LIJK"],
    ["Deze som is best {moeiluk}.", "moeilijk", "LIJK"],
    ["Mijn opa is altijd {vroluk}.", "vrolijk", "LIJK"],
    ["Het is {gevaarluk} om hier over te steken.", "gevaarlijk", "LIJK"],
    ["Ik eet een {koekie} bij de thee.", "koekje", "VK", "koek + <b>je</b> = koekje"],
    ["Ik neem een {broodtje} kaas mee.", "broodje", "VK", "brood + <b>je</b> = broodje"],
    ["Ik kreeg een {bloemmetje} van mijn tante.", "bloemetje", "VK", "bloem + <b>etje</b> = bloemetje, met één m"],
    ["De hond speelt met een {baltje}.", "balletje", "VK", "bal + <b>letje</b> = balletje"],
    ["Ik woon in een klein {huissie}.", "huisje", "VK", "huis + <b>je</b> = huisje"],
    ["Wat een {mooije} tekening!", "mooie", "AAI"],
    ["De plant {groeijt} heel snel.", "groeit", "AAI"],
    ["Je moet aan de knop {draaijen}.", "draaien", "AAI"],
    ["De {sgool} begint om half negen.", "school", "SCH"],
    ["Het {sgip} vaart over de zee.", "schip", "SCH"],
    ["Mijn {sgoenen} zijn nat.", "schoenen", "SCH"],
    ["Ik moest hard {lagen} om de grap.", "lachen", "CH", "<b>lachen</b>, ik lach"],
    ["Ik zeg altijd de {waarheit}.", "waarheid", "HEID", "waar<b>heid</b>"],
    ["Opa zei {gezondheit} toen ik niesde.", "gezondheid", "HEID", "gezond<b>heid</b>"],
  ],
  g78: [
    ["Hij {word} later piloot.", "wordt", "WWTT", "hij + stam + t: hij word + t = <b>wordt</b>"],
    ["{Wordt} jij ook zo moe van de les?", "Word", "WWTT", "staat <b>jij</b> achter het werkwoord? Dan geen t: <b>word jij</b>"],
    ["Ik {vindt} dit een spannend boek.", "vind", "WWTT", "ik + stam: <b>ik vind</b>"],
    ["Wat {vindt} jij van deze film?", "vind", "WWTT", "jij staat achter het werkwoord: <b>vind jij</b>"],
    ["Het {gebeurd} niet vaak dat het sneeuwt.", "gebeurt", "WWTT", "het + stam + t: <b>het gebeurt</b>"],
    ["Mijn moeder {rijd} elke dag naar haar werk.", "rijdt", "WWTT", "zij + stam + t: rijd + t = <b>rijdt</b>"],
    ["Jij {fiets} elke dag naar school.", "fietst", "WWTT", "jij + stam + t: <b>jij fietst</b>"],
    ["Gisteren {fietsde} ik naar opa.", "fietste", "WWVT", "fiets: de <b>s</b> zit in 't kofschip, dus <b>-te</b>: fietste"],
    ["Ze {belte} me gisteren op.", "belde", "WWVT", "bel: de <b>l</b> zit niet in 't kofschip, dus <b>-de</b>: belde"],
    ["Hij {antwoorde} heel snel.", "antwoordde", "WWVT", "stam antwoord + <b>de</b> = antwoordde"],
    ["Vorig jaar {verhuisten} wij naar Zwolle.", "verhuisden", "WWVT", "kijk naar verhui<b>z</b>en: de z zit niet in 't kofschip, dus <b>-den</b>"],
    ["De hond {blafde} de hele nacht.", "blafte", "WWVT", "blaf: de <b>f</b> zit in 't kofschip, dus <b>-te</b>: blafte"],
    ["Ik heb mijn huiswerk {gemaakd}.", "gemaakt", "WWVD", "maak: de <b>k</b> zit in 't kofschip, dus <b>t</b>: gemaakt"],
    ["Ze heeft de brief al {verstuurt}.", "verstuurd", "WWVD", "maak het langer: de verstuur<b>d</b>e brief"],
    ["Wat is er {gebeurt}?", "gebeurd", "WWVD", "maak het langer: het gebeur<b>d</b>e ongeluk"],
    ["Hij heeft me een geheim {vertelt}.", "verteld", "WWVD", "maak het langer: het vertel<b>d</b>e verhaal"],
    ["Wij zijn vorig jaar {verhuist}.", "verhuisd", "WWVD", "kijk naar verhui<b>z</b>en: geen kofschip-letter, dus <b>d</b>"],
    ["Ik heb het je {belooft}.", "beloofd", "WWVD", "kijk naar belo<b>v</b>en: geen kofschip-letter, dus <b>d</b>"],
    ["De {polietsie} zet de weg af.", "politie", "TIE"],
    ["Bij de balie krijg je {informatsie}.", "informatie", "TIE"],
    ["Wat een {fantasties} verhaal!", "fantastisch", "ISCH"],
    ["Dat is toch {logies}?", "logisch", "ISCH"],
    ["Ik zit de hele dag achter de {komputer}.", "computer", "LEEN", "Engels"],
    ["We gaan in de zomer naar een {kamping}.", "camping", "LEEN", "Engels"],
    ["Voor mijn verjaardag kreeg ik een {kado}.", "cadeau", "LEEN", "Frans"],
    ["Het {restorant} is vanavond vol.", "restaurant", "LEEN", "Frans"],
  ],
};

function vraagDetective(niveau) {
  const z = kies(ZINNEN[niveau]);
  return { id: z[0], zin: z[0], goed: z[1], regel: z[2], extra: z[3] || "" };
}

function tekenDetective(v, veld) {
  const delen = v.zin.match(/\{[^}]+\}|[^\s{}]+/g);
  veld.innerHTML = '<div class="vraagtekst klein">🔎 Welk woord is fout geschreven?</div><div class="zin" id="zin"></div>';
  delen.forEach((d) => {
    if (/^[.,!?:;]+$/.test(d)) { $("zin").lastChild.appendChild(document.createTextNode(d)); return; }
    const fout = d.startsWith("{");
    const woord = fout ? d.slice(1, -1) : d.replace(/[.,!?:;]+$/, "");
    const leesteken = fout ? "" : d.slice(woord.length);
    const span = document.createElement("span");
    span.className = "zw";
    const b = document.createElement("button");
    b.type = "button"; b.className = "woord"; b.textContent = woord;
    b.addEventListener("click", () => {
      if (E.spel.klaar || b.classList.contains("oke")) return;
      if (fout) {
        b.classList.add("gevonden");
        b.innerHTML = '<s>' + esc(woord) + '</s><span class="verbeterd">' + esc(v.goed) + "</span>";
        const regel = REGEL[v.regel].replace("{goed}", esc(v.goed)).replace("{lang}", v.extra);
        E.goed((E.spel.mis ? "Gevonden! " : "Goed gezien, detective! ") + "Het is <b>" + esc(v.goed) + "</b>.<small>" + regel + "</small>");
        document.querySelectorAll(".woord:not(.gevonden)").forEach((x) => x.classList.add("rest"));
      } else {
        b.classList.add("oke");
        E.fout("<b>" + esc(woord) + "</b> is goed geschreven. Zoek verder!");
      }
    });
    span.appendChild(b);
    if (leesteken) span.appendChild(document.createTextNode(leesteken));
    $("zin").appendChild(span);
  });
}

E.init({
  id: "spellingdetective",
  papierOpdracht: "In elke zin zit één spelfout. Streep het foute woord door en schrijf het goed op de lijn.",
  papierKolommen: 1, papierAantal: 12,
  papier: (v) => esc(v.zin.replace(/[{}]/g, "")) + '<div class="pklein">Goed geschreven: ' + pLijn("200px") + "</div>",
  antwoord: (v) => esc(v.zin.match(/\{([^}]+)\}/)[1]) + " → <b>" + esc(v.goed) + "</b>",
  niveaus: {
    g4: { naam: "Groep 4", klein: "d/t, ei/ij, au/ou", tekst: "hond, trein, pauw, bank en ring, bakker en slapen." },
    g56: { naam: "Groep 5-6", klein: "-ig, -lijk, -je", tekst: "gezellig, eerlijk, verkleinwoorden, mooie, school, waarheid." },
    g78: { naam: "Groep 7-8", klein: "werkwoorden en meer", tekst: "wordt, fietste, verhuisd, politie, logisch, cadeau." },
  },
  standaard: "g56",
  groepNaarNiveau: { "4": "g4", "5": "g56", "6": "g56", "7": "g78", "8": "g78" },
  vraag: vraagDetective,
  teken: tekenDetective,
  onthoud: 20,
});
