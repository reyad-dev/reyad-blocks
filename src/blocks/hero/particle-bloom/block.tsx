import { useEffect, useRef, type PointerEvent } from "react";
import { motion, MotionConfig, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

// @options-start
const defaults = {
  word: "MOTION",
  eyebrow: "Interactive particle type",
  subheadline: "Thousands of particles assemble your word, part around the cursor and bloom back together when you click.",
  ctaPrimary: "Start building",
  ctaSecondary: "See how it works",
  hint: "Move to disturb · Click to bloom",
  background: "#05060F",
  primary: "#7C6CFF",
  secondary: "#2DE2C4",
  text: "#F5F6FF",
  density: 5,
  particleSize: 2,
  repelRadius: 110,
  springiness: 0.06,
};
// @options-end

type Particle = { x: number; y: number; hx: number; hy: number; vx: number; vy: number; b: number };

const BUCKETS = 14;

const rgb = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: string, b: string, t: number) => {
  const [r1, g1, b1] = rgb(a);
  const [r2, g2, b2] = rgb(b);
  return `rgb(${Math.round(r1 + (r2 - r1) * t)},${Math.round(g1 + (g2 - g1) * t)},${Math.round(b1 + (b2 - b1) * t)})`;
};

export default function ParticleBloom(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);

  // Live tuning values are read by the loop without rebuilding the particles.
  const live = useRef({ repel: o.repelRadius, k: o.springiness, size: o.particleSize, pointer: { x: -1e4, y: -1e4 }, burst: null as null | { x: number; y: number } });
  live.current.repel = o.repelRadius;
  live.current.k = o.springiness;
  live.current.size = o.particleSize;

  // A faint ring visualises the force field around the pointer.
  const rx = useMotionValue(-400);
  const ry = useMotionValue(-400);
  const ringX = useSpring(rx, { stiffness: 260, damping: 28 });
  const ringY = useSpring(ry, { stiffness: 260, damping: 28 });
  const ringScale = useSpring(0, { stiffness: 200, damping: 20 });

  useEffect(() => {
    const section = sectionRef.current!;
    const canvas = canvasRef.current!;
    const slot = slotRef.current!;
    const ctx = canvas.getContext("2d")!;
    const palette = Array.from({ length: BUCKETS }, (_, i) => mix(o.primary, o.secondary, i / (BUCKETS - 1)));
    let particles: Particle[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;

    const build = () => {
      const r = section.getBoundingClientRect();
      const s = slot.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;

      // Draw the word once off-screen, then sample its opaque pixels on a grid.
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const g = off.getContext("2d", { willReadFrequently: true })!;
      const style = getComputedStyle(slot);
      g.direction = style.direction as CanvasDirection;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.font = `900 100px ${style.fontFamily}`;
      const width = g.measureText(o.word).width || 1;
      const size = Math.min((100 * s.width * 0.96) / width, s.height * 0.92);
      g.font = `900 ${size}px ${style.fontFamily}`;
      g.fillStyle = "#fff";
      g.fillText(o.word, s.left - r.left + s.width / 2, s.top - r.top + s.height / 2);

      const data = g.getImageData(0, 0, w, h).data;
      const gap = Math.max(2, Math.round(o.density));
      const next: Particle[] = [];
      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          if (data[(y * w + x) * 4 + 3] < 140) continue;
          const old = particles[next.length];
          next.push({
            // A little jitter keeps the letters from reading as a rigid dot grid.
            hx: x + (Math.random() - 0.5) * gap * 0.6,
            hy: y + (Math.random() - 0.5) * gap * 0.6,
            // Reuse old positions so a resize or word change morphs instead of resetting.
            x: old ? old.x : reduce ? x : Math.random() * w,
            y: old ? old.y : reduce ? y : Math.random() * h,
            vx: old ? old.vx : 0,
            vy: old ? old.vy : 0,
            b: Math.min(BUCKETS - 1, Math.floor((x / w) * BUCKETS)),
          });
        }
      }
      particles = next;
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const size = live.current.size;
      for (let b = 0; b < BUCKETS; b++) {
        ctx.fillStyle = palette[b];
        ctx.beginPath();
        for (const p of particles) if (p.b === b) ctx.rect(p.x, p.y, size, size);
        ctx.fill();
      }
    };

    const step = () => {
      const { repel, k, pointer, burst } = live.current;
      const r2 = repel * repel;
      if (burst) {
        for (const p of particles) {
          const dx = p.x - burst.x;
          const dy = p.y - burst.y;
          const d = Math.hypot(dx, dy) || 1;
          const f = 14 + Math.random() * 22;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        live.current.burst = null;
      }
      for (const p of particles) {
        let ax = (p.hx - p.x) * k;
        let ay = (p.hy - p.y) * k;
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < r2) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / repel) * 7;
          ax += (dx / d) * f;
          ay += (dy / d) * f;
        }
        p.vx = (p.vx + ax) * 0.86;
        p.vy = (p.vy + ay) * 0.86;
        p.x += p.vx;
        p.y += p.vy;
      }
    };

    const loop = () => {
      step();
      draw();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (reduce) return draw();
      if (!raf) raf = requestAnimationFrame(loop);
    };

    build();
    start();
    document.fonts?.ready.then(() => {
      build();
      start();
    });

    const ro = new ResizeObserver(() => {
      build();
      if (reduce) draw();
    });
    ro.observe(section);
    // Pause the simulation while the hero is off-screen.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(section);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [o.word, o.density, o.primary, o.secondary, reduce]);

  const local = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const p = local(e);
    live.current.pointer = p;
    rx.set(p.x);
    ry.set(p.y);
    ringScale.set(1);
  };
  const onLeave = () => {
    live.current.pointer = { x: -1e4, y: -1e4 };
    ringScale.set(0);
  };
  const onDown = (e: PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a,button") || reduce) return;
    live.current.burst = local(e);
  };

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 14, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onPointerDown={onDown}
        className="@container relative isolate overflow-hidden"
        style={{ background: o.background, color: o.text }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: `radial-gradient(60% 45% at 50% 42%, ${o.primary}22, transparent 70%), radial-gradient(40% 30% at 70% 60%, ${o.secondary}14, transparent 70%)` }}
        />
        <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-full border"
          style={{
            x: ringX,
            y: ringY,
            scale: ringScale,
            width: o.repelRadius * 2,
            height: o.repelRadius * 2,
            marginLeft: -o.repelRadius,
            marginTop: -o.repelRadius,
            borderColor: `${o.text}1F`,
            background: `radial-gradient(circle, ${o.secondary}10, transparent 70%)`,
          }}
        />

        <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col items-center justify-center px-6 py-16 text-center @3xl:min-h-[680px] @3xl:px-10">
          <motion.span
            {...enter(0.1)}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] backdrop-blur-md @md:text-[13px]"
            style={{ borderColor: `${o.text}22`, background: `${o.text}08`, color: `${o.text}CC` }}
          >
            <span className="size-1.5 rounded-full" style={{ background: o.secondary, boxShadow: `0 0 12px ${o.secondary}` }} />
            {o.eyebrow}
          </motion.span>

          <h1 className="sr-only">{o.word}</h1>
          <div ref={slotRef} aria-hidden className="my-6 h-[30cqw] max-h-[300px] min-h-[120px] w-full @3xl:my-8" />

          <motion.p {...enter(0.9)} className="max-w-xl text-base leading-relaxed @3xl:text-lg" style={{ color: `${o.text}A6` }}>
            {o.subheadline}
          </motion.p>

          <motion.div {...enter(1.05)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#"
              className="group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full px-7 text-sm font-semibold outline-none transition-transform active:scale-95 focus-visible:ring-4"
              style={{ background: `linear-gradient(120deg, ${o.primary}, ${o.secondary})`, color: o.background, boxShadow: `0 12px 40px -12px ${o.primary}` }}
            >
              <span className="relative z-10">{o.ctaPrimary}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
                <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a
              href="#"
              className="inline-flex h-12 items-center rounded-full border px-7 text-sm font-medium outline-none backdrop-blur-md transition-colors hover:bg-white/10 focus-visible:ring-4"
              style={{ borderColor: `${o.text}26`, color: o.text }}
            >
              {o.ctaSecondary}
            </a>
          </motion.div>

          <motion.p {...enter(1.4)} className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: `${o.text}59` }}>
            {o.hint}
          </motion.p>
        </div>
      </section>
    </MotionConfig>
  );
}
