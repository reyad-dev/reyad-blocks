import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, MotionConfig, useInView, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "Explore Reyad by neighborhood",
  headline: "Get to know the city, one area at a time",
  stat: "16 areas to explore",
  logos: "Al Olaya, Al Malaz, Al Murabba, Al Batha, Al Sulaymaniyah, Al Sahafah, Al Yasmin, Al Narjis, Al Aqiq, Al Nakheel, Al Wurud, Al Mursalat, Al Rawdah, Al Rabwah, Al Rimal, Al Shifa",
  columns: 4,
  rows: 2,
  pattern: "random",
  background: "#0B0D14",
  cell: "#10131C",
  text: "#EEF0F6",
  accent: "#7CF3C4",
  interval: 2,
};
// @options-end

type Opts = typeof defaults;

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

const GLYPHS = [
  <circle key="g" cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="3" />,
  <path key="g" d="M12 3l9 16H3z" fill="currentColor" />,
  <path key="g" d="M4 4h7v7H4zM13 13h7v7h-7z" fill="currentColor" />,
  <path key="g" d="M12 2a10 10 0 100 20V2z" fill="currentColor" />,
  <path key="g" d="M3 12c3-6 6-6 9 0s6 6 9 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />,
  <path key="g" d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" fill="currentColor" />,
  <rect key="g" x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" strokeWidth="3" transform="rotate(45 12 12)" />,
  <path key="g" d="M5 19V5l7 7 7-7v14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />,
];

const STYLES: CSSProperties[] = [
  { fontWeight: 700, letterSpacing: "-0.04em", fontSize: "1.3rem" },
  { fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", fontSize: "0.85rem" },
  { fontWeight: 800, fontStyle: "italic", letterSpacing: "-0.02em", fontSize: "1.25rem" },
  { fontWeight: 500, letterSpacing: "-0.02em", textTransform: "lowercase", fontSize: "1.35rem" },
];

/** Generated wordmark: a glyph and a type treatment picked from the name, so every brand looks distinct. */
export function Wordmark({ name }: { name: string }) {
  const h = hash(name);
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className="shrink-0">
        {GLYPHS[h % GLYPHS.length]}
      </svg>
      <span style={STYLES[(h >> 3) % STYLES.length]}>{name}</span>
    </span>
  );
}

export default function CyclingLogoWall(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const reduce = useReducedMotion();
  const names = o.logos.split(/[,،]/).map((s) => s.trim()).filter(Boolean);
  const cols = Math.round(o.columns);
  const total = Math.min(cols * Math.round(o.rows), names.length);

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [hovered, setHovered] = useState(false);
  const [slots, setSlots] = useState<number[]>(() => Array.from({ length: total }, (_, i) => i));
  const page = useRef(0);
  const last = useRef(-1);

  // Reset when the grid size or the brand list changes.
  useEffect(() => {
    page.current = 0;
    setSlots(Array.from({ length: total }, (_, i) => i));
  }, [total, names.length]);

  useEffect(() => {
    if (reduce || !inView || hovered || names.length <= total) return;
    const wave = o.pattern === "wave";
    const id = window.setInterval(() => {
      if (wave) {
        page.current = (page.current + total) % names.length;
        setSlots(Array.from({ length: total }, (_, i) => (page.current + i) % names.length));
        return;
      }
      setSlots((s) => {
        const unused = names.map((_, i) => i).filter((i) => !s.includes(i));
        let cell = Math.floor(Math.random() * s.length);
        if (cell === last.current) cell = (cell + 1) % s.length;
        last.current = cell;
        const next = [...s];
        next[cell] = unused[Math.floor(Math.random() * unused.length)];
        return next;
      });
    }, o.interval * 1000 * (wave ? 2 : 1));
    return () => window.clearInterval(id);
  }, [reduce, inView, hovered, names.length, total, o.pattern, o.interval]);

  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);
  const spot = useMotionTemplate`radial-gradient(240px circle at ${mx}px ${my}px, ${o.accent}, transparent 70%)`;

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto max-w-6xl px-6 py-20 @3xl:px-10 @3xl:py-24">
          <div className="flex flex-col items-start justify-between gap-6 @3xl:flex-row @3xl:items-end">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: o.accent }}>
                <motion.span aria-hidden className="size-1.5 rounded-full" style={{ background: o.accent }} animate={{ opacity: [1, 0.25, 1] }} transition={{ duration: 1.6, repeat: Infinity }} />
                {o.eyebrow}
              </p>
              <h2 className="mt-4 max-w-xl text-[2rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-[2.75rem]">{o.headline}</h2>
            </div>
            <p className="font-mono text-sm" style={{ color: `${o.text}8C` }}>
              {o.stat}
            </p>
          </div>

          <ul className="sr-only">
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>

          <div
            ref={ref}
            aria-hidden
            className="group/wall relative mt-12 overflow-hidden rounded-3xl"
            style={{ background: `${o.text}14` }}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set(e.clientX - r.left);
              my.set(e.clientY - r.top);
            }}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => {
              setHovered(false);
              mx.set(-999);
              my.set(-999);
            }}
          >
            {/* The spotlight sits under the cells, so it only shows through the 1px gaps: the grid lines glow. */}
            <motion.div className="pointer-events-none absolute inset-0" style={{ background: spot }} />
            <div className="relative grid grid-cols-2 gap-px p-px @2xl:grid-cols-[repeat(var(--cols),minmax(0,1fr))]" style={{ ["--cols" as string]: cols }}>
              {slots.slice(0, total).map((slot, i) => {
                const name = names[slot] ?? "";
                const delay = o.pattern === "wave" ? ((i % cols) + Math.floor(i / cols)) * 0.07 : 0;
                return (
                  <div key={i} className={`relative h-24 items-center justify-center overflow-hidden transition-opacity duration-300 group-hover/wall:opacity-50 hover:!opacity-100 @3xl:h-32 ${i >= 6 ? "hidden @2xl:flex" : "flex"}`} style={{ background: o.cell }}>
                    <AnimatePresence initial={false}>
                      <motion.div
                        key={name}
                        className="absolute inset-0 grid place-items-center transition-colors duration-300 hover:text-[var(--accent)]"
                        style={{ ["--accent" as string]: o.accent }}
                        initial={{ y: 28, opacity: 0, filter: "blur(8px)" }}
                        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        exit={{ y: -28, opacity: 0, filter: "blur(8px)" }}
                        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Wordmark name={name} />
                        <motion.span className="absolute inset-x-6 bottom-0 h-px origin-center" style={{ background: o.accent }} initial={{ scaleX: 0, opacity: 1 }} animate={{ scaleX: 1, opacity: 0 }} transition={{ duration: 1, delay, ease: "easeOut" }} />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
