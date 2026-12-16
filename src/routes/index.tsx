import { createFileRoute } from "@tanstack/react-router";

const title = "Lamia Al-Rashedi — Generative AI & Cybersecurity";
const description =
  "Portfolio of Lamia Al-Rashedi, a Generative AI student at Prince Musaed bin Abdulrahman University with hands-on cybersecurity training.";

// The home route sets its own og:image (public/og.jpg, the profile card).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://lamia-alrashedi.lovable.app/og.jpg?v=2" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://lamia-alrashedi.lovable.app/og.jpg?v=2" },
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
