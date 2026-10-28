import { createFileRoute } from "@tanstack/react-router";
import { ReviewsSection, OrderBand } from "@/components/Sections";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews — Parivaar Restaurant Radhika" },
      { name: "description", content: "See Google ratings and read guest reviews of Parivaar Restaurant Radhika in Secunderabad." },
      { property: "og:title", content: "Reviews — Parivaar Restaurant Radhika" },
      { property: "og:description", content: "See Google ratings and read guest reviews of Parivaar Restaurant Radhika in Secunderabad." },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <main className="pt-16 md:pt-20">
      <ReviewsSection />
      <OrderBand />
    </main>
  );
}
