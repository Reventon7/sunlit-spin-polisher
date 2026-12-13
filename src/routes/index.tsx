import { createFileRoute } from "@tanstack/react-router";
import { PolisherHero } from "@/components/PolisherHero";
import { socialPreview } from "@/lib/social-preview";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TCP543204M Spiral Polisher — OTO" },
      {
        name: "description",
        content:
          "A 3D spiral dental polisher spins slowly through a warm sky while huge words wrap around it as you scroll.",
      },
      ...socialPreview(
        "/",
        "OTO Polish — Spiral Polishers",
        "Fine and Medium diamond spiral polishers for finishing and polishing composite restorations.",
      ),
    ],
  }),
  component: Index,
});

function Index() {
  return <PolisherHero />;
}
