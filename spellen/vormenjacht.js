/* Vormenjacht: tik op alle vormen die je zoekt. Vormen, kleuren en groot en klein. */
const VORM = {
  rondje: { mv: "rondjes", svg: '<circle cx="20" cy="20" r="16"/>' },
  vierkant: { mv: "vierkanten", svg: '<rect x="5" y="5" width="30" height="30" rx="1.5"/>' },
  driehoek: { mv: "driehoeken", svg: '<path d="M20 4 37 35H3z"/>' },
  rechthoek: { mv: "rechthoeken", svg: '<rect x="1.5" y="10" width="37" height="20" rx="1.5"/>' },
  ster: { mv: "sterren", svg: '<path d="m20 3 4.9 10.6 11.6 1.3-8.6 7.9 2.4 11.4L20 28.4 9.7 34.2l2.4-11.4-8.6-7.9 11.6-1.3z"/>' },
  hartje: { mv: "hartjes", svg: '<path d="M20 35C8 26.5 3 20 3 13.8 3 8.6 7 5 11.6 5c3.6 0 6.4 2 8.4 5 2-3 4.8-5 8.4-5C33 5 37 8.6 37 13.8 37 20 32 26.5 20 35z"/>' },
};
const KLEUR = { rood: ["#e5484d", "rode"], blauw: ["#3b82f6", "blauwe"], geel: ["#facc15", "gele"], groen: ["#22a55a", "groene"] };
const VORMEN1 = ["rondje", "vierkant", "driehoek", "ster", "hartje"], VORMEN = Object.keys(VORM), KLEUREN = Object.keys(KLEUR);
const AANTAL = 8;

function vraagVormen(niveau) {
  const tussen = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const vorm = kies(niveau === "vormen" ? VORMEN1 : VORMEN), kleur = kies(KLEUREN), n = tussen(2, 3);
  const past = (d) => d.vorm === vorm && (niveau !== "kleur" || d.kleur === kleur) && (niveau !== "groot" || d.klein);
  const lijst = [];
  for (let i = 0; i < n; i++) lijst.push({ vorm, kleur: niveau === "kleur" ? kleur : kies(KLEUREN), klein: niveau === "groot" });
  // lastige afleiders: dezelfde vorm in een andere kleur of maat, en vormen in dezelfde kleur
  if (niveau === "kleur") { lijst.push({ vorm, kleur: kies(KLEUREN.filter((k) => k !== kleur)) }, { vorm: kies(VORMEN.filter((x) => x !== vorm)), kleur }); }
  if (niveau === "groot") { lijst.push({ vorm, kleur: kies(KLEUREN), klein: false }, { vorm, kleur: kies(KLEUREN), klein: false }, { vorm: kies(VORMEN.filter((x) => x !== vorm)), kleur: kies(KLEUREN), klein: true }); }
  const anders = (niveau === "vormen" ? VORMEN1 : VORMEN).filter((x) => x !== vorm);
  for (let p = 0; lijst.length < AANTAL && p < 200; p++) {
    const d = { vorm: niveau === "vormen" ? kies(anders) : kies(VORMEN), kleur: kies(KLEUREN), klein: niveau === "groot" && Math.random() < .5 };
    if (!past(d)) lijst.push(d);
  }
  const vormen = hussel(lijst).map((d) => ({ ...d, goed: past(d) }));
  const wat = niveau === "kleur" ? KLEUR[kleur][1] + " " + VORM[vorm].mv : niveau === "groot" ? "kleine " + VORM[vorm].mv : VORM[vorm].mv;
  return { id: niveau + vorm + kleur, niveau, vorm, kleur, vormen, wat, aantal: vormen.filter((d) => d.goed).length };
}
const vormSvg = (d, kleur) => '<svg class="vorm' + (d.klein ? " klein" : "") + '" viewBox="0 0 40 40" aria-hidden="true"><g fill="' + (kleur ? KLEUR[d.kleur][0] : "#fff") + '" stroke="' + (kleur ? "rgba(0,0,0,.28)" : "#1f2540") + '" stroke-width="' + (kleur ? 1.5 : 2.2) + '" stroke-linejoin="round">' + VORM[d.vorm].svg + "</g></svg>";
// het rondje, het vierkant, het hartje: dan "een rood vierkant", anders "een rode ster"
const HET = ["rondje", "vierkant", "hartje"];
const naamVan = (d, niveau) => {
  const het = HET.includes(d.vorm);
  const bijv = niveau === "kleur" ? (het ? d.kleur : KLEUR[d.kleur][1]) : niveau === "groot" ? (d.klein ? (het ? "klein" : "kleine") : (het ? "groot" : "grote")) : "";
  return (bijv ? bijv + " " : "") + d.vorm;
};

function tekenVormen(v, veld) {
  const vraag = "Tik op alle " + v.wat + ".";
  veld.innerHTML = '<div class="vraagtekst">Tik op alle <b>' + v.wat + "</b>. " + E.spreekKnop(vraag) + '</div><div class="vormveld">'
    + v.vormen.map((d, i) => '<button type="button" class="vormknop" data-i="' + i + '" aria-label="' + naamVan(d, v.niveau) + '">' + vormSvg(d, true) + "</button>").join("")
    + '</div><div class="vormteller" id="vormteller">Gevonden: 0 van de ' + v.aantal + "</div>";
  let gevonden = 0;
  veld.querySelectorAll(".vormknop").forEach((b) => b.addEventListener("click", () => {
    if (E.spel.klaar || b.classList.contains("gevonden") || b.classList.contains("mis")) return;
    const d = v.vormen[+b.dataset.i];
    if (d.goed) {
      b.classList.add("gevonden"); gevonden++;
      $("vormteller").textContent = "Gevonden: " + gevonden + " van de " + v.aantal;
      if (gevonden === v.aantal) E.goed((E.spel.mis ? "Je hebt ze allemaal! " : "Super, " + (v.aantal === 2 ? "allebei" : "alle " + v.aantal) + " gevonden! ") + "<small>Dat waren alle " + v.wat + ".</small>");
      else E.piep(true);
    } else {
      b.classList.add("mis");
      const g = d.vorm === v.vorm && v.niveau !== "vormen";
      E.fout("Dat is een " + naamVan(d, v.niveau) + "." + (g ? " Kijk goed naar de " + (v.niveau === "kleur" ? "kleur" : "grootte") + "!" : "") + " Zoek de " + v.wat + ".");
      setTimeout(() => { if (!E.spel.klaar) E.melding("Gevonden: " + gevonden + " van de " + v.aantal + ". Zoek verder!", ""); }, 2600);
    }
  }));
}

E.init({
  id: "vormenjacht",
  papierOpdracht: (n) => (n === "kleur" ? "Kleur alle vormen die je zoekt in de goede kleur." : "Kleur alle vormen die je zoekt.") + " Tel daarna: hoeveel waren het er?",
  papierAantal: 10,
  papier: (v) => '<div class="pvormen"><div class="pvraag">Kleur alle ' + (v.niveau === "kleur" ? "<b>" + VORM[v.vorm].mv + "</b> " + v.kleur : v.niveau === "groot" ? "<b>kleine " + VORM[v.vorm].mv + "</b>" : "<b>" + VORM[v.vorm].mv + "</b>") + '.</div><div class="prijvorm">'
    + v.vormen.map((d) => vormSvg(d, false)).join("") + "</div></div>",
  antwoord: (v) => "<b>" + v.aantal + "</b> " + v.wat,
  niveaus: {
    vormen: { naam: "Vormen", klein: "groep 1", tekst: "Rondjes, vierkanten, driehoeken, sterren en hartjes. Tik op alle vormen die je zoekt." },
    kleur: { naam: "Kleur en vorm", klein: "groep 1-2", tekst: "Alle rode rondjes, alle blauwe driehoeken ... Let op de kleur én de vorm. Nu ook met rechthoeken." },
    groot: { naam: "Groot en klein", klein: "groep 2", tekst: "Alle kleine vierkanten: let op de vorm én de grootte." },
  },
  standaard: "vormen",
  groepNaarNiveau: { "12": "vormen", "3": "groot" },
  vraag: vraagVormen,
  teken: tekenVormen,
  onthoud: 8,
});
