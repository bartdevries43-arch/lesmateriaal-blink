/* Krokodil: welke kant is meer? De krokodil hapt altijd naar het grootste. */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const fmtG = (n) => (Math.abs(n) >= 10000 ? n.toLocaleString("nl-NL") : String(n));
const fmtK = (n, d) => n.toFixed(d).replace(".", ",");
const STIPDING = ["🍎", "🐟", "⭐", "🍓", "🐞", "🎈"];

// geeft { a: {waarde, html, tekst}, b: {...}, uitleg }
function zijde(waarde, html, tekst) { return { waarde, html, tekst: tekst || html }; }

function vraagKrokodil(niveau) {
  const gelijk = Math.random() < .2;
  if (niveau === "stippen") {
    const a = rnd(1, 9), b = gelijk ? a : kies([a + rnd(1, 3), Math.max(1, a - rnd(1, 3))].filter((x) => x !== a && x <= 10)) || a + 1;
    const ding = kies(STIPDING);
    const groepje = (n) => '<div class="groepje">' + Array(n).fill("<span>" + ding + "</span>").join("") + "</div>";
    return { id: "s" + a + "-" + b, a: zijde(a, groepje(a), String(a)), b: zijde(b, groepje(b), String(b)), soort: "stippen" };
  }
  if (niveau === "twintig") {
    let a = rnd(0, 20), b;
    if (gelijk) b = a;
    else if (Math.random() < .15) { a = 12; b = 21; }                       // de bekende omdraaier
    else { b = a + kies([-3, -2, -1, 1, 2, 3]); if (b < 0 || b > 20) b = a + (a > 10 ? -1 : 1); }
    if (Math.random() < .5) [a, b] = [b, a];
    return { id: "t" + a + "-" + b, a: zijde(a, fmtG(a)), b: zijde(b, fmtG(b)), soort: "getal" };
  }
  if (niveau === "honderd") {
    let a = rnd(12, 98), b;
    const om = (a % 10) * 10 + Math.floor(a / 10);
    if (gelijk) b = a;
    else if (a % 10 !== 0 && om !== a && Math.random() < .5) b = om;          // 47 en 74
    else { b = a + kies([-10, 10, -1, 1, -9, 9]); if (b < 1 || b > 100) b = a - 10; }
    return { id: "h" + a + "-" + b, a: zijde(a, fmtG(a)), b: zijde(b, fmtG(b)), soort: "getal" };
  }
  if (niveau === "sommen") {
    // een som tegen een getal, of twee sommen; sommen uit het rekenmuurtje (tot 20 en tot 100)
    const som = () => {
      const t = kies(["plus20", "min20", "plus100", "min100"]);
      if (t === "plus20") { const x = rnd(5, 9), y = rnd(11 - x, 9); return { w: x + y, s: x + " + " + y }; }
      if (t === "min20") { const x = rnd(11, 18), y = rnd(x - 9, 9); return { w: x - y, s: x + " − " + y }; }
      if (t === "plus100") { const x = rnd(2, 7) * 10 + rnd(1, 9), y = Math.random() < .5 ? 10 * rnd(1, Math.floor((99 - x) / 10)) : rnd(2, 9); return { w: x + y, s: x + " + " + y }; }
      const x = rnd(5, 9) * 10 + rnd(1, 9), y = Math.random() < .5 ? rnd(1, 4) * 10 : rnd(2, 9); return { w: x - y, s: x + " − " + y };
    };
    const s1 = som();
    let b;
    if (Math.random() < .5) {
      const w = gelijk ? s1.w : s1.w + kies([-2, -1, 1, 2]);
      b = zijde(w, String(w));
    } else {
      let s2 = som(), p = 0;
      while (gelijk ? s2.w !== s1.w : (s2.w === s1.w || Math.abs(s2.w - s1.w) > 6)) { s2 = som(); if (++p > 300) break; }
      if (gelijk && s2.w !== s1.w) { b = zijde(s1.w, String(s1.w)); } else b = zijde(s2.w, s2.s);
    }
    const a = zijde(s1.w, s1.s);
    return Math.random() < .5 ? { id: a.tekst + "|" + b.tekst, a, b, soort: "som" } : { id: b.tekst + "|" + a.tekst, a: b, b: a, soort: "som" };
  }
  if (niveau === "groot") {
    // getallen tot 100.000 die op één cijfer na gelijk zijn, of een cijfer minder hebben
    let a = rnd(10000, 99999), b;
    if (gelijk) b = a;
    else if (Math.random() < .25) { a = rnd(10000, 12999); b = rnd(9000, 9999); }   // minder cijfers, maar wel grote cijfers
    else {
      const pos = 10 ** rnd(1, 3), cijfer = Math.floor(a / pos) % 10, nieuw = (cijfer + rnd(1, 9)) % 10;
      b = a + (nieuw - cijfer) * pos;
    }
    if (b === a && !gelijk) b = a + 100;
    if (Math.random() < .5) [a, b] = [b, a];
    const f = (n) => n.toLocaleString("nl-NL");
    return { id: "g" + a + "-" + b, a: zijde(a, f(a)), b: zijde(b, f(b)), soort: "getal" };
  }
  // kommagetallen: de valkuil "langer is meer" (0,5 tegen 0,45) en gelijk met een nul (2,3 en 2,30)
  const t = kies(["lang", "lang", "gewoon"]);
  let a, b;
  if (gelijk) { const x = rnd(1, 9) + rnd(1, 9) / 10; return { id: "kn" + x, a: zijde(x, fmtK(x, 1)), b: zijde(x, fmtK(x, 2)), soort: "komma" }; }
  if (t === "lang") { const g = rnd(0, 5), x = rnd(2, 8); a = g + x / 10; b = g + (x - 1) / 10 + rnd(1, 9) / 100; return Math.random() < .5
    ? { id: "kl" + a + "-" + b, a: zijde(a, fmtK(a, 1)), b: zijde(b, fmtK(b, 2)), soort: "komma" } : { id: "kl" + b + "-" + a, a: zijde(b, fmtK(b, 2)), b: zijde(a, fmtK(a, 1)), soort: "komma" }; }
  a = rnd(1, 99) / 10; b = Math.round((a + kies([-.3, -.2, -.1, .1, .2, .3])) * 10) / 10; if (b <= 0) b = a + .2;
  return { id: "kg" + a + "-" + b, a: zijde(a, fmtK(a, 1)), b: zijde(b, fmtK(b, 1)), soort: "komma" };
}

function uitlegKrok(v) {
  const A = v.a, B = v.b, d = Math.round((A.waarde - B.waarde) * 100) / 100;
  if (v.soort === "som") {
    const w = (z) => (/[+−]/.test(z.tekst) ? z.tekst + " = " + fmtG(z.waarde) : fmtG(z.waarde));
    return w(A) + " en " + w(B) + ".";
  }
  if (v.soort === "komma") {
    if (d === 0) return fmtK(A.waarde, 2) + " is hetzelfde als " + fmtK(B.waarde, 1) + ": een nul achteraan verandert niets.";
    return "Maak ze even lang: " + fmtK(A.waarde, 2) + " en " + fmtK(B.waarde, 2) + ".";
  }
  return "";
}

let kantGekozen = null;
function tekenKrokodil(v, veld) {
  const rel = v.a.waarde > v.b.waarde ? ">" : v.a.waarde < v.b.waarde ? "<" : "=";
  veld.innerHTML = '<div class="vraagtekst klein">' + (v.soort === "stippen" ? "Waar zijn er meer?" : "Welke is meer?") + " De krokodil hapt naar het grootste!</div>"
    + '<div class="krokrij">'
    + '<button type="button" class="kant">' + v.a.html + "</button>"
    + '<div class="bek" id="bek"><svg class="kroko" viewBox="0 0 64 64" aria-hidden="true"><use href="iconen.svg?v=12#krokodil"/></svg><span class="teken" id="teken">?</span></div>'
    + '<button type="button" class="kant">' + v.b.html + "</button></div>"
    + '<button type="button" class="knop gelijkknop">= Even veel</button>';
  const kies_ = (el) => {
    if (E.spel.klaar || el.classList.contains("weg")) return;
    // links kiezen betekent: links is meer, dus ">"
    const gekozen = el.classList.contains("gelijkknop") ? "=" : el === veld.querySelectorAll(".kant")[0] ? ">" : "<";
    if (gekozen === rel) {
      $("teken").textContent = rel; $("bek").classList.add("hap", rel === ">" ? "links" : rel === "<" ? "rechts" : "gelijk");
      el.classList.add("juist");
      const u = uitlegKrok(v);
      E.goed((E.spel.mis ? "Ja! " : "Hap! Goed zo! ") + "<b>" + v.a.tekst + " " + rel + " " + v.b.tekst + "</b>" + (u ? "<small>" + u + "</small>" : ""));
    } else {
      el.classList.add("weg");
      E.fout(gekozen === "=" ? "Ze zijn niet even veel. Kijk nog eens goed." : "Nee, die kant is niet de grootste." + (v.soort === "komma" ? "<small>Tip: maak de getallen even lang.</small>" : v.soort === "som" ? "<small>Reken de som eerst uit.</small>" : ""));
    }
  };
  veld.querySelectorAll(".kant, .gelijkknop").forEach((el) => el.addEventListener("click", () => kies_(el)));
}

E.init({
  id: "krokodil",
  papierOpdracht: "Zet in het rondje <b>&lt;</b>, <b>&gt;</b> of <b>=</b>. De bek van de krokodil gaat open naar het grootste!",
  papierAantal: 12,
  papier: (v) => '<div class="pkrok"><span>' + v.a.html + '</span><span class="prond"></span><span>' + v.b.html + "</span></div>",
  antwoord: (v) => v.a.tekst + " <b>" + (v.a.waarde > v.b.waarde ? "&gt;" : v.a.waarde < v.b.waarde ? "&lt;" : "=") + "</b> " + v.b.tekst,
  niveaus: {
    stippen: { naam: "Plaatjes", klein: "groep 1-2", tekst: "Twee groepjes plaatjes tot 10. Waar zijn er meer? Of zijn het er even veel?" },
    twintig: { naam: "Tot 20", klein: "groep 3", tekst: "Getallen tot 20 die dicht bij elkaar liggen. En soms de strikvraag: 12 of 21?" },
    honderd: { naam: "Tot 100", klein: "groep 4", tekst: "Getallen tot 100. Pas op voor 47 en 74!" },
    sommen: { naam: "Sommen", klein: "groep 4-5", tekst: "Eerst uitrekenen: 6 + 8 of 15? 35 + 20 of 53 − 4?" },
    groot: { naam: "Grote getallen", klein: "groep 6-7", tekst: "Getallen tot 100.000 die bijna hetzelfde zijn: 45.099 of 45.909?" },
    komma: { naam: "Kommagetallen", klein: "groep 7-8", tekst: "0,5 of 0,45? En is 2,3 evenveel als 2,30?" },
  },
  standaard: "honderd",
  groepNaarNiveau: { "12": "stippen", "3": "twintig", "4": "honderd", "5": "sommen", "6": "groot", "7": "komma", "8": "komma" },
  vraag: vraagKrokodil,
  teken: tekenKrokodil,
  onthoud: 15,
});
