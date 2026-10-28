import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "en" | "te";

const dict = {
  home: { en: "Home", te: "హోమ్" },
  menu: { en: "Menu", te: "మెనూ" },
  story: { en: "Our Story", te: "మా కథ" },
  gallery: { en: "Gallery", te: "గ్యాలరీ" },
  reviews: { en: "Reviews", te: "సమీక్షలు" },
  contact: { en: "Contact", te: "సంప్రదించండి" },
  order: { en: "Order Food", te: "ఆర్డర్ చేయండి" },
  heroTitle: { en: "Where Every Meal Brings Us Together.", te: "ప్రతి భోజనం మనల్ని ఒక్కటి చేసే చోటు." },
  heroSub: {
    en: "Discover the warmth of Indian hospitality and the timeless pleasure of sharing a memorable meal.",
    te: "భారతీయ ఆతిథ్యపు వెచ్చదనాన్ని, కలిసి భోజనం చేసే ఆనందాన్ని అనుభవించండి.",
  },
  exploreMenu: { en: "Explore the Menu", te: "మెనూ చూడండి" },
  directions: { en: "Get Directions", te: "దారి చూపించు" },
  call: { en: "Call Restaurant", te: "కాల్ చేయండి" },
} as const;

type Key = keyof typeof dict;
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>({
  lang: "en", setLang: () => {}, t: (k) => dict[k].en,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  return <Ctx.Provider value={{ lang, setLang, t: (k) => dict[k][lang] }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
