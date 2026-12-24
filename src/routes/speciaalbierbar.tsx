import { createFileRoute } from "@tanstack/react-router";
import { DienstPagina } from "@/components/site/dienstPagina";

export const Route = createFileRoute("/speciaalbierbar")({
  head: () => ({
    meta: [
      { title: "Speciaalbier bar op locatie · Wandering Bar" },
      {
        name: "description",
        content:
          "Mobiele speciaalbierbar met bierselectie op maat, van klassiek speciaalbier tot premium craft. Vanaf € 789 inclusief btw, alleen geopende flesjes en blikjes worden afgerekend.",
      },
    ],
  }),
  component: () => <DienstPagina sleutel="speciaalbierbar" />,
});
