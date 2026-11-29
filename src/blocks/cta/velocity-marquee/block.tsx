import { useRef } from "react";
import {
  motion,
  MotionConfig,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

// @options-start
const defaults = {
  rowOne: "Old streets and new views",
  rowTwo: "One more stop in Reyad",
  separator: "✦",
  ctaText: "Pick a neighborhood for your next walk.",
  ctaLabel: "Explore the city",
  background: "#D7FF3A",
  ink: "#0A0A0A",
  outline: true,
  speed: 3,
  skew: 10,
};
// @options-end

type Opts = typeof defaults;

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

export default function VelocityMarquee(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  return (
    <MotionConfig reducedMotion="user">
      <section className="@container overflow-hidden" style={{ background: o.background, color: o.ink }}>
        <div className="space-y-2 pt-20 @3xl:space-y-4 @3xl:pt-28">
          <Row o={o} text={o.rowOne} velocity={-o.speed} />
          <Row o={o} text={o.rowTwo} velocity={o.speed} outlined={o.outline} />
        </div>
        <div className="mx-auto mt-14 flex max-w-5xl flex-col items-center gap-6 px-6 pb-20 text-center @3xl:mt-20 @3xl:flex-row @3xl:justify-between @3xl:pb-28 @3xl:text-start">
          <p className="max-w-md text-xl font-medium leading-snug @3xl:text-2xl">{o.ctaText}</p>
          <motion.a
            href="#"
            whileHover={{ scale: 1.05, rotate: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="inline-flex h-14 items-center gap-3 rounded-full px-8 text-base font-semibold outline-none focus-visible:ring-4"
            style={{ background: o.ink, color: o.background }}
          >
            {o.ctaLabel}
            <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} aria-hidden>
              →
            </motion.span>
          </motion.a>
        </div>
      </section>
    </MotionConfig>
  );
}

function Row({ o, text, velocity, outlined = false }: { o: Opts; text: string; velocity: number; outlined?: boolean }) {
  const reduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smooth = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const skewX = useTransform(smooth, [-2000, 0, 2000], [-o.skew, 0, o.skew]);
  // Four copies; moving by one copy (25%) loops seamlessly.
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    let move = direction.current * velocity * (delta / 1000);
    if (factor.get() < 0) direction.current = -1;
    else if (factor.get() > 0) direction.current = 1;
    move += direction.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });

  const style = outlined ? { color: "transparent", WebkitTextStroke: `2px ${o.ink}` } : undefined;
  return (
    <div className="flex overflow-hidden whitespace-nowrap" aria-hidden>
      {/* will-change keeps the giant text on its own GPU layer, so it is moved, not repainted, every frame. */}
      <motion.div className="flex shrink-0 whitespace-nowrap will-change-transform" style={{ x, skewX }}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="flex items-center text-[clamp(3rem,12cqw,10rem)] font-black uppercase leading-none tracking-tighter" style={style}>
            {text}
            <span className="mx-[0.3em] text-[0.5em]" style={{ color: o.ink, WebkitTextStroke: "0" }}>
              {o.separator}
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
