import { createFileRoute } from "@tanstack/react-router";
import { DienstPagina } from "@/components/site/dienstPagina";

export const Route = createFileRoute("/wijnbar")({
  head: () => ({
    meta: [
      { title: "Luxe wijnbar op locatie · Wandering Bar" },
      {
        name: "description",
        content:
          "Mobiele luxe wijnbar met zorgvuldig geselecteerde wijnen, passend glaswerk en persoonlijke service. € 29,50 per persoon voor 2 uur, vanaf 20 personen, inclusief btw.",
      },
    ],
  }),
  component: () => <DienstPagina sleutel="wijnbar" />,
});
