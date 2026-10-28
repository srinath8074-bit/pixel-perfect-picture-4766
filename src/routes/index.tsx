import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { MenuSection } from "@/components/MenuSection";
import { StorySection, ReviewsSection, LocationSection, OrderBand } from "@/components/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Parivaar Restaurant Radhika — Biryani in AS Rao Nagar, Secunderabad" },
      { name: "description", content: "Biryani and Indian family dining in AS Rao Nagar, Secunderabad. Dine-in, takeaway and delivery. Call +91 40 2713 9999." },
      { property: "og:title", content: "Parivaar Restaurant Radhika — Biryani in AS Rao Nagar" },
      { property: "og:description", content: "Where every meal brings us together. Dine-in, takeaway and delivery in Secunderabad." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <Highlights />
      <MenuSection limit={3} />
      <StorySection />
      <ReviewsSection />
      <LocationSection />
      <OrderBand />
    </main>
  );
}
