import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  MotionConfig,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
} from "framer-motion";

// @options-start
const defaults = {
  label: "Hold to remove a stop",
  doneLabel: "Stop removed",
  hint: "Press and hold to confirm",
  secondLabel: "Hold to save the route",
  secondDoneLabel: "Route saved",
  stage: "#0C0D12",
  surface: "#1A1C25",
  text: "#F3F4F8",
  danger: "#FF4D5E",
  success: "#3DDC97",
  holdSeconds: 1.2,
  shake: 1.5,
  particles: true,
};
// @options-end

type HoldProps = {
  label: string;
  doneLabel: string;
  hint?: string;
  /** Called once when the hold completes. */
  onConfirm?: () => void;
  holdSeconds?: number;
  color?: string;
  surface?: string;
  text?: string;
  shake?: number;
  particles?: boolean;
  /** How long the done state stays before resetting, in ms. */
  resetAfter?: number;
  icon?: "trash" | "send";
};

/** Press-and-hold confirmation. Works with pointer, Space and Enter; early release springs back. */
export function HoldToConfirm({
  label,
  doneLabel,
  hint = "Press and hold to confirm",
  onConfirm,
  holdSeconds = 1.2,
  color = defaults.danger,
  surface = defaults.surface,
  text = defaults.text,
  shake = 1.5,
  particles = true,
  resetAfter = 2200,
  icon = "trash",
}: HoldProps) {
  const reduce = useReducedMotion();
  const hintId = useId();
  const ref = useRef<HTMLButtonElement>(null);
  const progress = useMotionValue(0);
  const jitter = useMotionValue(0);
  const run = useRef<AnimationPlaybackControls | null>(null);
  const [state, setState] = useState<"idle" | "holding" | "done">("idle");
  const [rtl, setRtl] = useState(false);
  const [burst, setBurst] = useState(0);

  const clip = useTransform(progress, (p) => (rtl ? `inset(0 0 0 ${(1 - p) * 100}%)` : `inset(0 ${(1 - p) * 100}% 0 0)`));
  const ring = useTransform(progress, (p) => p);
  // Round caps draw a dot at zero length, so the ring only appears once progress starts.
  const ringOpacity = useTransform(progress, (p) => (p > 0.01 ? 1 : 0));

  useAnimationFrame((t) => {
    if (state !== "holding" || reduce) return jitter.set(0);
    // Tension builds: the shake grows with progress.
    jitter.set(Math.sin(t * 0.09) * progress.get() * shake);
  });

  useEffect(() => {
    if (state !== "done") return;
    const id = setTimeout(() => {
      setState("idle");
      animate(progress, 0, { duration: 0.4, ease: [0.22, 1, 0.36, 1] });
    }, resetAfter);
    return () => clearTimeout(id);
  }, [state, resetAfter, progress]);

  const start = () => {
    if (state === "done") return;
    setRtl(getComputedStyle(ref.current!).direction === "rtl");
    setState("holding");
    run.current?.stop();
    run.current = animate(progress, 1, {
      duration: holdSeconds * (1 - progress.get()),
      ease: "linear",
      onComplete: () => {
        setState("done");
        setBurst((b) => b + 1);
        navigator.vibrate?.(18);
        onConfirm?.();
      },
    });
  };
  const cancel = () => {
    if (state !== "holding") return;
    run.current?.stop();
    setState("idle");
    run.current = animate(progress, 0, { type: "spring", stiffness: 320, damping: 30 });
  };
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      start();
    }
  };
  const onKeyUp = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === " " || e.key === "Enter") cancel();
  };

  const done = state === "done";

  return (
    <div className="relative inline-flex">
      <motion.button
        ref={ref}
        type="button"
        aria-describedby={hintId}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          start();
        }}
        onPointerUp={cancel}
        onPointerCancel={cancel}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        onBlur={cancel}
        onContextMenu={(e) => e.preventDefault()}
        animate={{ scale: state === "holding" ? 0.97 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        style={{ x: jitter, background: surface, color: text, boxShadow: `inset 0 0 0 1px ${text}14` }}
        className="relative isolate flex h-14 touch-none select-none items-center gap-3 overflow-hidden rounded-full pe-6 ps-2 text-[15px] font-semibold outline-none focus-visible:ring-4"
      >
        {/* Fill that grows from the inline start while held. */}
        <motion.span aria-hidden className="absolute inset-0 -z-10" style={{ clipPath: clip, background: color }} />

        <span className="relative grid size-10 place-items-center rounded-full" style={{ background: done ? "#ffffff33" : `${color}26`, color: done ? text : color }}>
          <svg viewBox="0 0 40 40" className="absolute inset-0 size-full -rotate-90" aria-hidden>
            <motion.circle cx="20" cy="20" r="18" fill="none" stroke={done ? text : color} strokeWidth="2" strokeLinecap="round" style={{ pathLength: ring, opacity: done ? 0 : ringOpacity }} />
          </svg>
          <AnimatePresence mode="wait" initial={false}>
            {done ? (
              <motion.svg key="check" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }}>
                <motion.path d="M4 9.5l3.2 3.2L14 5.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: 0.1 }} />
              </motion.svg>
            ) : (
              <motion.svg key="icon" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }}>
                {icon === "trash" ? (
                  <path d="M3.5 5h11M7 5V3.5h4V5M5 5l.7 9.2c.1.8.7 1.3 1.4 1.3h3.8c.7 0 1.3-.5 1.4-1.3L13 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <path d="M15.5 2.5L8 10M15.5 2.5L11 15.5 8 10 2.5 7z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                )}
              </motion.svg>
            )}
          </AnimatePresence>
        </span>

        <span className="relative grid overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={done ? "done" : "idle"}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-110%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="whitespace-nowrap"
            >
              {done ? doneLabel : label}
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.button>

      <span id={hintId} className="sr-only">
        {hint}
      </span>
      <span aria-live="polite" className="sr-only">
        {done ? doneLabel : ""}
      </span>

      {particles && !reduce && burst > 0 && <Burst key={burst} color={color} light={text} />}
    </div>
  );
}

function Burst({ color, light }: { color: string; light: string }) {
  const bits = useRef(
    Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2 + Math.random() * 0.4;
      const d = 50 + Math.random() * 60;
      return { x: Math.cos(a) * d * 1.6, y: Math.sin(a) * d, s: 4 + Math.random() * 5, r: Math.random() * 360, round: i % 3 === 0, c: i % 2 ? color : light };
    }),
  ).current;
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className={`absolute ${b.round ? "rounded-full" : "rounded-[2px]"}`}
          style={{ width: b.s, height: b.s, marginLeft: -b.s / 2, marginTop: -b.s / 2, background: b.c }}
          initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
          animate={{ x: b.x, y: b.y, scale: [0, 1.2, 0], rotate: b.r, opacity: [1, 1, 0] }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </span>
  );
}

export default function HoldConfirmDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  return (
    <MotionConfig reducedMotion="user">
      <div className="@container flex min-h-[380px] flex-col items-center justify-center px-6 py-12" style={{ background: o.stage, color: o.text }}>
        <div className="flex flex-col items-center gap-6 @md:flex-row @md:gap-8">
          <HoldToConfirm label={o.label} doneLabel={o.doneLabel} hint={o.hint} holdSeconds={o.holdSeconds} color={o.danger} surface={o.surface} text={o.text} shake={o.shake} particles={o.particles} icon="trash" />
          <HoldToConfirm label={o.secondLabel} doneLabel={o.secondDoneLabel} hint={o.hint} holdSeconds={o.holdSeconds} color={o.success} surface={o.surface} text={o.text} shake={o.shake} particles={o.particles} icon="send" />
        </div>
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] opacity-40">{o.hint}</p>
      </div>
    </MotionConfig>
  );
}
