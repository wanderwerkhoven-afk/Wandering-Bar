import { createFileRoute } from "@tanstack/react-router";
import { DienstPagina } from "@/components/site/dienstPagina";

export const Route = createFileRoute("/cocktail-catering")({
  head: () => ({
    meta: [
      { title: "Cocktail catering op locatie · Wandering Bar" },
      {
        name: "description",
        content:
          "Mobiele cocktailbar met bartenders op jouw locatie, vanuit Enkhuizen door heel Nederland. Vanaf € 613 inclusief btw: bartenders per uur, vast barpakket en cocktails per stuk.",
      },
    ],
  }),
  component: () => <DienstPagina sleutel="cocktail-catering" />,
});
