import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { motion, MotionConfig, useMotionValue, useReducedMotion, useSpring, type MotionValue } from "framer-motion";

// @options-start
const defaults = {
  headline: "Find your next stop in Reyad",
  body: "Start among the old streets of central Reyad, then slow down for coffee or stay out for skyline views.",
  viewLabel: "View place",
  dragLabel: "Explore",
  primaryLabel: "Explore neighborhoods",
  secondaryLabel: "Read the city guide",
  touchHint: "Custom cursors only appear with a mouse or trackpad.",
  stage: "#F3EFE7",
  surface: "#FFFFFF",
  text: "#16130F",
  accent: "#FF4F2E",
  size: 26,
  trail: true,
  blend: false,
  follow: 260,
};
// @options-end

type Mode = "idle" | "snap" | "label" | "text";

type CursorProps = {
  children: ReactNode;
  color?: string;
  /** Text color inside the label bubble. */
  labelColor?: string;
  size?: number;
  /** Ring spring stiffness: higher follows tighter. */
  follow?: number;
  trail?: boolean;
  /** White ring with `mix-blend-mode: difference`, inverting whatever is under it. */
  blend?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** One comet dot; each dot springs after the previous one, so the chain lags like a tail. */
function Trail({ x, y, n, color, visible }: { x: MotionValue<number>; y: MotionValue<number>; n: number; color: string; visible: boolean }) {
  const sx = useSpring(x, { stiffness: 380, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 380, damping: 30, mass: 0.6 });
  if (n <= 0) return null;
  const d = 2 + n * 1.2;
  return (
    <>
      <motion.span className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 rounded-full" style={{ x: sx, y: sy, width: d, height: d, marginTop: -d / 2, background: color, opacity: visible ? 0.12 + n * 0.08 : 0 }} />
      <Trail x={sx} y={sy} n={n - 1} color={color} visible={visible} />
    </>
  );
}

/**
 * Wraps an area and replaces the pointer inside it. Mark targets with:
 * `data-cursor-snap` (outline the element), `data-cursor="Label"` (label bubble), `data-cursor-text` (caret).
 * Only active for fine pointers; touch and keyboard users keep native behavior.
 */
export function MorphCursor({ children, color = defaults.accent, labelColor = "#fff", size = 26, follow = 260, trail = true, blend = false, className = "", style }: CursorProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [fine, setFine] = useState(false);
  const [inside, setInside] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("");
  const [down, setDown] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const ringCfg = reduce ? { stiffness: 2000, damping: 100 } : { stiffness: follow, damping: 26, mass: 0.7 };
  const shapeCfg = { stiffness: 320, damping: 28 };
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const dx = useSpring(px, { stiffness: 1400, damping: 60 });
  const dy = useSpring(py, { stiffness: 1400, damping: 60 });
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const rx = useSpring(tx, ringCfg);
  const ry = useSpring(ty, ringCfg);
  const w = useSpring(size, shapeCfg);
  const h = useSpring(size, shapeCfg);
  const radius = useSpring(size / 2, shapeCfg);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    px.set(x);
    py.set(y);
    const el = (e.target as Element).closest<HTMLElement>("[data-cursor],[data-cursor-snap],[data-cursor-text]");
    const target = el && ref.current.contains(el) ? el : null;

    if (target?.hasAttribute("data-cursor-snap")) {
      const r = target.getBoundingClientRect();
      const cx = r.left - box.left + r.width / 2;
      const cy = r.top - box.top + r.height / 2;
      // Mostly locked to the element, with a little give toward the pointer.
      tx.set(cx + (x - cx) * 0.12);
      ty.set(cy + (y - cy) * 0.12);
      w.set(r.width + 14);
      h.set(r.height + 14);
      radius.set((parseFloat(getComputedStyle(target).borderTopLeftRadius) || 10) + 7);
      setMode("snap");
      return;
    }
    tx.set(x);
    ty.set(y);
    if (target?.hasAttribute("data-cursor-text")) {
      const lh = parseFloat(getComputedStyle(target).lineHeight) || 24;
      w.set(3);
      h.set(lh);
      radius.set(2);
      setMode("text");
    } else if (target?.dataset.cursor) {
      w.set(size * 3.4);
      h.set(size * 3.4);
      radius.set(size * 1.7);
      setLabel(target.dataset.cursor);
      setMode("label");
    } else {
      w.set(size);
      h.set(size);
      radius.set(size / 2);
      setMode("idle");
    }
  };

  const ringColor = blend ? "#ffffff" : color;
  const visible = fine && inside;

  return (
    <div
      ref={ref}
      className={`relative ${fine ? "cursor-none [&_*]:cursor-none" : ""} ${className}`}
      style={style}
      onPointerMove={move}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        const box = e.currentTarget.getBoundingClientRect();
        // Jump into place instead of flying in from the corner.
        for (const v of [px, tx, dx, rx]) v.jump(e.clientX - box.left);
        for (const v of [py, ty, dy, ry]) v.jump(e.clientY - box.top);
        setInside(true);
      }}
      onPointerLeave={() => {
        setInside(false);
        setDown(false);
      }}
      onPointerDown={() => setDown(true)}
      onPointerUp={() => setDown(false)}
    >
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-50 overflow-hidden" style={{ borderRadius: "inherit" }}>
        {trail && !reduce && <Trail x={px} y={py} n={5} color={color} visible={visible && mode === "idle"} />}
        <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry, mixBlendMode: blend ? "difference" : undefined }}>
          <motion.div
            className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center overflow-hidden"
            style={{ width: w, height: h, borderRadius: radius, borderStyle: "solid", borderColor: ringColor }}
            animate={{
              opacity: visible ? 1 : 0,
              scale: down ? 0.82 : 1,
              borderWidth: mode === "idle" ? 1.5 : mode === "snap" ? 1.5 : 0,
              backgroundColor: mode === "label" || mode === "text" ? ringColor : `${ringColor}00`,
            }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
          >
            <motion.span className="whitespace-nowrap text-[13px] font-semibold" style={{ color: blend ? "#000" : labelColor }} animate={{ opacity: mode === "label" ? 1 : 0, scale: mode === "label" ? 1 : 0.4 }} transition={{ type: "spring", stiffness: 420, damping: 24 }}>
              {label}
            </motion.span>
          </motion.div>
        </motion.div>
        <motion.span
          className="absolute left-0 top-0 -ml-[3px] -mt-[3px] size-1.5 rounded-full"
          style={{ x: dx, y: dy, background: ringColor, mixBlendMode: blend ? "difference" : undefined }}
          animate={{ opacity: visible && mode !== "label" && mode !== "text" ? 1 : 0, scale: mode === "snap" ? 0.5 : 1 }}
        />
      </div>
    </div>
  );
}

export default function MorphCursorDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [fine, setFine] = useState(true);
  useEffect(() => setFine(window.matchMedia("(pointer: fine)").matches), []);
  const btn = "inline-flex h-11 items-center rounded-full px-5 text-sm font-semibold outline-none transition-transform active:scale-95 focus-visible:ring-2";

  return (
    <MotionConfig reducedMotion="user">
      <div className="@container w-full">
        <MorphCursor color={o.accent} size={o.size} follow={o.follow} trail={o.trail} blend={o.blend} className="overflow-hidden rounded-3xl p-5 @md:p-8" style={{ background: o.stage, color: o.text }}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <span className="size-3 rounded-full" style={{ background: o.accent }} />
              studio
            </div>
            <nav className="flex gap-1 text-sm">
              {["Work", "About", "Contact"].map((l) => (
                <a key={l} href="#" data-cursor-snap className="rounded-full px-3 py-1.5 outline-none focus-visible:ring-2" style={{ ["--tw-ring-color" as string]: o.accent }}>
                  {l}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-8 grid gap-5 @2xl:grid-cols-[1.1fr_1fr] @2xl:items-center">
            <div>
              <h3 className="text-3xl font-semibold leading-[1.05] tracking-[-0.03em] @md:text-4xl">{o.headline}</h3>
              <p data-cursor-text className="mt-4 max-w-md text-[15px] leading-relaxed" style={{ color: `${o.text}B3` }}>
                {o.body}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" data-cursor-snap className={btn} style={{ background: o.text, color: o.stage, ["--tw-ring-color" as string]: o.accent }}>
                  {o.primaryLabel}
                </button>
                <button type="button" data-cursor-snap className={`${btn} border`} style={{ borderColor: `${o.text}33`, ["--tw-ring-color" as string]: o.accent }}>
                  {o.secondaryLabel}
                </button>
              </div>
              {!fine && (
                <p className="mt-4 text-xs" style={{ color: `${o.text}80` }}>
                  {o.touchHint}
                </p>
              )}
            </div>

            <a href="#" data-cursor={o.viewLabel} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl outline-none focus-visible:ring-4" style={{ ["--tw-ring-color" as string]: `${o.accent}66` }} aria-label={o.viewLabel}>
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105" style={{ background: `radial-gradient(70% 60% at 25% 30%, ${o.accent}, transparent 70%), radial-gradient(60% 70% at 85% 80%, ${o.text}, transparent 70%), ${o.surface}` }} />
              <div className="absolute inset-0" style={{ background: `repeating-linear-gradient(90deg, ${o.surface}14 0 1px, transparent 1px 28px)` }} />
              <span className="absolute bottom-3 start-3 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur" style={{ background: `${o.surface}CC`, color: o.text }}>
                Case study · 2026
              </span>
            </a>
          </div>

          <div data-cursor={o.dragLabel} className="mt-6 flex gap-3 overflow-hidden rounded-2xl p-3" style={{ background: o.surface }}>
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="h-16 w-24 shrink-0 rounded-xl" style={{ background: i % 3 === 0 ? o.accent : `${o.text}${i % 2 ? "14" : "0D"}` }} />
            ))}
          </div>
        </MorphCursor>
      </div>
    </MotionConfig>
  );
}
