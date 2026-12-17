import { createFileRoute } from "@tanstack/react-router";
import { GameApp } from "@/components/game/GameApp";

export const Route = createFileRoute("/")({
  head: () => ({ links: [
  {
    "rel": "canonical",
    "href": "https://bar-math.vercel.app/"
  },
  {
    "rel": "alternate",
    "type": "application/json",
    "href": "https://bar-math.vercel.app/product.json"
  },
  {
    "rel": "alternate",
    "type": "text/plain",
    "href": "https://bar-math.vercel.app/llms.txt"
  }
], scripts: [{ type: "application/ld+json", children: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "BAR MATH",
  "url": "https://bar-math.vercel.app/",
  "description": "Figure out which plates to load. Practice barbell math in pounds or kilos. Use the iPhone calculator between sets.",
  "applicationCategory": "EducationalApplication",
  "downloadUrl": [
    "https://apps.apple.com/us/app/bar-math-plate-trainer/id6813287222"
  ],
  "@id": "https://bar-math.vercel.app/#application"
}) }] }),
  component: Home,
});

function Home() {
  return <GameApp />;
}
