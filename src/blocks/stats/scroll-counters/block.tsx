import { useEffect, useRef } from "react";
import { animate, motion, MotionConfig, useInView, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "By the numbers",
  headline: "Small team. Serious results.",
  stat1: "120|M+|Messages delivered every month|+38% this year",
  stat2: "99.98|%|Uptime over the last twelve months|Industry leading",
  stat3: "4.9|/5|Average rating from 3,000+ reviews|Top rated",
  stat4: "42|ms|Median response time worldwide|2× faster",
  trigger: "inview",
  background: "#0B0B12",
  text: "#F4F4F8",
  accent: "#6E62FF",
  accent2: "#00E0B8",
  durationSeconds: 2,
};
// @options-end

type Opts = typeof defaults;
type Stat = { value: number; decimals: number; suffix: string; label: string; badge: string };

const parse = (s: string): Stat => {
  const [v = "0", suffix = "", label = "", badge = ""] = s.split("|").map((x) => x.trim());
  return { value: Number(v) || 0, decimals: (v.split(".")[1] ?? "").length, suffix, label, badge };
};

export default function ScrollCounters(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const stats = [o.stat1, o.stat2, o.stat3, o.stat4].filter(Boolean).map(parse);

  // Two drivers, one 0→1 progress: either a timed count-up on first view, or the scroll position itself.
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const timed = useMotionValue(reduce ? 1 : 0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 55%"] });
  const scrubbed = useTransform(scrollYProgress, [0, 1], [0, 1], { clamp: true });
  const progress = o.trigger === "scroll" && !reduce ? scrubbed : timed;

  useEffect(() => {
    if (!inView || reduce || o.trigger === "scroll") return;
    timed.set(0);
    const c = animate(timed, 1, { duration: o.durationSeconds, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [inView, reduce, o.trigger, o.durationSeconds, timed]);

  return (
    <MotionConfig reducedMotion="user">
      <section ref={ref} className="@container relative overflow-hidden" style={{ background: o.background, color: o.text }}>
        <div aria-hidden className="pointer-events-none absolute -top-1/3 start-1/2 h-[120%] w-[80%] -translate-x-1/2 rtl:translate-x-1/2" style={{ background: `radial-gradient(closest-side, ${o.accent}26, transparent)` }} />
        <div className="relative mx-auto max-w-6xl px-6 py-20 @3xl:px-10 @3xl:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: o.accent2 }}>
            {o.eyebrow}
          </p>
          <h2 className="mt-4 max-w-xl text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-5xl">{o.headline}</h2>

          <dl className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-3xl @md:grid-cols-2 @4xl:grid-cols-4" style={{ background: `${o.text}14` }}>
            {stats.map((s, i) => (
              <StatCell key={i} s={s} i={i} progress={progress} o={o} />
            ))}
          </dl>
        </div>
      </section>
    </MotionConfig>
  );
}

function StatCell({ s, i, progress, o }: { s: Stat; i: number; progress: MotionValue<number>; o: Opts }) {
  // Later cells lag slightly behind, so the row settles like a wave.
  const local = useTransform(progress, [i * 0.08, Math.min(1, 0.68 + i * 0.08)], [0, 1], { clamp: true });
  const text = useTransform(local, (p) => (s.value * p).toLocaleString("en-US", { minimumFractionDigits: s.decimals, maximumFractionDigits: s.decimals }));
  const bar = useTransform(local, (p) => p);
  const badgeOpacity = useTransform(local, [0.85, 1], [0, 1]);
  const badgeY = useTransform(local, [0.85, 1], [8, 0]);

  return (
    <div className="relative flex flex-col p-7 @3xl:p-8" style={{ background: o.background }}>
      <dt className="order-2 mt-3 text-sm leading-relaxed" style={{ color: `${o.text}99` }}>
        {s.label}
      </dt>
      <dd className="order-1 flex items-baseline gap-1 text-5xl font-semibold tracking-[-0.04em] @md:text-6xl" style={{ fontVariantNumeric: "tabular-nums" }}>
        <span className="sr-only">
          {s.value}
          {s.suffix}
        </span>
        <motion.span aria-hidden style={{ backgroundImage: `linear-gradient(120deg, ${o.text}, ${i % 2 ? o.accent2 : o.accent})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
          {text}
        </motion.span>
        <span aria-hidden className="text-2xl font-medium @md:text-3xl" style={{ color: i % 2 ? o.accent2 : o.accent }}>
          {s.suffix}
        </span>
      </dd>
      <div aria-hidden className="order-3 mt-6 h-1 overflow-hidden rounded-full" style={{ background: `${o.text}12` }}>
        <motion.div className="h-full origin-left rounded-full rtl:origin-right" style={{ scaleX: bar, background: `linear-gradient(90deg, ${o.accent}, ${o.accent2})` }} />
      </div>
      {s.badge && (
        <motion.span className="order-4 mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium" style={{ opacity: badgeOpacity, y: badgeY, background: `${o.accent2}1A`, color: o.accent2 }}>
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
            <path d="M5 1.5L8.5 6h-7z" fill="currentColor" />
          </svg>
          {s.badge}
        </motion.span>
      )}
    </div>
  );
}
