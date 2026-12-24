import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ComingSoon } from "@/components/site/comingSoon";
import { SiteView } from "@/components/site/siteView";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Wandering Bar · Binnenkort geschonken" }],
  }),
  component: LandingPage,
});

function LandingPage() {
  const [showSite, setShowSite] = useState(false);

  // Directe links naar een sectie (bijv. /#contact vanaf een dienstpagina)
  // openen meteen de volledige site in plaats van de landingspagina.
  useEffect(() => {
    if (window.location.hash) setShowSite(true);
  }, []);

  if (showSite) {
    return <SiteView />;
  }

  return <ComingSoon onEnter={() => setShowSite(true)} />;
}
