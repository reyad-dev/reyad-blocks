import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  MotionConfig,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

// @options-start
const defaults = {
  title: "Reyad Guide",
  tier: "City explorer pass",
  holderLabel: "Pass holder",
  holder: "Noura Salem",
  serial: "RG 0042",
  backText: "A keepsake for your walks, museum visits, and coffee stops around Reyad.",
  flipHint: "Click the card to flip it",
  stage: "#0B0A12",
  base: "#15131F",
  base2: "#2C2150",
  text: "#F7F5FF",
  accent: "#C9A7FF",
  radius: 22,
  tilt: 14,
  foil: 0.65,
};
// @options-end

type HoloProps = {
  front: ReactNode;
  back?: ReactNode;
  /** Accessible name for the flip control. */
  label?: string;
  tilt?: number;
  /** 0–1 strength of the rainbow foil. */
  foil?: number;
  radius?: number;
  base?: string;
  base2?: string;
  className?: string;
};

const FOIL =
  "repeating-linear-gradient(115deg, #ff6ec4 0%, #ffd56e 7%, #7dffb0 14%, #6ed3ff 21%, #b18cff 28%, #ff6ec4 35%)";
const SPARKLE = "radial-gradient(circle, #fff 0.8px, transparent 1.2px) 0 0 / 9px 9px, radial-gradient(circle, #fff 0.6px, transparent 1px) 4px 5px / 13px 13px";

/** Credit-card shaped holographic surface: pointer tilt, foil, glare and a spring flip. */
export function HoloCard({ front, back, label = "Flip card", tilt = 14, foil = 0.65, radius = 22, base = defaults.base, base2 = defaults.base2, className = "" }: HoloProps) {
  const reduce = useReducedMotion();
  const hovering = useRef(false);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 170, damping: 18 });
  const sy = useSpring(py, { stiffness: 170, damping: 18 });
  const [flipped, setFlipped] = useState(false);
  const flip = useSpring(0, { stiffness: 110, damping: 15 });

  useEffect(() => flip.set(flipped ? 180 : 0), [flipped, flip]);

  const rotateX = useTransform(sy, (v) => (0.5 - v) * 2 * tilt);
  const rotateY = useTransform([sx, flip], ([v, f]: number[]) => (v - 0.5) * 2 * tilt + f);
  const gx = useTransform(sx, (v) => v * 100);
  const gy = useTransform(sy, (v) => v * 100);
  const glare = useMotionTemplate`radial-gradient(farthest-corner circle at ${gx}% ${gy}%, rgba(255,255,255,.6) 0%, rgba(255,255,255,.14) 22%, transparent 52%)`;
  const foilPos = useMotionTemplate`${gx}% ${gy}%`;
  // The foil is strongest when the card is tilted far from center, like real holo print.
  const foilOpacity = useTransform([sx, sy], ([x, y]: number[]) => foil * (0.35 + Math.hypot(x - 0.5, y - 0.5) * 1.6));
  const shiftX = useTransform(sx, (v) => (0.5 - v) * 10);
  const shiftY = useTransform(sy, (v) => (0.5 - v) * 10);
  const shadowX = useTransform(sx, (v) => (0.5 - v) * 36);
  const shadowY = useTransform(sy, (v) => 26 + (0.5 - v) * 20);

  // When nobody is touching it, the card sways gently so the foil still catches light.
  useAnimationFrame((t) => {
    if (hovering.current || reduce) return;
    px.set(0.5 + Math.sin(t / 1400) * 0.2);
    py.set(0.5 + Math.cos(t / 1900) * 0.16);
  });

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    hovering.current = true;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    hovering.current = false;
    px.set(0.5);
    py.set(0.5);
  };

  const face: CSSProperties = { borderRadius: radius, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", background: `linear-gradient(135deg, ${base} 10%, ${base2} 60%, ${base} 100%)` };
  const layers = (
    <>
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-color-dodge" style={{ borderRadius: radius, background: FOIL, backgroundSize: "300% 300%", backgroundPosition: foilPos, opacity: foilOpacity }} />
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-overlay" style={{ borderRadius: radius, background: SPARKLE, opacity: foilOpacity }} />
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-overlay" style={{ borderRadius: radius, background: glare }} />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ borderRadius: radius, boxShadow: "inset 0 0 0 1px rgba(255,255,255,.14), inset 0 1px 0 rgba(255,255,255,.25)" }} />
    </>
  );

  return (
    <div className={`relative w-full max-w-[380px] ${className}`} style={{ perspective: 1000 }}>
      <motion.div aria-hidden className="absolute inset-x-[10%] bottom-0 top-[20%] rounded-[40%] bg-black/70 blur-2xl" style={{ x: shadowX, y: shadowY }} />
      <motion.button
        type="button"
        aria-label={label}
        aria-pressed={flipped}
        onClick={() => setFlipped((f) => !f)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        whileTap={{ scale: 0.97 }}
        className="relative block aspect-[1.586] w-full text-start outline-none focus-visible:ring-4 focus-visible:ring-white/40"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", borderRadius: radius }}
      >
        <div className="absolute inset-0 overflow-hidden" style={face}>
          <motion.div className="absolute inset-0" style={{ x: shiftX, y: shiftY }}>
            {front}
          </motion.div>
          {layers}
        </div>
        <div className="absolute inset-0 overflow-hidden" style={{ ...face, transform: "rotateY(180deg)" }}>
          {back}
          {layers}
        </div>
      </motion.button>
    </div>
  );
}

export default function HoloFoilDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const qr = Array.from({ length: 81 }, (_, i) => ((i * 37 + (i % 9) * 11 + Math.floor(i / 9) * 7) % 5 < 2 ? 1 : 0));
  const finder = (i: number) => {
    const r = Math.floor(i / 9);
    const c = i % 9;
    return (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
  };

  const front = (
    <div className="flex size-full flex-col justify-between p-[7%]" style={{ color: o.text }}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
            <circle cx="14" cy="14" r="12" fill="none" stroke={o.accent} strokeWidth="1.5" />
            <circle cx="14" cy="14" r="7" fill="none" stroke={o.accent} strokeWidth="1.5" />
            <circle cx="14" cy="14" r="2.5" fill={o.accent} />
          </svg>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-80">{o.tier}</span>
        </div>
        <span className="font-mono text-[10px] opacity-60">{o.serial}</span>
      </div>
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-55">{o.holderLabel}</p>
          <p className="truncate text-base font-semibold @md:text-lg">{o.holder}</p>
        </div>
        <svg width="40" height="30" viewBox="0 0 40 30" aria-hidden className="shrink-0">
          <rect x="0.5" y="0.5" width="39" height="29" rx="6" fill="#D9B86C" stroke="#F3DFA8" />
          <path d="M0 10h13M0 20h13M27 10h13M27 20h13M13 0v30M27 0v30M13 15h14" stroke="#9A7B36" strokeWidth="1" />
        </svg>
      </div>
      <p className="absolute start-[7%] top-1/2 -translate-y-1/2 text-[1.75rem] font-bold leading-none tracking-tight @md:text-[2rem]" style={{ textShadow: `0 2px 18px ${o.accent}66` }}>
        {o.title}
      </p>
    </div>
  );

  const back = (
    <div className="flex size-full flex-col" style={{ color: o.text }}>
      <div className="mt-[8%] h-[16%] w-full" style={{ background: "#0A0910" }} />
      <div className="flex flex-1 items-center gap-[6%] px-[7%]">
        <div className="grid aspect-square w-[34%] shrink-0 grid-cols-9 gap-[2px] rounded-lg bg-white p-[5px]">
          {qr.map((on, i) => (
            <span key={i} className="rounded-[1px]" style={{ background: on || finder(i) ? "#0A0910" : "transparent" }} />
          ))}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-snug">{o.backText}</p>
          <p className="mt-2 font-mono text-[10px] opacity-55">{o.serial}</p>
        </div>
      </div>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="@container grid min-h-[440px] place-items-center px-6 py-14" style={{ background: `radial-gradient(60% 50% at 50% 40%, ${o.base2}66, transparent 70%), ${o.stage}`, color: o.text }}>
        <motion.div initial={{ opacity: 0, y: 30, rotateX: 30 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="grid w-full place-items-center">
          <HoloCard front={front} back={back} label={o.flipHint} tilt={o.tilt} foil={o.foil} radius={o.radius} base={o.base} base2={o.base2} />
        </motion.div>
        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] opacity-40">{o.flipHint}</p>
      </div>
    </MotionConfig>
  );
}
