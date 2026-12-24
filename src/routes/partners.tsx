import { createFileRoute } from "@tanstack/react-router";
import { DienstPagina } from "@/components/site/dienstPagina";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Voor partners · Wandering Bar" },
      {
        name: "description",
        content:
          "Cocktailbar als verlengstuk van je locatie of eventconcept. Vaste componenten en heldere partnerprijzen excl. btw, zodat je zelf kunt offreren. Vraag de partnerprijslijst aan.",
      },
    ],
  }),
  component: () => <DienstPagina sleutel="partners" />,
});
