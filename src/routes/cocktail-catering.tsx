import { createFileRoute } from "@tanstack/react-router";
import { DienstPagina } from "@/components/site/dienstPagina";

export const Route = createFileRoute("/cocktail-catering")({
  head: () => ({
    meta: [
      { title: "Cocktail catering op locatie · Wandering Bar" },
      {
        name: "description",
        content:
          "Mobiele cocktailbar met bartenders op jouw locatie, vanuit Enkhuizen door heel Nederland. Pakketten vanaf € 795 inclusief btw, bar, glaswerk en ijs.",
      },
    ],
  }),
  component: () => <DienstPagina sleutel="cocktail-catering" />,
});
