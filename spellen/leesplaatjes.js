/* Leesplaatjes: lees het woord en tik op het goede plaatje. Of andersom: welk woord hoort bij het plaatje? */
// hoeveel klanken twee woorden gemeen hebben: zulke plaatjes zijn de lastigste afleiders
const lijkt = (a, b) => a.k.filter((x, i) => b.k[i] === x).length + (a.k[0] === b.k[0] ? 1 : 0);

function variant(woord) {
  // verander één klank: een klinker in een andere klinker van dezelfde soort, of een medeklinker in een andere
  const kl = [...woord.k], i = Math.floor(Math.random() * kl.length), x = kl[i];
  const kort = ["a", "e", "i", "o", "u"], lang = ["aa", "ee", "oo", "uu"], twee = ["ie", "oe", "ui", "ei", "eu"];
  const mede = ["b", "d", "k", "l", "m", "n", "p", "r", "s", "t", "g", "j", "w", "h"];
  const pool = kort.includes(x) ? kort : lang.includes(x) ? lang : twee.includes(x) ? twee : mede;
  kl[i] = kies(pool.filter((y) => y !== x));
  return kl.join("");
}

function vraagLees(niveau) {
  if (niveau === "woord") {
    const doel = kies(W3.filter((w) => w.soort !== "cluster")), set = new Set([doel.w]);
    for (let p = 0; set.size < 3 && p < 50; p++) { const v = variant(doel); if (!W3.some((w) => w.w === v)) set.add(v); }
    return { id: "w" + doel.w, doel, woord: true, opties: hussel([...set]) };
  }
  const pool = W3.filter((w) => w.soort === niveau), doel = kies(pool);
  const rest = hussel(W3.filter((w) => w !== doel && w.e !== doel.e)).sort((a, b) => lijkt(b, doel) - lijkt(a, doel));
  const anderen = hussel(rest.slice(0, 6)).slice(0, 2);
  return { id: doel.w, doel, woord: false, opties: hussel([doel, ...anderen]) };
}

function tekenLees(v, veld) {
  if (v.woord) {
    veld.innerHTML = '<div class="lpplaatje">' + v.doel.e + '</div><div class="vraagtekst klein">Welk woord hoort bij het plaatje?</div>';
    veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: o, goed: o === v.doel.w })),
      () => { E.goed((E.spel.mis ? "Ja! " : "Goed gelezen! ") + "Dat is een <b>" + v.doel.w + "</b>."); E.spreek(v.doel.w); },
      (o) => E.fout("<b>" + esc(o.tekst) + "</b>: lees het nog eens, klank voor klank. Past dat bij het plaatje?"),
      "lpwoorden"));
    return;
  }
  veld.innerHTML = '<div class="lpwoord">' + v.doel.w + '</div><div class="vraagtekst klein">Lees het woord. Tik op het goede plaatje.</div>';
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ html: o.e, tekst: o.w, goed: o === v.doel })),
    () => { E.goed((E.spel.mis ? "Ja! " : "Goed gelezen! ") + "<b>" + v.doel.w + "</b> <small>" + v.doel.k.join(" - ") + "</small>"); E.spreek(v.doel.w); },
    (o) => E.fout("Dat is een <b>" + o.tekst + "</b>. Lees het woord nog eens, klank voor klank: " + v.doel.k.join(" - ")),
    "plaatjes"));
}

E.init({
  id: "leesplaatjes",
  papierOpdracht: (n) => (n === "woord" ? "Welk woord hoort bij het plaatje? Zet een kringetje om het goede woord." : "Lees het woord. Zet een kringetje om het goede plaatje."),
  papierAantal: 10,
  papier: (v) => v.woord
    ? '<div class="plees"><span class="pgroot">' + v.doel.e + '</span><span class="pwoorden">' + v.opties.map((o) => '<span class="pk">' + o + "</span>").join("") + "</span></div>"
    : '<div class="plees"><span class="pleeswoord">' + v.doel.w + '</span><span class="pplaatjes">' + v.opties.map((o) => "<span>" + o.e + "</span>").join("") + "</span></div>",
  antwoord: (v) => v.woord ? v.doel.e + " <b>" + v.doel.w + "</b>" : v.doel.w + ": <b>" + v.doel.e + "</b> (het " + (v.opties.indexOf(v.doel) + 1) + "e plaatje)",
  niveaus: {
    kort: { naam: "Korte klank", klein: "groep 3", tekst: "Woorden als kip, bus en pen. De andere plaatjes lijken erop: kip, kat, pil." },
    lang: { naam: "Lange klank", klein: "groep 3", tekst: "Woorden met aa, ee, oo, uu, ie, oe, ui, ei en eu: maan, boek, huis." },
    cluster: { naam: "Medeklinkers", klein: "groep 3", tekst: "Woorden met twee medeklinkers naast elkaar: slak, lamp, trein, fiets." },
    woord: { naam: "Welk woord?", klein: "groep 3", tekst: "Je ziet een plaatje en drie woorden die bijna hetzelfde zijn: kip, kap, kop. Lees heel precies!" },
  },
  standaard: "kort",
  groepNaarNiveau: { "3": "kort", "4": "woord" },
  vraag: vraagLees,
  teken: tekenLees,
  onthoud: 15,
});
