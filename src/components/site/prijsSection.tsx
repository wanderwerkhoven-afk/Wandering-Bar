import type { CSSProperties } from "react";
import { PijlRechts } from "./siteIcons";

const INK = "oklch(0.24 0.03 50)";
const ACCENT = "oklch(0.55 0.11 70)";
const GOUD_VAST = "var(--goud-vast, oklch(0.8 0.105 85))";

type Pakket = {
  naam: string;
  prijs: string;
  voorWie: string;
  punten: string[];
  uitgelicht?: boolean;
  reveal: string;
};

const pakketten: Pakket[] = [
  {
    naam: "Instap",
    prijs: "vanaf € 795",
    voorWie: "Voor intieme feesten tot circa 25 gasten.",
    punten: [
      "50 cocktails, circa 2 uur service",
      "1 professionele bartender",
      "Keuze uit 2 cocktails + 1 mocktail",
      "Inclusief bar, glaswerk, ijs en op- en afbouw",
    ],
    reveal: "0",
  },
  {
    naam: "Standaard",
    prijs: "€ 995",
    voorWie: "Voor bruiloften en bedrijfsfeesten tot circa 40 gasten.",
    punten: [
      "75 cocktails, circa 3 uur service",
      "Professionele bartender(s)",
      "Keuze uit 3 cocktails + 1 mocktail",
      "Inclusief bar, glaswerk, ijs en op- en afbouw",
    ],
    uitgelicht: true,
    reveal: "90",
  },
  {
    naam: "Signature",
    prijs: "vanaf € 1.295",
    voorWie: "Voor wie het helemaal op maat wil.",
    punten: [
      "Signature cocktail ontwikkeld voor jullie event",
      "Langere service en extra bartenders mogelijk",
      "Uitgebreide cocktailkaart, ook alcoholvrij",
      "Alles inbegrepen, tot in de details verzorgd",
    ],
    reveal: "180",
  },
];

const badgeStijl: CSSProperties = {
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
};

export function PrijsSection() {
  return (
    <section
      id="prijzen"
      className="wb-sectie"
      style={{
        background: "var(--sec-bg, oklch(0.95 0.025 85))",
        color: INK,
        transition: "background 0.5s ease",
        padding: "0 0 120px 0",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 28px" }}>
        <div
          className="wb-kop-rij"
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "40px",
            marginBottom: "70px",
          }}
        >
          <div>
            <p
              data-reveal="0"
              style={{
                margin: "0 0 20px 0",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: ACCENT,
              }}
            >
              Cocktail catering · Prijzen
            </p>
            <h2
              data-reveal="80"
              style={{
                margin: 0,
                fontFamily: "'Grandstander', sans-serif",
                fontWeight: 900,
                textTransform: "uppercase",
                fontSize: "60px",
                lineHeight: 0.96,
                letterSpacing: "-0.01em",
                color: INK,
              }}
            >
              Wat kost een
              <br />
              cocktailbar{" "}
              <span
                style={{
                  fontFamily: "'Yellowtail', cursive",
                  fontWeight: 400,
                  textTransform: "none",
                  fontSize: "54px",
                  color: ACCENT,
                  display: "inline-block",
                  transform: "rotate(-3deg)",
                }}
              >
                op locatie
              </span>
            </h2>
          </div>
          <p
            data-reveal="160"
            style={{
              margin: 0,
              maxWidth: "420px",
              fontSize: "17px",
              lineHeight: 1.7,
              color: "oklch(0.24 0.03 50 / 0.65)",
            }}
          >
            Eerlijke prijzen, geen verrassingen achteraf. Je betaalt voor het aantal cocktails, de
            bartender en de bar — wij nemen alles mee: verse ingrediënten, glaswerk, ijs en
            garnering.
          </p>
        </div>

        <div
          className="wb-grid-3"
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "30px" }}
        >
          {pakketten.map((pakket) => (
            <article
              key={pakket.naam}
              data-reveal={pakket.reveal}
              style={{
                position: "relative",
                borderRadius: "22px",
                background: pakket.uitgelicht
                  ? "oklch(0.17 0.02 50)"
                  : "var(--sec-card, oklch(0.975 0.018 85))",
                color: pakket.uitgelicht ? "oklch(0.93 0.02 85)" : INK,
                border: pakket.uitgelicht
                  ? "1px solid oklch(0.17 0.02 50)"
                  : "1px solid oklch(0.24 0.03 50 / 0.1)",
                padding: "42px 36px 38px 36px",
              }}
            >
              {pakket.uitgelicht && <div style={badgeStijl}>Meest gekozen</div>}
              <h3
                style={{
                  margin: 0,
                  fontFamily: "'Grandstander', sans-serif",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  fontSize: "24px",
                  letterSpacing: "0.01em",
                }}
              >
                {pakket.naam}
              </h3>
              <p
                style={{
                  margin: "14px 0 0 0",
                  fontFamily: "'Grandstander', sans-serif",
                  fontWeight: 900,
                  fontSize: "40px",
                  lineHeight: 1,
                  color: pakket.uitgelicht ? GOUD_VAST : ACCENT,
                }}
              >
                {pakket.prijs}
              </p>
              <p
                style={{
                  margin: "14px 0 0 0",
                  fontSize: "16px",
                  lineHeight: 1.6,
                  color: pakket.uitgelicht
                    ? "oklch(0.93 0.02 85 / 0.7)"
                    : "oklch(0.24 0.03 50 / 0.68)",
                }}
              >
                {pakket.voorWie}
              </p>
              <ul
                style={{
                  margin: "22px 0 0 0",
                  padding: 0,
                  listStyle: "none",
                  display: "grid",
                  gap: "12px",
                  fontSize: "15px",
                  lineHeight: 1.55,
                }}
              >
                {pakket.punten.map((punt) => (
                  <li key={punt} style={{ display: "flex", gap: "10px" }}>
                    <span
                      aria-hidden="true"
                      style={{ color: pakket.uitgelicht ? GOUD_VAST : ACCENT, fontWeight: 700 }}
                    >
                      ✦
                    </span>
                    <span>{punt}</span>
                  </li>
                ))}
              </ul>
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
                  transition: "gap 0.3s",
                }}
              >
                Vraag een offerte aan <PijlRechts width="15" height="15" />
              </a>
            </article>
          ))}
        </div>

        <div
          data-reveal="0"
          style={{
            marginTop: "56px",
            display: "grid",
            gap: "14px",
            fontSize: "16px",
            lineHeight: 1.7,
            color: "oklch(0.24 0.03 50 / 0.72)",
            maxWidth: "820px",
          }}
        >
          <p style={{ margin: 0 }}>
            <strong style={{ color: INK }}>Rekenvoorbeeld:</strong> een bruiloft met 50 gasten, 4
            uur cocktailbar en gemiddeld 2 cocktails per gast (100 cocktails) kost circa{" "}
            <strong style={{ color: INK }}>€ 1.395 inclusief btw</strong>. Zo weet je vooraf waar
            je aan toe bent.
          </p>
          <p style={{ margin: 0 }}>
            Extra cocktails bijboeken kan altijd: € 8,50 per stuk. Alle prijzen zijn inclusief btw.
            Reiskosten binnen 40 km rond Enkhuizen zijn inbegrepen; daarbuiten rekenen we € 0,65
            per km.
          </p>
          <p style={{ margin: 0 }}>
            <strong style={{ color: INK }}>Waar hangt de prijs van af?</strong> Het aantal gasten,
            de duur van de service, het aantal cocktails per gast en de afstand tot de locatie.
            Vertel ons je plannen, dan ontvang je binnen 2 werkdagen een vrijblijvend voorstel op
            maat.
          </p>
        </div>
      </div>
    </section>
  );
}
