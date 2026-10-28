import { createFileRoute } from "@tanstack/react-router";
import { StorySection, LocationSection } from "@/components/Sections";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Our Story — Parivaar Restaurant Radhika" },
      { name: "description", content: "Good food, shared moments and a table for everyone at Parivaar Restaurant Radhika, AS Rao Nagar." },
      { property: "og:title", content: "Our Story — Parivaar Restaurant Radhika" },
      { property: "og:description", content: "Good food, shared moments and a table for everyone at Parivaar Restaurant Radhika, AS Rao Nagar." },
    ],
  }),
  component: StoryPage,
});

function StoryPage() {
  return (
    <main className="pt-16 md:pt-20">
      <StorySection />
      <LocationSection />
    </main>
  );
}
