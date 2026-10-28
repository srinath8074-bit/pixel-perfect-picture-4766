import { motion } from "framer-motion";

const draw = (delay = 0) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { duration: 1.6, delay, ease: "easeInOut" as const },
});

export function HandiMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M8 22h32M10 22c0 10 6 17 14 17s14-7 14-17" strokeLinecap="round" />
      <path d="M14 22c1-4 5-6 10-6s9 2 10 6M22 16v-2h4v2" strokeLinecap="round" />
      <path d="M20 10c-1-2 1-3 0-5M28 10c-1-2 1-3 0-5" strokeLinecap="round" className="animate-steam" />
      <path d="M17 39l-2 3h18l-2-3" strokeLinecap="round" />
    </svg>
  );
}

export function Steam({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 60" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      {[18, 40, 62].map((x, i) => (
        <path key={x} d={`M${x} 56c-6-8 6-14 0-22s6-14 0-22`} strokeLinecap="round" className="animate-steam" style={{ animationDelay: `${i * 1.2}s` }} />
      ))}
    </svg>
  );
}

export function StarAnise({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.path key={i} d="M32 32 C28 22 30 10 32 6 C34 10 36 22 32 32" transform={`rotate(${i * 45} 32 32)`} {...draw(delay + i * 0.05)} />
      ))}
      <circle cx="32" cy="32" r="2.5" />
    </svg>
  );
}

export function Cardamom({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 40 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <motion.path d="M20 4c10 10 12 36 0 52C8 40 10 14 20 4z" {...draw(delay)} />
      <motion.path d="M20 8v46M14 20c3 2 9 2 12 0M13 32c4 2 10 2 14 0M15 44c3 2 7 2 10 0" {...draw(delay + 0.3)} />
      <path d="M20 56v5" strokeLinecap="round" />
    </svg>
  );
}

export function BayLeaf({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 120 50" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <motion.path d="M4 25C30 2 80 2 116 25 80 48 30 48 4 25z" {...draw(delay)} />
      <motion.path d="M4 25h112M30 25l10-10M30 25l10 10M55 25l12-12M55 25l12 12M80 25l10-9M80 25l10 9" {...draw(delay + 0.4)} />
    </svg>
  );
}

export function Coriander({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 160" className={className} fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
      <path d="M60 158C58 120 62 80 56 40" strokeLinecap="round" />
      <path d="M58 110c-14-4-26 2-32-6 8-8 22-6 32 6zM59 80c14-6 28 0 34-8-8-8-24-4-34 8zM57 55c-12-6-22-2-28-10 8-6 20-4 28 10zM56 40c4-14 14-20 12-30-10 2-14 16-12 30z" />
    </svg>
  );
}

export function TextileBorder({ className = "" }: { className?: string }) {
  return (
    <svg className={className} height="14" width="100%" aria-hidden="true">
      <defs>
        <pattern id="tb" width="28" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 7h6l4-5 4 5-4 5-4-5M14 7h14" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="21" cy="7" r="1.2" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="14" fill="url(#tb)" />
    </svg>
  );
}

export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-current opacity-40" />
      <HandiMark className="h-7 w-7" />
      <span className="h-px w-16 bg-current opacity-40" />
    </div>
  );
}

export function Stamp({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <defs><path id="circ" d="M80 80m-60 0a60 60 0 1 1 120 0a60 60 0 1 1-120 0" /></defs>
      <g className="animate-spin-slow" style={{ transformOrigin: "80px 80px" }}>
        <text fontSize="12.5" letterSpacing="4" fill="currentColor" fontFamily="Manrope, sans-serif" fontWeight="600">
          <textPath href="#circ">PARIVAAR · THE MODERN INDIAN TABLE · </textPath>
        </text>
      </g>
      <circle cx="80" cy="80" r="44" fill="none" stroke="currentColor" strokeWidth="0.8" />
      <g transform="translate(56 56)" stroke="currentColor" fill="none" strokeWidth="1.5">
        <path d="M8 22h32M10 22c0 10 6 17 14 17s14-7 14-17M14 22c1-4 5-6 10-6s9 2 10 6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function FamilyTable({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <ellipse cx="100" cy="60" rx="80" ry="22" />
      <ellipse cx="100" cy="58" rx="18" ry="6" />
      <path d="M86 56c2-8 26-8 28 0" />
      {[40, 70, 130, 160].map((x) => <ellipse key={x} cx={x} cy={x < 100 ? 62 : 62} rx="9" ry="3.5" />)}
      {[30, 80, 120, 170].map((x) => <circle key={x} cx={x} cy="22" r="7" />)}
      <path d="M95 46c-1-4 1-6 0-10M105 46c-1-4 1-6 0-10" className="animate-steam" />
    </svg>
  );
}
