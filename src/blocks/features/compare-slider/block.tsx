import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, MotionConfig, useInView, useMotionTemplate, useReducedMotion, useSpring, useTransform } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "Designing the Reyad Guide",
  headline: "From a wireframe to the Reyad Guide",
  subheadline: "Drag the divider to compare two stages of the same page.",
  beforeLabel: "Wireframe",
  afterLabel: "Finished design",
  beforeUrl: "",
  afterUrl: "",
  sliderLabel: "Compare the wireframe and final design for the Reyad Guide",
  mockBrand: "Reyad Guide",
  mockHeadline: "Find your next stop in Reyad",
  mockLinks: "Places, Routes, About",
  mockStat: "4 stops",
  start: 50,
  hint: true,
  background: "#0F1115",
  text: "#F3F4F7",
  accent: "#FF4D8D",
  accent2: "#7B5CFF",
};
// @options-end

type Opts = typeof defaults;

/** Accessible before/after: a transparent native range drives a spring that clips the "after" layer. */
export function CompareSlider({ before, after, beforeLabel, afterLabel, label, start = 50, hint = true, accent = defaults.accent, text = defaults.text }: { before: ReactNode; after: ReactNode; beforeLabel: string; afterLabel: string; label: string; start?: number; hint?: boolean; accent?: string; text?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(start);
  const [dragging, setDragging] = useState(false);
  const pos = useSpring(start, { stiffness: 300, damping: 32 });
  const clip = useMotionTemplate`inset(0 0 0 ${pos}%)`;
  const left = useMotionTemplate`${pos}%`;
  const beforeOpacity = useTransform(pos, [10, 30], [0, 1]);
  const afterOpacity = useTransform(pos, [70, 90], [1, 0]);

  useEffect(() => pos.set(value), [value, pos]);
  useEffect(() => setValue(start), [start]);

  // A one-time sweep teaches the interaction when the slider first scrolls into view.
  useEffect(() => {
    if (!inView || !hint || reduce) return;
    const kf = [start, start - 22, start + 18, start];
    const run = animate(0, 1, {
      duration: 1.8,
      delay: 0.4,
      ease: "easeInOut",
      onUpdate: (t) => {
        const seg = Math.min(2, Math.floor(t * 3));
        const local = t * 3 - seg;
        pos.set(kf[seg] + (kf[seg + 1] - kf[seg]) * (0.5 - Math.cos(local * Math.PI) / 2));
      },
    });
    return () => run.stop();
  }, [inView]);

  return (
    <div ref={ref} dir="ltr" className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-[22px]" style={{ cursor: dragging ? "grabbing" : "ew-resize" }}>
      <div className="absolute inset-0">{before}</div>
      <motion.div className="absolute inset-0" style={{ clipPath: clip, WebkitClipPath: clip }}>
        {after}
      </motion.div>

      <motion.span className="pointer-events-none absolute start-4 top-4 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md" style={{ opacity: beforeOpacity, background: "#00000066", color: "#fff" }}>
        {beforeLabel}
      </motion.span>
      <motion.span className="pointer-events-none absolute end-4 top-4 rounded-full px-3 py-1 text-xs font-semibold" style={{ opacity: afterOpacity, background: accent, color: "#fff" }}>
        {afterLabel}
      </motion.span>

      <motion.div aria-hidden className="pointer-events-none absolute inset-y-0 w-0" style={{ left }}>
        <div className="absolute inset-y-0 -left-px w-0.5" style={{ background: text, boxShadow: `0 0 24px ${accent}` }} />
        <motion.div
          className="absolute left-0 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-2xl"
          style={{ background: text, color: "#111" }}
          animate={{ scale: dragging ? 1.15 : 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M8 6l-5 5 5 5M14 6l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </motion.div>

      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={value}
        aria-label={label}
        aria-valuetext={`${Math.round(value)}%`}
        onChange={(e) => setValue(Number(e.target.value))}
        onPointerDown={() => setDragging(true)}
        onPointerUp={() => setDragging(false)}
        onBlur={() => setDragging(false)}
        className="peer absolute inset-0 size-full cursor-[inherit] appearance-none opacity-0"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[22px] ring-inset peer-focus-visible:ring-4" style={{ ["--tw-ring-color" as string]: `${accent}AA` }} />
    </div>
  );
}

export default function CompareSliderSection(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const before = o.beforeUrl ? <img src={o.beforeUrl} alt="" className="size-full object-cover" draggable={false} /> : <MockPage o={o} wire />;
  const after = o.afterUrl ? <img src={o.afterUrl} alt="" className="size-full object-cover" draggable={false} /> : <MockPage o={o} wire={false} />;

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto max-w-5xl px-6 py-20 text-center @3xl:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: o.accent }}>
            {o.eyebrow}
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-5xl">{o.headline}</h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed" style={{ color: `${o.text}8C` }}>
            {o.subheadline}
          </p>
          <motion.div initial={{ opacity: 0, y: 30, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="mt-12 rounded-[28px] p-2" style={{ background: `${o.text}0D`, boxShadow: `0 50px 100px -50px ${o.accent2}` }}>
            <CompareSlider before={before} after={after} beforeLabel={o.beforeLabel} afterLabel={o.afterLabel} label={o.sliderLabel} start={o.start} hint={o.hint} accent={o.accent} text={o.text} />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

/** The same landing page twice: as a grey wireframe and as the finished design. */
function MockPage({ o, wire }: { o: Opts; wire: boolean }) {
  const ink = wire ? "#9AA0AA" : "#14121C";
  const block = (cls: string, color: string, style = {}) => <div className={cls} style={{ background: wire ? "#D9DCE1" : color, ...style }} />;
  return (
    <div className="absolute inset-0 flex flex-col p-[4%] text-start" style={{ background: wire ? "#EEF0F3" : "#FFF8F3", fontFamily: wire ? "ui-monospace, monospace" : undefined }} aria-hidden>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {block("size-5 rounded-md", o.accent)}
          <span className="text-[10px] font-bold @md:text-xs" style={{ color: ink }}>
            {wire ? "▰" : o.mockBrand}
          </span>
        </div>
        <div className="hidden gap-4 @md:flex">
          {o.mockLinks.split(",").map((l, i) => (
            <span key={i} className="text-[10px] @lg:text-xs" style={{ color: wire ? "#A9AEB7" : "#14121CAA" }}>
              {wire ? "———" : l}
            </span>
          ))}
        </div>
        {block("h-6 w-16 rounded-full", "#14121C")}
      </div>
      <div className="mt-[5%] grid flex-1 grid-cols-2 items-center gap-[5%]">
        <div>
          <p className="text-[clamp(14px,3.6cqw,40px)] font-bold leading-[1.05] tracking-tight" style={{ color: ink }}>
            {wire ? "[ ··· ]" : o.mockHeadline}
          </p>
          <div className="mt-[6%] space-y-1.5">
            {block("h-2 w-[90%] rounded-full", "#14121C22")}
            {block("h-2 w-[70%] rounded-full", "#14121C22")}
          </div>
          <div className="mt-[8%] flex gap-2">
            {block("h-8 w-24 rounded-full", o.accent, wire ? { border: "1.5px dashed #A9AEB7" } : { boxShadow: `0 10px 24px -10px ${o.accent}` })}
            {block("h-8 w-20 rounded-full", "#14121C14")}
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[18%]" style={wire ? { background: "#D9DCE1" } : { background: `linear-gradient(140deg, ${o.accent}, ${o.accent2})` }}>
          {wire ? (
            <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 0L100 100M100 0L0 100" stroke="#B8BDC6" strokeWidth="0.6" />
            </svg>
          ) : (
            <>
              <div className="absolute left-[12%] top-[14%] size-[42%] rounded-full" style={{ background: "radial-gradient(circle at 30% 30%, #fff, #FFD3E2 60%, transparent 70%)" }} />
              <div className="absolute bottom-[10%] right-[10%] w-[62%] rounded-2xl bg-white p-[6%] shadow-xl">
                <div className="h-1.5 w-1/2 rounded-full" style={{ background: "#14121C22" }} />
                <p className="mt-2 text-[clamp(10px,2.2cqw,22px)] font-bold" style={{ color: "#14121C" }}>
                  {o.mockStat}
                </p>
                <svg viewBox="0 0 100 30" className="mt-1 w-full">
                  <path d="M0 26 C 20 22, 30 10, 50 14 S 80 4, 100 2" fill="none" stroke={o.accent2} strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
