import { motion, type HTMLMotionProps } from "framer-motion";

export function Reveal({ delay = 0, y = 18, ...props }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  );
}

export function ImageReveal({ src, alt, className = "", width, height, eager }: { src: string; alt: string; className?: string; width: number; height: number; eager?: boolean }) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: "inset(12% 12% 12% 12%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <img src={src} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} className="h-full w-full object-cover" />
    </motion.div>
  );
}

export function SectionHead({ eyebrow, title, sub, light }: { eyebrow: string; title: string; sub?: string; light?: boolean }) {
  return (
    <Reveal className="max-w-2xl">
      <p className={`eyebrow ${light ? "text-saffron" : "text-copper"}`}>{eyebrow}</p>
      <h2 className="text-display-lg mt-4">{title}</h2>
      {sub && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-ivory/75" : "text-muted-foreground"}`}>{sub}</p>}
    </Reveal>
  );
}
