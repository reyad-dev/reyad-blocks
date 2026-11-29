import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

// @options-start
const defaults = {
  title: "Four ways to explore Reyad",
  intro: "Start with the part of the city you’re most curious about.",
  cardOneTitle: "Old Reyad",
  cardOneText: "Walk between Al Masmak Palace and Souq Al Zal.",
  cardTwoTitle: "Art and culture",
  cardTwoText: "Make time for museums, galleries, and traditional architecture.",
  cardThreeTitle: "Coffee stops",
  cardThreeText: "Pause for Saudi coffee and dates between visits.",
  cardFourTitle: "Skyline views",
  cardFourText: "Take in the city’s towers after sunset.",
  background: "#05060F",
  surface: "#0E1124",
  accent: "#7C6CFF",
  accent2: "#2EE6A8",
  radius: 24,
  tilt: true,
  tiltStrength: 8,
  spotlight: 320,
};
// @options-end

type Opts = typeof defaults;

export default function BentoSpotlight(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  return (
    <MotionConfig reducedMotion="user">
      <section className="@container" style={{ background: o.background }}>
        <div className="mx-auto max-w-6xl px-6 py-20 @3xl:px-10 @3xl:py-28">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white @3xl:text-5xl">{o.title}</h2>
            <p className="mt-4 text-base text-white/60 @3xl:text-lg">{o.intro}</p>
          </div>
          <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-2 @4xl:grid-cols-3">
            <Card o={o} className="@2xl:col-span-2" title={o.cardOneTitle} text={o.cardOneText}>
              <Orbit o={o} />
            </Card>
            <Card o={o} title={o.cardTwoTitle} text={o.cardTwoText}>
              <TypingLines o={o} />
            </Card>
            <Card o={o} title={o.cardThreeTitle} text={o.cardThreeText}>
              <StackCycle o={o} />
            </Card>
            <Card o={o} className="@2xl:col-span-2" title={o.cardFourTitle} text={o.cardFourText}>
              <Equalizer o={o} />
            </Card>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

function Card({ o, title, text, className = "", children }: { o: Opts; title: string; text: string; className?: string; children: ReactNode }) {
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const rx = useSpring(0, { stiffness: 160, damping: 16 });
  const ry = useSpring(0, { stiffness: 160, damping: 16 });

  const border = useMotionTemplate`radial-gradient(${o.spotlight * 0.6}px circle at ${mx}px ${my}px, ${o.accent}, transparent 70%)`;
  const glow = useMotionTemplate`radial-gradient(${o.spotlight}px circle at ${mx}px ${my}px, ${o.accent}22, transparent 70%)`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    if (o.tilt) {
      ry.set((x / r.width - 0.5) * o.tiltStrength);
      rx.set(-(y / r.height - 0.5) * o.tiltStrength);
    }
  };
  const onLeave = () => {
    mx.set(-1000);
    my.set(-1000);
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000, borderRadius: o.radius }}
      className={`relative p-px ${className}`}
    >
      <div className="absolute inset-0 rounded-[inherit] bg-white/[0.08]" />
      <motion.div className="absolute inset-0 rounded-[inherit]" style={{ background: border }} />
      <div className="relative flex h-full min-h-[280px] flex-col overflow-hidden" style={{ background: o.surface, borderRadius: Math.max(o.radius - 1, 0) }}>
        <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glow }} />
        <div className="relative grid flex-1 place-items-center px-6 pt-8">{children}</div>
        <div className="relative p-6">
          <h3 className="text-lg font-medium text-white">{title}</h3>
          <p className="mt-1 text-sm text-white/55">{text}</p>
        </div>
      </div>
    </motion.div>
  );
}

function Orbit({ o }: { o: Opts }) {
  return (
    <div aria-hidden className="relative size-44">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-white/10"
          style={{ inset: `${i * 18}%` }}
          animate={{ rotate: i % 2 ? -360 : 360 }}
          transition={{ duration: 8 + i * 4, repeat: Infinity, ease: "linear" }}
        >
          <span
            className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full"
            style={{ background: i === 1 ? o.accent2 : o.accent, boxShadow: `0 0 16px ${i === 1 ? o.accent2 : o.accent}` }}
          />
        </motion.div>
      ))}
      <motion.div
        className="absolute inset-[42%] rounded-full"
        style={{ background: `radial-gradient(circle, ${o.accent}, transparent 70%)` }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function TypingLines({ o }: { o: Opts }) {
  const widths = ["86%", "64%", "92%", "48%"];
  return (
    <div aria-hidden className="w-full max-w-[220px] space-y-2.5 rounded-xl border border-white/10 bg-black/30 p-4">
      <div className="mb-3 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-white/20" />
        ))}
      </div>
      {widths.map((w, i) => (
        <motion.div
          key={i}
          className="h-2 origin-left rounded-full"
          style={{ width: w, background: i === 0 ? o.accent : "rgba(255,255,255,0.18)" }}
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 4, times: [0, 0.25, 0.85, 1], delay: i * 0.35, repeat: Infinity, repeatDelay: 0.6, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

const STACKS = ["React", "Vue", "Svelte", "Flutter", "SwiftUI", "HTML"];

function StackCycle({ o }: { o: Opts }) {
  const [i, setI] = useState(0);
  const ref = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => {
    ref.current = setInterval(() => setI((n) => (n + 1) % STACKS.length), 1600);
    return () => clearInterval(ref.current);
  }, []);
  return (
    <div aria-hidden className="relative h-14 w-40 overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={STACKS[i]}
          initial={{ y: 40, opacity: 0, rotateX: -80, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, rotateX: 0, filter: "blur(0px)" }}
          exit={{ y: -40, opacity: 0, rotateX: 80, filter: "blur(4px)" }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="absolute inset-0 grid place-items-center rounded-full border text-lg font-medium text-white"
          style={{ borderColor: `${o.accent2}66`, background: `${o.accent2}14` }}
        >
          {STACKS[i]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function Equalizer({ o }: { o: Opts }) {
  const bars = Array.from({ length: 28 }, (_, i) => i);
  return (
    <div aria-hidden className="flex h-28 w-full max-w-md items-end justify-center gap-1 @md:gap-1.5">
      {bars.map((i) => {
        const seed = Math.sin(i * 12.9898) * 43758.5453;
        const r = seed - Math.floor(seed);
        return (
          <motion.span
            key={i}
            className="min-w-0 max-w-2 flex-1 origin-bottom rounded-full"
            style={{ height: "100%", background: `linear-gradient(to top, ${o.accent}, ${o.accent2})` }}
            animate={{ scaleY: [0.15 + r * 0.2, 0.5 + r * 0.5, 0.2, 0.8 * r + 0.2, 0.15 + r * 0.2] }}
            transition={{ duration: 1.6 + r * 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
        );
      })}
    </div>
  );
}
