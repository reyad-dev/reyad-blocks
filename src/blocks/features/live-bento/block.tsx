import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { animate, motion, MotionConfig, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "Reyad Guide dashboard",
  headline: "A dashboard for your Reyad itinerary",
  subheadline: "Preview the tools for tracking visits and keeping a route together.",
  t1: "Route activity",
  d1: "Move across the chart to explore sample visits over time.",
  t2: "Guide response time",
  d2: "See a sample load time for the itinerary.",
  t3: "Trip reminders",
  d3: "Turn reminders on as you plan your next stops.",
  t4: "Places on the map",
  d4: "Preview the destinations featured by the guide.",
  t5: "Itinerary checklist",
  d5: "Run through a sample checklist before you head out.",
  t6: "Travel tools",
  d6: "Keep maps, notes, and places together while you plan.",
  reminderSteps: "Save, Schedule, Remind",
  checklistItems: "Route saved, Stops checked, Travel time planned",
  background: "#0C0E14",
  surface: "#141720",
  text: "#EEF0F6",
  accent: "#7C5CFF",
  accent2: "#2EE6A6",
  refreshSeconds: 3,
};
// @options-end

type Opts = typeof defaults;
const EASE = [0.22, 1, 0.36, 1] as const;

export default function LiveBento(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const tiles: { title: string; desc: string; demo: ReactNode; span: string }[] = [
    { title: o.t1, desc: o.d1, demo: <ChartDemo o={o} />, span: "@md:col-span-2" },
    { title: o.t2, desc: o.d2, demo: <SpeedDemo o={o} />, span: "" },
    { title: o.t3, desc: o.d3, demo: <FlowDemo o={o} />, span: "" },
    { title: o.t4, desc: o.d4, demo: <GlobeDemo o={o} />, span: "" },
    { title: o.t5, desc: o.d5, demo: <ScanDemo o={o} />, span: "" },
    { title: o.t6, desc: o.d6, demo: <OrbitDemo o={o} />, span: "@md:col-span-2 @3xl:col-span-3" },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container relative overflow-hidden" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto max-w-6xl px-6 py-20 @3xl:px-10 @3xl:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: o.accent2 }}>
              {o.eyebrow}
            </p>
            <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-5xl">{o.headline}</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed" style={{ color: `${o.text}99` }}>
              {o.subheadline}
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-4 @md:grid-cols-2 @3xl:grid-cols-3">
            {tiles.map((t, i) => (
              <Tile key={i} i={i} o={o} className={t.span} title={t.title} desc={t.desc} wide={i === 5}>
                {t.demo}
              </Tile>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

function Tile({ i, o, className, title, desc, wide, children }: { i: number; o: Opts; className: string; title: string; desc: string; wide: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
      className={`group relative overflow-hidden rounded-3xl p-px ${className}`}
      style={{ background: `radial-gradient(260px circle at var(--mx, -100px) var(--my, -100px), ${o.accent}AA, ${o.text}14 60%)` }}
    >
      <div className={`relative flex h-full flex-col overflow-hidden rounded-[23px] ${wide ? "@3xl:flex-row @3xl:items-center" : ""}`} style={{ background: o.surface }}>
        <div className={`relative min-h-[190px] flex-1 ${wide ? "@3xl:order-2 @3xl:min-h-[220px]" : ""}`}>{children}</div>
        <div className={`relative p-6 pt-2 ${wide ? "@3xl:order-1 @3xl:max-w-sm @3xl:p-8" : ""}`}>
          <h3 className={`font-semibold tracking-tight ${wide ? "text-xl @3xl:text-2xl" : "text-lg"}`}>{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed" style={{ color: `${o.text}8C` }}>
            {desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- 1. Chart: data refreshes, pointer scrubs a value ---------- */
const series = (seed: number) => Array.from({ length: 12 }, (_, i) => 30 + Math.round(40 * Math.abs(Math.sin(seed * 1.7 + i * 0.6)) + 18 * Math.sin(i * 0.9 + seed)));

function ChartDemo({ o }: { o: Opts }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [seed, setSeed] = useState(1);
  const [hover, setHover] = useState<number | null>(null);
  const fillId = useId();
  const W = 600;
  const H = 180;
  const data = series(seed);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * W, H - (v / 100) * H] as const);
  const line = pts.reduce((d, [x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const [x0, y0] = pts[Math.max(0, i - 2)];
    const [x1, y1] = pts[i - 1];
    const [x3, y3] = pts[Math.min(pts.length - 1, i + 1)];
    const c1 = [x1 + (x - x0) / 6, y1 + (y - y0) / 6];
    const c2 = [x - (x3 - x1) / 6, y - (y3 - y1) / 6];
    return `${d} C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }, "");

  useEffect(() => {
    if (!inView || reduce || hover !== null) return;
    const id = setInterval(() => setSeed((s) => s + 1), o.refreshSeconds * 1000);
    return () => clearInterval(id);
  }, [inView, reduce, hover, o.refreshSeconds]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    setHover(Math.max(0, Math.min(data.length - 1, Math.round(x * (data.length - 1)))));
  };
  const p = hover !== null ? pts[hover] : null;

  return (
    <div ref={ref} dir="ltr" className="absolute inset-x-6 bottom-2 top-6 cursor-crosshair" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="size-full overflow-visible">
        <defs>
          <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={o.accent} stopOpacity="0.45" />
            <stop offset="100%" stopColor={o.accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke={o.text} strokeOpacity="0.06" vectorEffect="non-scaling-stroke" />
        ))}
        <motion.path initial={false} animate={{ d: `${line} L${W} ${H} L0 ${H} Z` }} transition={{ duration: 0.9, ease: EASE }} fill={`url(#${fillId})`} />
        <motion.path initial={{ pathLength: 0 }} animate={{ d: line, pathLength: 1 }} transition={{ duration: 0.9, ease: EASE }} fill="none" stroke={o.accent} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        {p && <line x1={p[0]} x2={p[0]} y1="0" y2={H} stroke={o.text} strokeOpacity="0.25" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />}
      </svg>
      {p && hover !== null && (
        <motion.div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-[calc(100%+12px)] rounded-lg px-2.5 py-1 font-mono text-xs font-semibold"
          style={{ left: `${(p[0] / W) * 100}%`, top: `${(p[1] / H) * 100}%`, background: o.text, color: o.background }}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {(data[hover] * 41).toLocaleString("en-US")}
        </motion.div>
      )}
      {p && <span className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2" style={{ left: `${(p[0] / W) * 100}%`, top: `${(p[1] / H) * 100}%`, background: o.surface, borderColor: o.accent }} />}
    </div>
  );
}

/* ---------- 2. Speed gauge: counts up when seen, replays on hover ---------- */
function SpeedDemo({ o }: { o: Opts }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const label = useTransform(v, (x) => Math.round(x).toString());
  const arc = useTransform(v, (x) => 1 - x / 120);
  const run = () => {
    v.set(120);
    animate(v, 38, { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
  };
  useEffect(() => {
    if (inView) run();
  }, [inView]);

  return (
    <div ref={ref} onPointerEnter={run} className="absolute inset-0 grid place-items-center pt-4">
      <div className="relative w-[180px]">
        <svg viewBox="0 0 120 70" className="w-full overflow-visible" aria-hidden>
          <path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke={o.text} strokeOpacity="0.08" strokeWidth="9" strokeLinecap="round" />
          <motion.path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke={o.accent2} strokeWidth="9" strokeLinecap="round" style={{ pathLength: arc }} />
        </svg>
        <p className="absolute inset-x-0 bottom-0 text-center font-semibold tracking-tight">
          <motion.span className="text-4xl tabular-nums">{label}</motion.span>
          <span className="ms-1 text-sm" style={{ color: `${o.text}80` }}>
            ms
          </span>
        </p>
      </div>
    </div>
  );
}

/* ---------- 3. Automation flow: a real switch drives the pipeline ---------- */
function FlowDemo({ o }: { o: Opts }) {
  const [on, setOn] = useState(true);
  const steps = o.reminderSteps.split(",").map((label) => label.trim());
  const nodes = [30, 120, 210].map((x, i) => ({ x, label: steps[i] ?? "" }));
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 pt-4">
      <svg viewBox="0 0 240 60" className="w-full max-w-[260px]" aria-hidden>
        {[0, 1].map((i) => (
          <motion.line
            key={i}
            x1={nodes[i].x + 16}
            x2={nodes[i + 1].x - 16}
            y1="30"
            y2="30"
            stroke={on ? o.accent : o.text}
            strokeOpacity={on ? 1 : 0.2}
            strokeWidth="2"
            strokeDasharray="4 6"
            animate={on ? { strokeDashoffset: [0, -20] } : { strokeDashoffset: 0 }}
            transition={on ? { duration: 0.6, repeat: Infinity, ease: "linear" } : { duration: 0.2 }}
          />
        ))}
        {nodes.map((n, i) => (
          <g key={n.x}>
            <motion.circle cx={n.x} cy="30" r="15" animate={{ fill: on ? o.accent : o.surface, stroke: on ? o.accent : `${o.text}33` }} transition={{ delay: on ? i * 0.12 : 0 }} strokeWidth="1.5" />
            <text x={n.x} y="58" textAnchor="middle" fontSize="8" fill={o.text} fillOpacity="0.55" fontFamily="ui-monospace, monospace">
              {n.label}
            </text>
          </g>
        ))}
        {on && (
          <motion.circle r="4" cy="30" fill={o.accent2} animate={{ cx: [30, 210], opacity: [0, 1, 1, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
        )}
      </svg>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={o.t3}
        onClick={() => setOn((v) => !v)}
        className="flex items-center gap-3 rounded-full py-1.5 pe-4 ps-1.5 text-xs font-semibold outline-none focus-visible:ring-2"
        style={{ background: `${o.text}0D` }}
      >
        <span className="relative flex h-6 w-11 items-center rounded-full px-0.5 transition-colors" style={{ background: on ? o.accent : `${o.text}26`, justifyContent: on ? "flex-end" : "flex-start" }}>
          <motion.span layout transition={{ type: "spring", stiffness: 600, damping: 32 }} className="size-5 rounded-full bg-white" />
        </span>
        <span style={{ color: on ? o.accent2 : `${o.text}80` }}>{on ? "Running" : "Paused"}</span>
      </button>
    </div>
  );
}

/* ---------- 4. Globe: drifting dot sphere with network pings ---------- */
function GlobeDemo({ o }: { o: Opts }) {
  const pings = [
    [30, 38],
    [62, 30],
    [48, 62],
    [72, 58],
    [24, 64],
  ];
  return (
    <div className="absolute inset-0 grid place-items-center pt-4" aria-hidden>
      <div className="relative aspect-square w-[150px] overflow-hidden rounded-full" style={{ boxShadow: `inset -18px -18px 40px ${o.background}, 0 0 60px -10px ${o.accent}66`, background: `${o.accent}14` }}>
        <motion.div
          className="absolute inset-0"
          style={{ backgroundImage: `radial-gradient(${o.text}59 1.1px, transparent 1.4px)`, backgroundSize: "9px 9px" }}
          animate={{ backgroundPositionX: ["0px", "-90px"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, transparent 30%, ${o.surface} 78%)` }} />
        {pings.map(([x, y], i) => (
          <span key={i} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
            <motion.span className="absolute -left-3 -top-3 size-6 rounded-full border" style={{ borderColor: o.accent2 }} animate={{ scale: [0.2, 1.6], opacity: [1, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.4, ease: "easeOut" }} />
            <span className="absolute -left-1 -top-1 size-2 rounded-full" style={{ background: o.accent2 }} />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- 5. Security scan: one click runs a sweep and a checklist ---------- */
function ScanDemo({ o }: { o: Opts }) {
  const [phase, setPhase] = useState<"idle" | "scan" | "done">("idle");
  const [step, setStep] = useState(0);
  const items = o.checklistItems.split(",").map((item) => item.trim()).filter(Boolean);
  useEffect(() => {
    if (phase !== "scan") return;
    if (step >= items.length) {
      setPhase("done");
      return;
    }
    const id = setTimeout(() => setStep((s) => s + 1), 550);
    return () => clearTimeout(id);
  }, [phase, step]);
  const start = () => {
    setStep(0);
    setPhase("scan");
  };
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-5 px-6 pt-4">
      <button type="button" onClick={start} disabled={phase === "scan"} aria-label={o.t5} className="relative grid size-24 shrink-0 place-items-center rounded-full outline-none focus-visible:ring-2" style={{ background: `${o.text}0A` }}>
        {phase === "scan" && (
          <motion.span aria-hidden className="absolute inset-0 rounded-full" style={{ background: `conic-gradient(from 0deg, transparent 70%, ${o.accent2}99)` }} animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
        )}
        <span className="absolute inset-[6px] rounded-full" style={{ background: o.surface }} />
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" className="relative" aria-hidden>
          <path d="M12 2.5l8 3v6c0 4.7-3.4 8.6-8 10-4.6-1.4-8-5.3-8-10v-6z" stroke={phase === "done" ? o.accent2 : o.text} strokeWidth="1.5" strokeLinejoin="round" />
          {phase === "done" && <motion.path d="M8.5 12l2.5 2.5 4.5-5" stroke={o.accent2} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />}
        </svg>
      </button>
      <ul className="space-y-2 text-xs font-medium" aria-live="polite">
        {items.map((it, i) => {
          const ok = phase === "done" || (phase === "scan" && i < step);
          return (
            <li key={it} className="flex items-center gap-2" style={{ color: ok ? o.text : `${o.text}66` }}>
              <motion.span className="grid size-4 place-items-center rounded-full" animate={{ background: ok ? o.accent2 : `${o.text}1A`, scale: ok ? [1.3, 1] : 1 }}>
                {ok && (
                  <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden>
                    <path d="M1.5 4l1.7 1.7L6.5 2.3" stroke={o.background} strokeWidth="1.4" fill="none" strokeLinecap="round" />
                  </svg>
                )}
              </motion.span>
              {it}
            </li>
          );
        })}
        <li className="pt-1 font-mono text-[10px] uppercase tracking-wider" style={{ color: phase === "done" ? o.accent2 : `${o.text}66` }}>
          {phase === "idle" ? "Tap the shield" : phase === "scan" ? "Scanning…" : "All clear"}
        </li>
      </ul>
    </div>
  );
}

/* ---------- 6. Integrations orbit: icons circle a hub, staying upright ---------- */
function OrbitDemo({ o }: { o: Opts }) {
  const apps = ["S", "N", "G", "F", "Z", "L", "H", "D"];
  const colors = [o.accent, o.accent2, "#FF7A59", "#FFC940", "#4DA3FF", "#FF5C8A", "#9B8CFF", "#3DD5F3"];
  const ring = (r: number, list: string[], dur: number, offset: number) => (
    <motion.div className="absolute left-1/2 top-1/2" animate={{ rotate: 360 }} transition={{ duration: dur, repeat: Infinity, ease: "linear" }}>
      <div className="absolute rounded-full border" style={{ width: r * 2, height: r * 2, left: -r, top: -r, borderColor: `${o.text}12` }} />
      {list.map((a, i) => {
        const ang = (i / list.length) * Math.PI * 2;
        return (
          <motion.span
            key={a}
            className="absolute grid size-10 place-items-center rounded-xl text-sm font-bold shadow-lg"
            style={{ left: Math.cos(ang) * r - 20, top: Math.sin(ang) * r - 20, background: colors[(i + offset) % colors.length], color: o.background }}
            animate={{ rotate: -360 }}
            transition={{ duration: dur, repeat: Infinity, ease: "linear" }}
          >
            {a}
          </motion.span>
        );
      })}
    </motion.div>
  );
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {ring(62, apps.slice(0, 3), 18, 0)}
      {ring(108, apps.slice(3), 30, 3)}
      <div className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl" style={{ background: `linear-gradient(135deg, ${o.accent}, ${o.accent2})`, boxShadow: `0 0 50px ${o.accent}88` }}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M6 11h10M11 6v10" stroke={o.background} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
