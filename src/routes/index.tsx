import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

// The real production site is a static multipage HTML site served from
// /public (index.html, agadir.html, marrakech.html, …). This TanStack route
// exists only to redirect the app root "/" to the static /index.html.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohamed Amanakal | Private Driver Morocco" },
      {
        name: "description",
        content:
          "Mohamed Amanakal offers luxury private driver services, airport transfers, and premium tours across Morocco.",
      },
      { property: "og:title", content: "Mohamed Amanakal | Private Driver Morocco" },
      {
        property: "og:description",
        content: "Airport Transfers, Private Tours & Premium Chauffeur Service in Morocco.",
      },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#D4AF37" },
      { httpEquiv: "refresh", content: "0; url=/index.html" },
    ],
  }),
  component: RedirectToStaticSite,
});

function RedirectToStaticSite() {
  useEffect(() => {
    window.location.replace("/index.html");
  }, []);
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: 'Cambria, Georgia, "Times New Roman", serif',
        background: "#fff",
        color: "#222",
      }}
    >
      <p>
        Loading Mohamed Amanakal — Private Driver Morocco…{" "}
        <a href="/index.html" style={{ color: "#D4AF37" }}>
          Continue
        </a>
      </p>
    </div>
  );
}
