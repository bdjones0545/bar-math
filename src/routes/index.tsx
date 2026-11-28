import { createFileRoute } from "@tanstack/react-router";
import { GameApp } from "@/components/game/GameApp";

export const Route = createFileRoute("/")({
  head: () => ({ links: [{ rel: "canonical", href: "https://bar-math.vercel.app/" }] }),
  component: Home,
});

function Home() {
  return <GameApp />;
}
