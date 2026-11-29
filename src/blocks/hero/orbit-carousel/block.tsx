import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  MotionConfig,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "Reyad in eight stops",
  headline: "See Reyad from every angle",
  highlight: "every angle",
  subheadline: "Spin through ideas for your next day out, from old streets to the skyline.",
  ctaLabel: "Explore the stops",
  cardLabels: "Al Masmak, Souq Al Zal, At-Turaif, National Museum, Wadi Hanifah, Saudi Coffee, Kingdom Centre, Reyad at Night",
  facingLabel: "In view",
  background: "#0A0A12",
  text: "#F4F3FF",
  primary: "#FF6B3D",
  secondary: "#7B61FF",
  tertiary: "#21D4FD",
  spinSeconds: 30,
  tilt: 10,
};
// @options-end

type Opts = typeof defaults;

const CARD_W = 140;
const CARD_H = 196;

export default function OrbitCarousel(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const labels = o.cardLabels.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 12);
  const items = labels.length >= 3 ? labels : ["One", "Two", "Three"];
  const [facing, setFacing] = useState(0);

  const at = o.highlight ? o.headline.indexOf(o.highlight) : -1;
  const parts = at < 0 ? [o.headline] : [o.headline.slice(0, at), o.highlight, o.headline.slice(at + o.highlight.length)];

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container relative isolate overflow-hidden" style={{ background: o.background, color: o.text }}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: `radial-gradient(50% 50% at 75% 45%, ${o.secondary}2E, transparent 70%), radial-gradient(35% 35% at 20% 80%, ${o.primary}1F, transparent 70%)` }}
        />
        <div className="mx-auto grid min-h-[640px] max-w-6xl grid-cols-1 items-center gap-6 px-6 py-16 @3xl:min-h-[680px] @3xl:grid-cols-[1fr_1.15fr] @3xl:gap-4 @3xl:px-10">
          <div className="relative z-10 text-center @3xl:text-start">
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.22em" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs font-semibold uppercase"
              style={{ color: `${o.text}99` }}
            >
              {o.eyebrow}
            </motion.p>
            <h1 className="mt-5 text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.03em] @xl:text-6xl @5xl:text-7xl">
              {parts.map((part, i) => (
                <motion.span
                  key={i}
                  className="inline"
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.18 }}
                  style={
                    i === 1
                      ? { backgroundImage: `linear-gradient(100deg, ${o.primary}, ${o.secondary} 55%, ${o.tertiary})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }
                      : undefined
                  }
                >
                  {part}
                </motion.span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mx-auto mt-6 max-w-md text-base leading-relaxed @3xl:mx-0 @3xl:text-lg"
              style={{ color: `${o.text}A6` }}
            >
              {o.subheadline}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65 }} className="mt-9 flex justify-center @3xl:justify-start">
              <a
                href="#"
                className="group relative inline-flex h-13 items-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm font-semibold outline-none transition-transform active:scale-95 focus-visible:ring-4"
                style={{ background: o.text, color: o.background }}
              >
                <span
                  aria-hidden
                  className="absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100 rtl:origin-right"
                  style={{ background: `linear-gradient(100deg, ${o.primary}, ${o.secondary})` }}
                />
                <span className="relative transition-colors duration-500 group-hover:text-white">{o.ctaLabel}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="relative transition-all duration-500 group-hover:translate-x-1 group-hover:text-white rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
                  <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </motion.div>
          </div>

          <div className="relative">
            <Ring items={items} o={o} onFacing={setFacing} />
            <div className="mt-2 flex items-center justify-center gap-4">
              <p className="flex h-6 items-center gap-2 overflow-hidden font-mono text-xs uppercase tracking-[0.18em]" style={{ color: `${o.text}80` }}>
                {o.facingLabel}
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={facing}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 26 }}
                    style={{ color: o.text }}
                  >
                    {String(facing + 1).padStart(2, "0")} {items[facing]}
                  </motion.span>
                </AnimatePresence>
              </p>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

function Ring({ items, o, onFacing }: { items: string[]; o: Opts; onFacing: (i: number) => void }) {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const rot = useMotionValue(0);
  const n = items.length;
  const step = 360 / n;
  const radius = Math.round((CARD_W / 2 / Math.tan(Math.PI / n)) * 1.4);
  const [scale, setScale] = useState(1);
  const vel = useRef(0);
  const drag = useRef<{ x: number; t: number } | null>(null);
  const hover = useRef(false);
  const nudge = useRef<AnimationPlaybackControls | null>(null);
  const facingRef = useRef(0);

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / (radius * 2 + CARD_W + 24))));
    ro.observe(stageRef.current!);
    return () => ro.disconnect();
  }, [radius]);

  useMotionValueEvent(rot, "change", (v) => {
    const i = (((Math.round(-v / step) % n) + n) % n) as number;
    if (i !== facingRef.current) {
      facingRef.current = i;
      onFacing(i);
    }
  });

  // One loop handles auto-spin and drag inertia: velocity eases back toward the idle speed.
  useAnimationFrame((_, delta) => {
    if (drag.current || nudge.current) return;
    const dt = Math.min(delta, 50);
    const idle = reduce ? 0 : (-360 / (o.spinSeconds * 1000)) * (hover.current ? 0.2 : 1);
    vel.current += (idle - vel.current) * Math.min(1, dt / 700);
    rot.set(rot.get() + vel.current * dt);
  });

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    nudge.current?.stop();
    nudge.current = null;
    drag.current = { x: e.clientX, t: performance.now() };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const now = performance.now();
    const d = ((e.clientX - drag.current.x) * 0.35) / scale;
    rot.set(rot.get() + d);
    vel.current = Math.max(-1.2, Math.min(1.2, d / Math.max(1, now - drag.current.t)));
    drag.current = { x: e.clientX, t: now };
  };
  const onUp = () => {
    drag.current = null;
    if (reduce) vel.current = 0;
  };
  const go = (dir: 1 | -1) => {
    nudge.current?.stop();
    const target = (Math.round(rot.get() / step) - dir) * step;
    nudge.current = animate(rot, target, {
      type: "spring",
      stiffness: 110,
      damping: 20,
      onComplete: () => {
        nudge.current = null;
        vel.current = 0;
      },
    });
  };

  return (
    <div>
      <div
        ref={stageRef}
        aria-hidden
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerEnter={() => (hover.current = true)}
        onPointerLeave={() => (hover.current = false)}
        className="relative cursor-grab touch-pan-y select-none active:cursor-grabbing"
        style={{ perspective: 1100, height: Math.round(460 * Math.max(scale, 0.62)) }}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-[86%] h-24 w-[70%] -translate-x-1/2 rounded-[50%] blur-2xl"
          style={{ background: `radial-gradient(closest-side, ${o.secondary}55, transparent)` }}
        />
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <motion.div className="absolute inset-0" style={{ transformStyle: "preserve-3d", rotateX: -o.tilt, rotateY: rot }}>
            {items.map((label, i) => (
              <Card key={`${label}-${i}`} i={i} label={label} step={step} radius={radius} rot={rot} o={o} />
            ))}
          </motion.div>
        </motion.div>
      </div>
      <div className="relative z-10 mt-1 flex items-center justify-center gap-2">
        {([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => go(dir)}
            aria-label={dir < 0 ? "Previous card" : "Next card"}
            className="grid size-10 place-items-center rounded-full border outline-none transition-colors hover:bg-white/10 focus-visible:ring-4"
            style={{ borderColor: `${o.text}26`, color: o.text }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className={dir < 0 ? "rotate-180 rtl:rotate-0" : "rtl:rotate-180"}>
              <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

function Card({ i, label, step, radius, rot, o }: { i: number; label: string; step: number; radius: number; rot: MotionValue<number>; o: Opts }) {
  // Cards turned away from the viewer dim, so the ring reads as real depth.
  const shade = useTransform(rot, (v) => (1 - Math.cos(((v + i * step) * Math.PI) / 180)) * 0.38);
  const face: CSSProperties = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };

  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{ width: CARD_W, height: CARD_H, marginLeft: -CARD_W / 2, marginTop: -CARD_H / 2, transform: `rotateY(${i * step}deg) translateZ(${radius}px)`, transformStyle: "preserve-3d" }}
    >
      <div className="absolute inset-0 overflow-hidden rounded-2xl border p-2" style={{ ...face, background: "#ffffff0F", borderColor: `${o.text}1F`, boxShadow: `0 30px 60px -30px ${o.secondary}` }}>
        <div className="relative h-[72%] overflow-hidden rounded-xl" style={art(i, o)}>
          {i % 8 === 7 && (
            <span className="absolute inset-0 grid place-items-center text-6xl font-black" style={{ color: o.background }}>
              {label.charAt(0)}
            </span>
          )}
          <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, #ffffff40, transparent 45%)" }} />
        </div>
        <div className="flex items-end justify-between px-1.5 pt-3">
          <span className="text-sm font-semibold" style={{ color: o.text }}>
            {label}
          </span>
          <span className="font-mono text-[10px]" style={{ color: `${o.text}73` }}>
            {String(i + 1).padStart(2, "0")}
          </span>
        </div>
        <motion.div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: shade }} />
      </div>
      <div
        className="absolute inset-0 rounded-2xl border"
        style={{ ...face, transform: "rotateY(180deg)", borderColor: `${o.text}14`, background: `repeating-linear-gradient(45deg, ${o.text}0A 0 6px, transparent 6px 12px), ${o.background}` }}
      />
    </div>
  );
}

function art(i: number, o: Opts): CSSProperties {
  const { primary: a, secondary: b, tertiary: c, background: bg } = o;
  const patterns: CSSProperties[] = [
    { background: `radial-gradient(circle at 32% 30%, ${c}, ${b} 45%, ${bg} 100%)` },
    { background: `repeating-linear-gradient(135deg, ${a} 0 10px, ${bg} 10px 20px)` },
    { background: `radial-gradient(${c} 2px, transparent 2.5px) 0 0 / 14px 14px, linear-gradient(160deg, ${b}, ${bg})` },
    { background: `repeating-radial-gradient(circle at 50% 120%, ${a} 0 6px, ${bg} 6px 14px)` },
    { background: `conic-gradient(from 45deg, ${a}, ${b}, ${c}, ${a})` },
    { background: `repeating-linear-gradient(0deg, ${bg}88 0 2px, transparent 2px 12px), linear-gradient(180deg, ${c}, ${b})` },
    { background: `conic-gradient(${b} 25%, ${bg} 0 50%, ${b} 0 75%, ${bg} 0) 0 0 / 28px 28px` },
    { background: `linear-gradient(140deg, ${a}, ${c})` },
  ];
  return patterns[i % patterns.length];
}
