import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useMotionTemplate, useReducedMotion, useSpring } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "Reyad route preview",
  headline: "Plan a day around four Reyad stops",
  subheadline: "Select a point to see an idea for that part of the day.",
  title1: "Morning in old Reyad",
  text1: "Start around Al Masmak Palace and leave time to wander through the nearby streets.",
  title2: "A stop at the museum",
  text2: "Make room for the National Museum and a walk around the historical center.",
  title3: "Coffee in the afternoon",
  text3: "Take a break for Saudi coffee and dates before the next stop.",
  title4: "An evening skyline view",
  text4: "End the route with a view of Reyad’s towers after dark.",
  imageUrl: "",
  positions: "34,14; 84,14; 58,56; 86,91",
  background: "#F5F5F2",
  surface: "#FFFFFF",
  text: "#121417",
  accent: "#2F6BFF",
  tourSeconds: 4,
};
// @options-end

type Opts = typeof defaults;
const EASE = [0.22, 1, 0.36, 1] as const;

export default function HotspotExplorer(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const reduce = useReducedMotion();
  const spots = [
    { title: o.title1, text: o.text1 },
    { title: o.title2, text: o.text2 },
    { title: o.title3, text: o.text3 },
    { title: o.title4, text: o.text4 },
  ].map((s, i) => {
    const [x, y] = (o.positions.split(";")[i] ?? "50,50").split(",").map((n) => Math.max(4, Math.min(96, Number(n) || 50)));
    return { ...s, x, y };
  });
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!touring || reduce) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % spots.length), o.tourSeconds * 1000);
    return () => clearTimeout(id);
  }, [active, touring, reduce, o.tourSeconds, spots.length]);

  const choose = (i: number) => {
    setTouring(false);
    setActive(i);
  };

  // The dimming spotlight glides between hotspots on springs.
  const sx = useSpring(spots[0].x, { stiffness: 120, damping: 20 });
  const sy = useSpring(spots[0].y, { stiffness: 120, damping: 20 });
  useEffect(() => {
    sx.set(spots[active].x);
    sy.set(spots[active].y);
  }, [active, o.positions]);
  const dim = useMotionTemplate`radial-gradient(circle at ${sx}% ${sy}%, transparent 0, transparent 64px, ${o.text}5C 96px)`;
  const s = spots[active];
  const flip = s.x > 56;

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto max-w-6xl px-6 py-20 @3xl:px-10 @3xl:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: o.accent }}>
              {o.eyebrow}
            </p>
            <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-5xl">{o.headline}</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed" style={{ color: `${o.text}99` }}>
              {o.subheadline}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 @3xl:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] @3xl:items-center">
            <ol className="order-2 space-y-2 @3xl:order-1">
              {spots.map((sp, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => choose(i)}
                    aria-current={active === i}
                    className="relative w-full overflow-hidden rounded-2xl p-4 text-start outline-none transition-colors focus-visible:ring-2"
                    style={{ background: active === i ? o.surface : "transparent", boxShadow: active === i ? `0 12px 30px -18px ${o.text}55` : "none" }}
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full font-mono text-xs font-semibold transition-colors" style={{ background: active === i ? o.accent : `${o.text}0F`, color: active === i ? "#fff" : `${o.text}99` }}>
                        {i + 1}
                      </span>
                      <span className="font-semibold">{sp.title}</span>
                    </span>
                    <AnimatePresence initial={false}>
                      {active === i && (
                        <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden ps-10 text-sm leading-relaxed" style={{ color: `${o.text}99` }}>
                          <span className="block pt-2">{sp.text}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                    {active === i && touring && !reduce && (
                      <motion.span key={`bar-${active}`} aria-hidden className="absolute bottom-0 left-0 h-0.5 w-full origin-left rtl:origin-right" style={{ background: o.accent }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: o.tourSeconds, ease: "linear" }} />
                    )}
                  </button>
                </li>
              ))}
            </ol>

            <div ref={stageRef} className="relative order-1 @3xl:order-2">
              <div className="relative overflow-hidden rounded-[28px] p-2" style={{ background: o.surface, boxShadow: `0 40px 80px -40px ${o.text}66` }}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[22px]" dir="ltr">
                  {o.imageUrl ? <img src={o.imageUrl} alt="" className="size-full object-cover" /> : <MockApp o={o} />}
                  <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: dim }} />
                  {spots.map((sp, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => choose(i)}
                      onPointerEnter={() => choose(i)}
                      aria-label={sp.title}
                      className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center outline-none"
                      style={{ left: `${sp.x}%`, top: `${sp.y}%` }}
                    >
                      {active !== i && !reduce && (
                        <motion.span aria-hidden className="absolute inset-0 rounded-full" style={{ background: o.accent }} animate={{ scale: [0.6, 1.5], opacity: [0.5, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.3 }} />
                      )}
                      <motion.span
                        className="relative grid size-7 place-items-center rounded-full border-2 font-mono text-[11px] font-bold"
                        animate={{ scale: active === i ? 1.15 : 1, background: active === i ? o.accent : o.surface, color: active === i ? "#fff" : o.accent }}
                        style={{ borderColor: o.accent }}
                      >
                        {i + 1}
                      </motion.span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Annotation card follows the active hotspot. */}
              <div
                aria-live="polite"
                className="pointer-events-none absolute z-10 hidden w-60 @2xl:block"
                style={{
                  top: `calc(${s.y}% + ${s.y > 60 ? "-12px" : "28px"})`,
                  left: flip ? undefined : `calc(${s.x}% + 8px)`,
                  right: flip ? `calc(${100 - s.x}% + 8px)` : undefined,
                  transform: s.y > 60 ? "translateY(-100%)" : undefined,
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 0.9, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className="rounded-2xl p-4"
                    style={{ transformOrigin: `${flip ? "right" : "left"} ${s.y > 60 ? "bottom" : "top"}`, background: o.text, color: o.background, boxShadow: "0 24px 50px -20px rgba(0,0,0,.5)" }}
                  >
                    <p className="text-sm font-semibold">{s.title}</p>
                    <p className="mt-1 text-xs leading-relaxed opacity-70">{s.text}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

/** Generic app window drawn with divs; replace it by setting `imageUrl`. */
function MockApp({ o }: { o: Opts }) {
  const line = (w: string, op = 0.1) => <div className="h-2 rounded-full" style={{ width: w, background: o.text, opacity: op }} />;
  const bars = [40, 65, 52, 80, 58, 92, 70];
  return (
    <div className="absolute inset-0 flex" style={{ background: `${o.background}` }} aria-hidden>
      <div className="flex w-[18%] flex-col gap-3 border-e p-[2.5%]" style={{ borderColor: `${o.text}10`, background: o.surface }}>
        <div className="mb-2 size-5 rounded-md" style={{ background: o.accent }} />
        {["70%", "55%", "80%", "60%", "45%"].map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="size-2.5 rounded" style={{ background: i === 2 ? o.accent : `${o.text}22` }} />
            {line(w, i === 2 ? 0.35 : 0.12)}
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-[3%] p-[3%]">
        <div className="flex items-center gap-3">
          <div className="flex h-[9%] min-h-6 w-[45%] items-center gap-2 rounded-lg border px-3" style={{ borderColor: `${o.text}14`, background: o.surface }}>
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <circle cx="5" cy="5" r="3.8" stroke={o.text} strokeOpacity=".4" strokeWidth="1.4" />
              <path d="M8 8l2.5 2.5" stroke={o.text} strokeOpacity=".4" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            {line("50%", 0.1)}
          </div>
          <div className="ms-auto flex -space-x-1.5">
            {["#FF8A5B", "#3DD598", "#A78BFA"].map((c) => (
              <span key={c} className="size-6 rounded-full border-2" style={{ background: c, borderColor: o.surface }} />
            ))}
          </div>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-[3%]">
          <div className="col-span-2 flex flex-col rounded-xl p-[4%]" style={{ background: o.surface }}>
            {line("30%", 0.25)}
            <div className="mt-auto flex h-[70%] items-end gap-[4%]">
              {bars.map((h, i) => (
                <motion.div key={i} className="flex-1 rounded-t-md" style={{ background: i === 5 ? o.accent : `${o.accent}33` }} initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-[6%]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-1 flex-col justify-center gap-2 rounded-xl p-[8%]" style={{ background: o.surface }}>
                {line("60%", 0.25)}
                {line("85%", 0.08)}
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-end">
          <div className="h-7 w-[22%] rounded-lg" style={{ background: o.accent }} />
        </div>
      </div>
    </div>
  );
}
