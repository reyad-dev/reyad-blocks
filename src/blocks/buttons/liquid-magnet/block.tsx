import { useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, MotionConfig, useSpring } from "framer-motion";

// @options-start
const defaults = {
  label: "Discover Reyad",
  shape: "pill",
  size: "lg",
  stage: "#0B0D17",
  base: "#F4F4F0",
  baseText: "#0B0D17",
  fill: "#5B4BFF",
  fillText: "#FFFFFF",
  strength: 0.4,
  fillSpeed: 0.55,
};
// @options-end

type Opts = typeof defaults;

const SIZES: Record<string, string> = { sm: "h-10 px-5 text-sm", md: "h-12 px-7 text-base", lg: "h-16 px-10 text-lg" };
const SHAPES: Record<string, string> = { pill: "rounded-full", rounded: "rounded-2xl", sharp: "rounded-none" };

/** Demo stage — the reusable piece is `LiquidMagnetButton` below. */
export default function LiquidMagnetDemo(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  return (
    <MotionConfig reducedMotion="user">
      <div className="@container grid min-h-[380px] place-items-center p-10" style={{ background: o.stage }}>
        <LiquidMagnetButton o={o} />
      </div>
    </MotionConfig>
  );
}

export function LiquidMagnetButton({ o, onClick }: { o: Opts; onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [hover, setHover] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const spring = { stiffness: 200, damping: 14, mass: 0.5 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const lx = useSpring(0, spring);
  const ly = useSpring(0, spring);

  const local = (e: PointerEvent<HTMLButtonElement>) => {
    const r = ref.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
  };

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const p = local(e);
    const dx = p.x - p.w / 2;
    const dy = p.y - p.h / 2;
    x.set(dx * o.strength);
    y.set(dy * o.strength);
    // The label moves a little further than the button, for depth.
    lx.set(dx * o.strength * 0.4);
    ly.set(dy * o.strength * 0.4);
  };
  const onEnter = (e: PointerEvent<HTMLButtonElement>) => {
    const p = local(e);
    setOrigin({ x: p.x, y: p.y });
    setHover(true);
  };
  const onLeave = (e: PointerEvent<HTMLButtonElement>) => {
    const p = local(e);
    setOrigin({ x: p.x, y: p.y });
    setHover(false);
    [x, y, lx, ly].forEach((v) => v.set(0));
  };
  const onDown = (e: PointerEvent<HTMLButtonElement>) => {
    const p = local(e);
    setRipples((r) => [...r, { id: Date.now(), x: p.x, y: p.y }]);
  };

  const D = 520; // fill circle diameter — larger than any button diagonal

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerDown={onDown}
      whileTap={{ scale: 0.95 }}
      style={{ x, y, background: o.base }}
      className={`relative isolate overflow-hidden font-semibold outline-none focus-visible:ring-4 focus-visible:ring-white/40 ${SIZES[o.size]} ${SHAPES[o.shape]}`}
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -z-10 rounded-full"
        style={{ left: origin.x - D / 2, top: origin.y - D / 2, width: D, height: D, background: o.fill }}
        initial={false}
        animate={{ scale: hover ? 1 : 0 }}
        transition={{ duration: o.fillSpeed, ease: [0.22, 1, 0.36, 1] }}
      />
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            aria-hidden
            className="pointer-events-none absolute -z-10 size-10 rounded-full bg-white"
            style={{ left: r.x - 20, top: r.y - 20 }}
            initial={{ scale: 0, opacity: 0.45 }}
            animate={{ scale: 8, opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            onAnimationComplete={() => setRipples((all) => all.filter((x) => x.id !== r.id))}
          />
        ))}
      </AnimatePresence>
      <motion.span
        className="relative block"
        style={{ x: lx, y: ly }}
        animate={{ color: hover ? o.fillText : o.baseText }}
        transition={{ duration: o.fillSpeed * 0.6 }}
      >
        {o.label}
      </motion.span>
    </motion.button>
  );
}
