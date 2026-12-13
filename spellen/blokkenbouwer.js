/* Blokkenbouwer: getallen tot 1000 met honderdplaten, tienstaven en losse blokjes (MAB). */
const rndB = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const delen = (n) => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
const blokken = (n, kl) => { const [h, t, e] = delen(n);
  return '<div class="mab' + (kl ? " " + kl : "") + '">' + (h ? '<div class="mgroep">' + '<i class="mh"></i>'.repeat(h) + "</div>" : "") + (t ? '<div class="mgroep">' + '<i class="mt"></i>'.repeat(t) + "</div>" : "")
    + (e ? '<div class="mgroep me-groep">' + '<i class="me"></i>'.repeat(e) + "</div>" : "") + "</div>"; };
const SPRONG = [[1, "1 meer"], [-1, "1 minder"], [10, "10 meer"], [-10, "10 minder"], [100, "100 meer"], [-100, "100 minder"]];

function maakGetal(niveau) {
  // niet te veel blokken op het scherm; minstens één nul in de helft van de gevallen bij aflezen
  let n; do n = rndB(101, 989); while (niveau === "aflezen" && Math.random() < .5 && n % 10 !== 0 && Math.floor(n / 10) % 10 !== 0);
  return n;
}
function vraagBlok(niveau) {
  if (niveau === "aflezen") {
    const n = maakGetal(niveau), [h, t, e] = delen(n), o = new Set([n]);
    for (const k of hussel([h * 100 + e * 10 + t, t * 100 + h * 10 + e, n + 10, n - 10, n + 100, n - 100, e * 100 + t * 10 + h])) if (o.size < 3 && k >= 100 && k <= 999 && k !== n) o.add(k);
    return { id: "a" + n, niveau, n, ant: n, opties: [...o].sort((a, b) => a - b) };
  }
  if (niveau === "bouwen") { const n = rndB(102, 789); return { id: "b" + n, niveau, n, ant: n }; }
  // sprong: vaak over het tiental of honderdtal
  let n, s, ant;
  do { n = rndB(105, 895); [s] = [kies(SPRONG)]; ant = n + s[0];
    if (Math.random() < .5) { if (Math.abs(s[0]) === 10) n = n - (n % 100) + (s[0] > 0 ? rndB(90, 99) : rndB(0, 9)); if (Math.abs(s[0]) === 1) n = n - (n % 10) + (s[0] > 0 ? 9 : 0); ant = n + s[0]; }
  } while (ant < 100 || ant > 999 || n < 100);
  const o = new Set([ant]);
  for (const k of hussel([n + 1, n - 1, n + 10, n - 10, n + 100, n - 100])) if (o.size < 3 && k >= 0 && k <= 1000 && k !== n) o.add(k);
  return { id: "s" + n + s[1], niveau, n, sprong: s, ant, opties: [...o].sort((a, b) => a - b) };
}

function tekenBlok(v, veld) {
  if (v.niveau === "bouwen") {
    const stand = [0, 0, 0];
    veld.innerHTML = '<div class="vraagtekst">Bouw het getal <b class="mdoel">' + v.n + "</b></div>"
      + '<div class="mbak" id="mbak"><span class="mleeg">Tik hieronder op een blok om het neer te leggen.</span></div>'
      + '<div class="mknoppen"><button type="button" class="mknop" data-i="0"><i class="mh"></i><span>honderd</span></button><button type="button" class="mknop" data-i="1"><i class="mt"></i><span>tien</span></button><button type="button" class="mknop" data-i="2"><i class="me"></i><span>één</span></button>'
      + '<button type="button" class="knop primair mklaar" id="mklaar">Klaar!</button></div>';
    const teken = () => { $("mbak").innerHTML = stand.some((x) => x) ? blokken(stand[0] * 100 + stand[1] * 10 + stand[2]).replace(/<i class="m(h|t|e)"><\/i>/g, '<i class="m$1" role="button" title="weghalen"></i>') : '<span class="mleeg">Tik hieronder op een blok om het neer te leggen.</span>'; };
    veld.querySelectorAll(".mknop").forEach((b) => b.addEventListener("click", () => { if (E.spel.klaar) return; const i = +b.dataset.i; if (stand[i] < 9) stand[i]++; else E.melding("Er passen niet meer dan 9 van. Tien tienen is één honderd!", ""); teken(); }));
    $("mbak").addEventListener("click", (ev) => { if (E.spel.klaar) return; const b = ev.target.closest("i"); if (!b) return; stand[{ mh: 0, mt: 1, me: 2 }[b.className]]--; teken(); });
    $("mklaar").addEventListener("click", () => {
      if (E.spel.klaar) return;
      const w = stand[0] * 100 + stand[1] * 10 + stand[2], [h, t, e] = delen(v.n);
      if (w === v.n) E.goed((E.spel.mis ? "Ja, nu klopt het! " : "Goed gebouwd! ") + "<small>" + h + " honderden, " + t + " tienen en " + e + " losse: " + v.n + ".</small>");
      else E.fout("Je hebt nu " + w + " gebouwd. " + (stand[0] !== h ? "Kijk eerst naar de honderden: " + v.n + " heeft er " + h + "." : stand[1] !== t ? "De honderden kloppen! Kijk nu naar de tienen." : "Bijna! Kijk nog eens naar de losse blokjes."));
    });
    return;
  }
  const vraag = v.niveau === "aflezen" ? "Welk getal zie je?" : "Wat is " + v.sprong[1] + " dan " + v.n + "?";
  veld.innerHTML = '<div class="vraagtekst klein">' + vraag + " " + E.spreekKnop(vraag) + "</div>" + (v.niveau === "sprong" ? '<div class="mgetal">' + v.n + "</div>" : "") + blokken(v.n);
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: String(o), goed: o === v.ant })),
    () => { const [h, t, e] = delen(v.ant);
      E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + "<b>" + v.ant + "</b><small>" + (v.niveau === "aflezen" ? h + " honderden, " + t + " tienen en " + e + " losse blokjes." : v.n + (v.sprong[0] > 0 ? " + " : " − ") + Math.abs(v.sprong[0]) + " = " + v.ant + ".") + "</small>"); },
    (o) => { const k = +o.tekst;
      if (v.niveau === "aflezen") { const [h, t, e] = delen(v.n); E.fout("Tel per soort: hoeveel <b>honderdplaten</b>, hoeveel <b>staven van tien</b> en hoeveel <b>losse blokjes</b>?" + (t === 0 || e === 0 ? " Let op: soms is er van een soort niets. Dan schrijf je een 0." : "")); }
      else E.fout(k - v.n === 0 ? "Dat is hetzelfde getal." : "Dat is " + (k > v.n ? (k - v.n) + " meer" : (v.n - k) + " minder") + ". Er moet " + v.sprong[1] + "."); },
    "getallen"));
}

E.init({
  id: "blokkenbouwer",
  papierOpdracht: (n) => n === "bouwen" ? "Teken het getal met blokken: een vierkant voor honderd, een streep voor tien, een stip voor één." : n === "sprong" ? "Schrijf het getal op dat erbij hoort." : "Welk getal is het? Schrijf het op de lijn.",
  papierAantal: (n) => (n === "sprong" ? 16 : n === "bouwen" ? 8 : 8),
  papier: (v) => v.niveau === "aflezen" ? '<div class="pmab">' + blokken(v.n, "klein") + '<div class="pmsom">= ' + pLijn("60px") + "</div></div>"
    : v.niveau === "bouwen" ? '<div class="pmab"><div class="pmsom">' + v.n + '</div><div class="ptekenvak"></div></div>'
    : '<div class="pmsom">' + v.sprong[1] + " dan " + v.n + " is " + pLijn("60px") + "</div>",
  antwoord: (v) => (v.niveau === "sprong" ? v.sprong[1] + " dan " + v.n + ": " : "") + "<b>" + v.ant + "</b>",
  niveaus: {
    aflezen: { naam: "Aflezen", klein: "groep 5", tekst: "Hoeveel honderden, tienen en losse blokjes? Welk getal is het?" },
    bouwen: { naam: "Bouwen", klein: "groep 5", tekst: "Bouw het getal zelf met honderdplaten, tienstaven en losse blokjes." },
    sprong: { naam: "Meer en minder", klein: "groep 5", tekst: "1, 10 of 100 meer of minder, ook over het tiental en het honderdtal: 395 + 10 = 405." },
  },
  standaard: "aflezen",
  groepNaarNiveau: { "4": "aflezen", "5": "aflezen", "6": "sprong" },
  vraag: vraagBlok,
  teken: tekenBlok,
  onthoud: 15,
});
