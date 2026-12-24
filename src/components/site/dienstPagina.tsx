import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import beerImg from "@/assets/beer-bar.jpg";
import cateringImg from "@/assets/cocktail-catering.jpg";
import wineImg from "@/assets/wine-bar.jpg";
import workshopImg from "@/assets/cocktail-workshop.jpg";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ContactSection } from "./contactSection";
import { PrijsSection } from "./prijsSection";
import { PijlRechts } from "./siteIcons";
import { ThemaContext } from "./themeContext";
import { THEMA_OPSLAG_KEY, themaVariabelen, type Thema } from "./themePalette";
import { useBodyThema, usePauzeerCssAnimaties, useReveals } from "./siteMotion";

const INK = "oklch(0.24 0.03 50)";
const ACCENT = "oklch(0.55 0.11 70)";
const GOUD_VAST = "var(--goud-vast, oklch(0.8 0.105 85))";

export type DienstSleutel = "cocktail-catering" | "cocktail-workshops" | "wijnbar" | "speciaalbierbar" | "partners";

type Pakket = { naam: string; prijs: string; voorWie: string; punten: string[]; uitgelicht?: boolean };

type DienstData = {
  sleutel: DienstSleutel;
  naam: string;
  script: string;
  badge: string;
  belofte: string;
  img: string;
  alt: string;
  voorWie: string[];
  inbegrepen: string[];
  stappen: { titel: string; tekst: string }[];
  prijsKop: string;
  prijsIntro: string;
  pakketten?: Pakket[];
  prijsNoten: string[];
  faq: { vraag: string; antwoord: string }[];
};

const REIS =
  "Alle prijzen zijn inclusief btw. Reiskosten binnen 40 km rond Enkhuizen zijn inbegrepen; daarbuiten rekenen we € 0,65 per km.";
const REACTIE =
  "Vertel ons je plannen, dan ontvang je binnen 2 werkdagen een vrijblijvend voorstel op maat.";

export const DIENSTEN: Record<DienstSleutel, DienstData> = {
  "cocktail-catering": {
    sleutel: "cocktail-catering",
    naam: "Cocktail catering",
    script: "op locatie",
    badge: "Signature",
    belofte:
      "Een stijlvolle cocktailbar op jouw locatie, met vakkundige bartenders en een menu dat past bij je feest. Van de eerste ontvangst tot het laatste glas draait alles om smaak, sfeer en gastvrijheid.",
    img: cateringImg,
    alt: "Cocktail catering op locatie",
    voorWie: [
      "Bruiloften waar de bar het middelpunt van de avond is",
      "Bedrijfsfeesten en recepties die indruk moeten maken",
      "Verjaardagen en tuinfeesten, groot of intiem",
    ],
    inbegrepen: [
      "Mobiele baropstelling op jouw locatie",
      "Professionele bartender(s)",
      "Verse ingrediënten, glaswerk, ijs en garnering",
      "Cocktailmenu op maat, ook alcoholvrij",
      "Op- en afbouw, jij hoeft nergens naar om te kijken",
    ],
    stappen: [
      { titel: "Vertel je plannen", tekst: "Datum, locatie en aantal gasten — meer hebben we niet nodig om mee te denken." },
      { titel: "Voorstel op maat", tekst: "Binnen 2 werkdagen ontvang je een vrijblijvend voorstel met menu en prijs." },
      { titel: "Wij schenken", tekst: "Wij bouwen op, schenken de hele avond en breken weer af. Jij viert mee." },
    ],
    prijsKop: "Wat kost een cocktailbar op locatie?",
    prijsIntro:
      "Geen pakketten met kleine lettertjes, maar drie vaste componenten. Zo reken je zelf uit wat jouw feest kost — en betaal je nooit voor meer dan je nodig hebt.",
    pakketten: [
      {
        naam: "Bartenders",
        prijs: "€ 60 / uur",
        voorWie: "Hoofdbartender, minimum 2 uur service.",
        punten: ["Extra bartender of assistent: € 45 per uur", "20–50 gasten: 1 bartender", "50–100 gasten: 2 bartenders", "100–150 gasten: 3 bartenders"],
      },
      {
        naam: "Barpakket",
        prijs: "€ 195",
        voorWie: "Vast bedrag per event, ongeacht de groepsgrootte.",
        punten: ["Mobiele bar en bartools", "Glaswerk en ijs inbegrepen", "Voorbereiding en menu op maat", "Op- en afbouw verzorgd"],
        uitgelicht: true,
      },
      {
        naam: "Cocktails",
        prijs: "€ 5,95 / stuk",
        voorWie: "Minimumafname 50 cocktails per event.",
        punten: ["Verse ingrediënten en garnering inbegrepen", "Mocktails € 4,50 per stuk", "Menu afgestemd op jouw feest", "Extra cocktails altijd bij te boeken"],
      },
    ],
    prijsNoten: [
      "Rekenvoorbeelden incl. btw: 20–50 gasten vanaf € 613 (25 gasten, 2 uur, 50 cocktails); 50 gasten, 4 uur, 100 cocktails = € 1.030.",
      "50–100 gasten vanaf € 1.000 (50 gasten, 2 uur, 100 cocktails, 2 bartenders); 90 gasten, 4 uur, 180 cocktails = € 1.686.",
      "100–150 gasten vanaf € 1.685 (100 gasten, 2 uur, 200 cocktails, 3 bartenders); 150 gasten, 4 uur, 300 cocktails = € 2.580.",
      REIS,
      REACTIE,
    ],
    faq: [
      {
        vraag: "Hoeveel cocktails rekenen jullie per gast?",
        antwoord:
          "Gemiddeld 2 cocktails per gast voor een avond van circa 4 uur. Bij een kortere borrel is 1 tot 1,5 per gast meestal genoeg. Extra cocktails bijboeken kan altijd voor € 5,95 per stuk.",
      },
      {
        vraag: "Kan het ook alcoholvrij?",
        antwoord:
          "Zeker. Elk pakket bevat minimaal 1 mocktail en we maken de hele kaart desgewenst alcoholvrij, met dezelfde beleving.",
      },
      {
        vraag: "Wat hebben jullie nodig op locatie?",
        antwoord:
          "Een vlakke plek voor de bar en toegang tot stroom en water is fijn, maar geen must. In het voorstel nemen we mee wat er nodig is voor jouw locatie.",
      },
      {
        vraag: "Hoe ver reizen jullie?",
        antwoord:
          "We werken vanuit Enkhuizen door heel Nederland. Binnen 40 km zijn reiskosten inbegrepen, daarbuiten rekenen we € 0,65 per km.",
      },
    ],
  },
  "cocktail-workshops": {
    sleutel: "cocktail-workshops",
    naam: "Cocktail workshops",
    script: "zelf shaken",
    badge: "Interactief",
    belofte:
      "Samen shaken, proeven en ontdekken. Je gasten maken zelf bijzondere cocktails en leren de verhalen, smaken en technieken erachter kennen — op jullie eigen locatie.",
    img: workshopImg,
    alt: "Cocktail workshop op locatie",
    voorWie: [
      "Teamuitjes en bedrijfsborrels met energie",
      "Vrijgezellenfeesten en verjaardagen",
      "Groepen die iets willen doen in plaats van alleen kijken",
    ],
    inbegrepen: [
      "1,5 tot 2 uur workshop onder begeleiding van een bartender",
      "3 cocktails per persoon, zelf gemaakt",
      "Alle ingrediënten, glaswerk, ijs en tools",
      "Receptenkaarten om thuis mee aan de slag te gaan",
      "Ook alcoholvrije varianten mogelijk",
    ],
    stappen: [
      { titel: "Kies je moment", tekst: "Vertel ons de datum, locatie en groepsgrootte, dan plannen we de workshop in." },
      { titel: "Wij nemen alles mee", tekst: "Shakers, glaswerk, verse ingrediënten en ijs — wij zetten alles klaar." },
      { titel: "Shaken maar", tekst: "Iedereen maakt 3 cocktails, proeft elkaars creaties en gaat met nieuwe skills naar huis." },
    ],
    prijsKop: "Wat kost een cocktail workshop?",
    prijsIntro:
      "Eén heldere prijs per persoon, inclusief alle ingrediënten en begeleiding. Hoe groter de groep, hoe lager de prijs per persoon.",
    pakketten: [
      {
        naam: "Kleine groep",
        prijs: "€ 39,50 p.p.",
        voorWie: "Voor groepen van 10 tot 19 deelnemers.",
        punten: ["3 cocktails per persoon", "1,5 tot 2 uur begeleiding", "Alle ingrediënten en tools inbegrepen", "Receptenkaarten voor thuis"],
        uitgelicht: true,
      },
      {
        naam: "Grote groep",
        prijs: "€ 34,50 p.p.",
        voorWie: "Voor groepen van 20 tot 30 deelnemers.",
        punten: ["3 cocktails per persoon", "Extra bartender bij grote groepen", "Alle ingrediënten en tools inbegrepen", "Receptenkaarten voor thuis"],
      },
      {
        naam: "Op maat",
        prijs: "op aanvraag",
        voorWie: "Thema-workshop of bedrijfsuitje op maat.",
        punten: ["Eigen thema of signature cocktail", "Combinatie met cocktail catering mogelijk", "Locatie naar keuze", "Programma op maat"],
      },
    ],
    prijsNoten: [
      "Rekenvoorbeeld: een workshop met 15 deelnemers kost 15 × € 39,50 = € 592,50 inclusief btw.",
      "Minimumbedrag circa € 395. " + REIS,
      REACTIE,
    ],
    faq: [
      {
        vraag: "Hoeveel deelnemers kunnen meedoen?",
        antwoord:
          "Van 10 tot 30 deelnemers. Vanaf 20 deelnemers zetten we een extra bartender in, zodat iedereen aan de beurt komt. Grotere groep? Vraag naar de mogelijkheden.",
      },
      {
        vraag: "Moet iedereen alcohol drinken?",
        antwoord:
          "Nee, elke cocktail maken we ook alcoholvrij met dezelfde technieken en smaakbeleving. Geef het vooraf aan, dan houden we er rekening mee.",
      },
      {
        vraag: "Waar vindt de workshop plaats?",
        antwoord:
          "Op jullie locatie: kantoor, thuis, in een zaal of in de tuin. Wij nemen alles mee; een tafel en wat ruimte om te staan is genoeg.",
      },
      {
        vraag: "Hoe lang duurt het?",
        antwoord: "Circa 1,5 tot 2 uur, afhankelijk van de groepsgrootte en het tempo van de groep.",
      },
    ],
  },
  wijnbar: {
    sleutel: "wijnbar",
    naam: "Luxe wijnbar",
    script: "met zorg gekozen",
    badge: "Geselecteerd",
    belofte:
      "Een goed glas wijn maakt een mooi moment nog bijzonderder. Onze mobiele wijnbar brengt zorgvuldig geselecteerde wijnen, passende glazen en persoonlijke service naar jouw feest.",
    img: wineImg,
    alt: "Luxe wijnbar op locatie",
    voorWie: [
      "Bruiloften en recepties met stijl",
      "Zakelijke ontvangsten en diners",
      "Feesten waar rust en kwaliteit voorop staan",
    ],
    inbegrepen: [
      "Mobiele wijnbar met stijlvolle presentatie",
      "Zorgvuldig geselecteerde wijnen, afgestemd op je event",
      "Passend glaswerk en persoonlijke service",
      "Advies over wijn-spijscombinaties",
      "Op- en afbouw inbegrepen",
    ],
    stappen: [
      { titel: "Bespreek je wensen", tekst: "Vertel ons over je event en je gasten, dan stellen we een wijnselectie samen." },
      { titel: "Proef en kies", tekst: "We stemmen de wijnen af op het menu, het seizoen en je budget." },
      { titel: "Wij schenken", tekst: "Onze sommelier-service schenkt en vertelt bij elk glas het verhaal." },
    ],
    prijsKop: "Wat kost een wijnbar op locatie?",
    prijsIntro:
      "Een heldere prijs per persoon voor 2 uur wijnbar, inclusief selectie, glaswerk en service. Langer schenken kan altijd.",
    pakketten: [
      {
        naam: "Wijnbar",
        prijs: "€ 29,50 p.p.",
        voorWie: "2 uur service, vanaf 20 personen.",
        punten: ["Selectie van wijnen op maat", "Passend glaswerk", "Persoonlijke service aan de bar", "Op- en afbouw inbegrepen"],
        uitgelicht: true,
      },
      {
        naam: "Verlengen",
        prijs: "op aanvraag",
        voorWie: "Extra uren of een groter gezelschap.",
        punten: ["Langere service mogelijk", "Extra bartenders/sommeliers", "Uitgebreidere wijnkaart", "Combinatie met cocktailbar mogelijk"],
      },
    ],
    prijsNoten: [
      "Rekenvoorbeeld: een wijnbar voor 40 personen, 2 uur, kost 40 × € 29,50 = € 1.180 inclusief btw.",
      REIS,
      REACTIE,
    ],
    faq: [
      {
        vraag: "Welke wijnen schenken jullie?",
        antwoord:
          "Dat bepalen we samen: van frisse witte wijnen en rosé tot karaktervolle rode wijnen, afgestemd op het seizoen, het menu en je gasten.",
      },
      {
        vraag: "Kan de wijnbar gecombineerd worden met cocktails?",
        antwoord:
          "Ja, dat is een populaire combinatie: wijnbar tijdens het diner, cocktailbar erna. Vraag ernaar in je aanvraag.",
      },
      {
        vraag: "Vanaf hoeveel gasten kan het?",
        antwoord: "Vanaf 20 personen. Voor kleinere gezelschappen denken we graag mee over een passende invulling.",
      },
      {
        vraag: "Zorgen jullie ook voor glaswerk?",
        antwoord: "Ja, passend glaswerk voor elke wijn nemen we mee, inclusief op- en afbouw van de bar.",
      },
    ],
  },
  speciaalbierbar: {
    sleutel: "speciaalbierbar",
    naam: "Speciaalbier bar",
    script: "proef het verschil",
    badge: "Craft & klassiek",
    belofte:
      "Van frisse IPA's tot karaktervolle tripels: onze speciaalbierbar nodigt gasten uit om nieuwe favorieten te ontdekken, met een sfeervolle bar en gastvrije bediening.",
    img: beerImg,
    alt: "Speciaalbier bar op locatie",
    voorWie: [
      "Festivals en buitenfeesten",
      "Bedrijfsborrels met karakter",
      "Verjaardagen voor echte bierliefhebbers",
    ],
    inbegrepen: [
      "Mobiele bar met koeling",
      "Bierselectie op maat, van IPA tot tripel",
      "Passend glaswerk per bierstijl",
      "Gastvrije bediening die meedenkt en adviseert",
      "Op- en afbouw inbegrepen",
    ],
    stappen: [
      { titel: "Vertel je plannen", tekst: "Aantal gasten, locatie en smaakvoorkeuren — dan stellen we de selectie samen." },
      { titel: "Wij zetten koud", tekst: "Wij plaatsen de bar, koelen de selectie en zorgen dat alles klaarstaat." },
      { titel: "Proosten", tekst: "Je gasten ontdekken nieuwe favorieten, wij schenken en adviseren." },
    ],
    prijsKop: "Wat kost een speciaalbierbar?",
    prijsIntro:
      "Vaste componenten, geen verrassingen. De bieren serveren we per fles of blik — alleen wat open gaat, wordt afgerekend. Ongeopend gaat gewoon mee terug.",
    pakketten: [
      {
        naam: "Bartenders",
        prijs: "€ 60 / uur",
        voorWie: "Hoofdbartender, minimum 2 uur service.",
        punten: ["Extra bartender of assistent: € 45 per uur", "20–50 gasten: 1 bartender", "50–100 gasten: 2 bartenders", "100–150 gasten: 3 bartenders"],
      },
      {
        naam: "Barpakket",
        prijs: "€ 195",
        voorWie: "Vast bedrag per event, ongeacht de groepsgrootte.",
        punten: ["Mobiele bar en koeling", "Passend glaswerk per bierstijl", "Bierselectie op maat", "Op- en afbouw verzorgd"],
        uitgelicht: true,
      },
      {
        naam: "Bieren",
        prijs: "vanaf € 3,95",
        voorWie: "Per fles of blik, minimumafname 100 stuks.",
        punten: ["Klassiek speciaalbier € 3,95 per stuk", "Premium craft € 5,95 per stuk", "Exclusief en barrel aged op aanvraag", "Alleen geopend wordt afgerekend"],
      },
    ],
    prijsNoten: [
      "Rekenvoorbeelden incl. btw: 30 gasten, 2 uur, 120 stuks klassiek = € 789.",
      "50 gasten, 4 uur, 200 stuks: klassiek € 1.225, half klassiek en half premium € 1.425, volledig premium € 1.625.",
      "Premium craft zijn bieren zoals La Chouffe en Moersleutel; klassiek is bijvoorbeeld blond, wit, tripel en IPA van toegankelijke brouwerijen. Alcoholvrije opties nemen we altijd mee.",
      REIS,
      REACTIE,
    ],
    faq: [
      {
        vraag: "Welke bieren zitten er in de selectie?",
        antwoord:
          "Dat stemmen we af op je gasten: bijvoorbeeld een frisse IPA, een blond, een tripel en een seizoensbier. Lokale brouwerijen kunnen ook.",
      },
      {
        vraag: "Is er ook alcoholvrij bier?",
        antwoord: "Ja, we nemen altijd alcoholvrije opties mee zodat iedereen kan meedoen.",
      },
      {
        vraag: "Wat is er nodig op locatie?",
        antwoord:
          "Een vlakke plek voor de bar en bij voorkeur stroom voor de koeling. In het voorstel nemen we mee wat er voor jouw locatie nodig is.",
      },
      {
        vraag: "Kan dit gecombineerd worden met cocktails of wijn?",
        antwoord: "Zeker, combinaties van onze bars zijn juist populair. Vertel ons je ideeën in de aanvraag.",
      },
    ],
  },
  partners: {
    sleutel: "partners",
    naam: "Voor partners",
    script: "samen schenken",
    badge: "Locaties & planners",
    belofte:
      "Een cocktailbar als verlengstuk van jouw locatie of eventconcept. Wij werken met vaste componenten en heldere partnerprijzen, zodat je zelf kunt offreren aan je klant — zonder nacalculatie en zonder verrassingen achteraf.",
    img: cateringImg,
    alt: "Cocktailbar op locatie voor partners",
    voorWie: [
      "Trouw- en feestlocaties die een cocktailbar willen aanbieden",
      "Wedding- en eventplanners die één vaste partner zoeken",
      "Horeca en cateraars die hun drankaanbod willen uitbreiden",
    ],
    inbegrepen: [
      "Mobiele bar met bartools, glaswerk en ijs",
      "Professionele bartenders, afgestemd op het aantal gasten",
      "Maximaal 3 gepersonaliseerde cocktails per event",
      "Voorbereiding, op- en afbouw volledig verzorgd",
      "Vaste partnerprijzen excl. btw, vooraf bekend",
    ],
    stappen: [
      { titel: "Vraag de prijslijst aan", tekst: "Je ontvangt onze partnerprijslijst met alle componenten en rekenvoorbeelden." },
      { titel: "Offreer zelf", tekst: "Stel met de vaste componenten zelf een voorstel samen voor je klant." },
      { titel: "Wij schenken", tekst: "Wij bouwen op, schenken de hele avond en breken weer af. Jij houdt de regie." },
    ],
    prijsKop: "Zo is de partnerprijs opgebouwd",
    prijsIntro:
      "Drie vaste componenten, meer is het niet. Zo weet je vooraf exact wat een event kost en kun je er je eigen marge op zetten. De exacte tarieven staan in de partnerprijslijst.",
    pakketten: [
      {
        naam: "Bartenders",
        prijs: "per uur",
        voorWie: "Minimum 4 uur service per bartender.",
        punten: ["Hoofdbartender als vast aanspreekpunt", "Extra bartender of assistent bij grotere groepen", "Bezetting afgestemd op aantal gasten", "Extra uur eenvoudig bij te boeken"],
      },
      {
        naam: "Barpakket",
        prijs: "vast bedrag",
        voorWie: "Eén vast bedrag per event.",
        punten: ["Mobiele bar en bartools", "Glaswerk en ijs inbegrepen", "Voorbereiding en menuontwikkeling", "Op- en afbouw verzorgd"],
        uitgelicht: true,
      },
      {
        naam: "Cocktails",
        prijs: "per stuk",
        voorWie: "Minimumafname 50 cocktails per event.",
        punten: ["Maximaal 3 gepersonaliseerde cocktails", "Ingrediënten en garnering inbegrepen", "Mocktails tegen een lager tarief", "Geen nacalculatie achteraf"],
      },
    ],
    prijsNoten: [
      "Bezettingsadvies: 20–50 gasten 1 hoofdbartender, 50–100 gasten hoofdbartender plus extra bartender of assistent, 100–150 gasten met z'n drieën.",
      "Alle partnerprijzen zijn excl. btw. Reiskosten binnen 40 km rond Enkhuizen zijn inbegrepen; daarbuiten rekenen we € 0,65 per km.",
      "Vraag de partnerprijslijst aan via het formulier hieronder of mail naar info@wanderingbar.nl — je ontvangt hem binnen 2 werkdagen.",
    ],
    faq: [
      {
        vraag: "Waarom staan de partnerprijzen niet op de site?",
        antwoord:
          "Omdat jij er je eigen marge op moet kunnen zetten. De prijslijst delen we daarom alleen met locaties en planners die zich melden.",
      },
      {
        vraag: "Kunnen de cocktails gepersonaliseerd worden?",
        antwoord:
          "Ja, we werken met maximaal 3 gepersonaliseerde cocktails per event. Dat houdt de doorloopsnelheid hoog en maakt het menu herkenbaar voor je gasten.",
      },
      {
        vraag: "Wat is de minimumafname?",
        antwoord:
          "Minimaal 4 uur service per bartender en 50 cocktails per event, in verband met voorbereiding, transport en op- en afbouw.",
      },
      {
        vraag: "Werken jullie ook onder onze naam?",
        antwoord:
          "Dat bespreken we graag. Vertel ons hoe je de samenwerking voor je ziet, dan kijken we wat past.",
      },
    ],
  },
};

const container: CSSProperties = { maxWidth: "1240px", margin: "0 auto", padding: "0 28px" };
const eyebrow: CSSProperties = {
  margin: "0 0 20px 0",
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.32em",
  textTransform: "uppercase",
  color: ACCENT,
};
const kop: CSSProperties = {
  margin: 0,
  fontFamily: "'Grandstander', sans-serif",
  fontWeight: 900,
  textTransform: "uppercase",
  fontSize: "52px",
  lineHeight: 0.98,
  letterSpacing: "-0.01em",
  color: INK,
};
const scriptStijl: CSSProperties = {
  fontFamily: "'Yellowtail', cursive",
  fontWeight: 400,
  textTransform: "none",
  fontSize: "48px",
  color: ACCENT,
  display: "inline-block",
  transform: "rotate(-3deg)",
};
const tekstStijl: CSSProperties = {
  fontSize: "17px",
  lineHeight: 1.7,
  color: "oklch(0.24 0.03 50 / 0.68)",
};
const sectieLicht: CSSProperties = {
  background: "var(--sec-bg, oklch(0.95 0.025 85))",
  color: INK,
  transition: "background 0.5s ease",
  padding: "110px 0",
  position: "relative",
};

function Lijst({ punten }: { punten: string[] }) {
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "14px", fontSize: "16px", lineHeight: 1.6 }}>
      {punten.map((punt) => (
        <li key={punt} style={{ display: "flex", gap: "12px" }}>
          <span aria-hidden="true" style={{ color: ACCENT, fontWeight: 700 }}>✦</span>
          <span>{punt}</span>
        </li>
      ))}
    </ul>
  );
}

function PrijsBlok({ dienst }: { dienst: DienstData }) {
  if (!dienst.pakketten) return <PrijsSection />;
  return (
    <section id="prijzen" className="wb-sectie" style={{ ...sectieLicht, padding: "0 0 120px 0" }}>
      <div style={container}>
        <p data-reveal="0" style={eyebrow}>{dienst.naam} · {dienst.sleutel === "partners" ? "Prijsopbouw" : "Prijzen"}</p>
        <h2 data-reveal="80" style={{ ...kop, maxWidth: "760px" }}>{dienst.prijsKop}</h2>
        <p data-reveal="160" style={{ ...tekstStijl, maxWidth: "640px", margin: "24px 0 60px 0" }}>{dienst.prijsIntro}</p>
        <div
          className="wb-grid-3"
          style={{
            display: "grid",
            gridTemplateColumns: dienst.pakketten.length === 2 ? "1fr 1fr" : "1fr 1fr 1fr",
            gap: "30px",
          }}
        >
          {dienst.pakketten.map((pakket, i) => (
            <article
              key={pakket.naam}
              data-reveal={String(i * 90)}
              style={{
                position: "relative",
                borderRadius: "22px",
                background: pakket.uitgelicht ? "oklch(0.17 0.02 50)" : "var(--sec-card, oklch(0.975 0.018 85))",
                color: pakket.uitgelicht ? "oklch(0.93 0.02 85)" : INK,
                border: pakket.uitgelicht ? "1px solid oklch(0.17 0.02 50)" : "1px solid oklch(0.24 0.03 50 / 0.1)",
                padding: "42px 36px 38px 36px",
              }}
            >
              {pakket.uitgelicht && (
                <div
                  style={{
                    position: "absolute",
                    top: "-16px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: GOUD_VAST,
                    borderRadius: "999px",
                    padding: "8px 18px",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "oklch(0.15 0.018 50)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {dienst.sleutel === "partners" || dienst.sleutel === "cocktail-catering" || dienst.sleutel === "speciaalbierbar" ? "Vast per event" : "Meest gekozen"}
                </div>
              )}
              <h3 style={{ margin: 0, fontFamily: "'Grandstander', sans-serif", fontWeight: 800, textTransform: "uppercase", fontSize: "24px" }}>
                {pakket.naam}
              </h3>
              <p
                style={{
                  margin: "14px 0 0 0",
                  fontFamily: "'Grandstander', sans-serif",
                  fontWeight: 900,
                  fontSize: "38px",
                  lineHeight: 1.05,
                  color: pakket.uitgelicht ? GOUD_VAST : ACCENT,
                }}
              >
                {pakket.prijs}
              </p>
              <p style={{ margin: "14px 0 22px 0", fontSize: "16px", lineHeight: 1.6, color: pakket.uitgelicht ? "oklch(0.93 0.02 85 / 0.7)" : "oklch(0.24 0.03 50 / 0.68)" }}>
                {pakket.voorWie}
              </p>
              <Lijst punten={pakket.punten} />
              <a
                href="#contact"
                className="wb-meer-link"
                style={{
                  marginTop: "28px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: pakket.uitgelicht ? GOUD_VAST : ACCENT,
                }}
              >
                {dienst.sleutel === "partners" ? "Vraag de prijslijst aan" : "Vraag een offerte aan"} <PijlRechts width="15" height="15" />
              </a>
            </article>
          ))}
        </div>
        <div data-reveal="0" style={{ marginTop: "56px", display: "grid", gap: "14px", maxWidth: "820px", ...tekstStijl }}>
          {dienst.prijsNoten.map((noot) => (
            <p key={noot} style={{ margin: 0 }}>{noot}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DienstPagina({ sleutel }: { sleutel: DienstSleutel }) {
  const dienst = DIENSTEN[sleutel];
  const rootRef = useRef<HTMLDivElement>(null);
  const [thema, setThema] = useState<Thema>("donker");

  useEffect(() => {
    try {
      const opgeslagen = localStorage.getItem(THEMA_OPSLAG_KEY);
      if (opgeslagen === "licht" || opgeslagen === "donker") setThema(opgeslagen);
    } catch {
      // donker blijft de standaard
    }
  }, []);

  const wisselThema = useCallback(() => {
    setThema((huidig) => {
      const nieuw: Thema = huidig === "licht" ? "donker" : "licht";
      try {
        localStorage.setItem(THEMA_OPSLAG_KEY, nieuw);
      } catch {
        // voorkeur niet kunnen opslaan mag de wissel niet blokkeren
      }
      return nieuw;
    });
  }, []);

  useReveals(rootRef);
  usePauzeerCssAnimaties(rootRef);
  useBodyThema(thema);
  const themaWaarde = useMemo(() => ({ thema, wisselThema }), [thema, wisselThema]);
  const anderen = Object.values(DIENSTEN).filter((d) => d.sleutel !== sleutel && d.sleutel !== "partners");

  return (
    <ThemaContext.Provider value={themaWaarde}>
      <div
        ref={rootRef}
        className="wb-root"
        style={{
          ...themaVariabelen(thema),
          minHeight: "100vh",
          background: "var(--bg, oklch(0.15 0.018 50))",
          color: "var(--tekst, oklch(0.93 0.02 85))",
          overflowX: "clip",
          transition: "background 0.5s ease, color 0.5s ease",
          fontFamily: "'Figtree', ui-sans-serif, system-ui, sans-serif",
          colorScheme: thema === "licht" ? "light" : "dark",
        }}
      >
        <Header />
        <section style={{ padding: "170px 0 110px 0", position: "relative" }}>
          <div style={container}>
            <div className="wb-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
              <div>
                <p data-reveal="0" style={{ ...eyebrow, color: GOUD_VAST }}>{dienst.badge} · Wandering Bar</p>
                <h1
                  data-reveal="80"
                  style={{
                    margin: 0,
                    fontFamily: "'Grandstander', sans-serif",
                    fontWeight: 900,
                    textTransform: "uppercase",
                    fontSize: "64px",
                    lineHeight: 0.96,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {dienst.naam}
                  <br />
                  <span style={{ ...scriptStijl, color: GOUD_VAST, fontSize: "56px" }}>{dienst.script}</span>
                </h1>
                <p data-reveal="160" style={{ margin: "28px 0 0 0", fontSize: "18px", lineHeight: 1.75, color: "var(--tx75, oklch(0.93 0.02 85 / 0.75))", maxWidth: "520px" }}>
                  {dienst.belofte}
                </p>
                <div data-reveal="240" style={{ marginTop: "36px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <a
                    href="#contact"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "12px",
                      background: GOUD_VAST,
                      color: "oklch(0.15 0.018 50)",
                      borderRadius: "999px",
                      padding: "17px 30px",
                      fontSize: "14px",
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {dienst.sleutel === "partners" ? "Vraag de partnerprijslijst aan" : "Vraag een offerte aan"} <PijlRechts width="15" height="15" />
                  </a>
                  <a
                    href="#prijzen"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "12px",
                      border: "1px solid var(--goud-soft, oklch(0.8 0.105 85 / 0.35))",
                      color: "inherit",
                      borderRadius: "999px",
                      padding: "17px 30px",
                      fontSize: "14px",
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {dienst.sleutel === "partners" ? "Zo werkt het" : "Bekijk de prijzen"}
                  </a>
                </div>
              </div>
              <div data-reveal="160" style={{ borderRadius: "26px", overflow: "hidden" }}>
                <img src={dienst.img} alt={dienst.alt} style={{ width: "100%", height: "520px", objectFit: "cover", display: "block" }} />
              </div>
            </div>
          </div>
        </section>

        <section className="wb-sectie" style={sectieLicht}>
          <div style={container}>
            <div className="wb-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px" }}>
              <div>
                <p data-reveal="0" style={eyebrow}>Voor wie</p>
                <h2 data-reveal="80" style={{ ...kop, fontSize: "42px", marginBottom: "32px" }}>
                  Past bij <span style={scriptStijl}>jouw event</span>
                </h2>
                <div data-reveal="160"><Lijst punten={dienst.voorWie} /></div>
              </div>
              <div>
                <p data-reveal="0" style={eyebrow}>Inbegrepen</p>
                <h2 data-reveal="80" style={{ ...kop, fontSize: "42px", marginBottom: "32px" }}>
                  Alles <span style={scriptStijl}>geregeld</span>
                </h2>
                <div data-reveal="160"><Lijst punten={dienst.inbegrepen} /></div>
              </div>
            </div>

            <p data-reveal="0" style={{ ...eyebrow, marginTop: "100px" }}>Zo werkt het</p>
            <div className="wb-grid-3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "30px" }}>
              {dienst.stappen.map((stap, i) => (
                <article
                  key={stap.titel}
                  data-reveal={String(i * 90)}
                  style={{
                    borderRadius: "22px",
                    background: "var(--sec-card, oklch(0.975 0.018 85))",
                    border: "1px solid oklch(0.24 0.03 50 / 0.1)",
                    padding: "36px",
                  }}
                >
                  <p style={{ margin: 0, fontFamily: "'Grandstander', sans-serif", fontWeight: 900, fontSize: "40px", color: ACCENT }}>
                    {i + 1}
                  </p>
                  <h3 style={{ margin: "16px 0 0 0", fontFamily: "'Grandstander', sans-serif", fontWeight: 800, textTransform: "uppercase", fontSize: "22px" }}>
                    {stap.titel}
                  </h3>
                  <p style={{ ...tekstStijl, margin: "12px 0 0 0", fontSize: "16px" }}>{stap.tekst}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <PrijsBlok dienst={dienst} />

        <section className="wb-sectie" style={{ ...sectieLicht, paddingTop: "0" }}>
          <div style={container}>
            <p data-reveal="0" style={eyebrow}>Veelgestelde vragen</p>
            <h2 data-reveal="80" style={{ ...kop, marginBottom: "50px" }}>
              Goed om te <span style={scriptStijl}>weten</span>
            </h2>
            <div style={{ display: "grid", gap: "16px", maxWidth: "860px" }}>
              {dienst.faq.map((item) => (
                <details
                  key={item.vraag}
                  data-reveal="0"
                  style={{
                    borderRadius: "18px",
                    background: "var(--sec-card, oklch(0.975 0.018 85))",
                    border: "1px solid oklch(0.24 0.03 50 / 0.1)",
                    padding: "26px 30px",
                  }}
                >
                  <summary style={{ cursor: "pointer", fontWeight: 700, fontSize: "17px" }}>{item.vraag}</summary>
                  <p style={{ ...tekstStijl, margin: "14px 0 0 0", fontSize: "16px" }}>{item.antwoord}</p>
                </details>
              ))}
            </div>

            <p data-reveal="0" style={{ ...eyebrow, marginTop: "100px" }}>Ook van Wandering Bar</p>
            <div className="wb-grid-3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "30px" }}>
              {anderen.map((ander, i) => (
                <a
                  key={ander.sleutel}
                  href={`/${ander.sleutel}`}
                  data-reveal={String(i * 90)}
                  style={{
                    display: "block",
                    borderRadius: "22px",
                    overflow: "hidden",
                    background: "var(--sec-card, oklch(0.975 0.018 85))",
                    border: "1px solid oklch(0.24 0.03 50 / 0.1)",
                    color: INK,
                    textDecoration: "none",
                  }}
                >
                  <img src={ander.img} alt={ander.alt} loading="lazy" style={{ width: "100%", height: "190px", objectFit: "cover", display: "block" }} />
                  <div style={{ padding: "26px 30px 30px 30px" }}>
                    <h3 style={{ margin: 0, fontFamily: "'Grandstander', sans-serif", fontWeight: 800, textTransform: "uppercase", fontSize: "22px" }}>
                      {ander.naam}
                    </h3>
                    <span style={{ marginTop: "14px", display: "inline-flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: ACCENT }}>
                      Meer informatie <PijlRechts width="15" height="15" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
        <Footer />
      </div>
    </ThemaContext.Provider>
  );
}
