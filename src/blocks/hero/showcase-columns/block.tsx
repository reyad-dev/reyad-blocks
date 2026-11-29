import { useRef, type CSSProperties } from "react";
import { motion, MotionConfig, useAnimationFrame, useMotionValue, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "The Reyad Guide",
  headline: "Make a weekend of exploring Reyad",
  underline: "exploring Reyad",
  subheadline: "Make a shortlist of places to go, things to see, and stops to share with friends.",
  ctaPrimary: "Plan a weekend",
  ctaSecondary: "Browse places",
  proof: "Walking routes, culture, and food",
  cardTitles: "Al Masmak, Souq Al Zal, Diriyah, National Museum, Wadi Hanifah, Saudi Coffee, Kingdom Centre, Najdi Dining, Reyad at Night",
  cardTags: "Heritage, Markets, Architecture, Culture, Outdoors, Coffee, Skyline, Dining, Evening",
  background: "#F4F1EC",
  text: "#141414",
  color1: "#FF6B4A",
  color2: "#6C5CE7",
  color3: "#00B894",
  color4: "#FDCB6E",
  speed: 36,
};
// @options-end

type Opts = typeof defaults;
type Card = { title: string; tag: string; i: number };

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ShowcaseColumns(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const titles = o.cardTitles.split(",").map((s) => s.trim()).filter(Boolean);
  const tags = o.cardTags.split(",").map((s) => s.trim()).filter(Boolean);
  const cards: Card[] = (titles.length ? titles : ["Project"]).map((title, i) => ({ title, tag: tags[i % Math.max(1, tags.length)] ?? "", i }));
  const cols = [0, 1, 2].map((c) => cards.filter((_, i) => i % 3 === c)).map((col) => (col.length ? col : cards));

  const at = o.underline ? o.headline.indexOf(o.underline) : -1;
  const parts = at < 0 ? [o.headline, "", ""] : [o.headline.slice(0, at), o.underline, o.headline.slice(at + o.underline.length)];
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container relative isolate overflow-hidden" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pt-16 @3xl:min-h-[700px] @3xl:grid-cols-[1fr_1.05fr] @3xl:gap-12 @3xl:px-10 @3xl:py-0">
          <div className="relative z-10 @3xl:py-20">
            <motion.p {...rise(0)} className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: `${o.text}99` }}>
              {o.eyebrow}
            </motion.p>
            <motion.h1 {...rise(0.08)} className="mt-5 text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.04em] @xl:text-6xl @5xl:text-7xl">
              {parts[0]}
              {parts[1] && (
                <span className="relative inline-block whitespace-nowrap">
                  {parts[1]}
                  <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="absolute -bottom-[0.12em] left-0 h-[0.28em] w-full overflow-visible">
                    <motion.path
                      d="M4 16 C 60 6, 120 4, 180 10 S 270 20, 296 8"
                      fill="none"
                      stroke={o.color1}
                      strokeWidth="7"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, delay: 0.7, ease: [0.65, 0, 0.35, 1] }}
                    />
                  </svg>
                </span>
              )}
              {parts[2]}
            </motion.h1>
            <motion.p {...rise(0.16)} className="mt-6 max-w-md text-base leading-relaxed @3xl:text-lg" style={{ color: `${o.text}B3` }}>
              {o.subheadline}
            </motion.p>
            <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#" className="group inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold outline-none transition-transform active:scale-95 focus-visible:ring-4" style={{ background: o.text, color: o.background }}>
                {o.ctaPrimary}
                <span className="grid size-6 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 rtl:group-hover:-rotate-45" style={{ background: o.color1 }}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden className="rtl:-scale-x-100">
                    <path d="M3.5 8.5l5-5m0 0H4.5m4 0v4" stroke={o.text} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
              <a href="#" className="inline-flex h-12 items-center rounded-full px-5 text-sm font-semibold underline decoration-2 underline-offset-[6px] outline-none transition-[text-underline-offset] hover:underline-offset-[9px] focus-visible:ring-4" style={{ textDecorationColor: o.color1 }}>
                {o.ctaSecondary}
              </a>
            </motion.div>
            <motion.div {...rise(0.32)} className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2.5 rtl:space-x-reverse" aria-hidden>
                {[o.color1, o.color2, o.color3, o.color4].map((c, i) => (
                  <span key={i} className="size-9 rounded-full border-2" style={{ borderColor: o.background, background: `radial-gradient(circle at 35% 30%, #ffffffaa, ${c} 55%)` }} />
                ))}
              </div>
              <div>
                <div className="flex gap-0.5" aria-hidden>
                  {Array.from({ length: 5 }, (_, i) => (
                    <motion.svg key={i} width="14" height="14" viewBox="0 0 14 14" initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 400, damping: 14, delay: 0.9 + i * 0.07 }}>
                      <path d="M7 1l1.8 3.7 4 .6-2.9 2.8.7 4L7 10.2 3.4 12.1l.7-4L1.2 5.3l4-.6z" fill={o.color4} />
                    </motion.svg>
                  ))}
                </div>
                <p className="mt-1 text-sm font-medium" style={{ color: `${o.text}B3` }}>
                  {o.proof}
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative grid h-[460px] grid-cols-2 gap-3 @2xl:grid-cols-3 @3xl:h-[700px] @3xl:gap-4"
            style={{ WebkitMaskImage: "linear-gradient(180deg, transparent, #000 14%, #000 86%, transparent)", maskImage: "linear-gradient(180deg, transparent, #000 14%, #000 86%, transparent)" }}
          >
            {cols.map((col, c) => (
              <Column key={c} cards={col} reverse={c % 2 === 1} speed={o.speed * (1 + c * 0.18)} o={o} className={c === 2 ? "hidden @2xl:block" : ""} />
            ))}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

function Column({ cards, reverse, speed, o, className }: { cards: Card[]; reverse: boolean; speed: number; o: Opts; className: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  const rate = useRef(1);
  const target = useRef(1);

  // Continuous loop on a motion value, so hover can ease the speed instead of restarting a tween.
  useAnimationFrame((_, delta) => {
    const half = (ref.current?.scrollHeight ?? 0) / 2;
    if (!half || reduce) return;
    rate.current += (target.current - rate.current) * 0.06;
    let v = y.get() + (reverse ? 1 : -1) * speed * rate.current * (Math.min(delta, 50) / 1000);
    if (v <= -half) v += half;
    if (v > 0) v -= half;
    y.set(v);
  });

  return (
    <div className={`relative overflow-hidden ${className}`} onPointerEnter={() => (target.current = 0.15)} onPointerLeave={() => (target.current = 1)}>
      <motion.div ref={ref} style={{ y }} className="flex flex-col gap-3 @3xl:gap-4">
        {[...cards, ...cards].map((card, k) => (
          <WorkCard key={k} card={card} o={o} />
        ))}
      </motion.div>
    </div>
  );
}

function WorkCard({ card, o }: { card: Card; o: Opts }) {
  const palette = [o.color1, o.color2, o.color3, o.color4];
  const a = palette[card.i % 4];
  const b = palette[(card.i + 1) % 4];
  const c = palette[(card.i + 2) % 4];
  const ratios = ["4 / 5", "1 / 1", "3 / 4"];
  const arts: CSSProperties[] = [
    { background: `radial-gradient(60% 50% at 30% 30%, ${b}, transparent 70%), radial-gradient(50% 60% at 80% 80%, ${c}, transparent 70%), ${a}` },
    { background: `repeating-linear-gradient(-45deg, ${a} 0 14px, ${b} 14px 28px)` },
    { background: `conic-gradient(from 200deg at 60% 60%, ${a}, ${b}, ${c}, ${a})` },
    { background: `radial-gradient(circle at 50% 110%, ${a} 0 30%, transparent 31%), radial-gradient(circle at 50% 110%, ${b} 0 50%, transparent 51%), ${c}` },
    { background: `linear-gradient(160deg, ${a}, ${b})` },
    { background: `radial-gradient(${o.text}26 1.5px, transparent 2px) 0 0 / 14px 14px, linear-gradient(200deg, ${c}, ${a})` },
  ];

  return (
    <motion.div
      whileHover={{ y: -6, rotate: card.i % 2 ? 1.2 : -1.2, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative overflow-hidden rounded-3xl p-2.5"
      style={{ background: "#ffffff", boxShadow: "0 18px 40px -24px rgba(0,0,0,.35)" }}
    >
      <div className="relative overflow-hidden rounded-[18px]" style={{ aspectRatio: ratios[card.i % 3], ...arts[card.i % arts.length] }}>
        {card.i % 6 === 4 && (
          <span className="absolute inset-0 grid place-items-center text-6xl font-black tracking-tighter" style={{ color: "#ffffffE6" }}>
            {card.title.charAt(0)}
          </span>
        )}
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, #ffffff38, transparent 40%)" }} />
        {card.tag && (
          <span className="absolute start-2 top-2 rounded-full px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-md" style={{ background: "#ffffffD9", color: o.text }}>
            {card.tag}
          </span>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 px-1.5 pb-1 pt-3">
        <span className="truncate text-sm font-semibold" style={{ color: o.text }}>
          {card.title}
        </span>
        <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden className="shrink-0 rtl:-scale-x-100">
          <path d="M3.5 8.5l5-5m0 0H4.5m4 0v4" stroke={o.text} strokeOpacity=".45" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </motion.div>
  );
}
