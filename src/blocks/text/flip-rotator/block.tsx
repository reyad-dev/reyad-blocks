import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  prefix: "Explore Reyad through",
  words: "old streets, local galleries, coffee stops, skyline views",
  suffix: "at your own pace.",
  pauseLabel: "Pause",
  playLabel: "Play",
  stage: "#F2EFE8",
  text: "#121212",
  color1: "#FF4F1F",
  color2: "#3B5BFF",
  color3: "#0FA37F",
  intervalSeconds: 2.4,
  stagger: 0.035,
};
// @options-end

type RotatorProps = {
  words: string[];
  /** Seconds each word stays. */
  interval?: number;
  /** Delay between letters, in seconds. */
  stagger?: number;
  colors?: string[];
  paused?: boolean;
  showProgress?: boolean;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** Inline word slot: letters flip in 3D and the slot's width springs to fit each word. */
export function WordRotator({ words, interval = 2.4, stagger = 0.035, colors = [defaults.color1, defaults.color2, defaults.color3], paused = false, showProgress = true }: RotatorProps) {
  const [index, setIndex] = useState(0);
  const n = words.length;

  useEffect(() => {
    if (paused || n < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % n), interval * 1000);
    return () => clearInterval(id);
  }, [paused, interval, n]);

  const word = words[index % n] ?? "";
  const color = colors[index % colors.length];
  // Joined scripts (Arabic) flip whole words so their letters stay connected.
  const units = /[؀-ۿ]/.test(word) ? [word] : Array.from(word);

  return (
    <motion.span layout aria-hidden className="relative inline-flex whitespace-nowrap pb-[0.12em] align-bottom" style={{ perspective: 700 }} transition={{ layout: { type: "spring", stiffness: 260, damping: 30 } }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={`${index}-${word}`} className="inline-flex" style={{ color }}>
          {units.map((u, k) => (
            <motion.span
              key={k}
              className="inline-block whitespace-pre will-change-transform"
              style={{ transformOrigin: "50% 50% -0.45em", backfaceVisibility: "hidden" }}
              initial={{ rotateX: -95, opacity: 0, y: "0.25em" }}
              animate={{ rotateX: 0, opacity: 1, y: "0em" }}
              exit={{ rotateX: 95, opacity: 0, y: "-0.25em" }}
              transition={{ duration: 0.6, delay: k * stagger, ease: EASE }}
            >
              {u}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>

      <motion.span layout className="absolute inset-x-0 bottom-0 h-[0.07em] overflow-hidden rounded-full" animate={{ backgroundColor: `${color}33` }} transition={{ duration: 0.4 }}>
        {showProgress && (
          <motion.span
            key={`bar-${index}`}
            className="absolute inset-0 origin-left rounded-full rtl:origin-right"
            style={{ background: color }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: paused ? 0 : 1 }}
            transition={{ duration: paused ? 0.2 : interval, ease: "linear" }}
          />
        )}
      </motion.span>
    </motion.span>
  );
}

export default function FlipRotatorDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const words = o.words.split(",").map((w) => w.trim()).filter(Boolean);
  const [paused, setPaused] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="@container relative grid min-h-[400px] place-items-center overflow-hidden px-6 py-16" style={{ background: o.stage, color: o.text }}>
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.5]" style={{ backgroundImage: `radial-gradient(${o.text}14 1px, transparent 1px)`, backgroundSize: "22px 22px" }} />
        <div className="relative text-center">
          <h2 className="sr-only">
            {o.prefix} {words.join(", ")} {o.suffix}
          </h2>
          <motion.p
            aria-hidden
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="text-[2.1rem] font-semibold leading-[1.15] tracking-[-0.035em] @md:text-5xl @3xl:text-7xl"
          >
            <motion.span layout className="inline-block">{o.prefix}</motion.span>{" "}
            <WordRotator words={words.length ? words : ["…"]} interval={o.intervalSeconds} stagger={o.stagger} colors={[o.color1, o.color2, o.color3]} paused={paused} />
            <br />
            <motion.span layout className="inline-block">{o.suffix}</motion.span>
          </motion.p>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="mx-auto mt-12 inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold uppercase tracking-[0.16em] outline-none transition-colors focus-visible:ring-4"
            style={{ borderColor: `${o.text}26`, color: o.text }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden fill="currentColor">
              {paused ? <path d="M3 1.5v9l7.5-4.5z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}
            </svg>
            {paused ? o.playLabel : o.pauseLabel}
          </button>
        </div>
      </div>
    </MotionConfig>
  );
}
