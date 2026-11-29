import { useRef, useState, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  beamLabel: "Plan a visit",
  shimmerLabel: "Explore Diriyah",
  pushLabel: "Save this spot",
  glowLabel: "See Reyad at night",
  arrowLabel: "Find your next stop",
  rollLabel: "Browse the guide",
  stage: "#09090F",
  surface: "#14141F",
  text: "#F5F5FA",
  primary: "#8B5CFF",
  secondary: "#22D3EE",
  beamSeconds: 3,
  rollStagger: 0.025,
};
// @options-end

type Colors = { surface?: string; text?: string; primary?: string; secondary?: string };
type Base = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "color"> & Colors & { children: string };

const ring = "outline-none focus-visible:ring-4 focus-visible:ring-white/30";
const chipArrow = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const hexMix = (hex: string, to: string, t: number) => {
  const a = parseInt(hex.slice(1), 16);
  const b = parseInt(to.slice(1), 16);
  const ch = (s: number) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * t);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};

/** A beam of light travels around the border; it glows brighter on hover. */
export function BeamButton({ children, surface = defaults.surface, text = defaults.text, primary = defaults.primary, secondary = defaults.secondary, beamSeconds = defaults.beamSeconds, className = "", ...rest }: Base & { beamSeconds?: number }) {
  const beam = `conic-gradient(from 0deg, transparent 0 62%, ${secondary} 78%, ${primary} 92%, transparent 100%)`;
  return (
    <button type="button" {...rest} className={`group relative isolate overflow-hidden rounded-full p-[1.5px] transition-transform active:scale-95 ${ring} ${className}`} style={{ background: `${text}1A` }}>
      <motion.span
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[160%] opacity-90 transition-opacity duration-300 group-hover:opacity-100"
        style={{ x: "-50%", y: "-50%", background: beam }}
        animate={{ rotate: 360 }}
        transition={{ duration: beamSeconds, repeat: Infinity, ease: "linear" }}
      />
      <span className="relative flex h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold" style={{ background: surface, color: text }}>
        <span aria-hidden className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: `radial-gradient(80% 120% at 50% 120%, ${primary}55, transparent 70%)` }} />
        <span className="relative">{children}</span>
      </span>
    </button>
  );
}

/** A band of light sweeps through the label and across the surface. */
export function ShimmerButton({ children, surface = defaults.surface, text = defaults.text, primary = defaults.primary, secondary = defaults.secondary, className = "", ...rest }: Base) {
  return (
    <button type="button" {...rest} className={`group relative isolate h-12 overflow-hidden rounded-xl border px-7 text-sm font-semibold transition-transform active:scale-95 ${ring} ${className}`} style={{ background: `linear-gradient(180deg, ${hexMix(surface, primary, 0.25)}, ${surface})`, borderColor: `${primary}66`, boxShadow: `0 0 0 4px ${primary}14, 0 12px 30px -12px ${primary}` }}>
      <motion.span
        aria-hidden
        className="absolute inset-y-0 -z-10 w-1/2 skew-x-[-20deg]"
        style={{ background: `linear-gradient(90deg, transparent, ${text}22, transparent)` }}
        initial={{ left: "-60%" }}
        animate={{ left: ["-60%", "130%"] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 0.8, ease: [0.4, 0, 0.2, 1] }}
      />
      <motion.span
        className="relative inline-flex items-center gap-2 bg-clip-text text-transparent"
        style={{ backgroundImage: `linear-gradient(110deg, ${text} 35%, ${secondary} 50%, ${text} 65%)`, backgroundSize: "250% 100%", WebkitBackgroundClip: "text" }}
        initial={{ backgroundPosition: "100% 0" }}
        animate={{ backgroundPosition: ["100% 0", "-150% 0"] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 0.8, ease: [0.4, 0, 0.2, 1] }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden style={{ color: secondary }}>
          <path d="M7 0l1.6 5.4L14 7l-5.4 1.6L7 14l-1.6-5.4L0 7l5.4-1.6z" fill="currentColor" />
        </svg>
        {children}
      </motion.span>
    </button>
  );
}

/** A tactile 3D key: lifts on hover, sinks on press, springs back with overshoot. */
export function PushButton({ children, text = "#FFFFFF", primary = defaults.primary, surface: _surface, secondary: _secondary, className = "", ...rest }: Base) {
  return (
    <button type="button" {...rest} className={`group relative rounded-xl ${ring} ${className}`}>
      <span aria-hidden className="absolute inset-0 translate-y-[3px] rounded-xl blur-[3px] transition-transform duration-[600ms] ease-[cubic-bezier(.3,.7,.4,1)] group-hover:translate-y-[5px] group-active:translate-y-[1px] group-active:duration-75" style={{ background: "rgba(0,0,0,.45)" }} />
      <span aria-hidden className="absolute inset-0 rounded-xl" style={{ background: `linear-gradient(to left, ${hexMix(primary, "#000000", 0.6)}, ${hexMix(primary, "#000000", 0.4)} 8%, ${hexMix(primary, "#000000", 0.4)} 92%, ${hexMix(primary, "#000000", 0.6)})` }} />
      <span
        className="relative flex h-12 -translate-y-[6px] items-center rounded-xl px-7 text-sm font-bold transition-transform duration-[600ms] ease-[cubic-bezier(.3,.7,.4,1.5)] group-hover:-translate-y-[8px] group-hover:duration-[250ms] group-active:-translate-y-[2px] group-active:duration-75"
        style={{ background: primary, color: text, boxShadow: `inset 0 1px 0 ${text}40` }}
      >
        {children}
      </span>
    </button>
  );
}

/** The border lights up wherever the pointer is, like a torch along the edge. */
export function GlowTrackButton({ children, surface = defaults.surface, text = defaults.text, primary = defaults.primary, secondary = defaults.secondary, className = "", ...rest }: Base) {
  const ref = useRef<HTMLButtonElement>(null);
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <button
      ref={ref}
      type="button"
      {...rest}
      onPointerMove={onMove}
      className={`group relative isolate rounded-2xl p-px transition-transform active:scale-95 ${ring} ${className}`}
      style={{ background: `radial-gradient(90px circle at var(--x, 50%) var(--y, 50%), ${secondary}, ${primary} 40%, ${text}1F 75%)` }}
    >
      <span className="relative flex h-12 items-center overflow-hidden rounded-2xl px-7 text-sm font-semibold" style={{ background: surface, color: text }}>
        <span aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: `radial-gradient(120px circle at var(--x, 50%) var(--y, 50%), ${primary}33, transparent 70%)` }} />
        <span className="relative">{children}</span>
      </span>
    </button>
  );
}

/** The arrow chip expands to swallow the whole button; a fresh arrow slides in. */
export function ArrowFillButton({ children, surface = defaults.surface, text = defaults.text, primary = defaults.primary, secondary: _secondary, className = "", ...rest }: Base) {
  const [hover, setHover] = useState(false);
  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <button
      type="button"
      {...rest}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className={`relative isolate flex h-14 items-center overflow-hidden rounded-full pe-16 ps-7 text-sm font-semibold transition-transform active:scale-95 ${ring} ${className}`}
      style={{ background: surface, color: text, boxShadow: `inset 0 0 0 1px ${text}1A` }}
    >
      <motion.span
        aria-hidden
        className="absolute inset-y-1.5 end-1.5 -z-10 rounded-full"
        initial={false}
        animate={{ width: hover ? "calc(100% - 12px)" : 44 }}
        transition={{ duration: 0.5, ease }}
        style={{ background: primary }}
      />
      <motion.span className="relative" initial={false} animate={{ color: hover ? "#FFFFFF" : text }} transition={{ duration: 0.3 }}>
        {children}
      </motion.span>
      {/* Mirrored as a whole in RTL, so the arrows exit toward the reading direction. */}
      <span aria-hidden className="absolute end-1.5 top-1.5 grid size-11 place-items-center overflow-hidden rounded-full text-white rtl:-scale-x-100">
        <motion.span className="absolute" initial={false} animate={{ x: hover ? 28 : 0, opacity: hover ? 0 : 1 }} transition={{ duration: 0.35, ease }}>
          {chipArrow}
        </motion.span>
        <motion.span className="absolute" initial={false} animate={{ x: hover ? 0 : -28, opacity: hover ? 1 : 0 }} transition={{ duration: 0.35, delay: hover ? 0.12 : 0, ease }}>
          {chipArrow}
        </motion.span>
      </span>
    </button>
  );
}

/** Each letter rolls up to reveal an accent-colored twin. Arabic rolls word by word so letters stay joined. */
export function TextRollButton({ children, text = defaults.text, primary = defaults.primary, rollStagger = defaults.rollStagger, surface: _surface, secondary: _secondary, className = "", ...rest }: Base & { rollStagger?: number }) {
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();
  const joined = /[؀-ۿ]/.test(children);
  const pieces = joined ? children.split(/(\s+)/) : Array.from(children);
  return (
    <button
      type="button"
      {...rest}
      aria-label={children}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className={`group relative flex h-12 items-center gap-3 rounded-full px-2 text-sm font-semibold uppercase tracking-[0.12em] ${ring} ${className}`}
      style={{ color: text }}
    >
      <span aria-hidden className="flex overflow-hidden" style={{ lineHeight: "1.4em", height: "1.4em" }}>
        {pieces.map((ch, i) => (
          <motion.span
            key={i}
            className="flex flex-col whitespace-pre"
            initial={false}
            animate={{ y: hover && !reduce ? "-50%" : "0%" }}
            transition={{ duration: 0.45, delay: i * rollStagger, ease: [0.65, 0, 0.35, 1] }}
          >
            <span>{ch}</span>
            <span style={{ color: primary }}>{ch}</span>
          </motion.span>
        ))}
      </span>
      <motion.span aria-hidden className="h-px" initial={false} animate={{ width: hover ? 32 : 14 }} transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }} style={{ background: hover ? primary : text }} />
    </button>
  );
}

export default function SignatureButtonsDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const c = { surface: o.surface, text: o.text, primary: o.primary, secondary: o.secondary };
  const cells: { name: string; node: ReactNode }[] = [
    { name: "BeamButton", node: <BeamButton {...c} beamSeconds={o.beamSeconds}>{o.beamLabel}</BeamButton> },
    { name: "ShimmerButton", node: <ShimmerButton {...c}>{o.shimmerLabel}</ShimmerButton> },
    { name: "PushButton", node: <PushButton primary={o.primary}>{o.pushLabel}</PushButton> },
    { name: "GlowTrackButton", node: <GlowTrackButton {...c}>{o.glowLabel}</GlowTrackButton> },
    { name: "ArrowFillButton", node: <ArrowFillButton {...c}>{o.arrowLabel}</ArrowFillButton> },
    { name: "TextRollButton", node: <TextRollButton text={o.text} primary={o.primary} rollStagger={o.rollStagger}>{o.rollLabel}</TextRollButton> },
  ];
  return (
    <MotionConfig reducedMotion="user">
      <div className="@container" style={{ background: o.stage, color: o.text }}>
        <div className="px-5 py-10 @lg:px-10">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-px overflow-hidden rounded-3xl @lg:grid-cols-2 @3xl:grid-cols-3" style={{ background: `${o.text}12` }}>
          {cells.map((cell, i) => (
            <motion.div
              key={cell.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid min-h-[170px] place-items-center p-6"
              style={{ background: o.stage }}
            >
              {cell.node}
              <span className="absolute bottom-3 start-4 font-mono text-[10px] tracking-wide opacity-35">{cell.name}</span>
            </motion.div>
          ))}
        </div>
        </div>
      </div>
    </MotionConfig>
  );
}
