# Bouwt iconen.svg (sprite met <symbol>) voor Lesmateriaal Blink. Gebruik: python3 iconen_bouwen.py iconen.svg
O, Y, R, P, I, G, B, K, Br, W, L = ("#f08a5d", "#f6b93b", "#e45b5b", "#8a6fd1", "#4f46e5", "#4fb38a",
                                   "#5b9ee8", "#f29bb8", "#c98a58", "#fff", "#c9c6ea")
F = 'font-family="Baloo 2,Arial Rounded MT Bold,Arial" font-weight="800" stroke="none" text-anchor="middle"'
PAPIER = f'<path d="M14 6h26l12 12v40H14z" fill="{W}"/><path d="M40 6v12h12"/>'
POTLOOD = (f'<circle cx="51" cy="51" r="11" fill="{I}" stroke="{W}" stroke-width="2.4"/>'
           f'<path d="M45.5 56.5l1.2-4.4 7.6-7.6 3.2 3.2-7.6 7.6z" fill="{W}" stroke="{W}" stroke-width="1.4"/>')
def boek(x=0):
    return (f'<path d="M6 16c8-3 17-3 26 2v38c-9-5-18-5-26-2z" fill="{W}"/>'
            f'<path d="M58 16c-8-3-17-3-26 2v38c9-5 18-5 26-2z" fill="{W}"/>'
            f'<path d="M11 26c5-1 11-1 16 1M11 34c5-1 11-1 16 1M37 27c5-2 11-2 16-1M37 35c5-2 11-2 16-1" stroke="{L}" stroke-width="2"/>')
def grid(x0, y0, n, s, fill=W):
    d = [f'<rect x="{x0}" y="{y0}" width="{n*s}" height="{n*s}" rx="3" fill="{fill}"/>']
    for i in range(1, n):
        d.append(f'<path d="M{x0+i*s} {y0}v{n*s}M{x0} {y0+i*s}h{n*s}" stroke-width="1.6"/>')
    return "".join(d)
def klokje(cx, cy, r):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{W}"/>'
            f'<path d="M{cx} {cy}l-{r*0.45:.1f}-{r*0.3:.1f}" stroke="{O}" stroke-width="3"/>'
            f'<path d="M{cx} {cy}V{cy-r*0.72:.1f}" stroke="{I}" stroke-width="2.4"/>'
            f'<circle cx="{cx}" cy="{cy}" r="1.8" fill="#2b2d5c"/>')

ICONEN = {
# ---------------- rekenen digibord
"klok": f'''<path d="M14 18a8 8 0 0 1 11-7" fill="{Y}"/><path d="M50 18a8 8 0 0 0-11-7" fill="{Y}"/>
<path d="M11 17l9-7M53 17l-9-7M20 55l-4 4M44 55l4 4"/><circle cx="32" cy="35" r="21" fill="{W}"/>
<circle cx="32" cy="35" r="17" stroke="{L}" stroke-width="1.6"/><path d="M32 18v3M32 49v3M15 35h3M46 35h3" stroke-width="2.2"/>
<path d="M32 35l-8-6" stroke="{O}" stroke-width="3.6"/><path d="M32 35V22" stroke="{I}" stroke-width="2.8"/><circle cx="32" cy="35" r="2.4" fill="#2b2d5c"/>''',
"winkeltje": f'''<path d="M12 28V50h40V28" fill="{W}"/><path d="M8 18h48l-3 10H11z" fill="{W}"/>
<path d="M17.5 18h7.5l-.6 10h-8.4zM31 18h7l.5 10h-7.7zM44 18h7l2 10h-7.6z" fill="{O}" stroke="none"/>
<path d="M8 18h48l-3 10H11z"/><path d="M8 18l4-7h40l4 7"/><rect x="12" y="40" width="40" height="10" rx="2" fill="{Br}"/>
<circle cx="22" cy="36" r="5" fill="{Y}"/><path d="M22 34v4" stroke-width="2"/><circle cx="40" cy="35" r="5" fill="{R}"/><path d="M40 30c0-2 1-3 3-3" stroke-width="2"/>''',
"weegschaal": f'''<path d="M24 56h16l-3-6H27z" fill="{P}"/><path d="M32 50V14M12 22l40-6"/><circle cx="32" cy="14" r="3" fill="{Y}"/>
<path d="M12 22l-6 14M12 22l6 14M52 16l-6 14M52 16l6 14" stroke-width="1.8"/><path d="M4 36h16a8 5 0 0 1-16 0z" fill="{W}"/>
<path d="M44 30h16a8 5 0 0 1-16 0z" fill="{W}"/><rect x="7" y="27" width="5" height="9" rx="1" fill="{G}" stroke-width="2"/>
<rect x="12" y="27" width="5" height="9" rx="1" fill="{G}" stroke-width="2"/><rect x="49.5" y="21" width="5" height="9" rx="1" fill="{G}" stroke-width="2"/>''',
"rekenflitser": f'''<rect x="6" y="16" width="40" height="30" rx="6" fill="{W}"/><text x="26" y="37" {F} font-size="15" fill="{I}">3+4</text>
<path d="M44 6L34 30h10l-6 22 18-28H44l6-18z" fill="{Y}"/>''',
"getalkaart": f'''<rect x="4" y="14" width="56" height="36" rx="6" fill="{W}"/>
<rect x="9" y="20" width="10" height="24" rx="3" fill="{P}"/><rect x="21" y="20" width="10" height="24" rx="3" fill="{G}"/>
<rect x="33" y="20" width="10" height="24" rx="3" fill="{Y}"/><rect x="45" y="20" width="10" height="24" rx="3" fill="{O}"/>
<g {F} font-size="13" fill="{W}"><text x="14" y="36.5">1</text><text x="26" y="36.5">2</text>
<text x="38" y="36.5" fill="#2b2d5c">3</text><text x="50" y="36.5">4</text></g>''',
"breuken": f'''<circle cx="30" cy="34" r="22" fill="{W}"/><path d="M30 34V12A22 22 0 0 1 52 34z" fill="{W}" stroke-dasharray="3 4" stroke-width="2"/>
<path d="M30 34H8A22 22 0 0 0 30 56zM30 34v22A22 22 0 0 0 52 34zM30 34H8A22 22 0 0 1 30 12z" fill="{O}"/><path d="M34 30V8A22 22 0 0 1 56 30z" fill="{Y}"/>
<circle cx="18" cy="42" r="2.4" fill="{R}" stroke="none"/><circle cx="38" cy="46" r="2.4" fill="{R}" stroke="none"/><circle cx="20" cy="25" r="2.4" fill="{R}" stroke="none"/>''',
"sprongen": f'''<path d="M4 54h56"/><path d="M8 50v8M24 50v8M40 50v8M56 50v8" stroke-width="2"/>
<path d="M8 48c3-16 13-16 16 0M24 48c3-16 13-16 16 0" stroke="{P}" stroke-dasharray="3 4"/>
<ellipse cx="48" cy="40" rx="10" ry="7" fill="{G}"/><circle cx="43" cy="32" r="4" fill="{W}"/><circle cx="53" cy="32" r="4" fill="{W}"/>
<circle cx="43.5" cy="32.5" r="1.6" fill="#2b2d5c" stroke="none"/><circle cx="53.5" cy="32.5" r="1.6" fill="#2b2d5c" stroke="none"/><path d="M44 42c2 2 6 2 8 0" stroke-width="2"/>''',
"tafelboom": f'''<path d="M28 40h8v16h-8z" fill="{Br}"/><path d="M14 56h36"/><path d="M32 6c11 0 21 8 21 18s-9 17-21 17S11 34 11 24 21 6 32 6z" fill="{G}"/>
<circle cx="23" cy="21" r="4.4" fill="{R}"/><circle cx="38" cy="15" r="4.4" fill="{R}"/><circle cx="43" cy="29" r="4.4" fill="{R}"/><circle cx="28" cy="32" r="4.4" fill="{R}"/>''',
"rekenspel": f'''<circle cx="30" cy="34" r="22" fill="{R}"/><circle cx="30" cy="34" r="15" fill="{W}"/><circle cx="30" cy="34" r="8" fill="{R}"/>
<path d="M30 34L54 10" stroke-width="3"/><path d="M48 8l7-2-2 7M52 4l7-2-2 7" fill="{Y}"/>''',
"rekenrek": f'''<path d="M10 52v6M54 52v6"/><rect x="6" y="10" width="52" height="42" rx="5" fill="{W}"/><path d="M10 24h44M10 40h44" stroke-width="1.8"/>
''' + "".join(f'<circle cx="{x}" cy="{y}" r="3.6" fill="{R if i < 3 else W}" stroke-width="2"/>'
              for y in (24, 40) for i, x in enumerate([14, 21.5, 29, 38, 45.5, 53][:6]) if not (y == 40 and i > 4)),
"splitsmachine": f'''<path d="M10 28L32 8l22 20z" fill="{R}"/><rect x="12" y="28" width="40" height="26" fill="{W}"/><path d="M32 28v26"/>
<text x="32" y="25" {F} font-size="14" fill="{W}">8</text><text x="22" y="47" {F} font-size="15" fill="{I}">5</text><text x="42" y="47" {F} font-size="15" fill="{I}">3</text>''',
"getallenlijn": f'''<rect x="4" y="30" width="56" height="16" rx="4" fill="{W}"/><path d="M10 30v8M22 30v5M34 30v8M46 30v5M58 30v0" stroke-width="2"/>
<g {F} font-size="9" fill="#2b2d5c"><text x="10" y="45">0</text><text x="34" y="45">10</text><text x="54" y="45">20</text></g>
<path d="M22 10h12l-6 14z" fill="{R}"/><text x="28" y="20" {F} font-size="8" fill="{W}">?</text>''',
"bussommen": f'''<rect x="6" y="14" width="52" height="32" rx="7" fill="{Y}"/><rect x="11" y="19" width="10" height="10" rx="2" fill="{W}"/>
<rect x="24" y="19" width="10" height="10" rx="2" fill="{W}"/><rect x="37" y="19" width="10" height="10" rx="2" fill="{W}"/>
<rect x="50" y="19" width="5" height="16" rx="1.5" fill="{W}"/><path d="M6 36h52"/><circle cx="18" cy="48" r="6" fill="{W}"/><circle cx="46" cy="48" r="6" fill="{W}"/>
<circle cx="18" cy="48" r="2" fill="#2b2d5c"/><circle cx="46" cy="48" r="2" fill="#2b2d5c"/>''',
"klokkenrace": f'''<path d="M12 8v50"/><path d="M12 10h30v20H12z" fill="{W}"/>
<path d="M12 10h7.5v5H12zM27 10h7.5v5H27zM19.5 15H27v5h-7.5zM34.5 15H42v5h-7.5zM12 20h7.5v5H12zM27 20h7.5v5H27zM19.5 25H27v5h-7.5zM34.5 25H42v5h-7.5z" fill="#2b2d5c" stroke="none"/>
<path d="M12 10h30v20H12z"/>''' + klokje(44, 44, 13),
# ---------------- werkbladen rekenen
"beeldsommen": f'''<rect x="4" y="14" width="56" height="36" rx="6" fill="{W}"/>
<circle cx="13" cy="32" r="5" fill="{R}"/><circle cx="25" cy="32" r="5" fill="{R}"/><circle cx="43" cy="32" r="5" fill="{R}"/>
<path d="M13 27c0-2 1-3 3-3M25 27c0-2 1-3 3-3M43 27c0-2 1-3 3-3" stroke="{G}" stroke-width="2"/>
<path d="M31 32h6M34 29v6M50 30h6M50 34h6" stroke-width="2.2"/>''',
"splitswerkblad": PAPIER + f'''<path d="M20 30l9-8 9 8z" fill="{R}"/><rect x="21" y="30" width="16" height="12" fill="{W}"/><path d="M29 30v12"/>
<path d="M20 50h26" stroke="{L}" stroke-width="2"/>''',
"ontbrekendgetal": f'''<rect x="4" y="14" width="56" height="36" rx="6" fill="{W}"/><text x="15" y="38" {F} font-size="15" fill="{I}">7+</text>
<rect x="24" y="24" width="14" height="16" rx="3" fill="#fff4dd" stroke="{O}" stroke-dasharray="3 2.5"/><text x="49" y="38" {F} font-size="15" fill="{I}">=12</text>''',
"verhoudingstabel": f'''<rect x="4" y="22" width="56" height="30" rx="5" fill="{W}"/><path d="M4 37h56M23 22v30M41 22v30" stroke-width="2"/>
<g {F} font-size="11" fill="{I}"><text x="13.5" y="33">1</text><text x="32" y="33">2</text><text x="50.5" y="33">4</text>
<text x="13.5" y="48" fill="{G}">3</text><text x="32" y="48" fill="{G}">6</text><text x="50.5" y="48" fill="{G}">12</text></g>
<path d="M14 18c4-8 14-8 18 0M32 18c4-8 14-8 18 0" stroke="{O}"/><path d="M29 15l3 3 3-3M47 15l3 3 3-3" stroke="{O}"/>''',
"cijferen": PAPIER + f'''<g {F.replace('middle', 'end')} font-size="11" fill="{I}"><text x="46" y="28">48</text><text x="46" y="39">+27</text>
<text x="46" y="53" fill="{G}">75</text></g><path d="M24 43h23"/>''',
"procenten": f'''<circle cx="32" cy="32" r="25" fill="{O}"/><path d="M44 17L20 47" stroke="{W}" stroke-width="5"/>
<circle cx="22" cy="21" r="6" fill="{O}" stroke="{W}" stroke-width="4"/><circle cx="42" cy="43" r="6" fill="{O}" stroke="{W}" stroke-width="4"/>''',
"meten": f'''<g transform="rotate(-30 32 32)"><rect x="2" y="23" width="60" height="18" rx="3" fill="{Y}"/>
<path d="M9 23v8M15 23v5M21 23v8M27 23v5M33 23v8M39 23v5M45 23v8M51 23v5M57 23v8" stroke-width="2"/></g>''',
"metriek": f'''<path d="M4 58V46h14V34h14V22h14V10h14v48z" fill="{G}"/><g {F} font-size="8.5" fill="{W}">
<text x="53" y="20">km</text><text x="39" y="32">m</text><text x="25" y="44">cm</text><text x="11" y="56">mm</text></g>''',
"geldsommen": f'''<rect x="4" y="12" width="42" height="26" rx="4" fill="#9fd8bd"/><circle cx="25" cy="25" r="7" fill="{W}"/>
<text x="25" y="29.5" {F} font-size="11" fill="{G}">€</text><circle cx="44" cy="44" r="12" fill="{Y}"/><text x="44" y="49" {F} font-size="13" fill="#2b2d5c">2</text>
<circle cx="22" cy="49" r="9" fill="{O}"/><text x="22" y="53" {F} font-size="10" fill="#2b2d5c">50</text>''',
"sommenmaker": PAPIER + f'''<g {F.replace('middle', 'start')} font-size="9" fill="{I}"><text x="18" y="27">3+4=</text><text x="18" y="38">8-2=</text></g>''' + POTLOOD,
"klokwerkblad": PAPIER + klokje(31, 36, 11) + f'<path d="M20 53h22" stroke="{L}" stroke-width="2"/>',
# ---------------- taal en lezen
"spelling": f'''<rect x="6" y="10" width="38" height="46" rx="5" fill="{W}"/><path d="M12 30h26M12 38h20M12 46h14" stroke="{L}" stroke-width="2"/>
<text x="25" y="23" {F} font-size="12" fill="{P}">ei / ij</text><path d="M52 14l6 6-22 22-8 2 2-8z" fill="{Y}"/><path d="M48 18l6 6"/>''',
"woordsoorten": f'''<rect x="4" y="12" width="20" height="12" rx="4" fill="{G}"/><rect x="28" y="12" width="30" height="12" rx="4" fill="{O}"/>
<rect x="4" y="30" width="32" height="12" rx="4" fill="{P}"/><rect x="40" y="30" width="18" height="12" rx="4" fill="{B}"/>
<rect x="4" y="48" width="14" height="10" rx="4" fill="{Y}"/><path d="M24 53h12M40 53h18" stroke="{L}" stroke-width="2.4"/>''',
"woordladder": f'''<path d="M14 4v56M50 4v56"/><path d="M14 18h36M14 34h36M14 50h36" stroke-width="2"/>
<g {F} font-size="9.5" fill="{I}"><text x="32" y="14">bal</text><text x="32" y="30" fill="{P}">bol</text><text x="32" y="46" fill="{G}">bos</text></g>''',
"woordenschat": f'''<rect x="12" y="6" width="40" height="50" rx="4" fill="{G}"/><path d="M18 6v50"/><path d="M16 56v4h34"/>
<rect x="24" y="18" width="22" height="16" rx="3" fill="{W}"/><text x="35" y="30.5" {F} font-size="12" fill="{G}">Aa</text>''',
"leesflitser": boek() + f'<path d="M50 2l-7 15h6l-4 13 11-17h-6l4-11z" fill="{Y}" stroke-width="2.2"/>',
"leesflitser3": f'''<rect x="6" y="14" width="38" height="38" rx="7" fill="{W}"/><text x="25" y="41" {F} font-size="22" fill="{I}">aa</text>
<path d="M50 6l-9 21h8l-5 19 14-24h-8l6-16z" fill="{Y}"/>''',
"woordbouwer": f'''<rect x="4" y="30" width="17" height="19" rx="4" fill="{Y}"/><rect x="23.5" y="30" width="17" height="19" rx="4" fill="{G}"/>
<rect x="43" y="30" width="17" height="19" rx="4" fill="{B}"/><text x="12.5" y="44.5" {F} font-size="14" fill="#2b2d5c">k</text>
<text x="32" y="44.5" {F} font-size="14" fill="#2b2d5c">a</text><text x="51.5" y="44.5" {F} font-size="14" fill="#2b2d5c">t</text>
<path d="M10 56h44" stroke="{L}" stroke-width="2.4"/><path d="M26 10c3-4 9-4 12 0 2 3 1 7-2 9h-8c-3-2-4-6-2-9z" fill="{O}"/><path d="M28 19v4h8v-4" fill="{W}"/>''',
"dehet": f'''<path d="M4 12h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H16l-7 7v-7H4z" fill="{B}"/><text x="19" y="28" {F} font-size="14" fill="{W}">de</text>
<path d="M60 26H32a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h16l7 7v-7h5z" fill="{O}"/><text x="44" y="42" {F} font-size="13" fill="{W}">het</text>''',
"meervoud": f'''<circle cx="13" cy="34" r="8" fill="{R}"/><path d="M13 26c0-3 2-5 5-5" stroke-width="2"/>
<path d="M25 34h8M30 30l4 4-4 4" stroke-width="2.4"/><circle cx="45" cy="25" r="7" fill="{R}"/><circle cx="54" cy="38" r="7" fill="{R}"/>
<circle cx="42" cy="44" r="7" fill="{R}"/><path d="M45 18c0-2 1-4 3-4M54 31c0-2 1-4 3-4M42 37c0-2 1-4 3-4" stroke-width="1.8"/>''',
"spellingdetective": f'''<rect x="4" y="10" width="40" height="34" rx="5" fill="{W}"/><path d="M10 20h18M10 28h12M10 36h22" stroke="{L}" stroke-width="2.2"/>
<path d="M26 28c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0" stroke="{R}" stroke-width="2.2"/>
<circle cx="40" cy="38" r="11" fill="{B}" fill-opacity=".35"/><circle cx="40" cy="38" r="11"/><path d="M48 46l9 9" stroke-width="5"/>''',
"werkwoorden": f'''<rect x="6" y="18" width="22" height="26" rx="5" fill="{P}"/><text x="17" y="37" {F} font-size="18" fill="{W}">d</text>
<rect x="36" y="18" width="22" height="26" rx="5" fill="{G}"/><text x="47" y="37" {F} font-size="18" fill="{W}">t</text>
<path d="M32 8l-5 12h6l-4 12 10-15h-6l4-9z" fill="{Y}"/><path d="M14 52h36" stroke="{L}" stroke-width="2.4"/>''',
"telmaar": f'''<rect x="6" y="14" width="30" height="30" rx="7" fill="{W}"/><circle cx="14" cy="22" r="3.2" fill="{R}"/><circle cx="21" cy="29" r="3.2" fill="{R}"/>
<circle cx="28" cy="36" r="3.2" fill="{R}"/><circle cx="28" cy="22" r="3.2" fill="{R}"/><circle cx="14" cy="36" r="3.2" fill="{R}"/>
<circle cx="46" cy="40" r="13" fill="{Y}"/><text x="46" y="47" {F} font-size="20" fill="#2b2d5c">5</text>''',
"getallentrein": f'''<rect x="4" y="22" width="18" height="20" rx="3" fill="{R}"/><rect x="8" y="14" width="8" height="8" fill="{R}"/><rect x="7" y="26" width="9" height="7" rx="1.5" fill="{W}"/>
<rect x="25" y="26" width="16" height="16" rx="3" fill="{Y}"/><text x="33" y="38.5" {F} font-size="11" fill="#2b2d5c">3</text>
<rect x="44" y="26" width="16" height="16" rx="3" fill="{B}"/><text x="52" y="38.5" {F} font-size="11" fill="#2b2d5c">4</text>
<path d="M22 37h3M41 37h3"/><circle cx="10" cy="46" r="4" fill="{W}"/><circle cx="18" cy="46" r="4" fill="{W}"/><circle cx="33" cy="46" r="4" fill="{W}"/><circle cx="52" cy="46" r="4" fill="{W}"/>
<path d="M2 52h60" stroke="{L}" stroke-width="2.4"/>''',
"krokodil": f'''<path d="M4 44c0-4 3-6 7-6h47c2 4-1 10-8 10H9c-3 0-5-2-5-4z" fill="{G}"/>
<path d="M30 38l2.5-5 2.5 5zM39 38l2.5-5 2.5 5zM48 38l2.5-5 2.5 5z" fill="{W}" stroke-width="1.6"/>
<path d="M8 38c0-9 6-15 15-15l34-12c3 5 0 10-5 12L28 38z" fill="{G}"/>
<path d="M33 31.5l1-5.5 3.5 4.2zM42 28.2l1-5.5 3.5 4.2z" fill="{W}" stroke-width="1.6"/>
<circle cx="19" cy="22" r="5" fill="{W}"/><circle cx="20" cy="22" r="2" fill="#2b2d5c" stroke="none"/>
<path d="M12 48v6M22 48v6" stroke-width="3"/>''',
"tafelvisser": f'''<path d="M6 32c8-11 24-12 34 0-10 12-26 11-34 0z" fill="{O}"/><path d="M40 32l12-9v18z" fill="{O}"/>
<circle cx="15" cy="29" r="2" fill="#2b2d5c" stroke="none"/><text x="26" y="37" {F} font-size="13" fill="{W}">12</text>
<path d="M4 52c5-3 9-3 14 0s9 3 14 0 9-3 14 0 9 3 14 0" stroke="{B}"/><path d="M54 6v14c0 3-4 3-4 0" stroke-width="2.2"/>''',
"getalraadsel": f'''<path d="M8 8h40a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H26l-10 10V44H8a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z" fill="{P}"/>
<text x="28" y="34" {F} font-size="22" fill="{W}">?</text><circle cx="52" cy="50" r="10" fill="{Y}"/><text x="52" y="55" {F} font-size="12" fill="#2b2d5c">44</text>''',
"tweelingen": f'''<rect x="3" y="14" width="24" height="34" rx="5" fill="{Y}"/><text x="15" y="30" {F} font-size="12" fill="#2b2d5c">3</text>
<path d="M9 33h12" stroke-width="2.2"/><text x="15" y="44" {F} font-size="12" fill="#2b2d5c">4</text>
<path d="M30 28h4M30 34h4" stroke-width="2.4"/><rect x="37" y="14" width="24" height="34" rx="5" fill="{G}"/><text x="49" y="36" {F} font-size="11" fill="#2b2d5c">75%</text>''',
"schatmeester": f'''<path d="M8 30c0-10 10-16 24-16s24 6 24 16z" fill="{Br}"/><rect x="8" y="30" width="48" height="24" rx="3" fill="{Br}"/>
<path d="M8 30h48" /><rect x="27" y="26" width="10" height="10" rx="2" fill="{Y}"/><path d="M20 46c2-2 4-2 6 0s4 2 6 0 4-2 6 0" stroke="{Y}" stroke-width="3"/>
<path d="M20 40c2-2 4-2 6 0s4 2 6 0 4-2 6 0" stroke="{Y}" stroke-width="3"/><circle cx="51" cy="12" r="3" fill="{Y}"/><circle cx="12" cy="9" r="2" fill="{Y}"/>''',
"kommaschuiver": f'''<rect x="4" y="14" width="56" height="26" rx="6" fill="{W}"/><text x="14" y="34" {F} font-size="17" fill="#2b2d5c">3</text>
<text x="34" y="34" {F} font-size="17" fill="#2b2d5c">4</text><text x="51" y="34" {F} font-size="17" fill="#2b2d5c">5</text>
<circle cx="23" cy="34" r="3" fill="{R}"/><path d="M23 46c4 8 14 8 18 0" stroke="{R}" stroke-width="2.6"/><path d="M37 45l4 1 1-4" stroke="{R}" stroke-width="2.6"/>''',
"spreekwoorden": f'''<path d="M6 8h44a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H24l-10 10V42H6a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z" fill="{K}"/>
<path d="M14 20c0-3 4-3 4 0 0 3-2 5-4 6M24 20c0-3 4-3 4 0 0 3-2 5-4 6" stroke-width="2.6"/><path d="M34 30h14M34 22h14" stroke="{W}" stroke-width="3"/>
<circle cx="52" cy="50" r="9" fill="{Y}"/><path d="M49 58h6M52 45v3" stroke-width="2"/>''',
"ontleedjacht": f'''<rect x="3" y="24" width="18" height="14" rx="4" fill="{B}"/><rect x="23" y="24" width="12" height="14" rx="4" fill="{R}"/>
<rect x="37" y="24" width="24" height="14" rx="4" fill="{G}"/><circle cx="29" cy="31" r="13" stroke-width="2.4"/>
<path d="M29 13v6M29 43v6M11 31h6M41 31h6" stroke-width="2.6"/>''',
"klankenspel": f'''<path d="M8 12h48a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H26l-10 10V42H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="{W}"/>
<g {F} font-size="13" fill="{P}"><text x="17" y="32">b</text><text x="32" y="32" fill="{O}">a</text><text x="47" y="32" fill="{G}">l</text></g>
<path d="M23 28h2M38 28h2" stroke="{L}"/>''',
"verstoppertje": f'''<path d="M4 54h56"/><ellipse cx="18" cy="45" rx="11" ry="8" fill="{Y}"/><circle cx="24" cy="32" r="6" fill="{Y}"/>
<path d="M29 32l6 1-6 2z" fill="{O}" stroke-width="2"/><circle cx="25" cy="30.5" r="1.3" fill="#2b2d5c" stroke="none"/>
<path d="M34 16h24v38c-4 2-8-2-12 0s-8 2-12 0z" fill="{P}"/><text x="46" y="42" {F} font-size="16" fill="{W}">?</text>''',
# ---------------- puzzels
"doolhof": f'''<rect x="8" y="8" width="44" height="44" rx="4" fill="{W}"/>
<path d="M8 19h30M30 19v11M52 30H22v11M8 41h11M30 41v11M41 41v4" stroke-width="2.4"/>
<circle cx="13" cy="13.5" r="3" fill="{G}" stroke="none"/>''' + POTLOOD,
"kruiswoord": f'''<g stroke-width="2"><rect x="6" y="22" width="12" height="12" fill="{W}"/><rect x="18" y="22" width="12" height="12" fill="{W}"/>
<rect x="30" y="22" width="12" height="12" fill="{W}"/><rect x="42" y="22" width="12" height="12" fill="{W}"/>
<rect x="18" y="10" width="12" height="12" fill="{W}"/><rect x="18" y="34" width="12" height="12" fill="{W}"/></g>
<g {F} font-size="9" fill="{I}"><text x="12" y="31.5">b</text><text x="24" y="31.5">o</text><text x="36" y="31.5">o</text><text x="48" y="31.5">m</text>
<text x="24" y="19.5" fill="{P}">r</text><text x="24" y="43.5" fill="{P}">s</text></g>''' + POTLOOD,
"breinbrekers": f'''<path d="M10 18h12a5 5 0 1 1 10 0h12v12a5 5 0 1 1 0 10v12H32a5 5 0 1 0-10 0H10z" fill="{P}"/>
<text x="27" y="40" {F} font-size="16" fill="{W}">?</text>''',
"breinbrekersmaken": f'''<path d="M8 16h12a5 5 0 1 1 10 0h12v12a5 5 0 1 1 0 10v12H30a5 5 0 1 0-10 0H8z" fill="{P}"/>
<text x="25" y="38" {F} font-size="16" fill="{W}">?</text>''' + POTLOOD,
"murdoku": grid(6, 6, 4, 11) + f'''<circle cx="13" cy="13" r="2.4" fill="{R}" stroke="none"/><circle cx="35" cy="24" r="2.4" fill="{P}" stroke="none"/>
<circle cx="40" cy="38" r="11" fill="#dfeefe" stroke-width="3"/><path d="M48 46l9 9" stroke-width="5"/>''',
"murdokumaken": grid(6, 6, 4, 11) + f'''<circle cx="13" cy="13" r="2.4" fill="{R}" stroke="none"/><circle cx="35" cy="24" r="2.4" fill="{P}" stroke="none"/>
<circle cx="24" cy="36" r="9" fill="#dfeefe" stroke-width="3"/><path d="M17.5 42.5L10 50" stroke-width="4.5"/>''' + POTLOOD,
# ---------------- klas en sfeer
"dagstarter": f'''<rect x="8" y="12" width="48" height="44" rx="7" fill="{W}"/><path d="M8 19a7 7 0 0 1 7-7h34a7 7 0 0 1 7 7v7H8z" fill="{G}"/>
<path d="M20 6v11M44 6v11" stroke-width="3.2"/><circle cx="32" cy="42" r="7" fill="{Y}"/>
<path d="M32 30v3M32 51v3M20 42h3M41 42h3M23.5 33.5l2 2M38.5 48.5l2 2M40.5 33.5l-2 2M25.5 48.5l-2 2" stroke="{O}" stroke-width="2.4"/>''',
"maken": f'''<rect x="8" y="34" width="44" height="14" rx="3" fill="{Y}" transform="rotate(-38 30 41)"/>
<path d="M16.5 45.5l4 5M23.5 40l2.5 3.2M30 34.5l4 5M37 29l2.5 3.2M43.5 23.5l4 5" stroke-width="2" transform="rotate(0)"/>
<path d="M14 12l30 30 6 12-12-6-30-30z" fill="{B}"/><path d="M44 42l-6 6M8 18l6-6" /><path d="M14 12l-6 6" stroke-width="2.6"/>
<path d="M46.5 50.5l3.5 3.5" stroke-width="3"/>''',
"timer": f'''<path d="M16 8h32M16 56h32"/><path d="M20 8c0 14 10 16 10 24S20 42 20 56h24c0-14-10-16-10-24s10-10 10-24z" fill="{W}"/>
<path d="M24 50c2-4 6-6 8-6s6 2 8 6z" fill="{Y}" stroke="none"/><path d="M25 18h14c-2 5-5 7-7 9-2-2-5-4-7-9z" fill="{Y}" stroke="none"/>
<path d="M32 34v8" stroke="{Y}" stroke-width="2" stroke-dasharray="1 3"/>''',
"keuzerad": f'''<path d="M32 34L32 12A22 22 0 0 1 51.05 23z" fill="{R}"/><path d="M32 34L51.05 23A22 22 0 0 1 51.05 45z" fill="{Y}"/>
<path d="M32 34L51.05 45A22 22 0 0 1 32 56z" fill="{G}"/><path d="M32 34L32 56A22 22 0 0 1 12.95 45z" fill="{B}"/>
<path d="M32 34L12.95 45A22 22 0 0 1 12.95 23z" fill="{P}"/><path d="M32 34L12.95 23A22 22 0 0 1 32 12z" fill="{O}"/>
<circle cx="32" cy="34" r="4" fill="{W}"/><path d="M26 3h12l-6 11z" fill="#2b2d5c"/>''',
"goudenweken": f'''<path d="M22 4l8 20M42 4l-8 20" stroke="{B}" stroke-width="7"/><path d="M22 4l8 20M42 4l-8 20" stroke="none"/>
<circle cx="32" cy="40" r="17" fill="{Y}"/><circle cx="32" cy="40" r="12" stroke="#d99a1b" stroke-width="1.8"/>
<path d="M32 30.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4-5.8-3-5.8 3 1.1-6.4-4.7-4.6 6.5-.9z" fill="{W}" stroke-width="2"/>''',
"klaar": f'''<rect x="10" y="10" width="40" height="48" rx="5" fill="{W}"/><rect x="22" y="5" width="16" height="9" rx="3" fill="{P}"/>
<path d="M16 25l3 3 6-6M16 37l3 3 6-6" stroke="{G}" stroke-width="3"/><path d="M30 26h14M30 38h14M30 50h10" stroke="{L}" stroke-width="2.4"/>
<path d="M18 46.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="{Y}" stroke-width="1.6"/>''',
"verjaardag": f'''<path d="M6 56h52"/><rect x="12" y="32" width="40" height="22" rx="4" fill="{K}"/>
<path d="M12 40c3 3 7 3 10 0s7 3 10 0 7 3 10 0 7 3 10 0" stroke="{W}" stroke-width="2.6"/><path d="M12 40c3 3 7 3 10 0s7 3 10 0 7 3 10 0 7 3 10 0"/>
<rect x="20" y="20" width="4" height="12" rx="1.5" fill="{B}" stroke-width="2"/><rect x="30" y="20" width="4" height="12" rx="1.5" fill="{Y}" stroke-width="2"/>
<rect x="40" y="20" width="4" height="12" rx="1.5" fill="{G}" stroke-width="2"/>
<path d="M22 12c2 3 2 5 0 6-2-1-2-3 0-6zM32 12c2 3 2 5 0 6-2-1-2-3 0-6zM42 12c2 3 2 5 0 6-2-1-2-3 0-6z" fill="{O}" stroke-width="1.8"/>''',
# ---------------- maak het zelf
"groepjes": f'''<circle cx="16" cy="24" r="6" fill="{Y}"/><path d="M5 52c0-9 5-16 11-16s11 7 11 16z" fill="{O}"/>
<circle cx="48" cy="24" r="6" fill="{Y}"/><path d="M37 52c0-9 5-16 11-16s11 7 11 16z" fill="{G}"/>
<circle cx="32" cy="20" r="7" fill="{Y}"/><path d="M19 52c0-11 6-19 13-19s13 8 13 19z" fill="{P}"/>''',
"kaartjes": f'''<rect x="10" y="12" width="28" height="38" rx="5" fill="{B}" transform="rotate(-12 24 31)"/>
<rect x="20" y="10" width="28" height="38" rx="5" fill="{W}"/><text x="34" y="34" {F} font-size="12" fill="{I}">3×4</text>''' + POTLOOD,
"bingo": grid(6, 6, 3, 15) + f'''<g {F} font-size="9" fill="{I}"><text x="13.5" y="16.5">7</text><text x="43.5" y="16.5">3</text>
<text x="13.5" y="46.5">9</text><text x="28.5" y="31.5">12</text></g>
<circle cx="28.5" cy="13.5" r="5" fill="{R}" stroke="none" opacity=".85"/><circle cx="43.5" cy="28.5" r="5" fill="{R}" stroke="none" opacity=".85"/>''' + POTLOOD,
"onderzoek": boek() + f'<circle cx="44" cy="40" r="9" fill="#dfeefe" stroke-width="3"/><path d="M50.5 46.5l7 7" stroke-width="4.5"/>',
# ---------------- sinterklaas
"sint-schoen": f'''<path d="M21 30l2-18h10l2 18z" fill="{O}"/><path d="M25 18h6M24 24h8" stroke-width="1.8"/>
<path d="M28 12l-4-7M28 12l0-8M28 12l5-6" stroke="{G}" stroke-width="2.6"/>
<path d="M8 50c0-5 2-9 6-11l3-11h22l3 10c8 1 15 4 17 9 1 3 0 6-3 6H11c-2 0-3-1-3-3z" fill="{R}"/>
<path d="M17 28h22" stroke-width="3"/><path d="M8 52h48" stroke-width="2"/>''',
"sint-cadeau": f'''<rect x="10" y="26" width="44" height="30" rx="3" fill="{P}"/><rect x="8" y="18" width="48" height="10" rx="3" fill="#a48be0"/>
<rect x="28" y="18" width="8" height="38" fill="{Y}"/><path d="M32 18c-4-8-14-9-12-2 1 3 8 2 12 2zM32 18c4-8 14-9 12-2-1 3-8 2-12 2z" fill="{Y}"/>''',
"sint-mijter": f'''<path d="M18 56V27c0-8 6-16 14-21 8 5 14 13 14 21v29z" fill="{R}"/>
<path d="M32 16v20M25 24h14" stroke="{Y}" stroke-width="4"/><path d="M18 46h28" stroke="{Y}" stroke-width="5"/>
<path d="M18 56V27c0-8 6-16 14-21 8 5 14 13 14 21v29z"/>''',
"sint-chocolade": f'''<rect x="12" y="8" width="40" height="48" rx="4" fill="#a0673e"/><path d="M12 22h40M25 8v28M38 8v28" stroke="#6e4426" stroke-width="2"/>
<path d="M12 34h40v18a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" fill="{R}"/><path d="M12 34h40"/>
<path d="M44 8a7 7 0 0 0 8 8V8z" fill="{W}" stroke="none"/><path d="M44 8a7 7 0 0 0 8 8"/>''',
"sint-boot": f'''<circle cx="46" cy="10" r="4" fill="{W}" stroke-width="2"/><circle cx="52" cy="5" r="3" fill="{W}" stroke-width="2"/>
<rect x="40" y="16" width="8" height="20" fill="{Y}"/><rect x="16" y="26" width="22" height="12" rx="2" fill="{W}"/>
<circle cx="22" cy="32" r="2" fill="{B}" stroke-width="1.6"/><circle cx="31" cy="32" r="2" fill="{B}" stroke-width="1.6"/>
<path d="M4 38h56l-6 13H10z" fill="{R}"/><path d="M4 59c4-3 8-3 12 0s8 3 12 0 8-3 12 0 8 3 12 0" stroke="{B}"/>''',
"kralenketting": f'''<path d="M4 22c8 22 48 22 56 0" stroke="{Br}" stroke-width="2"/><circle cx="10" cy="32" r="6" fill="{R}"/><circle cx="22" cy="39" r="6" fill="{B}"/>
<circle cx="35" cy="41" r="6" fill="{R}"/><circle cx="47" cy="37" r="6" fill="{B}"/><circle cx="56" cy="28" r="6" fill="{W}" stroke-dasharray="3 3"/>''',
"nietbij": f'''<rect x="5" y="7" width="24" height="24" rx="6" fill="{W}"/><circle cx="17" cy="19" r="7" fill="{R}"/>
<rect x="35" y="7" width="24" height="24" rx="6" fill="{W}"/><circle cx="47" cy="19" r="7" fill="{R}"/>
<rect x="5" y="35" width="24" height="24" rx="6" fill="{W}"/><circle cx="17" cy="47" r="7" fill="{R}"/>
<rect x="35" y="35" width="24" height="24" rx="6" fill="{Y}"/><path d="M41 47l6-8 6 8z" fill="{B}"/>''',
"schaduwspel": f'''<circle cx="18" cy="26" r="11" fill="{R}"/><path d="M18 15c0-4 3-6 6-6" stroke-width="2.2"/><path d="M21 12c3-3 7-2 8 0-3 2-6 2-8 0z" fill="{G}"/>
<ellipse cx="44" cy="40" rx="13" ry="13" fill="#2b2d5c"/><path d="M44 27c0-4 3-6 6-6" stroke-width="2.2"/><path d="M8 56h48" stroke="{L}"/>''',
"waarisdemuis": f'''<rect x="10" y="30" width="44" height="7" rx="2" fill="{Br}"/><path d="M15 37v18M49 37v18" stroke-width="3"/>
<circle cx="32" cy="48" r="6" fill="#b8bcc9"/><circle cx="27" cy="43" r="3.4" fill="#b8bcc9"/><circle cx="37" cy="43" r="3.4" fill="#b8bcc9"/><circle cx="32" cy="50" r="1.3" fill="{K}" stroke="none"/>
<path d="M8 56h48" stroke="{L}"/><path d="M20 18c4-6 20-6 24 0" stroke="{O}" stroke-dasharray="2 4"/>''',
"vormenjacht": f'''<circle cx="18" cy="18" r="11" fill="{R}"/><rect x="36" y="8" width="20" height="20" rx="2" fill="{B}"/>
<path d="M18 34l11 20H7z" fill="{Y}"/><path d="m47 33 3.8 8 8.7 1-6.4 5.9 1.8 8.6L47 52.1l-7.9 4.4 1.8-8.6-6.4-5.9 8.7-1z" fill="{G}"/>''',
"leesplaatjes": f'''<rect x="4" y="8" width="56" height="20" rx="6" fill="{W}"/><text x="32" y="23" {F} font-size="14" fill="#2b2d5c">kip</text>
<rect x="4" y="34" width="16" height="22" rx="4" fill="{Y}"/><rect x="24" y="34" width="16" height="22" rx="4" fill="{W}"/><rect x="44" y="34" width="16" height="22" rx="4" fill="{W}"/>
<circle cx="12" cy="45" r="4" fill="{R}"/>''',
"woordgaatjes": f'''<rect x="3" y="20" width="17" height="24" rx="4" fill="{W}"/><text x="11.5" y="37" {F} font-size="15" fill="#2b2d5c">k</text>
<rect x="23.5" y="20" width="17" height="24" rx="4" fill="{Y}" stroke-dasharray="3 3"/><text x="32" y="37" {F} font-size="15" fill="#2b2d5c">?</text>
<rect x="44" y="20" width="17" height="24" rx="4" fill="{W}"/><text x="52.5" y="37" {F} font-size="15" fill="#2b2d5c">p</text>''',
"kloptdat": f'''<rect x="4" y="8" width="56" height="16" rx="5" fill="{W}"/><path d="M10 16h30M44 16h10" stroke="{L}" stroke-width="3"/>
<rect x="6" y="32" width="24" height="24" rx="7" fill="{G}"/><path d="M12 44l5 5 8-10" stroke="{W}" stroke-width="3.2"/>
<rect x="34" y="32" width="24" height="24" rx="7" fill="{R}"/><path d="M41 39l10 10M51 39l-10 10" stroke="{W}" stroke-width="3.2"/>''',
"eierdozen": f'''<rect x="4" y="18" width="56" height="30" rx="6" fill="{Br}"/><ellipse cx="13" cy="27" rx="4" ry="5" fill="{W}"/><ellipse cx="24" cy="27" rx="4" ry="5" fill="{W}"/>
<ellipse cx="35" cy="27" rx="4" ry="5" fill="{W}"/><ellipse cx="46" cy="27" rx="4" ry="5" fill="{W}"/><ellipse cx="55" cy="27" rx="3.4" ry="5" fill="{W}"/>
<ellipse cx="13" cy="40" rx="4" ry="5" fill="{W}"/><ellipse cx="24" cy="40" rx="4" ry="5" fill="{W}"/><circle cx="35" cy="40" r="3" stroke="#8a6a45" stroke-width="1.6"/><circle cx="46" cy="40" r="3" stroke="#8a6a45" stroke-width="1.6"/><circle cx="55" cy="40" r="3" stroke="#8a6a45" stroke-width="1.6"/>''',
"vlinderdubbel": f'''<ellipse cx="18" cy="24" rx="14" ry="12" fill="{Y}"/><ellipse cx="46" cy="24" rx="14" ry="12" fill="{Y}"/><ellipse cx="21" cy="44" rx="10" ry="9" fill="{O}"/><ellipse cx="43" cy="44" rx="10" ry="9" fill="{O}"/>
<path d="M32 14v40" stroke-width="4.5"/><path d="M30 13c-2-5-5-7-8-8M34 13c2-5 5-7 8-8" stroke-width="2"/>
<circle cx="14" cy="21" r="2.4" fill="#2b2d5c"/><circle cx="21" cy="28" r="2.4" fill="#2b2d5c"/><circle cx="50" cy="21" r="2.4" fill="#2b2d5c"/><circle cx="43" cy="28" r="2.4" fill="#2b2d5c"/>''',
"honderdveld": f'''{grid(6, 6, 4, 13)}<rect x="19" y="19" width="13" height="13" fill="{Y}"/><rect x="32" y="19" width="13" height="13" fill="{G}"/><rect x="19" y="32" width="13" height="13" fill="{G}"/>
<text x="25.5" y="29.5" {F} font-size="9" fill="#2b2d5c">34</text>''',
"snoepzakjes": f'''<path d="M6 26h22l-2 28H8z" fill="{W}"/><path d="M36 26h22l-2 28H38z" fill="{W}"/><path d="M11 22h12M41 22h12" stroke="{R}" stroke-width="3.4"/>
<circle cx="13" cy="36" r="3.4" fill="{K}"/><circle cx="21" cy="36" r="3.4" fill="{Y}"/><circle cx="17" cy="45" r="3.4" fill="{G}"/>
<circle cx="43" cy="36" r="3.4" fill="{K}"/><circle cx="51" cy="36" r="3.4" fill="{Y}"/><circle cx="47" cy="45" r="3.4" fill="{G}"/><text x="32" y="16" {F} font-size="12" fill="#2b2d5c">2×3</text>''',
"spellingkiezer": f'''<rect x="4" y="16" width="56" height="22" rx="6" fill="{W}"/><text x="18" y="32" {F} font-size="13" fill="#2b2d5c">tr</text>
<rect x="26" y="19" width="16" height="16" rx="3" fill="{Y}" stroke-dasharray="3 3"/><text x="50" y="32" {F} font-size="13" fill="#2b2d5c">n</text>
<rect x="8" y="44" width="20" height="14" rx="7" fill="{G}"/><text x="18" y="54.5" {F} font-size="10" fill="{W}">ei</text><rect x="36" y="44" width="20" height="14" rx="7" fill="{W}"/><text x="46" y="54.5" {F} font-size="10" fill="#2b2d5c">ij</text>''',
"zinnenbouwer": f'''<rect x="4" y="10" width="20" height="13" rx="4" fill="{Y}"/><rect x="28" y="10" width="14" height="13" rx="4" fill="{W}"/><rect x="46" y="10" width="14" height="13" rx="4" fill="{W}"/>
<rect x="4" y="30" width="16" height="13" rx="4" fill="{W}"/><rect x="24" y="30" width="22" height="13" rx="4" fill="{W}"/><circle cx="53" cy="40" r="3" fill="#2b2d5c"/>
<path d="M6 54h52" stroke="{L}" stroke-width="3"/>''',
"woordplakker": f'''<rect x="3" y="18" width="22" height="22" rx="6" fill="{Y}"/><rect x="39" y="18" width="22" height="22" rx="6" fill="{B}"/>
<path d="M28 29h8M32 25v8" stroke-width="3"/><path d="M8 50h48" stroke="{G}" stroke-width="4"/><circle cx="14" cy="29" r="5" fill="{W}"/><circle cx="50" cy="29" r="5" fill="{W}"/>''',
"eerlijkdelen": f'''<circle cx="14" cy="40" r="11" fill="{W}"/><circle cx="32" cy="40" r="11" fill="{W}"/><circle cx="50" cy="40" r="11" fill="{W}"/>
<circle cx="11" cy="38" r="3.2" fill="{K}"/><circle cx="17" cy="42" r="3.2" fill="{K}"/><circle cx="29" cy="38" r="3.2" fill="{K}"/><circle cx="35" cy="42" r="3.2" fill="{K}"/><circle cx="47" cy="38" r="3.2" fill="{K}"/><circle cx="53" cy="42" r="3.2" fill="{K}"/>
<text x="32" y="20" {F} font-size="13" fill="#2b2d5c">6 : 3</text>''',
"blokkenbouwer": f'''<rect x="5" y="14" width="34" height="34" rx="3" fill="{Y}"/>{grid(5, 14, 5, 6.8, "none")}<rect x="43" y="14" width="5" height="34" fill="{B}"/><rect x="51" y="14" width="5" height="34" fill="{B}"/>
<rect x="43" y="52" width="5" height="5" fill="{R}"/><rect x="51" y="52" width="5" height="5" fill="{R}"/>''',
"taartpunten": f'''<circle cx="32" cy="34" r="24" fill="{W}"/><path d="M32 34V10A24 24 0 0 1 56 34Z" fill="{Y}"/><path d="M32 10v48M8 34h48" stroke="#5b3a1a" stroke-width="2.4"/>
<circle cx="32" cy="34" r="24" fill="none" stroke="#5b3a1a" stroke-width="2.4"/>''',
"kleinmaker": f'''<circle cx="18" cy="30" r="13" fill="{G}"/><rect x="15" y="40" width="6" height="14" rx="2" fill="#8a5a2b"/><circle cx="48" cy="42" r="7" fill="{G}"/><rect x="46.5" y="47" width="3" height="7" rx="1" fill="#8a5a2b"/>
<path d="M33 30h7m-3-3 3 3-3 3" stroke="#2b2d5c" stroke-width="2.4"/><text x="48" y="24" {F} font-size="10" fill="#2b2d5c">-pje</text>''',
"tegenpolen": f'''<rect x="4" y="18" width="24" height="28" rx="7" fill="{R}"/><rect x="36" y="18" width="24" height="28" rx="7" fill="{B}"/>
<path d="M26 32h12m-15 0 4-4m-4 4 4 4M41 32l-4-4m4 4-4 4" stroke="#2b2d5c" stroke-width="2.6"/><text x="16" y="36" {F} font-size="11" fill="{W}">☀</text><text x="48" y="36" {F} font-size="11" fill="{W}">❄</text>''',
"kerst-boom": f'''<path d="M29 52h6v8h-6z" fill="{Br}"/><path d="M32 8l12 16h-6l10 13h-6l10 15H10l10-15h-6l10-13h-6z" fill="{G}"/>
<circle cx="27" cy="30" r="2.6" fill="{R}" stroke="none"/><circle cx="37" cy="40" r="2.6" fill="{Y}" stroke="none"/><circle cx="24" cy="46" r="2.6" fill="{B}" stroke="none"/><circle cx="41" cy="49" r="2.6" fill="{R}" stroke="none"/>
<path d="M32 2l2 4.5 5 .5-3.8 3.2 1.2 4.8L32 12.5 27.6 15l1.2-4.8L25 7l5-.5z" fill="{Y}" stroke-width="1.8"/>''',
"kerst-ster": f'''<path d="M32 5l8 17 18.5 2-14 12.5 4 18.5L32 45.5 15.5 55l4-18.5L5.5 24 24 22z" fill="{Y}"/><path d="M32 14l4.5 10" stroke="{W}" stroke-width="2.6"/>''',
"kerst-sok": f'''<path d="M22 16h22v22c0 5-2 8-6 11l-12 9c-6 4-13-3-8-9l4-4z" fill="{R}"/><path d="M22 28h22" stroke="{W}" stroke-width="4"/>
<rect x="19" y="6" width="28" height="11" rx="4" fill="{W}"/><path d="M44 9c6-4 9 1 6 5" stroke-width="2"/>''',
"kerst-slee": f'''<rect x="22" y="12" width="11" height="12" rx="2" fill="{G}"/><rect x="35" y="15" width="10" height="9" rx="2" fill="{B}"/>
<path d="M8 42V26c0-5 4-6 7-3l6 5h28c5 0 7 3 7 7v7z" fill="{R}"/><path d="M18 42v8M44 42v8" stroke-width="2.6"/>
<path d="M4 50h50c5 0 7-3 6-7" stroke-width="3.4"/>''',
"kerst-bal": f'''<rect x="27" y="6" width="10" height="7" rx="2" fill="{Y}"/><path d="M30 6c1-4 3-4 4 0" stroke-width="2"/>
<circle cx="32" cy="37" r="22" fill="{R}"/><path d="M11 32c13 7 29 7 42 0" stroke="{Y}" stroke-width="3.6"/><path d="M20 27c2-4 5-6 9-7" stroke="{W}" stroke-width="3"/>''',
"kerst-sneeuwpop": f'''<circle cx="32" cy="45" r="15" fill="{W}"/><circle cx="32" cy="22" r="10" fill="{W}"/>
<path d="M24 14h16M27 14V4h10v10" fill="#2b2d5c"/><path d="M22 31c6 3 14 3 20 0" stroke="{R}" stroke-width="4.4"/>
<circle cx="28.5" cy="20" r="1.4" fill="#2b2d5c" stroke="none"/><circle cx="35.5" cy="20" r="1.4" fill="#2b2d5c" stroke="none"/><path d="M32 23.5l7 1.5-7 1.5z" fill="{O}" stroke-width="1.4"/>
<circle cx="32" cy="41" r="1.6" fill="#2b2d5c" stroke="none"/><circle cx="32" cy="49" r="1.6" fill="#2b2d5c" stroke="none"/>''',
"afronder": f'''<path d="M6 44h52" stroke-width="3"/><path d="M8 38v12M32 40v8M56 38v12" stroke-width="2.6"/>
<path d="M20 40v8M44 40v8" stroke-width="1.6" stroke="{L}"/><path d="M40 36c2-14 10-20 16-22" stroke="{G}" stroke-width="3.4"/><path d="M50 11l7 3-4 6" stroke="{G}" stroke-width="3.4"/>
<path d="M40 41l-5-9h10z" fill="{R}"/><text x="13" y="28" {F} font-size="13" fill="{I}">≈</text>''',
"tijdrekenen": f'''<rect x="6" y="14" width="52" height="30" rx="8" fill="{W}"/><text x="32" y="36" {F} font-size="17" fill="#2b2d5c">14:35</text>
<path d="M14 54h36" stroke="{O}" stroke-width="3"/><path d="M44 49l6 5-6 5" stroke="{O}" stroke-width="3"/><circle cx="14" cy="54" r="3" fill="{O}" stroke="none"/>''',
"tegelvloer": f'''<path d="M8 10h32v18h16v26H8z" fill="#86efac"/><path d="M16 10v44M24 10v44M32 10v44M40 28v26M48 28v26M8 18h32M8 28h48M8 36h48M8 46h48" stroke="#22a55a" stroke-width="1.4"/>
<path d="M8 10h32v18h16v26H8z" stroke="{O}" stroke-width="3.4"/>''',
"zinnenlijm": f'''<rect x="3" y="20" width="22" height="22" rx="6" fill="{B}"/><rect x="39" y="20" width="22" height="22" rx="6" fill="{G}"/>
<path d="M25 31h14" stroke="{Y}" stroke-width="7"/><path d="M25 31h14" stroke="#2b2d5c" stroke-width="1.6"/><path d="M8 28h12M8 34h9M44 28h12M44 34h9" stroke="{W}" stroke-width="2.4"/>
<path d="M29 14c2-4 6-4 6 0 0 3-3 4-3 6" stroke="{Y}" stroke-width="3"/>''',
"leenwoorden": f'''<path d="M10 12h30l10 10v32H10z" fill="{W}"/><path d="M40 12v10h10"/>
<text x="29" y="40" {F} font-size="17" fill="{I}">c?k</text><circle cx="50" cy="50" r="10" fill="{R}"/><path d="M44 46l12 8M44 54l12-8" stroke="{W}" stroke-width="1.6"/><path d="M50 40v20M40 50h20" stroke="{W}" stroke-width="2.4"/>''',
"uitverkoop": f'''<path d="M30 6h22a6 6 0 0 1 6 6v22L32 60a4 4 0 0 1-6 0L6 40a4 4 0 0 1 0-6z" fill="{Y}"/><circle cx="47" cy="17" r="4.5" fill="{W}"/>
<text x="30" y="43" {F} font-size="20" fill="{R}" transform="rotate(-45 30 37)">%</text>''',
"thermometer": f'''<rect x="25" y="5" width="14" height="40" rx="7" fill="{W}"/><circle cx="32" cy="50" r="10" fill="{R}"/><path d="M32 22v26" stroke="{R}" stroke-width="6"/>
<path d="M42 14h6M42 22h4M42 30h6M42 38h4" stroke-width="2.4"/><text x="15" y="24" {F} font-size="12" fill="{B}">−</text>''',
"schaalkaart": f'''<path d="M6 12l16-6 20 6 16-6v38l-16 6-20-6-16 6z" fill="#dcf3d4"/><path d="M22 6v38M42 12v38" stroke-width="1.6" stroke="{L}"/>
<path d="M12 36c8-2 10-14 20-14s10 8 18 4" stroke="{O}" stroke-width="3" stroke-dasharray="4 3"/><rect x="8" y="50" width="48" height="10" rx="2" fill="{Y}"/><path d="M14 50v4M22 50v4M30 50v4M38 50v4M46 50v4" stroke-width="1.6"/>''',
"feitmening": f'''<path d="M4 10h30v20H16l-7 6v-6H4z" fill="{G}"/><path d="M12 20l4 4 8-8" stroke="{W}" stroke-width="3"/>
<path d="M30 30h30v20h-5v6l-7-6H30z" fill="{P}"/><path d="M45 46c-6-4-8-7-6-10 1.6-2.2 4.6-1.8 6 .5 1.4-2.3 4.4-2.7 6-.5 2 3 0 6-6 10z" fill="{W}" stroke="none"/>''',
"engels": f'''<path d="M8 10h48a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H28l-12 10V46H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="{B}"/>
<text x="32" y="37" {F} font-size="19" fill="{W}">Hi!</text>''',
"sint-muts": f'''<path d="M36 24c5-10 15-16 22-14-2 7-10 13-20 15z" fill="{K}"/><path d="M40 22c5-4 10-7 15-9" stroke-width="1.8"/>
<path d="M6 42c0-12 12-20 26-20s24 8 24 16c0 4-4 7-9 7H12c-4 0-6-1-6-3z" fill="{I}"/><path d="M8 42h46" stroke="{Y}" stroke-width="4"/>
<path d="M6 42c0-12 12-20 26-20s24 8 24 16c0 4-4 7-9 7H12c-4 0-6-1-6-3z"/>''',
}

def bouw():
    uit = ['<svg xmlns="http://www.w3.org/2000/svg" style="display:none">',
           '<!-- Iconen voor Lesmateriaal Blink. Eigen tekeningen, één stijl: donkere omlijning, zachte kleuren. -->']
    for naam, inhoud in ICONEN.items():
        uit.append(f'<symbol id="{naam}" viewBox="0 0 64 64"><g fill="none" stroke="#2b2d5c" stroke-width="2.6" '
                   f'stroke-linecap="round" stroke-linejoin="round">{" ".join(inhoud.split())}</g></symbol>')
    uit.append('</svg>')
    return "\n".join(uit) + "\n"

if __name__ == "__main__":
    import sys
    open(sys.argv[1], "w").write(bouw())
    print(len(ICONEN), "iconen")
