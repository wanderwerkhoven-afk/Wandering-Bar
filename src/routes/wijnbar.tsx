import { createFileRoute } from "@tanstack/react-router";
import { DienstPagina } from "@/components/site/dienstPagina";

export const Route = createFileRoute("/wijnbar")({
  head: () => ({
    meta: [
      { title: "Luxe wijnbar op locatie · Wandering Bar" },
      {
        name: "description",
        content:
          "Mobiele luxe wijnbar met zorgvuldig geselecteerde wijnen, passend glaswerk en persoonlijke service. € 37,50 per persoon voor 2 uur, inclusief btw.",
      },
    ],
  }),
  component: () => <DienstPagina sleutel="wijnbar" />,
});
