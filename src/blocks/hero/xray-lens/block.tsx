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
  eyebrow: "Product design studio",
  headline: "Beautiful on the surface. Precise underneath.",
  subheadline: "Move the lens across the page to see the grid, measurements and structure behind every pixel.",
  ctaLabel: "Start a project",
  toggleLabel: "Blueprint view",
  stat: "+128% engagement",
  paper: "#F3EFE7",
  ink: "#16130F",
  accent: "#FF5B2E",
  accent2: "#FFC24B",
  blueprint: "#071A33",
  line: "#8ED8FF",
  lensSize: 150,
  orbitSeconds: 14,
  autoOrbit: true,
};
// @options-end

type Opts = typeof defaults;

export default function XrayLens(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const size = useRef({ w: 900, h: 640 });
  const [mode, setMode] = useState<"idle" | "hover" | "press">("idle");
  const [full, setFull] = useState(false);

  const px = useMotionValue(450);
  const py = useMotionValue(320);
  const x = useSpring(px, { stiffness: 380, damping: 34, mass: 0.6 });
  const y = useSpring(py, { stiffness: 380, damping: 34, mass: 0.6 });
  const r = useSpring(0, { stiffness: 170, damping: 22 });
  const clip = useMotionTemplate`circle(${r}px at ${x}px ${y}px)`;
  const ring = useTransform(r, (v) => Math.max(0, v * 2));
  const tagOffset = useTransform(r, (v) => v * 0.72 + 10);
  const cx = useTransform(x, (v) => `X ${String(Math.max(0, Math.round(v))).padStart(4, "0")}`);
  const cy = useTransform(y, (v) => `Y ${String(Math.max(0, Math.round(v))).padStart(4, "0")}`);

  const orbiting = mode === "idle" && o.autoOrbit && !reduce;

  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(([e]) => {
      size.current = { w: e.contentRect.width, h: e.contentRect.height };
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const { w, h } = size.current;
    r.set(full ? Math.hypot(w, h) : mode === "press" ? o.lensSize * 1.7 : mode === "hover" ? o.lensSize : orbiting ? o.lensSize * 0.8 : 0);
  }, [mode, full, orbiting, o.lensSize, r]);

  // With no pointer around, the lens drifts along a slow figure-eight.
  useAnimationFrame((t) => {
    if (!orbiting) return;
    const { w, h } = size.current;
    const a = (t / (o.orbitSeconds * 1000)) * Math.PI * 2;
    px.set(w / 2 + Math.sin(a) * w * 0.32);
    py.set(h / 2 + Math.sin(a * 2 + 0.6) * h * 0.24);
  });

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    px.set(e.clientX - b.left);
    py.set(e.clientY - b.top);
    if (mode === "idle") setMode("hover");
  };
  const onDown = (e: PointerEvent<HTMLElement>) => {
    if (!(e.target as HTMLElement).closest("a,button")) setMode("press");
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={() => setMode("idle")}
        onPointerDown={onDown}
        onPointerUp={() => setMode("hover")}
        className="@container relative isolate overflow-hidden"
        style={{ background: o.paper, color: o.ink }}
      >
        <Layer o={o} xray={false} full={full} onToggle={() => setFull((f) => !f)} />

        <motion.div
          aria-hidden
          inert
          className="pointer-events-none absolute inset-0"
          style={{
            clipPath: clip,
            WebkitClipPath: clip,
            background: o.blueprint,
            backgroundImage: `linear-gradient(${o.line}33 1px, transparent 1px), linear-gradient(90deg, ${o.line}33 1px, transparent 1px), linear-gradient(${o.line}12 1px, transparent 1px), linear-gradient(90deg, ${o.line}12 1px, transparent 1px)`,
            backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px",
          }}
        >
          <Layer o={o} xray full={full} />
        </motion.div>

        {/* Lens chrome: ring, crosshair and live coordinates. Physical left/top keep it on the clip center in RTL too. */}
        <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0" style={{ x, y }} animate={{ opacity: full ? 0 : 1 }}>
          <motion.div className="absolute left-0 top-0 rounded-full" style={{ width: ring, height: ring, translateX: "-50%", translateY: "-50%", boxShadow: `0 0 0 1px ${o.line}, 0 20px 60px -10px ${o.blueprint}99` }}>
            <motion.svg viewBox="0 0 100 100" className="absolute inset-0 size-full" animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }}>
              <circle cx="50" cy="50" r="47" fill="none" stroke={o.line} strokeWidth="0.6" strokeDasharray="0.6 3.4" />
              {[0, 90, 180, 270].map((d) => (
                <line key={d} x1="50" y1="0.5" x2="50" y2="5" stroke={o.line} strokeWidth="0.8" transform={`rotate(${d} 50 50)`} />
              ))}
            </motion.svg>
          </motion.div>
          <div className="absolute -left-3 top-0 h-px w-6" style={{ background: o.line }} />
          <div className="absolute -top-3 left-0 h-6 w-px" style={{ background: o.line }} />
          <motion.div
            className="absolute left-0 top-0 flex flex-col whitespace-nowrap rounded-md px-2 py-1 font-mono text-[10px] leading-tight"
            style={{ x: tagOffset, y: tagOffset, background: o.blueprint, color: o.line, boxShadow: `0 0 0 1px ${o.line}55` }}
          >
            <motion.span>{cx}</motion.span>
            <motion.span>{cy}</motion.span>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}

/** One layout rendered twice: the finished surface and its blueprint, pixel-aligned. */
function Layer({ o, xray, full, onToggle }: { o: Opts; xray: boolean; full: boolean; onToggle?: () => void }) {
  const ink = xray ? o.line : o.ink;
  const dashed: CSSProperties | undefined = xray ? { outline: `1px dashed ${o.line}80`, outlineOffset: 6 } : undefined;
  const words = o.headline.split(" ");
  // The blueprint copy is decorative, so only the surface layer owns the real <h1>.
  const Heading = xray ? "div" : "h1";

  return (
    <div className="relative mx-auto grid min-h-[620px] max-w-6xl grid-cols-1 items-center gap-14 px-6 py-20 @3xl:min-h-[680px] @3xl:grid-cols-[1.15fr_1fr] @3xl:px-10" style={{ color: ink }}>
      <div className="relative">
        <Tagged xray={xray} o={o} label="badge · 12 / mono">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ borderColor: xray ? o.line : `${o.ink}22`, background: xray ? "transparent" : "#ffffff80", ...dashed }}
          >
            <span className="size-1.5 rounded-full" style={{ background: xray ? o.line : o.accent }} />
            {o.eyebrow}
          </motion.span>
        </Tagged>

        <Tagged xray={xray} o={o} label="h1 · 72 / 1.0 · −3%" className="mt-7 block">
          <Heading
            className="text-[2.6rem] font-semibold leading-[1] tracking-[-0.03em] @xl:text-6xl @5xl:text-7xl"
            style={xray ? { color: "transparent", WebkitTextStroke: `1px ${o.line}`, ...dashed } : undefined}
          >
            {words.map((w, i) => (
              <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block will-change-transform"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                  {i < words.length - 1 && " "}
                </motion.span>
              </span>
            ))}
          </Heading>
        </Tagged>

        <Tagged xray={xray} o={o} label="p · 18 / 1.6 · max 34ch" className="mt-7 block">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-[34ch] text-base leading-relaxed @3xl:text-lg"
            style={{ color: xray ? o.line : `${o.ink}B3`, ...dashed }}
          >
            {o.subheadline}
          </motion.p>
        </Tagged>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.75 }} className="mt-10 flex flex-wrap items-center gap-4">
          <Tagged xray={xray} o={o} label="button · h56 · r999">
            <a
              href="#"
              tabIndex={xray ? -1 : undefined}
              className="group inline-flex h-14 items-center gap-3 rounded-full pe-2 ps-7 text-sm font-semibold outline-none transition-transform active:scale-95 focus-visible:ring-4"
              style={xray ? { border: `1px solid ${o.line}`, color: o.line } : { background: o.ink, color: o.paper, boxShadow: `0 14px 30px -14px ${o.ink}` }}
            >
              {o.ctaLabel}
              <span className="grid size-10 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-[-45deg] rtl:group-hover:rotate-[45deg]" style={{ background: xray ? "transparent" : o.accent, border: xray ? `1px dashed ${o.line}` : undefined }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="rtl:-scale-x-100">
                  <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </Tagged>
          <button
            type="button"
            onClick={onToggle}
            tabIndex={xray ? -1 : undefined}
            aria-pressed={full}
            className="inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium outline-none transition-colors focus-visible:ring-4"
            style={{ borderColor: xray ? o.line : `${o.ink}26`, background: full && !xray ? `${o.ink}0D` : "transparent" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M8 1v3M8 12v3M1 8h3M12 8h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            {o.toggleLabel}
          </button>
        </motion.div>
      </div>

      <Visual o={o} xray={xray} />
    </div>
  );
}

function Tagged({ xray, o, label, className = "inline-block", children }: { xray: boolean; o: Opts; label: string; className?: string; children: ReactNode }) {
  return (
    <div className={`relative ${className}`}>
      {xray && (
        <span className="absolute -top-6 start-0 whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[10px] font-medium" style={{ background: o.line, color: o.blueprint }}>
          {label}
        </span>
      )}
      {children}
    </div>
  );
}

function Visual({ o, xray }: { o: Opts; xray: boolean }) {
  const float = (d: number, amp = 10) => ({
    animate: { y: [0, -amp, 0] },
    transition: { duration: d, repeat: Infinity, ease: "easeInOut" as const },
  });
  const outline = (radius: string): CSSProperties => ({ border: `1px solid ${o.line}`, borderRadius: radius, background: `${o.line}0A` });
  const bars = [38, 62, 48, 84, 70];

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-square w-full max-w-[460px]"
    >
      {/* Main card */}
      <motion.div {...float(7, 8)} className="absolute bottom-[22%] left-[6%] right-[14%] top-[10%]">
        <div
          className="relative size-full overflow-hidden"
          style={xray ? outline("32px") : { borderRadius: 32, background: `linear-gradient(135deg, ${o.accent}, ${o.accent2})`, boxShadow: `0 40px 80px -30px ${o.accent}` }}
        >
          {xray ? (
            <svg className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M0 0L100 100M100 0L0 100" stroke={o.line} strokeWidth="0.3" />
              <circle cx="50" cy="50" r="18" fill="none" stroke={o.line} strokeWidth="0.3" strokeDasharray="1 1.5" />
            </svg>
          ) : (
            <div className="absolute inset-0" style={{ background: "radial-gradient(80% 60% at 20% 10%, #ffffff66, transparent 60%)" }} />
          )}
          <div className="absolute bottom-6 start-6 end-6">
            <div className="h-2 w-2/5 rounded-full" style={{ background: xray ? "transparent" : "#ffffffB3", border: xray ? `1px solid ${o.line}` : undefined }} />
            <div className="mt-2 h-2 w-3/5 rounded-full" style={{ background: xray ? "transparent" : "#ffffff66", border: xray ? `1px solid ${o.line}` : undefined }} />
          </div>
        </div>
        {xray && (
          <>
            <Measure o={o} className="-top-7 inset-x-0" label="W 360" />
            <span className="absolute -start-1 top-1/2 -translate-x-full -translate-y-1/2 font-mono text-[10px] rtl:translate-x-full" style={{ color: o.line }}>H 300</span>
          </>
        )}
      </motion.div>

      {/* Orb */}
      <motion.div {...float(5.5, 14)} className="absolute right-[2%] top-[2%] aspect-square w-[32%]">
        <div className="relative size-full rounded-full" style={xray ? outline("999px") : { background: `radial-gradient(circle at 30% 30%, #fff, ${o.accent2} 45%, ${o.accent} 100%)`, boxShadow: `0 30px 60px -20px ${o.accent}` }}>
          {xray && (
            <>
              <div className="absolute left-1/2 top-1/2 h-px w-1/2 origin-left -rotate-45" style={{ background: o.line }} />
              <span className="absolute left-[58%] top-[18%] font-mono text-[10px]" style={{ color: o.line }}>r 74</span>
            </>
          )}
        </div>
      </motion.div>

      {/* Stat pill */}
      <motion.div {...float(6.5, 6)} className="absolute bottom-[12%] left-0">
        <div className="flex items-center gap-2.5 rounded-full py-2.5 pe-5 ps-2.5 text-sm font-semibold" style={xray ? { ...outline("999px"), color: o.line } : { background: "#fff", color: o.ink, boxShadow: "0 18px 40px -18px rgba(0,0,0,.35)" }}>
          <span className="grid size-8 place-items-center rounded-full" style={{ background: xray ? "transparent" : o.ink, border: xray ? `1px dashed ${o.line}` : undefined, color: xray ? o.line : o.accent2 }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 10l3.5-3.5 2.5 2.5L12 5M12 5H8.5M12 5v3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {o.stat}
        </div>
      </motion.div>

      {/* Bar chart */}
      <motion.div {...float(8, 7)} className="absolute bottom-[4%] right-[6%] flex h-[24%] w-[38%] items-end gap-[8%] rounded-2xl p-3" style={xray ? outline("16px") : { background: o.ink, boxShadow: "0 24px 50px -20px rgba(0,0,0,.5)" }}>
        {bars.map((v, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-md"
            initial={{ height: "0%" }}
            animate={{ height: `${v}%` }}
            transition={{ duration: 0.9, delay: 0.6 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={xray ? { border: `1px solid ${o.line}`, borderBottom: "none" } : { background: i === 3 ? o.accent : `${o.paper}40` }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}

function Measure({ o, className, label }: { o: Opts; className: string; label: string }) {
  return (
    <div className={`absolute flex items-center gap-2 font-mono text-[10px] ${className}`} style={{ color: o.line }}>
      <span className="h-3 w-px" style={{ background: o.line }} />
      <span className="h-px flex-1" style={{ background: o.line }} />
      {label}
      <span className="h-px flex-1" style={{ background: o.line }} />
      <span className="h-3 w-px" style={{ background: o.line }} />
    </div>
  );
}
