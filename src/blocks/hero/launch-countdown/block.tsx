import { useEffect, useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "Reyad weekend guide",
  headline: "A new Reyad weekend guide is on the way",
  subheadline: "Get notified when the guide to walks, museums, and coffee stops is ready.",
  targetDate: "",
  daysLabel: "Days",
  hoursLabel: "Hours",
  minutesLabel: "Minutes",
  secondsLabel: "Seconds",
  emailPlaceholder: "you@example.com",
  ctaLabel: "Notify me",
  successText: "You’re on the guide’s launch list.",
  background: "#0B0B0F",
  text: "#F7F7F2",
  accent: "#FF5C35",
  flap: "#18181F",
  raysSeconds: 60,
};
// @options-end

type Parts = { days: number; hours: number; minutes: number; seconds: number; done: boolean };

/** Ticks once a second toward `target`. An empty or invalid date counts down a rolling 12-day demo. */
export function useCountdown(target: string): Parts {
  const [end] = useState(() => {
    const t = Date.parse(target);
    return Number.isNaN(t) ? Date.now() + ((12 * 24 + 8) * 3600 + 41 * 60 + 9) * 1000 : t;
  });
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const s = Math.max(0, Math.floor((end - now) / 1000));
  return { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60, done: s === 0 };
}

/** One split-flap character: the old top half falls away, the new bottom half lands. */
export function FlipDigit({ value, flap = defaults.flap, ink = defaults.text }: { value: string; flap?: string; ink?: string }) {
  const [pair, setPair] = useState({ cur: value, prev: value, n: 0 });
  if (pair.cur !== value) setPair({ cur: value, prev: pair.cur, n: pair.n + 1 });

  const half = (v: string, top: boolean) => (
    <span
      className="absolute inset-x-0 h-1/2 overflow-hidden"
      style={{ top: top ? 0 : "50%", background: flap, borderRadius: top ? "0.12em 0.12em 0 0" : "0 0 0.12em 0.12em", backfaceVisibility: "hidden" }}
    >
      <span className="absolute inset-x-0 grid h-[200%] place-items-center" style={{ top: top ? 0 : "-100%", color: ink }}>
        {v}
      </span>
      <span className="absolute inset-0" style={{ background: top ? "linear-gradient(180deg, #ffffff10, transparent)" : "linear-gradient(0deg, #00000040, transparent)" }} />
    </span>
  );

  return (
    <span className="relative inline-block h-[1.32em] w-[0.8em] [perspective:400px]" style={{ fontVariantNumeric: "tabular-nums" }}>
      {half(pair.cur, true)}
      {half(pair.prev, false)}
      {pair.n > 0 && (
        <>
          <motion.span
            key={`top-${pair.n}`}
            className="absolute inset-0 origin-[50%_50%]"
            style={{ transformStyle: "preserve-3d" }}
            initial={{ rotateX: 0 }}
            animate={{ rotateX: -90 }}
            transition={{ duration: 0.28, ease: [0.55, 0, 1, 0.45] }}
          >
            {half(pair.prev, true)}
          </motion.span>
          <motion.span
            key={`bottom-${pair.n}`}
            className="absolute inset-0 origin-[50%_50%]"
            style={{ transformStyle: "preserve-3d" }}
            initial={{ rotateX: 90 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: 0.32, delay: 0.28, ease: [0, 0.55, 0.45, 1.25] }}
          >
            {half(pair.cur, false)}
          </motion.span>
        </>
      )}
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-[0.02em] min-h-px -translate-y-1/2" style={{ background: "#00000080" }} />
    </span>
  );
}

export default function LaunchCountdown(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const t = useCountdown(o.targetDate);
  const inputId = useId();
  const [joined, setJoined] = useState(false);
  const units = [
    { v: t.days, label: o.daysLabel },
    { v: t.hours, label: o.hoursLabel },
    { v: t.minutes, label: o.minutesLabel },
    { v: t.seconds, label: o.secondsLabel },
  ];
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo only: wire your own waitlist request here.
    setJoined(true);
  };
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const } });

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container relative isolate overflow-hidden" style={{ background: o.background, color: o.text }}>
        {/* Slow light rays from above, masked into a soft cone. */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-60%] -z-10 aspect-square w-[180%]"
          style={{
            x: "-50%",
            background: `repeating-conic-gradient(from 0deg, ${o.accent}00 0deg 7deg, ${o.accent}1F 8deg 9deg, ${o.accent}00 10deg 15deg)`,
            WebkitMaskImage: "radial-gradient(closest-side, #000 15%, transparent 70%)",
            maskImage: "radial-gradient(closest-side, #000 15%, transparent 70%)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: o.raysSeconds, repeat: Infinity, ease: "linear" }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-2/3" style={{ background: `radial-gradient(50% 60% at 50% 0%, ${o.accent}33, transparent 70%)` }} />

        <div className="mx-auto flex min-h-[620px] max-w-5xl flex-col items-center justify-center px-6 py-20 text-center @3xl:min-h-[700px]">
          <motion.p {...rise(0)} className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]" style={{ borderColor: `${o.accent}55`, color: o.accent }}>
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full" style={{ background: o.accent }} />
              <span className="relative inline-flex size-1.5 rounded-full" style={{ background: o.accent }} />
            </span>
            {o.eyebrow}
          </motion.p>
          <motion.h1 {...rise(0.1)} className="mt-6 max-w-3xl text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.035em] @xl:text-6xl @4xl:text-7xl">
            {o.headline}
          </motion.h1>
          <motion.p {...rise(0.2)} className="mt-5 max-w-lg text-base leading-relaxed @3xl:text-lg" style={{ color: `${o.text}A6` }}>
            {o.subheadline}
          </motion.p>

          <motion.div {...rise(0.32)} role="timer" aria-live="off" className="mt-12 flex items-start justify-center gap-[1.5cqw] font-semibold" style={{ fontSize: "clamp(34px, 8.4cqw, 96px)" }} dir="ltr">
            {units.map((u, i) => (
              <div key={u.label} className="flex items-start gap-[1.5cqw]">
                <div className="flex flex-col items-center">
                  <span className="flex gap-[0.06em]" aria-label={`${u.v} ${u.label}`}>
                    {String(u.v).padStart(2, "0").split("").map((ch, k) => (
                      <FlipDigit key={k} value={ch} flap={o.flap} ink={o.text} />
                    ))}
                  </span>
                  <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] @md:text-xs" style={{ color: `${o.text}80` }}>
                    {u.label}
                  </span>
                </div>
                {i < units.length - 1 && (
                  <motion.span aria-hidden className="leading-[1.32]" style={{ color: o.accent }} animate={{ opacity: [1, 0.25, 1] }} transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}>
                    :
                  </motion.span>
                )}
              </div>
            ))}
          </motion.div>

          <motion.div {...rise(0.45)} className="mt-12 w-full max-w-md">
            <AnimatePresence mode="wait" initial={false}>
              {joined ? (
                <motion.p
                  key="done"
                  role="status"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="flex items-center justify-center gap-3 rounded-full px-6 py-4 text-sm font-semibold"
                  style={{ background: `${o.accent}1A`, color: o.text }}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                    <circle cx="10" cy="10" r="9" fill={o.accent} />
                    <motion.path d="M6 10.5l2.6 2.6L14 7.5" stroke={o.background} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.15 }} />
                  </svg>
                  {o.successText}
                </motion.p>
              ) : (
                <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, scale: 0.96 }} className="flex items-center gap-2 rounded-full border p-1.5 ps-5 backdrop-blur-md transition-colors focus-within:border-current" style={{ borderColor: `${o.text}26`, background: `${o.text}08` }}>
                  <label htmlFor={inputId} className="sr-only">
                    {o.emailPlaceholder}
                  </label>
                  <input id={inputId} type="email" required placeholder={o.emailPlaceholder} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:opacity-50" style={{ color: o.text }} />
                  <button type="submit" className="group relative h-11 shrink-0 overflow-hidden rounded-full px-5 text-sm font-semibold outline-none transition-transform active:scale-95 focus-visible:ring-4" style={{ background: o.accent, color: o.background }}>
                    <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    <span className="relative">{o.ctaLabel}</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
