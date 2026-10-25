import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, MotionConfig, useInView, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "How it works",
  headline: "From first call to launch day in four clear steps.",
  title1: "Discover",
  text1: "We listen first: goals, audience and constraints, turned into a sharp brief everyone agrees on.",
  title2: "Design",
  text2: "Directions, prototypes and real content, reviewed with you every week until it clicks.",
  title3: "Build",
  text3: "Production-grade code, tested on every device, with your team in the loop the whole way.",
  title4: "Launch",
  text4: "A calm launch, measured results and a plan for what comes next.",
  background: "#101110",
  text: "#F2F2EE",
  accent: "#C6F432",
  accent2: "#5B8CFF",
  stepSeconds: 5,
  autoplay: true,
};
// @options-end

type Opts = typeof defaults;
const EASE = [0.22, 1, 0.36, 1] as const;
const N = 72;

/** Every shape is sampled with the same number of points, so their paths morph cleanly. */
function shape(kind: number) {
  const pts: string[] = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    let r = 1;
    if (kind === 1) r = 0.82 + 0.18 * Math.cos(6 * t);
    if (kind === 2) r = 0.86 / Math.max(Math.abs(Math.cos(t - Math.PI / 4)), Math.abs(Math.sin(t - Math.PI / 4)));
    if (kind === 3) {
      const seg = (2 * Math.PI) / 5;
      const a = ((t + Math.PI / 2) % seg) / seg;
      r = 0.5 + 0.5 * Math.abs(1 - 2 * a) ** 1.6;
    }
    pts.push(`${(100 + Math.cos(t) * r * 80).toFixed(2)} ${(100 + Math.sin(t) * r * 80).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
}
const SHAPES = [0, 1, 2, 3].map(shape);

export default function ProcessSteps(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const reduce = useReducedMotion();
  const uid = useId();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const steps = [
    { title: o.title1, text: o.text1 },
    { title: o.title2, text: o.text2 },
    { title: o.title3, text: o.text3 },
    { title: o.title4, text: o.text4 },
  ];
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(o.autoplay);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const playing = auto && inView && !reduce;

  useEffect(() => setAuto(o.autoplay), [o.autoplay]);
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % steps.length), o.stepSeconds * 1000);
    return () => clearTimeout(id);
  }, [active, playing, o.stepSeconds, steps.length]);

  const go = (i: number, focus = false) => {
    setAuto(false);
    setActive(i);
    if (focus) tabs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const next = e.key === (rtl ? "ArrowLeft" : "ArrowRight") ? 1 : e.key === (rtl ? "ArrowRight" : "ArrowLeft") ? -1 : 0;
    if (!next) return;
    e.preventDefault();
    go((active + next + steps.length) % steps.length, true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section ref={ref} className="@container relative overflow-hidden" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto max-w-6xl px-6 py-20 @3xl:px-10 @3xl:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: o.accent }}>
            {o.eyebrow}
          </p>
          <h2 className="mt-4 max-w-2xl text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-5xl">{o.headline}</h2>

          <div className="mt-14 grid grid-cols-1 items-center gap-10 @3xl:grid-cols-[1.1fr_1fr]">
            <div className="min-h-[260px]">
              <div className="flex items-end gap-4">
                <span className="relative block h-[1em] overflow-hidden text-[96px] font-semibold leading-none tracking-[-0.06em] @3xl:text-[140px]" style={{ color: o.accent }} aria-hidden>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={active} className="block" initial={{ y: "100%" }} animate={{ y: "0%" }} exit={{ y: "-100%" }} transition={{ duration: 0.6, ease: EASE }}>
                      {String(active + 1).padStart(2, "0")}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="pb-3 font-mono text-sm" style={{ color: `${o.text}59` }}>
                  / {String(steps.length).padStart(2, "0")}
                </span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={active} id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} initial={{ opacity: 0, y: 16, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(6px)" }} transition={{ duration: 0.45, ease: EASE }}>
                  <h3 className="mt-6 text-3xl font-semibold tracking-tight @3xl:text-4xl">{steps[active].title}</h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed @3xl:text-lg" style={{ color: `${o.text}A6` }}>
                    {steps[active].text}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-[380px]" aria-hidden>
              <motion.div className="absolute inset-0 rounded-full border border-dashed" style={{ borderColor: `${o.text}1A` }} animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 90}deg)` }}>
                    <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-500" style={{ background: i === active ? o.accent : `${o.text}33`, boxShadow: i === active ? `0 0 14px ${o.accent}` : "none" }} />
                  </span>
                ))}
              </motion.div>
              <svg viewBox="0 0 200 200" className="absolute inset-[8%] size-[84%] overflow-visible">
                <defs>
                  <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={o.accent} />
                    <stop offset="100%" stopColor={o.accent2} />
                  </linearGradient>
                </defs>
                <motion.g animate={{ rotate: active * 45 }} transition={{ type: "spring", stiffness: 60, damping: 14 }} style={{ originX: "100px", originY: "100px" }}>
                  <motion.path initial={false} animate={{ d: SHAPES[active] }} transition={{ type: "spring", stiffness: 70, damping: 13 }} fill={`url(#${uid}-g)`} />
                  <motion.path initial={false} animate={{ d: SHAPES[active] }} transition={{ type: "spring", stiffness: 50, damping: 12, delay: 0.06 }} fill="none" stroke={o.text} strokeOpacity="0.25" strokeWidth="0.8" transform="translate(100 100) scale(1.14) translate(-100 -100)" />
                </motion.g>
              </svg>
            </div>
          </div>

          <div role="tablist" aria-label={o.eyebrow} className="mt-14 grid grid-cols-2 gap-x-4 gap-y-6 @2xl:grid-cols-4">
            {steps.map((s, i) => (
              <button
                key={i}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`${uid}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-controls={`${uid}-panel`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={onKey}
                className="group text-start outline-none"
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full" style={{ background: `${o.text}1A` }}>
                  <motion.span
                    key={`${i}-${active}-${playing}`}
                    className="absolute inset-0 origin-left rounded-full rtl:origin-right"
                    style={{ background: o.accent }}
                    initial={{ scaleX: i < active ? 1 : 0 }}
                    animate={{ scaleX: i < active ? 1 : i === active ? 1 : 0 }}
                    transition={{ duration: i === active && playing ? o.stepSeconds : 0.4, ease: i === active && playing ? "linear" : EASE }}
                  />
                </span>
                <span className="mt-3 flex items-center gap-2 text-sm font-semibold transition-colors group-focus-visible:underline" style={{ color: active === i ? o.text : `${o.text}66` }}>
                  <span className="font-mono text-xs" style={{ color: active === i ? o.accent : undefined }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
