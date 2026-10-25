import { useRef, useState } from "react";
import { motion, MotionConfig, useAnimationFrame, useMotionValue, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "Wall of love",
  headline: "Loved by the people who use it every day.",
  rating: "4.9",
  ratingText: "average from 2,300+ reviews",
  pauseLabel: "Pause",
  playLabel: "Play",
  quotes: "Maya Chen | Head of Product, Lumen | We replaced three tools with this and *shipped our redesign two weeks early*. The team actually enjoys using it.\nOmar Haddad | Founder, Atlas | Setup took an afternoon. *Support answered in eleven minutes*, on a Sunday.\nSofia Rossi | Design Lead, Prism | It's the rare product that feels designed by people who *care about the details*.\nJames Okafor | CTO, Vertex | *Our deploys went from hourly to minutes.* Nothing else changed.\nLena Fischer | Marketing, Nova | The analytics finally answer the questions we actually ask. *Conversion is up 31%.*\nKenji Sato | Engineer, Orbit | Clean API, honest docs, *zero surprises in production*.\nAmara Diallo | Ops Manager, Halo | Onboarding the whole company took one week. *Nobody needed training.*\nLucas Moreau | Freelancer | I pay for it out of my own pocket. *That's the whole review.*\nPriya Nair | COO, Ember | We *cut our weekly reporting from a day to an hour*, and the numbers are finally trusted.",
  columns: 3,
  background: "#F5F3EE",
  surface: "#FFFFFF",
  text: "#17181C",
  accent: "#FFD84D",
  star: "#FF8A00",
  speed: 26,
};
// @options-end

type Opts = typeof defaults;
export type Review = { name: string; role: string; quote: string };

// Static strings so Tailwind sees every class; the 4th column only appears on very wide containers.
const GRID: Record<number, string> = {
  2: "grid-cols-1 @xl:grid-cols-2",
  3: "grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3",
  4: "grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3 @6xl:grid-cols-4",
};
const SHOW = ["", "hidden @xl:block", "hidden @4xl:block", "hidden @6xl:block"];

const hue = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 17);

/** Parses "Name | Role | Quote" lines. */
export function parseReviews(text: string): Review[] {
  return text
    .split("\n")
    .map((l) => l.split("|").map((s) => s.trim()))
    .filter((p) => p.length >= 3 && p[2])
    .map(([name, role, ...rest]) => ({ name, role, quote: rest.join(" | ") }));
}

/** Review card; `*phrase*` in the quote gets a marker that sweeps in when the card scrolls into view. */
export function ReviewCard({ review, surface, ink, accent, star }: { review: Review; surface: string; ink: string; accent: string; star: string }) {
  const h = hue(review.name);
  const initials = review.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
  return (
    <motion.figure
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="rounded-3xl p-6 transition-opacity duration-300 group-hover/wall:opacity-55 hover:!opacity-100"
      style={{ background: surface, boxShadow: `0 1px 0 ${ink}0D, 0 18px 40px -30px ${ink}55` }}
    >
      <div className="flex gap-0.5" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <motion.svg key={i} width="15" height="15" viewBox="0 0 14 14" initial={{ scale: 0, rotate: -45 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 420, damping: 14, delay: 0.15 + i * 0.06 }}>
            <path d="M7 1l1.8 3.7 4 .6-2.9 2.8.7 4L7 10.2 3.4 12.1l.7-4L1.2 5.3l4-.6z" fill={star} />
          </motion.svg>
        ))}
      </div>
      <blockquote className="mt-4 text-[15px] leading-relaxed" style={{ color: `${ink}D9` }}>
        {review.quote.split("*").map((part, i) =>
          i % 2 ? (
            <motion.mark
              key={i}
              className="rounded-sm px-0.5 font-medium [box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
              style={{ color: ink, backgroundImage: `linear-gradient(${accent}, ${accent})`, backgroundRepeat: "no-repeat", backgroundPosition: "0 85%", backgroundColor: "transparent" }}
              initial={{ backgroundSize: "0% 45%" }}
              whileInView={{ backgroundSize: "100% 45%" }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.65, 0, 0.35, 1] }}
            >
              {part}
            </motion.mark>
          ) : (
            part
          ),
        )}
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: `linear-gradient(135deg, hsl(${h} 70% 62%), hsl(${(h + 50) % 360} 70% 48%))` }}>
          {initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold" style={{ color: ink }}>
            {review.name}
          </span>
          <span className="block truncate text-xs" style={{ color: `${ink}8C` }}>
            {review.role}
          </span>
        </span>
      </figcaption>
    </motion.figure>
  );
}

function Column({ items, reverse, speed, paused, o, className }: { items: Review[]; reverse: boolean; speed: number; paused: boolean; o: Opts; className: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  const rate = useRef(1);
  const hover = useRef(false);

  // One continuous loop per column; hover and pause ease the rate instead of stopping a tween.
  useAnimationFrame((_, delta) => {
    const half = (ref.current?.scrollHeight ?? 0) / 2;
    if (!half || reduce) return;
    const target = paused || hover.current ? 0 : 1;
    rate.current += (target - rate.current) * 0.07;
    let v = y.get() + (reverse ? 1 : -1) * speed * rate.current * (Math.min(delta, 50) / 1000);
    if (v <= -half) v += half;
    if (v > 0) v -= half;
    y.set(v);
  });

  return (
    <div className={`relative ${className}`} onPointerEnter={() => (hover.current = true)} onPointerLeave={() => (hover.current = false)}>
      <motion.div ref={ref} style={{ y }} className="flex flex-col">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1 || undefined} className="flex flex-col gap-4 pb-4">
            {items.map((r, i) => (
              <ReviewCard key={i} review={r} surface={o.surface} ink={o.text} accent={o.accent} star={o.star} />
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function MarqueeTestimonialWall(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const reviews = parseReviews(o.quotes);
  const n = Math.round(o.columns);
  const cols = Array.from({ length: n }, (_, c) => reviews.filter((_, i) => i % n === c)).map((col) => {
    const list = col.length ? col : reviews;
    // Short columns are repeated so each half is taller than the wall.
    return list.length < 3 ? [...list, ...list, ...list] : list;
  });
  const mask = "linear-gradient(180deg, transparent, #000 12%, #000 88%, transparent)";

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container overflow-hidden" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto max-w-6xl px-6 py-20 @3xl:px-10 @3xl:py-24">
          <div className="flex flex-col items-start justify-between gap-6 @3xl:flex-row @3xl:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: `${o.text}8C` }}>
                {o.eyebrow}
              </p>
              <h2 className="mt-4 max-w-xl text-[2rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-5xl">{o.headline}</h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight">{o.rating}</span>
                <span className="max-w-[9rem] text-xs leading-snug" style={{ color: `${o.text}8C` }}>
                  {o.ratingText}
                </span>
              </div>
              {!reduce && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-pressed={paused}
                  className="inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium outline-none transition-colors focus-visible:ring-2"
                  style={{ borderColor: `${o.text}26`, ["--tw-ring-color" as string]: o.star }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                    {paused ? <path d="M3 1.5l7 4.5-7 4.5z" fill="currentColor" /> : <path d="M3 1.5h2v9H3zM7 1.5h2v9H7z" fill="currentColor" />}
                  </svg>
                  {paused ? o.playLabel : o.pauseLabel}
                </button>
              )}
            </div>
          </div>

          <div className={`group/wall mt-12 grid h-[560px] gap-4 overflow-hidden @3xl:h-[680px] ${GRID[n] ?? GRID[3]}`} style={{ WebkitMaskImage: mask, maskImage: mask }}>
            {cols.map((items, c) => (
              <Column key={c} items={items} reverse={c % 2 === 1} speed={o.speed * (1 + c * 0.14)} paused={paused} o={o} className={SHOW[c]} />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
