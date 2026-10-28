import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Phone, Star, X } from "lucide-react";
import hero from "@/assets/hero-biryani.jpg";
import mutton from "@/assets/mutton-biryani.jpg";
import family from "@/assets/family-table.jpg";
import tandoori from "@/assets/tandoori.jpg";
import { restaurant, story, directionsUrl, mapsSearchUrl, mapEmbedUrl, orderHref } from "@/data/restaurant";
import { ImageReveal, Reveal, SectionHead } from "./Reveal";
import { Coriander, Divider, HandiMark, TextileBorder } from "./Illustrations";
import { useLang } from "@/lib/i18n";

export function StorySection() {
  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-2 lg:py-28">
        <div className="relative">
          <ImageReveal src={family} alt="A family sharing biryani and curries around a table" width={1280} height={960} className="aspect-[4/3]" />
          <p className="mt-2 text-xs text-ivory/50">Illustrative image</p>
        </div>
        <div className="relative">
          <Coriander className="pointer-events-none absolute -right-4 -top-12 h-40 w-28 text-saffron/40" />
          <SectionHead light eyebrow="Our Story" title={story.headline} />
          {story.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1}><p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/80">{p}</p></Reveal>
          ))}
          <Divider className="mt-10 justify-start text-saffron" />
        </div>
      </div>
    </section>
  );
}

const photos = [
  { src: hero, alt: "Chicken biryani in a copper handi", w: 1280, h: 1536 },
  { src: tandoori, alt: "Tandoori chicken and chilli chicken", w: 1024, h: 1024 },
  { src: family, alt: "Family dining table with shared dishes", w: 1280, h: 960 },
  { src: mutton, alt: "Mutton biryani with raita and salan", w: 1024, h: 1280 },
];

export function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + photos.length) % photos.length)), []);
  useEffect(() => {
    if (idx === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setIdx(null); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [idx, go]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
      <SectionHead eyebrow="Gallery" title="A feast for the eyes" sub="Illustrative images shown until the restaurant's own photographs are added." />
      <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {photos.map((p, i) => (
          <Reveal key={p.alt} delay={i * 0.06} className="mb-5 break-inside-avoid">
            <button onClick={() => setIdx(i)} className="group block w-full overflow-hidden" aria-label={`Open image: ${p.alt}`}>
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-105" />
            </button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>
        {idx !== null && (
          <motion.div role="dialog" aria-modal="true" aria-label={photos[idx]!.alt} className="fixed inset-0 z-50 flex items-center justify-center bg-evergreen/95 p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIdx(null)}
            onPanEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) go(info.offset.x < 0 ? 1 : -1); }}>
            <motion.img key={idx} src={photos[idx]!.src} alt={photos[idx]!.alt} className="max-h-[85vh] max-w-full object-contain"
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} onClick={(e) => e.stopPropagation()} />
            <button autoFocus aria-label="Close" onClick={() => setIdx(null)} className="absolute right-4 top-4 grid h-11 w-11 place-items-center text-ivory"><X /></button>
            <button aria-label="Previous image" onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-2 grid h-12 w-12 place-items-center text-ivory"><ChevronLeft /></button>
            <button aria-label="Next image" onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-2 grid h-12 w-12 place-items-center text-ivory"><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function ReviewsSection() {
  const full = Math.floor(restaurant.rating);
  return (
    <section className="bg-parchment">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1fr_1.2fr] lg:py-28">
        <Reveal>
          <p className="eyebrow text-copper">Guest ratings</p>
          <p className="mt-4 font-display text-[clamp(5rem,14vw,9rem)] leading-none text-forest">{restaurant.rating}<span className="text-4xl text-muted-foreground">/5</span></p>
          <div className="mt-3 flex gap-1" aria-label={`${restaurant.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`h-5 w-5 ${i < full ? "fill-saffron text-saffron" : "text-saffron"}`} />)}
          </div>
          <p className="mt-3 text-muted-foreground">from {restaurant.reviewCount.toLocaleString("en-IN")} reviews on Google</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-display-md text-forest">Thousands of guests have shared their table with us — and their thoughts.</h2>
          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">Read honest, unfiltered reviews from real guests on Google. We read them too, and they help us do better.</p>
          <a href={mapsSearchUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 bg-forest px-7 py-4 font-semibold text-ivory hover:bg-evergreen transition-colors">
            Read Google Reviews <ExternalLink className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function LocationSection() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="Visit us" title="Find your seat at the table" />
          <Reveal delay={0.1}>
            <address className="mt-8 not-italic leading-relaxed">
              <p className="font-display text-2xl text-forest">{restaurant.nameEn}</p>
              <p lang="te" className="text-sm text-muted-foreground">{restaurant.nameTe}</p>
              <p className="mt-4 max-w-md">{restaurant.address}</p>
              <p className="mt-1 text-sm text-muted-foreground">Plus Code: {restaurant.plusCode}</p>
              <p className="mt-4"><a href={restaurant.phoneHref} className="font-semibold text-forest link-underline">{restaurant.phoneDisplay}</a></p>
            </address>
            <dl className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
              <div><dt className="eyebrow text-copper">Hours</dt><dd className="mt-2 text-sm leading-relaxed">
                {restaurant.hours ? restaurant.hours.map((h) => <div key={h.day}>{h.day}: {h.time}</div>) : restaurant.hoursNote}
              </dd></div>
              <div><dt className="eyebrow text-copper">Service</dt><dd className="mt-2 text-sm">{restaurant.services.join(" · ")}</dd></div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={directionsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center bg-forest px-6 py-4 font-semibold text-ivory hover:bg-evergreen transition-colors">{t("directions")}</a>
              <a href={restaurant.phoneHref} className="inline-flex items-center gap-2 border border-forest px-6 py-4 font-semibold text-forest hover:bg-forest hover:text-ivory transition-colors"><Phone className="h-4 w-4" />{t("call")}</a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="relative min-h-[360px] overflow-hidden border border-border bg-parchment">
          <a href={mapsSearchUrl} target="_blank" rel="noreferrer" className="absolute inset-0 grid place-items-center text-forest underline">Open in Google Maps</a>
          <iframe title="Map showing Parivaar Restaurant Radhika" src={mapEmbedUrl} loading="lazy" className="relative h-full min-h-[360px] w-full border-0 grayscale-[30%]" referrerPolicy="no-referrer-when-downgrade" />
        </Reveal>
      </div>
    </section>
  );
}

export function OrderBand() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden bg-evergreen text-ivory">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center md:px-8">
        <div className="flex items-center gap-5">
          <HandiMark className="h-14 w-14 shrink-0 text-saffron" />
          <div>
            <h2 className="text-display-md">Biryani tonight?</h2>
            <p className="mt-1 text-ivory/70">{restaurant.ordering.url ? "Order online for delivery or pickup." : "Call us to order for takeaway or delivery."}</p>
          </div>
        </div>
        <a href={orderHref} className="inline-flex items-center bg-saffron px-8 py-4 font-semibold text-evergreen hover:bg-ivory transition-colors">{t("order")}</a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-evergreen text-ivory/80">
      <TextileBorder className="text-saffron/30" />
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 text-sm md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-2xl text-ivory">{restaurant.nameEn}</p>
          <p lang="te" className="mt-1">{restaurant.nameTe}</p>
        </div>
        <p className="leading-relaxed">{restaurant.address}</p>
        <div className="md:text-right">
          <a href={restaurant.phoneHref} className="text-ivory link-underline">{restaurant.phoneDisplay}</a>
          <p className="mt-3 text-xs text-ivory/50">Food images are illustrative. © {new Date().getFullYear()} {restaurant.nameEn}</p>
        </div>
      </div>
    </footer>
  );
}
