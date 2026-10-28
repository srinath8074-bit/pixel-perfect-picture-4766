import { createFileRoute } from "@tanstack/react-router";
import { Gallery, OrderBand } from "@/components/Sections";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Parivaar Restaurant Radhika" },
      { name: "description", content: "Biryani, tandoori and family dining moments from Parivaar Restaurant Radhika." },
      { property: "og:title", content: "Gallery — Parivaar Restaurant Radhika" },
      { property: "og:description", content: "Biryani, tandoori and family dining moments from Parivaar Restaurant Radhika." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <main className="pt-16 md:pt-20">
      <Gallery />
      <OrderBand />
    </main>
  );
}
