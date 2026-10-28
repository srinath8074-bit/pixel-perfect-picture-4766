import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu as MenuIcon, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { HandiMark } from "./Illustrations";
import { restaurant, orderHref } from "@/data/restaurant";
import { useLang } from "@/lib/i18n";

const links = [
  { to: "/", key: "home" },
  { to: "/menu", key: "menu" },
  { to: "/story", key: "story" },
  { to: "/gallery", key: "gallery" },
  { to: "/reviews", key: "reviews" },
  { to: "/contact", key: "contact" },
] as const;

export function Header() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);

  const LangToggle = (
    <button
      onClick={() => setLang(lang === "en" ? "te" : "en")}
      className="text-sm font-semibold hover:text-copper transition-colors"
      aria-label={lang === "en" ? "Switch to Telugu" : "Switch to English"}
    >
      {lang === "en" ? <span lang="te">తెలుగు</span> : "EN"}
    </button>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled ? "bg-ivory/95 backdrop-blur shadow-soft" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <Link to="/" className="flex items-center gap-3 text-forest" aria-label={restaurant.nameEn}>
          <HandiMark className="h-9 w-9 text-copper" />
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold">Parivaar <span className="hidden sm:inline">Radhika</span></span>
            <span lang="te" className="block text-[0.7rem] text-muted-foreground">{restaurant.nameTe}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="link-underline py-1" activeOptions={{ exact: true }}>{t(l.key)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          <div className="hidden sm:block">{LangToggle}</div>
          <a href={restaurant.phoneHref} className="grid h-10 w-10 place-items-center rounded-full border border-forest/20 text-forest hover:bg-forest hover:text-ivory transition-colors" aria-label={`Call ${restaurant.phoneDisplay}`}>
            <Phone className="h-4 w-4" />
          </a>
          <a href={orderHref} className="hidden md:inline-flex h-10 items-center bg-forest px-5 text-sm font-semibold text-ivory hover:bg-evergreen transition-colors">
            {t("order")}
          </a>
          <button className="grid h-10 w-10 place-items-center lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog" aria-modal="true" aria-label="Navigation"
            className="fixed inset-0 z-50 flex flex-col bg-evergreen text-ivory"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="font-display text-xl">Parivaar Radhika</span>
              <button autoFocus aria-label="Close menu" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center"><X className="h-6 w-6" /></button>
            </div>
            <nav aria-label="Mobile" className="flex-1 px-8 pt-8">
              <ul className="space-y-5">
                {links.map((l, i) => (
                  <motion.li key={l.to} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
                    <Link to={l.to} onClick={() => setOpen(false)} className="font-display text-4xl hover:text-saffron">{t(l.key)}</Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center justify-between gap-4 border-t border-ivory/15 p-6">
              {LangToggle}
              <a href={orderHref} className="inline-flex h-12 items-center bg-saffron px-6 font-semibold text-evergreen">{t("order")}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
