import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, Search } from "lucide-react";
import { categories, menu, type Category, type MenuItem } from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { SectionHead } from "./Reveal";

function DietMark({ diet }: { diet?: MenuItem["diet"] }) {
  if (!diet) return null;
  const veg = diet === "veg";
  return (
    <span className={`inline-grid h-4 w-4 place-items-center border ${veg ? "border-forest" : "border-copper"}`} aria-label={veg ? "Vegetarian" : "Non-vegetarian"} role="img">
      <span className={`h-2 w-2 rounded-full ${veg ? "bg-forest" : "bg-copper"}`} />
    </span>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
      className={`group flex flex-col border-t border-forest/20 pt-5 ${item.image ? "sm:row-span-2" : ""}`}>
      {item.image && (
        <div className="relative mb-5 aspect-[4/3] overflow-hidden">
          <img src={item.image} alt={item.name} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute left-2 top-2 bg-ivory/85 px-2 py-0.5 text-[0.65rem] text-muted-foreground">Illustrative image</span>
        </div>
      )}
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="flex items-center gap-2 text-2xl text-forest"><DietMark diet={item.diet} />{item.name}</h3>
        <span className="shrink-0 text-sm font-semibold text-copper">{item.price != null ? `₹${item.price}` : "Price on request"}</span>
      </div>
      {item.nameTe && <p lang="te" className="mt-1 text-sm text-muted-foreground">{item.nameTe}</p>}
      {item.description && <p className="mt-3 text-sm leading-relaxed">{item.description}</p>}
      <div className="mt-4 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{item.available === null ? "Availability: ask when you call" : item.available ? "Available" : "Currently unavailable"}</span>
        <a href={restaurant.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-forest link-underline"><Phone className="h-3.5 w-3.5" />Ask about this dish</a>
      </div>
    </motion.article>
  );
}

export function MenuSection({ limit }: { limit?: number }) {
  const [cat, setCat] = useState<Category>("All");
  const [q, setQ] = useState("");
  const items = useMemo(() => {
    const r = menu.filter((m) => (cat === "All" || m.categories.includes(cat)) && m.name.toLowerCase().includes(q.toLowerCase()));
    return limit ? r.slice(0, limit) : r;
  }, [cat, q, limit]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28" aria-labelledby="menu-h">
      <SectionHead eyebrow="The Menu" title="From the handi to your table" sub="Favourites guests ask for most. Call us for today's full menu and prices." />

      {!limit && (
        <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0" role="tablist" aria-label="Categories">
            {categories.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                className={`shrink-0 border px-4 py-2 text-sm transition-colors ${cat === c ? "border-forest bg-forest text-ivory" : "border-border hover:border-forest"}`}>
                {c}
              </button>
            ))}
          </div>
          <label className="relative md:w-64">
            <span className="sr-only">Search dishes</span>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dishes" className="h-11 w-full border border-border bg-transparent pl-10 pr-3 text-sm focus:border-forest focus:outline-none" />
          </label>
        </div>
      )}

      <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((m) => <MenuCard key={m.id} item={m} />)}
        </AnimatePresence>
      </div>
      {items.length === 0 && (
        <p className="mt-10 text-muted-foreground">No dishes listed in this category yet — <a className="text-forest underline" href={restaurant.phoneHref}>call us</a> to ask what's cooking.</p>
      )}
    </section>
  );
}
