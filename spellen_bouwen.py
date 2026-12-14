# Bouwt de taal- en rekenspellen (woordbouwer.html, krokodil.html, ...) uit spellen/sjabloon.html,
# spellen/basis.js en per spel <id>.js, <id>.css (mag ontbreken) en <id>.uitleg.html.
# Gebruik: python3 spellen_bouwen.py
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
    "telmaar": dict(
        titel="Tel maar!", eyebrow="rekenen · groep 1-2 en 3", icoon="telmaar",
        omschrijving="Hoeveel zie je? Tellen met stippen, losse plaatjes en rijen van 10. Een spel voor op het digibord, voor groep 1-2 en 3.",
        intro="Hoeveel zie je? Tik op elk plaatje als je telt, en kies dan het goede getal.",
        zo="Tel de plaatjes. <b>Tik op elk plaatje</b> als je het telt: dan krijgt het een nummer.<br><br>Weet je hoeveel het er zijn? Tik op het goede getal.",
        voet="tik, tel en kies"),
    "getallentrein": dict(
        titel="Getallentrein", eyebrow="rekenen · groep 1-2 tot en met 6", icoon="getallentrein",
        omschrijving="Welk getal hoort in de lege wagon? Getallenrijen tot 10, 20, 100 en 1000, met sprongen en tafelrijen. Een spel voor op het digibord.",
        intro="Tjoek tjoek! Er rijdt een trein met getallen binnen. Welk getal hoort in de lege wagon?",
        zo="Kijk naar de getallen op de wagons. <b>Hoeveel komt er steeds bij?</b> Of gaat er steeds iets af?<br><br>Tik dan op het getal dat in de lege wagon hoort.",
        voet="tel verder, tel terug, spring"),
    "krokodil": dict(
        titel="Krokodil", eyebrow="rekenen · groep 1-2 tot en met 8", icoon="krokodil",
        omschrijving="Welke kant is meer? De krokodil hapt altijd naar het grootste. Vergelijken met plaatjes, getallen, sommen en kommagetallen. Een spel voor op het digibord.",
        intro="De krokodil heeft honger en hapt altijd naar het grootste! Welke kant is meer?",
        zo="Kijk naar de twee kanten. <b>Tik op de kant die meer is.</b><br><br>Zijn ze precies even veel? Tik dan op <b>= Even veel</b>.",
        voet="hap naar het grootste"),
    "tafelvisser": dict(
        titel="Tafelvisser", eyebrow="rekenen · groep 4 tot en met 8", icoon="tafelvisser",
        omschrijving="Vang alle vissen uit de tafel van 7. Tafels andersom oefenen: zit 42 in de tafel van 7? Een spel voor op het digibord.",
        intro="In de vijver zwemmen vissen met getallen. Vang alleen de vissen die in de tafel horen!",
        zo="Bovenaan staat welke tafel. <b>Tik op alle vissen</b> die in die tafel horen.<br><br>Pas op: sommige vissen liggen er net naast!",
        voet="vang de goede vissen"),
    "getalraadsel": dict(
        titel="Wie ben ik?", eyebrow="rekenen · groep 3 tot en met 8", icoon="getalraadsel",
        omschrijving="Een getalraadsel met aanwijzingen: even of oneven, meer dan, tafels en afronden. Er past precies één getal. Een spel voor op het digibord.",
        intro="Ik ben een getal. Lees de aanwijzingen goed: welk getal ben ik?",
        zo="Lees <b>alle aanwijzingen</b>. Er is maar één getal dat bij allemaal past.<br><br>Kies je een getal dat niet past? Dan schudt de aanwijzing die niet klopt.",
        voet="raad het getal"),
    "tweelingen": dict(
        titel="Tweelingen", eyebrow="rekenen · groep 6 tot en met 8", icoon="tweelingen",
        omschrijving="Breuk, kommagetal of procent: zoek de tweeling met precies dezelfde waarde. ¾ = 0,75 = 75%. Een spel voor op het digibord.",
        intro="Elk getal heeft een tweeling in een andere vorm. ¾ is precies evenveel als 0,75 en als 75%. Kun jij de tweeling vinden?",
        zo="Je ziet een breuk, een kommagetal, een procent of een strook. <b>Zoek de tweeling</b>: welke keuze is precies evenveel?<br><br>Tip: reken om naar \"van de honderd\".",
        voet="breuk, komma en procent"),
    "schatmeester": dict(
        titel="Schatmeester", eyebrow="rekenen · groep 6 tot en met 8", icoon="schatmeester",
        omschrijving="Schatten in plaats van precies rekenen: 389 × 21 is ongeveer 800, 8.000 of 80.000? Een spel voor op het digibord.",
        intro="Een echte schatmeester rekent niet alles precies uit. Rond af en kies de beste schatting!",
        zo="Je hoeft de som <b>niet precies</b> uit te rekenen. Rond de getallen af en reken dan.<br><br>Welke schatting komt het dichtst in de buurt?",
        voet="afronden en schatten"),
    "kommaschuiver": dict(
        titel="Kommaschuiver", eyebrow="rekenen · groep 6 tot en met 8", icoon="kommaschuiver",
        omschrijving="Keer en gedeeld door 10, 100 en 1000: waar komt de komma? Met × 0,1 en de omgekeerde vraag. Een spel voor op het digibord.",
        intro="Bij keer 10 schuift de komma naar rechts, bij gedeeld door 10 naar links. Hoe ver moet hij?",
        zo="Kies de goede uitkomst. <b>Keer</b> 10, 100 of 1000: de komma schuift naar rechts. <b>Gedeeld door</b>: naar links.<br><br>Zoveel nullen, zoveel plaatsen!",
        voet="schuif de komma"),
    "spreekwoorden": dict(
        titel="Spreekwoordenspel", eyebrow="taal · groep 6 tot en met 8", icoon="spreekwoorden",
        omschrijving="Wat betekent 'de kat uit de boom kijken'? 40 spreekwoorden en uitdrukkingen met drie keuzes. Een spel voor op het digibord.",
        intro="Kijk jij de kat uit de boom, of val je met de deur in huis? Kies wat de uitdrukking echt betekent.",
        zo="Lees de uitdrukking. <b>Wat betekent hij echt?</b><br><br>Pas op: de woorden betekenen het bijna nooit letterlijk!",
        voet="wat bedoelen ze eigenlijk?"),
    "ontleedjacht": dict(
        titel="Ontleedjacht", eyebrow="taal · groep 6 tot en met 8", icoon="ontleedjacht",
        omschrijving="Zinsontleding als spel: tik de persoonsvorm, het onderwerp of het lijdend voorwerp aan. Een spel voor op het digibord.",
        intro="Ga op jacht in de zin! Vind de persoonsvorm, het onderwerp of het lijdend voorwerp.",
        zo="Bovenaan staat wat je zoekt. <b>Tik het aan in de zin.</b><br><br>Tik je mis? Dan krijg je een tip om het te vinden.",
        voet="persoonsvorm, onderwerp, lijdend voorwerp"),
    "kralenketting": dict(
        titel="Kralenketting", eyebrow="rekenen · groep 1-2", icoon="kralenketting",
        omschrijving="Welke kraal komt hierna? Patronen herkennen en doortrekken met plaatjes: AB, AAB, ABC en een kraal die mist. Een spel voor op het digibord, voor groep 1-2.",
        intro="Er hangt een ketting met kralen. Kijk goed: welke kraal komt hierna?",
        zo="Kijk naar de kralen en <b>zeg ze hardop</b>: appel, banaan, appel, banaan ...<br><br>Welke kraal hoort op het vraagteken? Tik op het goede plaatje.",
        voet="kijk, zeg en rijg"),
    "nietbij": dict(
        titel="Wat hoort er niet bij?", eyebrow="denken · groep 1-2", icoon="nietbij",
        omschrijving="Vier plaatjes, maar één hoort er niet bij. Sorteren op soort: dieren, fruit, kleren, voertuigen en meer. Een spel voor op het digibord, voor groep 1-2.",
        intro="Drie plaatjes horen bij elkaar. Eén hoort er niet bij. Welke?",
        zo="Kijk naar de vier plaatjes. <b>Welke drie horen bij elkaar?</b><br><br>Tik dan op het plaatje dat er niet bij hoort. Kun je zeggen waarom?",
        voet="één is anders"),
    "schaduwspel": dict(
        titel="Schaduwspel", eyebrow="kijken · groep 1-2", icoon="schaduwspel",
        omschrijving="Welke schaduw hoort bij het plaatje? Goed kijken naar vormen, en andersom: bij welk plaatje hoort deze schaduw? Een spel voor op het digibord, voor groep 1-2.",
        intro="Alles heeft een schaduw. Welke schaduw hoort bij dit plaatje?",
        zo="Kijk goed naar de vorm: de oren, de staart, de pootjes.<br><br><b>Tik op de schaduw die precies past.</b>",
        voet="welke schaduw past?"),
    "waarisdemuis": dict(
        titel="Waar is de muis?", eyebrow="taal · groep 1-2", icoon="waarisdemuis",
        omschrijving="Op, onder, naast, in, voor, achter en tussen: tik op het plaatje dat bij de zin past. Ruimtelijke begrippen voor groep 1-2, als spel op het digibord.",
        intro="De muis verstopt zich steeds ergens anders. Waar zit hij?",
        zo="Luister naar de zin, of tik op 🔊.<br><br><b>Tik op het plaatje dat bij de zin past.</b>",
        voet="op, onder, naast, in"),
    "vormenjacht": dict(
        titel="Vormenjacht", eyebrow="rekenen · groep 1-2", icoon="vormenjacht",
        omschrijving="Zoek alle driehoeken, alle rode rondjes of alle kleine vierkanten. Vormen, kleuren en groot en klein, als spel op het digibord, voor groep 1-2.",
        intro="Ga op jacht! Kun jij alle vormen vinden die je zoekt?",
        zo="Bovenaan staat wat je zoekt. <b>Tik op alle vormen die passen.</b><br><br>Heb je ze allemaal? Dan ben je klaar.",
        voet="rondje, vierkant, driehoek"),
    "leesplaatjes": dict(
        titel="Leesplaatjes", eyebrow="lezen · groep 3", icoon="leesplaatjes", extra=["woorden3"],
        omschrijving="Lees het woord en tik op het goede plaatje. Met plaatjes die op elkaar lijken, en andersom: kip, kap of kop? Een leesspel voor op het digibord, voor groep 3.",
        intro="Lees het woord goed. Welk plaatje hoort erbij?",
        zo="Lees het woord, <b>klank voor klank</b>. Tik dan op het goede plaatje.<br><br>Pas op: de plaatjes lijken op elkaar!",
        voet="lees en kies"),
    "woordgaatjes": dict(
        titel="Woordgaatjes", eyebrow="lezen · groep 3", icoon="woordgaatjes", extra=["woorden3"],
        omschrijving="Welke klank mist er? k_p, m__n, h__s. Korte en lange klanken en de klanken van twee letters. Een spel voor op het digibord, voor groep 3.",
        intro="Er zit een gaatje in het woord. Welke klank mist er?",
        zo="Zeg het woord bij het plaatje <b>heel langzaam</b>. Wat hoor je in het midden?<br><br>Tik op de klank die in het gaatje hoort.",
        voet="welke klank mist?"),
    "kloptdat": dict(
        titel="Klopt dat?", eyebrow="lezen · groep 3", icoon="kloptdat", extra=["woorden3"],
        omschrijving="Lees de zin en kijk naar het plaatje: klopt het of klopt het niet? Korte zinnen voor groep 3, als spel op het digibord.",
        intro="Lees de zin. Kijk naar het plaatje. Klopt dat?",
        zo="Lees <b>de hele zin</b>. Kijk dan goed naar het plaatje.<br><br>Klopt alles? Tik op 👍. Klopt er iets niet? Tik op 👎.",
        voet="lees, kijk en kies"),
    "eierdozen": dict(
        titel="Eierdozen", eyebrow="rekenen · groep 3", icoon="eierdozen",
        omschrijving="Tellen met de tienstructuur: hoeveel eieren zitten er in de doos? Flitsen, aanvullen tot 10 en tot 20. Een spel voor op het digibord, voor groep 3.",
        intro="In een doos passen 10 eieren: twee rijen van 5. Hoeveel eieren zie je?",
        zo="Tel niet één voor één, maar <b>kijk slim</b>: een volle rij is 5, een volle doos is 10.<br><br>Tik dan op het goede getal.",
        voet="een rij is 5, een doos is 10"),
    "vlinderdubbel": dict(
        titel="Vlinderdubbel", eyebrow="rekenen · groep 3", icoon="vlinderdubbel",
        omschrijving="Een vlinder is aan twee kanten hetzelfde. Dubbelen en halveren tot 20, en bijna dubbel: 6 + 7. Een spel voor op het digibord, voor groep 3.",
        intro="Een vlinder is aan twee kanten precies hetzelfde. Hoeveel stippen heeft hij?",
        zo="Kijk naar de stippen aan één kant. <b>Aan de andere kant zitten er precies evenveel.</b><br><br>Hoeveel zijn het er samen? Tik op het goede getal.",
        voet="dubbel en de helft"),
    "honderdveld": dict(
        titel="Honderdveld", eyebrow="rekenen · groep 4", icoon="honderdveld",
        omschrijving="Getallen zoeken, buren vinden en puzzelstukjes van het honderdveld invullen. Getallen tot 100 als spel op het digibord, voor groep 4.",
        intro="In het honderdveld staan alle getallen van 1 tot 100. Weet jij de weg?",
        zo="Eén stap naar <b>rechts</b> is 1 erbij. Eén stap naar <b>beneden</b> is 10 erbij.<br><br>Tik op het goede getal.",
        voet="+1, −1, +10, −10"),
    "snoepzakjes": dict(
        titel="Snoepzakjes", eyebrow="rekenen · groep 4", icoon="snoepzakjes",
        omschrijving="4 zakjes met 3 snoepjes is 4 × 3. Begrijpen wat keer betekent: de goede som kiezen, uitrekenen en andersom. Een spel voor op het digibord, voor groep 4.",
        intro="In elk zakje zitten evenveel snoepjes. Welke keersom hoort erbij?",
        zo="Tel eerst <b>de zakjes</b>. Kijk dan hoeveel snoepjes er <b>in elk zakje</b> zitten.<br><br>4 zakjes met 3 snoepjes is 4 × 3.",
        voet="zakjes keer snoepjes"),
    "spellingkiezer": dict(
        titel="Spellingkiezer", eyebrow="spelling · groep 4", icoon="spellingkiezer",
        omschrijving="ei of ij, au of ou, ng of nk, d of t en g of ch: kies de goede letters, met plaatjes en een regel of ezelsbruggetje. Een spel voor op het digibord, voor groep 4.",
        intro="Trein of trijn? Hond of hont? Kies de goede letters!",
        zo="Kijk naar het plaatje en het woord. <b>Welke letters missen er?</b><br><br>Twijfel je bij d of t? Maak het woord langer: hond, honden.",
        voet="ei, ij, au, ou, d, t"),
    "zinnenbouwer": dict(
        titel="Zinnenbouwer", eyebrow="taal · groep 4", icoon="zinnenbouwer",
        omschrijving="Zet de woorden in de goede volgorde: een zin begint met een hoofdletter en eindigt met een punt of vraagteken. Een spel voor op het digibord, voor groep 4.",
        intro="De woorden zijn door elkaar geraakt! Kun jij de zin weer bouwen?",
        zo="Zoek eerst het woord met de <b>hoofdletter</b>: daar begint de zin.<br><br>Tik dan de woorden in de goede volgorde aan.",
        voet="hoofdletter, woorden, punt"),
    "woordplakker": dict(
        titel="Woordplakker", eyebrow="taal · groep 4", icoon="woordplakker",
        omschrijving="Plak twee woorden aan elkaar: voet + bal = voetbal. Samenstellingen maken, met plaatjes. Een spel voor op het digibord, voor groep 4.",
        intro="Van twee woorden maak je één nieuw woord. Welk woord past erbij?",
        zo="Kijk naar het woord. <b>Welk woord kun je erachter plakken?</b><br><br>Zeg het nieuwe woord hardop: bestaat het?",
        voet="voet + bal = voetbal"),
    "eerlijkdelen": dict(
        titel="Eerlijk delen", eyebrow="rekenen · groep 5", icoon="eerlijkdelen",
        omschrijving="Koekjes eerlijk verdelen over borden: deelsommen met plaatjes, met de keersom als hulp en met rest. Een spel voor op het digibord, voor groep 5.",
        intro="Iedereen moet evenveel krijgen. Hoe verdeel je het eerlijk?",
        zo="Verdeel alles <b>eerlijk</b> over de borden: op elk bord evenveel.<br><br>Controleer met een keersom: 4 × 3 = 12, dus 12 : 3 = 4.",
        voet="12 : 3 = 4"),
    "blokkenbouwer": dict(
        titel="Blokkenbouwer", eyebrow="rekenen · groep 5", icoon="blokkenbouwer",
        omschrijving="Getallen tot 1000 met honderdplaten, tienstaven en losse blokjes: aflezen, zelf bouwen en 1, 10 of 100 meer of minder. Een spel voor op het digibord, voor groep 5.",
        intro="Met blokken kun je elk getal tot 1000 bouwen. Hoeveel is het?",
        zo="Een <b>plaat</b> is 100, een <b>staaf</b> is 10 en een <b>blokje</b> is 1.<br><br>Tel per soort en zet het getal in elkaar.",
        voet="honderden, tienen, losse"),
    "taartpunten": dict(
        titel="Taartpunten", eyebrow="rekenen · groep 5", icoon="taartpunten",
        omschrijving="Eerste breuken met taarten: welk deel is gekleurd, hoeveel is 1/3 van 12, en welk stuk is groter? Een spel voor op het digibord, voor groep 5.",
        intro="De taart is in gelijke stukken gesneden. Welk deel is het?",
        zo="Het getal <b>onder</b> de streep: in hoeveel stukken is de taart gesneden.<br>Het getal <b>boven</b> de streep: hoeveel stukken je hebt.",
        voet="1/2, 1/3, 1/4 ..."),
    "kleinmaker": dict(
        titel="Kleinmaker", eyebrow="spelling · groep 5", icoon="kleinmaker",
        omschrijving="Verkleinwoorden: boekje, koetje, boompje, balletje of koninkje? Kies de goede spelling, met de regel erbij. Een spel voor op het digibord, voor groep 5.",
        intro="Eén boom, een klein ... boompje! Hoe schrijf je het verkleinwoord?",
        zo="Kijk naar het <b>eind</b> van het woord en zeg het verkleinwoord hardop.<br><br>-je, -tje, -pje, -etje of -kje?",
        voet="-je, -tje, -pje, -etje"),
    "tegenpolen": dict(
        titel="Tegenpolen", eyebrow="woordenschat · groep 5", icoon="tegenpolen",
        omschrijving="Tegenstellingen (warm ↔ koud) en woorden die hetzelfde betekenen (snel = vlug). Woordenschat als spel op het digibord, voor groep 5.",
        intro="Warm en koud zijn tegenpolen. Snel en vlug betekenen hetzelfde. Weet jij ze allemaal?",
        zo="Kijk goed naar het teken.<br><b>↔</b> is het tegenovergestelde, <b>=</b> is (bijna) hetzelfde.",
        voet="↔ en ="),
    "afronder": dict(
        titel="Afronder", eyebrow="rekenen · groep 6", icoon="afronder",
        omschrijving="Afronden op tientallen, honderdtallen en duizendtallen, met een getallenlijn die laat zien waar het midden ligt. Een spel voor op het digibord, voor groep 6.",
        intro="Ongeveer is vaak genoeg. Naar welk rond getal rond je af?",
        zo="Zoek de twee ronde getallen waar het getal tussen ligt.<br><br>Welke is <b>het dichtstbij</b>? Precies in het midden? Dan rond je <b>naar boven</b> af.",
        voet="347 ≈ 350"),
    "tijdrekenen": dict(
        titel="Tijdrekenen", eyebrow="rekenen · groep 6", icoon="tijdrekenen",
        omschrijving="Rekenen met tijd op de 24-uursklok: hoe laat is het klaar, hoe lang duurt het en hoe laat begon het? Met rijgen via het hele uur. Een spel voor op het digibord, voor groep 6.",
        intro="De film begint om 14:35 en duurt 1 uur en 40 minuten. Hoe laat is hij afgelopen?",
        zo="Reken via het <b>hele uur</b>: eerst naar 15:00, dan hele uren erbij, dan de rest.<br><br>Let op: een uur heeft <b>60 minuten</b>!",
        voet="14:35 → 15:00 → 16:00 → 16:15"),
    "tegelvloer": dict(
        titel="Tegelvloer", eyebrow="rekenen · groep 6", icoon="tegelvloer",
        omschrijving="Oppervlakte in m² en omtrek in m van vloeren met tegels: rechthoeken en L-vormen. Een spel voor op het digibord, voor groep 6.",
        intro="Elke tegel is 1 meter bij 1 meter. Hoe groot is de vloer, en hoe lang is de rand?",
        zo="<b>Oppervlakte</b>: hoeveel tegels? Lengte × breedte, in m².<br><b>Omtrek</b>: de rand eromheen. Tel alle zijden op, in m.",
        voet="m² en m"),
    "zinnenlijm": dict(
        titel="Zinnenlijm", eyebrow="taal · groep 6", icoon="zinnenlijm",
        omschrijving="Signaalwoorden als want, dus, maar, hoewel, zodat en tenzij: welk woord lijmt de zin goed aan elkaar? Voor begrijpend lezen, op het digibord, voor groep 6.",
        intro="Sommige woorden lijmen zinnen aan elkaar. Welk woord past?",
        zo="Lees de zin met elk woord. <b>Klopt wat er staat?</b><br><br>Gaat het om een reden, een gevolg, een tegenstelling of de tijd?",
        voet="want, dus, maar, hoewel"),
    "leenwoorden": dict(
        titel="Leenwoorden", eyebrow="spelling · groep 6", icoon="leenwoorden",
        omschrijving="Woorden die je anders schrijft dan je ze hoort: c als k of s, -tie, -isch, en Franse en Engelse woorden als cadeau en baby. Een spel voor op het digibord, voor groep 6.",
        intro="Je hoort vakansie, maar je schrijft vakantie. Weet jij hoe het moet?",
        zo="Kijk naar het plaatje en zeg het woord.<br><br>Welke spelling is <b>goed</b>? Denk aan de c, aan -tie en -isch, en aan woorden uit het Frans en Engels.",
        voet="cactus, politie, cadeau"),
    "uitverkoop": dict(
        titel="Uitverkoop", eyebrow="rekenen · groep 7", icoon="uitverkoop",
        omschrijving="Procenten in de winkel: hoeveel korting krijg je, wat betaal je nog en hoeveel procent is het? Een spel voor op het digibord, voor groep 7.",
        intro="Het is uitverkoop! De schoenen kosten € 60 en je krijgt 25% korting. Wat betaal je?",
        zo="Reken eerst uit <b>hoeveel korting</b> het is. 50% is de helft, 25% een kwart, 10% een tiende.<br><br>Haal de korting van de prijs af. Dat <b>betaal</b> je.",
        voet="−25%"),
    "thermometer": dict(
        titel="Thermometer", eyebrow="rekenen · groep 7", icoon="thermometer",
        omschrijving="Rekenen met negatieve getallen: het is −3 °C en het wordt 5 graden warmer. Hoe warm is het dan? Met een thermometer als hulp. Een spel voor op het digibord, voor groep 7.",
        intro="Brrr, het vriest! Hoe warm of hoe koud wordt het?",
        zo="<b>Warmer</b> is omhoog op de thermometer, <b>kouder</b> is omlaag.<br><br>Reken via de <b>0</b>: eerst naar 0, dan verder.",
        voet="−3 °C + 5 = 2 °C"),
    "schaalkaart": dict(
        titel="Schaalkaart", eyebrow="rekenen · groep 7", icoon="schaalkaart",
        omschrijving="Rekenen met de schaal van een kaart: 1 cm op de kaart is 500 m in het echt. Hoe ver is het? Ook met schaal 1 : 50.000. Een spel voor op het digibord, voor groep 7.",
        intro="Op een kaart is alles kleiner. Hoe ver is het in het echt?",
        zo="Kijk hoeveel <b>1 cm</b> op de kaart in het echt is.<br><br>Meet de weg met de liniaal en reken <b>keer</b>. Bij schaal 1 : 50.000 is 1 cm in het echt 50.000 cm = 500 m.",
        voet="1 : 50.000"),
    "feitmening": dict(
        titel="Feit of mening?", eyebrow="taal · groep 7", icoon="feitmening",
        omschrijving="Is het een feit of een mening? Een feit kun je nagaan, een mening is wat iemand vindt. Met signaalwoorden, voor begrijpend lezen op het digibord in groep 7.",
        intro="Een spin heeft acht poten. Spinnen zijn eng. Welke is een feit en welke een mening?",
        zo="Een <b>feit</b> kun je nagaan: opzoeken, meten of tellen.<br>Een <b>mening</b> is wat iemand vindt. Let op signaalwoorden als <b>vind</b>, <b>denk</b>, <b>mooiste</b> en <b>te lang</b>.",
        voet="feit of mening"),
    "engels": dict(
        titel="English words", eyebrow="Engels · groep 7", icoon="engels",
        omschrijving="Engelse woordjes met plaatjes: food, animals, things en doing words. Kies het goede Engelse woord en hoor hoe je het uitspreekt. Een spel voor op het digibord, voor groep 7.",
        intro="Hello! Do you speak English? Kies het goede Engelse woord bij het plaatje.",
        zo="Kijk naar het plaatje en het Nederlandse woord.<br><br>Welk <b>Engels</b> woord hoort erbij?",
        voet="apple, dog, book"),
}

def lees(pad, standaard=None):
    if os.path.exists(pad): return open(pad, encoding="utf-8").read()
    if standaard is not None: return standaard
    raise FileNotFoundError(pad)

def bouw():
    sjabloon = lees("spellen/sjabloon.html")
    basis = lees("spellen/basis.js")
    for sid, m in SPELLEN.items():
        if not os.path.exists(f"spellen/{sid}.js"): continue
        html = sjabloon
        for sleutel, waarde in [("{{TITEL}}", m["titel"]), ("{{EYEBROW}}", m["eyebrow"]), ("{{ICOON}}", m["icoon"]),
                                ("{{OMSCHRIJVING}}", m["omschrijving"]), ("{{INTRO}}", m["intro"]), ("{{ZOSPEELJE}}", m["zo"]),
                                ("{{VOET}}", m["voet"]), ("{{CSS}}", lees(f"spellen/{sid}.css", "")),
                                ("{{UITLEG}}", lees(f"spellen/{sid}.uitleg.html", "").rstrip()),
                                ("{{BASIS}}", basis.rstrip()),
                                ("{{JS}}", "".join(lees(f"spellen/{x}.js") + "\n" for x in m.get("extra", [])) + lees(f"spellen/{sid}.js").rstrip())]:
            html = html.replace(sleutel, waarde)
        assert "{{" not in html, sid
        open(f"{sid}.html", "w", encoding="utf-8").write(html)
        print("gebouwd:", sid + ".html")

if __name__ == "__main__":
    bouw()
