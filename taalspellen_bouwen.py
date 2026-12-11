# Bouwt de taalspellen (woordbouwer.html, dehet.html, ...) uit taalspellen/sjabloon.html,
# taalspellen/basis.js en per spel <id>.js, <id>.css (mag ontbreken) en <id>.uitleg.html.
# Gebruik: python3 taalspellen_bouwen.py
import os

SPELLEN = {
    "woordbouwer": dict(
        titel="Woordbouwer", eyebrow="taal · groep 1-2 en 3", icoon="woordbouwer",
        omschrijving="Woorden bouwen met klankblokjes bij een plaatje. Een spel voor op het digibord, voor groep 1-2 en 3.",
        intro="Je ziet een plaatje. Tik de blokjes in de goede volgorde en bouw het woord!",
        zo="Je ziet een plaatje. <b>Tik de blokjes</b> in de goede volgorde: eerst de klank die je als eerste hoort.<br><br>Weet je het even niet? Tik op <b>Help</b>.",
        voet="hak het woord en bouw het op"),
    "dehet": dict(
        titel="De of het?", eyebrow="taal · groep 3 tot en met 6", icoon="dehet",
        omschrijving="Kies het goede lidwoord: de of het. Met plaatjes, lastige woorden en verkleinwoorden. Een spel voor op het digibord.",
        intro="Is het <b>de</b> of <b>het</b>? Kijk naar het woord en tik op het goede lidwoord.",
        zo="Je ziet een woord. Zeg het hardop: <b>de</b> ... of <b>het</b> ...? Wat klinkt goed?<br><br>Tik dan op de goede knop.",
        voet="de kat, het huis, het katje"),
    "meervoud": dict(
        titel="Meervoud", eyebrow="spelling · groep 4 en 5", icoon="meervoud",
        omschrijving="Eén kat, twee katten: kies het goede meervoud. Met -en of -s, verdubbelen en verenkelen, f/v, s/z en 's. Een spel voor op het digibord.",
        intro="Eén kat, twee ... ? Kies hoe je het meervoud goed schrijft.",
        zo="Je ziet één ding, en dan twee. <b>Hoe schrijf je het meervoud?</b><br><br>Kijk goed: soms komt er een letter bij, soms gaat er een letter af.",
        voet="één kat, twee katten"),
    "spellingdetective": dict(
        titel="Spellingdetective", eyebrow="spelling · groep 4 tot en met 8", icoon="spellingdetective",
        omschrijving="In elke zin staat één woord fout. Kun jij het vinden? Spellingregels voor groep 4 tot en met 8, als spel op het digibord.",
        intro="In elke zin zit één spelfout verstopt. Ben jij de detective die hem vindt?",
        zo="Lees de zin goed. <b>Eén woord is fout geschreven.</b> Tik op dat woord.<br><br>Daarna zie je hoe het wel moet, en waarom.",
        voet="één fout in elke zin"),
    "werkwoorden": dict(
        titel="Werkwoordenkraker", eyebrow="spelling · groep 6 tot en met 8", icoon="werkwoorden",
        omschrijving="d, t of dt? Kies de goede vorm van het werkwoord: tegenwoordige tijd, verleden tijd en voltooid deelwoord. Een spel voor op het digibord.",
        intro="Hij <b>wordt</b> of hij <b>word</b>? Kies steeds de goede vorm van het werkwoord.",
        zo="In de zin mist een werkwoord. Tussen haakjes staat welk werkwoord. <b>Tik op de goede vorm.</b><br><br>Twijfel je? Zet <b>ik</b> in de zin en kijk wat je hoort.",
        voet="kraak de d, de t en de dt"),
}

def lees(pad, standaard=None):
    if os.path.exists(pad): return open(pad, encoding="utf-8").read()
    if standaard is not None: return standaard
    raise FileNotFoundError(pad)

def bouw():
    sjabloon = lees("taalspellen/sjabloon.html")
    basis = lees("taalspellen/basis.js")
    for sid, m in SPELLEN.items():
        if not os.path.exists(f"taalspellen/{sid}.js"): continue
        html = sjabloon
        for sleutel, waarde in [("{{TITEL}}", m["titel"]), ("{{EYEBROW}}", m["eyebrow"]), ("{{ICOON}}", m["icoon"]),
                                ("{{OMSCHRIJVING}}", m["omschrijving"]), ("{{INTRO}}", m["intro"]), ("{{ZOSPEELJE}}", m["zo"]),
                                ("{{VOET}}", m["voet"]), ("{{CSS}}", lees(f"taalspellen/{sid}.css", "")),
                                ("{{UITLEG}}", lees(f"taalspellen/{sid}.uitleg.html", "").rstrip()),
                                ("{{BASIS}}", basis.rstrip()), ("{{JS}}", lees(f"taalspellen/{sid}.js").rstrip())]:
            html = html.replace(sleutel, waarde)
        assert "{{" not in html, sid
        open(f"{sid}.html", "w", encoding="utf-8").write(html)
        print("gebouwd:", sid + ".html")

if __name__ == "__main__":
    bouw()
