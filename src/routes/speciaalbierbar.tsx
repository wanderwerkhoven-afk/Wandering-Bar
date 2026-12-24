import { createFileRoute } from "@tanstack/react-router";
import { DienstPagina } from "@/components/site/dienstPagina";

export const Route = createFileRoute("/speciaalbierbar")({
  head: () => ({
    meta: [
      { title: "Speciaalbier bar op locatie · Wandering Bar" },
      {
        name: "description",
        content:
          "Mobiele speciaalbierbar met tapinstallatie en bierselectie op maat, van IPA tot tripel. Complete bar vanaf € 1.495 inclusief btw.",
      },
    ],
  }),
  component: () => <DienstPagina sleutel="speciaalbierbar" />,
});
