import { createFileRoute } from "@tanstack/react-router";

const title = "Lamia Al-Rashedi — Generative AI & Cybersecurity";
const description =
  "Portfolio of Lamia Al-Rashedi, a Generative AI student at Prince Musaed bin Abdulrahman University with hands-on cybersecurity training.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// The whole portfolio (dark glass design, certificates, projects, pin board)
// is a self-contained page in public/portfolio.html, shown full-screen here
// so the site keeps its clean root URL.
function Index() {
  return (
    <iframe
      src="/portfolio.html"
      title="Lamia Al-Rashedi"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: 0,
        background: "#0a0a0a",
      }}
    />
  );
}
