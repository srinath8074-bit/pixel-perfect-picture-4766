import { createFileRoute } from "@tanstack/react-router";
import { MenuSection } from "@/components/MenuSection";
import { OrderBand } from "@/components/Sections";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Parivaar Restaurant Radhika, Secunderabad" },
      { name: "description", content: "Browse biryani, tandoori, chicken and mutton favourites at Parivaar Restaurant Radhika in AS Rao Nagar." },
      { property: "og:title", content: "Menu — Parivaar Restaurant Radhika, Secunderabad" },
      { property: "og:description", content: "Browse biryani, tandoori, chicken and mutton favourites at Parivaar Restaurant Radhika in AS Rao Nagar." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <main className="pt-16 md:pt-20">
      <MenuSection />
      <OrderBand />
    </main>
  );
}
