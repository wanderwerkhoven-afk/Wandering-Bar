import { createFileRoute } from "@tanstack/react-router";
import { DienstPagina } from "@/components/site/dienstPagina";

export const Route = createFileRoute("/cocktail-workshops")({
  head: () => ({
    meta: [
      { title: "Cocktail workshops op locatie · Wandering Bar" },
      {
        name: "description",
        content:
          "Interactieve cocktail workshop op jullie locatie: zelf 3 cocktails shaken onder begeleiding van een bartender. Vanaf € 39,50 per persoon inclusief btw.",
      },
    ],
  }),
  component: () => <DienstPagina sleutel="cocktail-workshops" />,
});
