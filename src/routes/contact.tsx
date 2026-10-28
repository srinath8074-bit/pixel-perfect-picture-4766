import { createFileRoute } from "@tanstack/react-router";
import { LocationSection } from "@/components/Sections";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Directions — Parivaar Restaurant Radhika" },
      { name: "description", content: "Address, phone, directions and services for Parivaar Restaurant Radhika, AS Rao Nagar, Secunderabad." },
      { property: "og:title", content: "Contact & Directions — Parivaar Restaurant Radhika" },
      { property: "og:description", content: "Address, phone, directions and services for Parivaar Restaurant Radhika, AS Rao Nagar, Secunderabad." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="pt-16 md:pt-20">
      <LocationSection />
    </main>
  );
}
