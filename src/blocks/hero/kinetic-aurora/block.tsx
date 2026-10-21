import { useRef, type PointerEvent } from "react";
import { motion, MotionConfig, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

// @options-start
const defaults = {
  headline: "Ship interfaces that feel alive",
  subheadline: "Motion-first sections you can paste into any stack, or hand to your AI agent as a precise brief.",
  ctaLabel: "Start building",
  showBadge: true,
  badgeText: "New: 40 motion blocks",
  align: "center",
  background: "#070A1A",
  auroraA: "#6D5BFF",
  auroraB: "#00D4C8",
  auroraC: "#FF4FA3",
  driftSeconds: 16,
  blur: 96,
  magnetism: 0.35,
};
// @options-end

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function KineticAurora(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const centered = o.align === "center";

  // Soft spotlight that trails the pointer across the section.
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(255,255,255,0.08), transparent 60%)`;

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

  const words = o.headline.split(" ");
  const blobs = [
    { color: o.auroraA, size: "55%", x: ["-10%", "25%", "-10%"], y: ["-20%", "10%", "-20%"], left: "5%", top: "0%" },
    { color: o.auroraB, size: "45%", x: ["20%", "-15%", "20%"], y: ["10%", "-10%", "10%"], left: "45%", top: "10%" },
    { color: o.auroraC, size: "40%", x: ["0%", "20%", "0%"], y: ["20%", "-5%", "20%"], left: "25%", top: "35%" },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section onPointerMove={onMove} className="@container relative isolate overflow-hidden" style={{ background: o.background }}>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {blobs.map((b, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-60 mix-blend-screen"
              style={{ background: b.color, width: b.size, aspectRatio: "1", left: b.left, top: b.top, filter: `blur(${o.blur}px)` }}
              animate={{ x: b.x, y: b.y, scale: [1, 1.15, 1] }}
              transition={{ duration: o.driftSeconds + i * 3, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
          {/* Fine grain keeps the gradients from banding. */}
          <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
          <motion.div className="absolute inset-0" style={{ background: spotlight }} />
        </div>

        <div
          className={`mx-auto flex min-h-[560px] max-w-5xl flex-col justify-center px-6 py-24 @3xl:min-h-[680px] @3xl:px-10 ${
            centered ? "items-center text-center" : "items-start text-left"
          }`}
        >
          {o.showBadge && (
            <motion.span
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/80 backdrop-blur-md"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full opacity-75" style={{ background: o.auroraB }} />
                <span className="relative inline-flex size-2 rounded-full" style={{ background: o.auroraB }} />
              </span>
              {o.badgeText}
            </motion.span>
          )}

          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-white @xl:text-5xl @3xl:text-7xl">
            {words.map((w, i) => (
              <motion.span
                key={`${w}-${i}`}
                className="inline-block will-change-transform"
                initial={{ opacity: 0, y: "0.6em", filter: "blur(12px)" }}
                animate={{ opacity: 1, y: "0em", filter: "blur(0px)" }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
                {i < words.length - 1 && " "}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 + words.length * 0.07 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/65 @3xl:text-lg"
          >
            {o.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.4 + words.length * 0.07 }}
            className="mt-10"
          >
            <MagneticButton label={o.ctaLabel} strength={o.magnetism} glow={o.auroraA} />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

function MagneticButton({ label, strength, glow }: { label: string; strength: number; glow: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 15, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 15, mass: 0.4 });

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x, y, boxShadow: `0 10px 40px -10px ${glow}` }}
      whileTap={{ scale: 0.94 }}
      className="group relative overflow-hidden rounded-full bg-white px-8 py-4 text-base font-medium text-black outline-none focus-visible:ring-4 focus-visible:ring-white/40"
    >
      <span className="relative z-10 flex items-center gap-2">
        {label}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
          <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
    </motion.button>
  );
}
