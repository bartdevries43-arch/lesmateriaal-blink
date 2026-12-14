/* Leenwoorden: woorden die je anders schrijft dan je ze hoort. c als k of s, -tie, -isch, en Franse en Engelse woorden.
   Per woord twee foute spellingen die een kind echt zou kunnen schrijven. */
const LW = {
  c: [
    ["cactus", "🌵", ["kaktus", "cacktus"], "De c klinkt hier als <b>k</b>. Voor een a, o, u of een medeklinker is de c een k-klank."],
    ["camping", "⛺", ["kamping", "cemping"], "De c voor de a klinkt als <b>k</b>."],
    ["clown", "🤡", ["klown", "clauwn"], "De c voor de l klinkt als <b>k</b>. De ow klinkt als au."],
    ["citroen", "🍋", ["sitroen", "citroun"], "De c voor de i klinkt als <b>s</b>."],
    ["circus", "🎪", ["sirkus", "circes"], "De eerste c (voor de i) klinkt als <b>s</b>, de tweede (voor de u) als <b>k</b>."],
    ["cirkel", "⭕", ["sirkel", "cierkel"], "De c voor de i klinkt als <b>s</b>."],
    ["cijfer", "🔢", ["sijfer", "cijver"], "De c voor de ij klinkt als <b>s</b>."],
    ["centimeter", "📏", ["sentimeter", "centiemeter"], "De c voor de e klinkt als <b>s</b>."],
    ["concert", "🎵", ["konsert", "concerd"], "De eerste c (voor de o) klinkt als <b>k</b>, de tweede (voor de e) als <b>s</b>."],
    ["computer", "🖥️", ["komputer", "compjoeter"], "De c voor de o klinkt als <b>k</b>. De u klinkt als joe."],
    ["succes", "🏆", ["sukses", "succses"], "Eerst klinkt de c als <b>k</b> (voor de c), dan als <b>s</b> (voor de e)."],
    ["cola", "🥤", ["kola", "colla"], "De c voor de o klinkt als <b>k</b>."],
  ],
  tie: [
    ["politie", "👮", ["polietsie", "polisie"], "Je hoort <b>-tsie</b> of <b>-sie</b>, maar je schrijft <b>-tie</b>."],
    ["vakantie", "🏖️", ["vakansie", "vakantsie"], "Je hoort <b>-sie</b>, maar je schrijft <b>-tie</b>."],
    ["informatie", "ℹ️", ["informasie", "informatsie"], "Je hoort <b>-tsie</b>, maar je schrijft <b>-tie</b>."],
    ["portie", "🍟", ["porsie", "portsie"], "Je hoort <b>-sie</b>, maar je schrijft <b>-tie</b>."],
    ["operatie", "🏥", ["operasie", "operaatsie"], "Je hoort <b>-tsie</b>, maar je schrijft <b>-tie</b>."],
    ["reactie", "💬", ["reaksie", "reactsie"], "Je hoort <b>-ksie</b>, maar je schrijft <b>-ctie</b>."],
    ["station", "🚉", ["stasion", "statsjon"], "Je hoort <b>-sjon</b>, maar je schrijft <b>-tion</b>."],
    ["logisch", "🧠", ["logies", "logiesch"], "Je hoort <b>-ies</b>, maar je schrijft <b>-isch</b>."],
    ["fantastisch", "✨", ["fantasties", "fantastiesch"], "Je hoort <b>-ies</b>, maar je schrijft <b>-isch</b>."],
    ["elektrisch", "⚡", ["elektries", "electrisch"], "Je hoort <b>-ies</b>, maar je schrijft <b>-isch</b>. Elektrisch schrijf je met een k."],
    ["praktisch", "🧰", ["prakties", "praktiesch"], "Je hoort <b>-ies</b>, maar je schrijft <b>-isch</b>."],
    ["tropisch", "🌴", ["tropies", "troopisch"], "Je hoort <b>-ies</b>, maar je schrijft <b>-isch</b>."],
    ["automatisch", "🤖", ["automaties", "automatiesch"], "Je hoort <b>-ies</b>, maar je schrijft <b>-isch</b>."],
  ],
  leen: [
    ["cadeau", "🎁", ["kadoo", "cadoo"], "Een Frans woord: <b>eau</b> klinkt als oo en de c als k."],
    ["garage", "🚗", ["garaasje", "garasje"], "Een Frans woord: de <b>g</b> aan het eind klinkt als zj."],
    ["restaurant", "🍽️", ["restorant", "restaurand"], "Een Frans woord: <b>au</b> klinkt als oo."],
    ["chauffeur", "🚕", ["sjoffeur", "chauffeer"], "Een Frans woord: <b>ch</b> klinkt als sj en <b>au</b> als oo."],
    ["douche", "🚿", ["doesje", "douse"], "Een Frans woord: <b>ou</b> klinkt als oe en <b>ch</b> als sj."],
    ["chocolade", "🍫", ["sjokolade", "chocolaade"], "De <b>ch</b> klinkt hier als sj."],
    ["journaal", "📺", ["sjoernaal", "journal"], "Een Frans woord: <b>j</b> klinkt als zj en <b>ou</b> als oe."],
    ["team", "👥", ["tiem", "teem"], "Een Engels woord: <b>ea</b> klinkt als ie."],
    ["baby", "👶", ["beebie", "beby"], "Een Engels woord: de <b>a</b> klinkt als ee en de <b>y</b> als ie."],
    ["skateboard", "🛹", ["skeetbord", "skatebord"], "Een Engels woord: <b>a-e</b> klinkt als ee en <b>oa</b> als oo."],
    ["cornflakes", "🥣", ["kornfleeks", "cornflaks"], "Een Engels woord: <b>a-e</b> klinkt als ee."],
    ["sandwich", "🥪", ["sendwitsj", "sandwitch"], "Een Engels woord: de <b>a</b> klinkt als e en <b>ch</b> als tsj."],
    ["laptop", "💻", ["leptop", "laptob"], "Een Engels woord: de <b>a</b> klinkt als e."],
    ["cowboy", "🤠", ["kauboi", "cowbooy"], "Een Engels woord: <b>ow</b> klinkt als au en <b>oy</b> als oi."],
    ["shampoo", "🧴", ["sjampoo", "shampo"], "Een Engels woord: <b>sh</b> klinkt als sj."],
    ["hobby", "🎨", ["hobbie", "hoby"], "Een Engels woord: de <b>y</b> klinkt als ie."],
  ],
};
const LWTITEL = { c: "c als k of s", tie: "-tie, -tion en -isch", leen: "Frans en Engels" };

function vraagLeen(niveau) {
  const groep = niveau === "mix" ? kies(["c", "tie", "leen"]) : niveau;
  const [w, e, fout, regel] = kies(LW[groep]);
  return { id: w, w, e, regel, groep, opties: hussel([w, ...fout]) };
}

function tekenLeen(v, veld) {
  veld.innerHTML = '<div class="lwsoort">' + LWTITEL[v.groep] + '</div><div class="lwplaatje" aria-hidden="true">' + v.e + "</div>"
    + '<div class="vraagtekst klein">Hoe schrijf je dit woord? ' + E.spreekKnop(v.w) + '</div><div id="lwwoord" class="lwwoord"></div>';
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: o, goed: o === v.w })),
    () => { $("lwwoord").textContent = v.w; $("lwwoord").classList.add("klaar"); E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + esc(v.w) + "</b><small>" + v.regel + "</small>"); },
    () => E.fout(v.groep === "c" ? "Kijk naar de letter na de c: klinkt hij als k of als s?" : v.groep === "tie" ? "Dit woord schrijf je anders dan je het hoort. Denk aan -tie, -tion of -isch." : "Dit woord komt uit een andere taal. Je schrijft het zoals in die taal."),
    "woorden"));
}

E.init({
  id: "leenwoorden",
  papierOpdracht: "Welk woord is goed geschreven? Zet er een kring om en schrijf het netjes op de lijn.",
  papierAantal: 12,
  papierKolommen: 2,
  papier: (v) => '<div class="plw"><span class="plwe">' + v.e + '</span><div class="plwr">' + pKeuzes(v.opties.map(esc)) + pLijn("100%") + "</div></div>",
  antwoord: (v) => v.e + " <b>" + esc(v.w) + "</b>",
  niveaus: {
    c: { naam: "c als k of s", klein: "groep 5-6", tekst: "cactus, citroen, circus: klinkt de c als k of als s?" },
    tie: { naam: "-tie en -isch", klein: "groep 6", tekst: "politie, station, logisch: je hoort het anders dan je het schrijft." },
    leen: { naam: "Frans en Engels", klein: "groep 6-7", tekst: "cadeau, garage, team, baby: woorden uit een andere taal." },
    mix: { naam: "Door elkaar", klein: "groep 6-8", tekst: "Alle leenwoorden door elkaar." },
  },
  standaard: "c",
  groepNaarNiveau: { "5": "c", "6": "tie", "7": "leen", "8": "mix" },
  vraag: vraagLeen,
  teken: tekenLeen,
  onthoud: 20,
});
