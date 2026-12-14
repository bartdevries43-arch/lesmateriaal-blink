/* Tegelvloer: oppervlakte (m²) en omtrek (m) van rechthoeken en L-vormen. Elke tegel is 1 m bij 1 m. */
const rndV = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

/* Een vorm is een rechthoek W × H; bij een L-vorm is rechtsboven een stuk a × b weggehaald. */
function maakVorm(lVorm) {
  for (let p = 0; p < 500; p++) {
    const W = rndV(3, 9), H = rndV(2, 6);
    let a = 0, b = 0;
    if (lVorm) { if (W < 4 || H < 3) continue; a = rndV(2, W - 2); b = rndV(2, H - 1); if (a === 2 && b === 2) continue; }   // hoek minstens 2 × 2, dan passen de maten erin
    const opp = W * H - a * b, omtrek = 2 * (W + H);
    if (opp === omtrek) continue;               // dan zou de valkuil hetzelfde getal zijn
    if (!lVorm && (W === H) && Math.random() < .5) continue;
    return { W, H, a, b, opp, omtrek, l: !!a };
  }
}
/* zijden met lengte, met de klok mee vanaf linksonder */
function zijden(v) {
  if (!v.l) return [v.W, v.H, v.W, v.H];
  return [v.W, v.H - v.b, v.a, v.b, v.W - v.a, v.H];   // onder, rechts (laag), insprong, rechts (hoog), boven, links
}

function vraagVloer(niveau) {
  const soort = niveau === "mix" ? kies(["opp", "omtrek"]) : niveau;
  const v = maakVorm(Math.random() < (niveau === "opp" ? .35 : .45));
  const goed = soort === "opp" ? v.opp : v.omtrek, valkuil = soort === "opp" ? v.omtrek : v.opp;
  const kand = soort === "opp"
    ? [valkuil, v.W + v.H, v.l ? v.W * v.H : v.opp + v.W, v.opp - v.H, v.opp + 2]
    : [valkuil, v.W + v.H, v.omtrek - 2, v.omtrek + 2, v.l ? v.omtrek + 2 * Math.min(v.a, v.b) : v.omtrek + 4];
  const o = [goed];
  for (const x of kand) if (o.length < 3 && x > 0 && !o.includes(x)) o.push(x);
  return { id: soort + v.W + "x" + v.H + "-" + v.a + "x" + v.b, soort, ...v, goed, eenheid: soort === "opp" ? "m²" : "m", opties: hussel(o) };
}

/* tekening: tegels als rooster, maten langs de zijden */
function vloer(v, toon, groot) {
  const c = groot ? 40 : 22, m = groot ? 70 : 38;
  const w = v.W * c + 2 * m, h = v.H * c + 2 * m, X = (x) => m + x * c, Y = (y) => m + (v.H - y) * c;
  const tegel = (x, y) => !(v.l && x >= v.W - v.a && y >= v.H - v.b);
  let t = "";
  for (let y = 0; y < v.H; y++) for (let x = 0; x < v.W; x++) if (tegel(x, y))
    t += '<rect x="' + X(x) + '" y="' + Y(y + 1) + '" width="' + c + '" height="' + c + '" class="tvt' + (toon === "opp" ? " vol" : "") + '" style="animation-delay:' + (toon === "opp" ? (x + y) * 25 : 0) + 'ms"/>';
  const pt = v.l ? [[0, 0], [v.W, 0], [v.W, v.H - v.b], [v.W - v.a, v.H - v.b], [v.W - v.a, v.H], [0, v.H]] : [[0, 0], [v.W, 0], [v.W, v.H], [0, v.H]];
  t += '<polygon points="' + pt.map(([x, y]) => X(x) + "," + Y(y)).join(" ") + '" class="tvrand' + (toon === "omtrek" ? " aan" : "") + '"/>';
  // maten: midden van elke zijde, iets naar buiten
  const fs = groot ? 25 : 13;
  pt.forEach(([x1, y1], i) => {
    const [x2, y2] = pt[(i + 1) % pt.length], len = Math.abs(x2 - x1) + Math.abs(y2 - y1);
    let mx = (X(x1) + X(x2)) / 2, my = (Y(y1) + Y(y2)) / 2;
    // de twee zijden in de hoek: elk naar een eigen kant, zodat ze niet over elkaar vallen
    if (v.l && i === 2) mx = X(v.W) - fs * 1.2;
    if (v.l && i === 3) my = Y(v.H) + fs * 1.1;
    const dx = y1 === y2 ? 0 : (x1 === 0 && x2 === 0 ? -1 : 1), dy = x1 === x2 ? 0 : (y1 === 0 && y2 === 0 ? 1 : -1);
    t += '<text x="' + (mx + dx * fs * 1.5) + '" y="' + (my + dy * fs * 1.0 + fs * .35) + '" class="tvmaat" style="font-size:' + fs + 'px">' + len + " m</text>";
  });
  return '<svg class="tvsvg' + (groot ? "" : " klein") + '" viewBox="0 0 ' + w + " " + h + '" width="' + w + '" height="' + h + '">' + t + "</svg>";
}

function uitleg(v) {
  if (v.soort === "opp") return v.l ? v.W + " × " + v.H + " = " + v.W * v.H + ", min de hoek " + v.a + " × " + v.b + " = " + v.a * v.b + ". Dat is <b>" + v.opp + " m²</b>."
    : v.W + " × " + v.H + " = <b>" + v.opp + " m²</b>";
  return zijden(v).join(" + ") + " = <b>" + v.omtrek + " m</b>" + (v.l ? "<small>Een hoek eruit? De omtrek blijft even groot als van de hele rechthoek!</small>" : "");
}

function tekenVloer(v, veld) {
  const vraag = v.soort === "opp" ? "Hoeveel vierkante meter is de vloer? Wat is de oppervlakte?" : "Hoeveel meter is de rand eromheen? Wat is de omtrek?";
  veld.innerHTML = '<div class="tvsoort ' + v.soort + '">' + (v.soort === "opp" ? "🟩 oppervlakte: alle tegels" : "🔲 omtrek: de rand eromheen") + "</div>"
    + '<div class="vraagtekst klein">' + vraag + " " + E.spreekKnop(vraag) + '</div><div id="tvvloer" class="tvvloer">' + vloer(v, "", true) + '</div><div class="tvlegenda">1 tegel = 1 m × 1 m = 1 m²</div>';
  veld.appendChild(keuzeKnoppen(v.opties.map((o) => ({ tekst: o + " " + v.eenheid, goed: o === v.goed })),
    () => { $("tvvloer").innerHTML = vloer(v, v.soort, true); E.goed((E.spel.mis ? "Ja! " : "Goed zo! ") + uitleg(v)); },
    (o) => { const k = parseInt(o.tekst, 10);
      E.fout(k === (v.soort === "opp" ? v.omtrek : v.opp)
        ? (v.soort === "opp" ? "Dat is de <b>omtrek</b>: de rand eromheen. De oppervlakte is hoeveel tegels er liggen." : "Dat is de <b>oppervlakte</b>: alle tegels. De omtrek is de rand eromheen: tel alle zijden op.")
        : k === v.W + v.H ? "Je hebt maar twee zijden opgeteld. " + (v.soort === "omtrek" ? "Een omtrek gaat helemaal rond: tel alle zijden op." : "Voor de oppervlakte reken je lengte × breedte.")
        : v.soort === "opp" ? (v.l ? "Reken eerst de hele rechthoek uit en haal de hoek die mist eraf." : "Tip: tel de tegels in één rij en reken keer het aantal rijen.")
        : "Loop met je vinger langs de rand en tel alle zijden op."); },
    "getallen"));
}

E.init({
  id: "tegelvloer",
  papierOpdracht: (n) => n === "opp" ? "Elke tegel is 1 m bij 1 m. Reken de oppervlakte uit in m²." : n === "omtrek" ? "Elke tegel is 1 m bij 1 m. Reken de omtrek uit in m: tel alle zijden op."
    : "Elke tegel is 1 m bij 1 m. Reken de oppervlakte (m²) én de omtrek (m) uit.",
  papierAantal: 6,
  papierKolommen: 2,
  papierSleutel: (v) => v.W + "x" + v.H + "-" + v.a + "x" + v.b,
  papier: (v) => '<div class="ptv">' + vloer(v, "", false) + '<div class="ptvant">'
    + (v.soort === "opp" || E.niveau === "mix" ? "<span>Oppervlakte: " + pLijn("60px") + " m²</span>" : "")
    + (v.soort === "omtrek" || E.niveau === "mix" ? "<span>Omtrek: " + pLijn("60px") + " m</span>" : "") + "</div></div>",
  antwoord: (v) => (E.niveau === "mix" ? "oppervlakte <b>" + v.opp + " m²</b>, omtrek <b>" + v.omtrek + " m</b>" : v.soort === "opp" ? "oppervlakte <b>" + v.opp + " m²</b>" : "omtrek <b>" + v.omtrek + " m</b>")
    + " <small>(" + (v.l ? v.W + " × " + v.H + " − " + v.a + " × " + v.b : v.W + " × " + v.H) + ")</small>",
  niveaus: {
    opp: { naam: "Oppervlakte", klein: "groep 6", tekst: "Hoeveel tegels? 6 × 4 = 24 m². Ook L-vormen." },
    omtrek: { naam: "Omtrek", klein: "groep 6", tekst: "Hoe lang is de rand? Tel alle zijden op, in meter." },
    mix: { naam: "Door elkaar", klein: "groep 6-7", tekst: "Oppervlakte of omtrek? Kijk goed wat er gevraagd wordt." },
  },
  standaard: "opp",
  groepNaarNiveau: { "6": "opp", "7": "mix", "8": "mix" },
  vraag: vraagVloer,
  teken: tekenVloer,
  onthoud: 20,
});
