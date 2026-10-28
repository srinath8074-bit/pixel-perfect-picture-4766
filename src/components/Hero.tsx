import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin, Star } from "lucide-react";
import heroImg from "@/assets/hero-biryani.jpg";
import { restaurant, directionsUrl } from "@/data/restaurant";
import { useLang } from "@/lib/i18n";
import { BayLeaf, Cardamom, StarAnise, Stamp, Steam } from "./Illustrations";

const ease = [0.22, 1, 0.36, 1] as const;
const up = (d: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease } });

export function Hero() {
  const { t, lang } = useLang();
  return (
    <section className="relative overflow-hidden paper-grain pt-24 md:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
        <div className="relative z-10">
          <motion.p {...up(0.1)} className="eyebrow text-copper">Biryani · {restaurant.addressShort}</motion.p>
          <motion.h1 {...up(0.2)} lang={lang} className={`mt-6 text-forest ${lang === "te" ? "font-te text-display-lg font-semibold" : "text-display-xl"}`}>
            {t("heroTitle")}
          </motion.h1>
          <motion.p {...up(0.35)} className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">{restaurant.nameEn}</span> — {t("heroSub")}
          </motion.p>
          <motion.div {...up(0.5)} className="mt-9 flex flex-wrap gap-3">
            <Link to="/menu" className="inline-flex h-13 items-center bg-forest px-7 py-4 font-semibold text-ivory hover:bg-evergreen transition-colors">{t("exploreMenu")}</Link>
            <a href={directionsUrl} target="_blank" rel="noreferrer" className="inline-flex h-13 items-center border border-forest px-7 py-4 font-semibold text-forest hover:bg-forest hover:text-ivory transition-colors">{t("directions")}</a>
          </motion.div>
          <motion.dl {...up(0.7)} className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm">
            <div className="flex items-center gap-2"><Star className="h-4 w-4 fill-saffron text-saffron" /><dt className="sr-only">Rating</dt><dd><b>{restaurant.rating}</b>/5 · {restaurant.reviewCount.toLocaleString("en-IN")} Google reviews</dd></div>
            <div><dt className="sr-only">Price</dt><dd className="text-muted-foreground">{restaurant.priceRange}</dd></div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-copper" /><dd className="text-muted-foreground">Secunderabad</dd></div>
          </motion.dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease }}
            className="relative aspect-[5/6] overflow-hidden rounded-t-full shadow-soft">
            <img src={heroImg} alt="Chicken biryani served in a copper handi with raita and mint" width={1280} height={1536} className="h-full w-full object-cover" fetchPriority="high" />
          </motion.div>
          <Steam className="pointer-events-none absolute left-1/2 top-[6%] h-20 w-24 -translate-x-1/2 text-ivory/80" />
          <StarAnise className="pointer-events-none absolute -left-6 top-1/3 h-16 w-16 text-copper" delay={0.8} />
          <Cardamom className="pointer-events-none absolute -right-3 top-10 h-16 w-10 text-forest" delay={1} />
          <BayLeaf className="pointer-events-none absolute -bottom-4 left-6 h-10 w-28 text-forest" delay={1.2} />
          <Stamp className="pointer-events-none absolute -bottom-8 -right-4 h-32 w-32 text-copper md:h-36 md:w-36" />
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-ivory/85 px-2 py-0.5 text-[0.65rem] text-muted-foreground">Illustrative image</p>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground lg:flex" aria-hidden="true">
        <span className="eyebrow">Scroll</span>
        <motion.span className="h-8 w-px bg-current" animate={{ scaleY: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2 }} style={{ originY: 0 }} />
      </div>
    </section>
  );
}
