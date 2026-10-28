import { Reveal } from "./Reveal";
import { FamilyTable, HandiMark, StarAnise, TextileBorder } from "./Illustrations";
import { MapPin } from "lucide-react";

const items = [
  { icon: <HandiMark className="h-12 w-12" />, title: "Biryani at the heart", text: "A biryani restaurant first — with a wider Indian table around it." },
  { icon: <FamilyTable className="h-12 w-20" />, title: "Made for families", text: "Parivaar means family. Bring everyone, and share the table." },
  { icon: <StarAnise className="h-12 w-12" />, title: "Dine in or take it home", text: "Dine-in, takeaway and no-contact delivery." },
  { icon: <MapPin className="h-10 w-10" strokeWidth={1.2} />, title: "In AS Rao Nagar", text: "On Dr. AS Rao Nagar Road, Secunderabad." },
];

export function Highlights() {
  return (
    <section className="bg-parchment text-forest">
      <TextileBorder className="text-copper/50" />
      <div className="mx-auto grid max-w-7xl gap-px px-5 py-16 sm:grid-cols-2 md:px-8 lg:grid-cols-4 lg:py-20">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.08} className="border-l border-forest/15 px-6 py-4 first:border-l-0 sm:[&:nth-child(3)]:border-l-0 lg:[&:nth-child(3)]:border-l">
            <div className="text-copper">{it.icon}</div>
            <h3 className="mt-6 text-2xl">{it.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.text}</p>
          </Reveal>
        ))}
      </div>
      <TextileBorder className="text-copper/50" />
    </section>
  );
}
