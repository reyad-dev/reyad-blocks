import { useEffect, useId, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { AnimatePresence, motion, MotionConfig, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";

// @options-start
const defaults = {
  wordmark: "Reyad Guide",
  tagline: "A city guide for curious afternoons and open weekends.",
  col1Title: "Explore",
  col1Links: "Districts, Landmarks, Culture, Dining",
  col2Title: "Plan a visit",
  col2Links: "Walking routes, Museums, Coffee stops, Family outings",
  col3Title: "About the guide",
  col3Links: "About us, City notes, Contact",
  newsletterTitle: "Reyad ideas for your next weekend",
  emailPlaceholder: "Email address",
  subscribeLabel: "Subscribe",
  subscribedText: "You’re on the Reyad Guide list.",
  copyright: "© 2026 Reyad Guide",
  legalLinks: "Privacy, Terms, Cookies",
  backToTop: "Back to top",
  background: "#0D0D0D",
  text: "#EDEBE6",
  accent: "#FF4F00",
  accent2: "#FFC8A8",
  lift: 0.14,
};
// @options-end

type Opts = typeof defaults;
const EASE = [0.22, 1, 0.36, 1] as const;
const links = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);

export default function GiantWordmarkFooter(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const reduce = useReducedMotion();
  const inputId = useId();
  const [joined, setJoined] = useState(false);
  const markRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(markRef, { once: true, amount: 0.3 });
  const [fontPx, setFontPx] = useState<number | null>(null);

  // Measure once at a known size, then scale so the wordmark spans the container edge to edge.
  useEffect(() => {
    const mark = markRef.current;
    const row = rowRef.current;
    if (!mark || !row) return;
    const fit = () => {
      const current = parseFloat(getComputedStyle(row).fontSize);
      const natural = row.scrollWidth;
      const target = mark.clientWidth - 24;
      // Short words would balloon, so the height is capped at a quarter of the width.
      if (natural > 0 && target > 0) setFontPx(Math.max(24, Math.min(mark.clientWidth * 0.24, (current * target) / natural)));
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(mark);
    return () => ro.disconnect();
  }, [o.wordmark]);

  const px = useMotionValue(-9999);
  const py = useMotionValue(50);
  const sx = useSpring(px, { stiffness: 200, damping: 30 });
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set(e.clientX - r.left);
    py.set(((e.clientY - r.top) / r.height) * 100);
  };

  // Joined scripts animate as one unit so letters stay connected.
  const joinedScript = /[؀-ۿ]/.test(o.wordmark);
  const units = joinedScript ? [o.wordmark] : Array.from(o.wordmark);
  const size = Math.min(30, 160 / Math.max(3, Array.from(o.wordmark).length));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    // Demo only: connect your newsletter provider here.
    setJoined(true);
  };
  const cols = [
    { title: o.col1Title, items: links(o.col1Links) },
    { title: o.col2Title, items: links(o.col2Links) },
    { title: o.col3Title, items: links(o.col3Links) },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <footer className="@container relative overflow-hidden" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto max-w-6xl px-6 pt-20 @3xl:px-10">
          <div className="grid grid-cols-1 gap-12 @3xl:grid-cols-[1.3fr_2fr]">
            <div>
              <p className="max-w-xs text-2xl font-semibold leading-tight tracking-tight">{o.tagline}</p>
              <p className="mt-8 text-sm font-medium" style={{ color: `${o.text}99` }}>
                {o.newsletterTitle}
              </p>
              <AnimatePresence mode="wait" initial={false}>
                {joined ? (
                  <motion.p key="ok" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex h-12 items-center gap-2 text-sm font-semibold" style={{ color: o.accent2 }}>
                    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                      <circle cx="9" cy="9" r="8" fill={o.accent} />
                      <motion.path d="M5.5 9.3l2.3 2.3L12.6 6.8" stroke={o.background} strokeWidth="1.8" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.1 }} />
                    </svg>
                    {o.subscribedText}
                  </motion.p>
                ) : (
                  <motion.form key="form" onSubmit={submit} exit={{ opacity: 0 }} className="mt-3 flex max-w-sm items-center gap-2 border-b pb-2 transition-colors focus-within:border-current" style={{ borderColor: `${o.text}33` }}>
                    <label htmlFor={inputId} className="sr-only">
                      {o.emailPlaceholder}
                    </label>
                    <input id={inputId} type="email" required placeholder={o.emailPlaceholder} className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:opacity-40" />
                    <button type="submit" className="group flex items-center gap-1.5 text-sm font-semibold outline-none focus-visible:underline" style={{ color: o.accent }}>
                      {o.subscribeLabel}
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
                        <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
            <nav className="grid grid-cols-2 gap-8 @md:grid-cols-3" aria-label={o.wordmark}>
              {cols.map((c) => (
                <div key={c.title}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: `${o.text}66` }}>
                    {c.title}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {c.items.map((l) => (
                      <li key={l}>
                        <a href="#" className="group relative inline-block text-sm outline-none focus-visible:underline" style={{ color: `${o.text}CC` }}>
                          {l}
                          <span aria-hidden className="absolute -bottom-0.5 start-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right" style={{ background: o.accent }} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>

        <div ref={markRef} onPointerMove={onMove} onPointerLeave={() => px.set(-9999)} className="relative mt-16 select-none px-3" aria-hidden>
          <div ref={rowRef} className="mx-auto flex w-max justify-center whitespace-nowrap font-black leading-[0.8] tracking-[-0.06em]" style={{ fontSize: fontPx ? `${fontPx}px` : `${size}cqw` }}>
            {units.map((ch, i) => (
              <Letter key={`${ch}-${i}`} ch={ch} i={i} px={sx} py={py} o={o} show={inView || !!reduce} lift={reduce ? 0 : o.lift} />
            ))}
          </div>
        </div>

        <div className="mx-auto flex max-w-6xl flex-col gap-4 border-t px-6 py-6 text-xs @md:flex-row @md:items-center @md:justify-between @3xl:px-10" style={{ borderColor: `${o.text}1A`, color: `${o.text}80` }}>
          <p>{o.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            {links(o.legalLinks).map((l) => (
              <a key={l} href="#" className="outline-none transition-colors hover:text-current focus-visible:underline">
                {l}
              </a>
            ))}
            <motion.a href="#" whileHover="hover" className="flex items-center gap-2 font-semibold outline-none focus-visible:underline" style={{ color: o.text }}>
              {o.backToTop}
              <span className="grid size-7 place-items-center overflow-hidden rounded-full" style={{ background: o.accent, color: o.background }}>
                <motion.svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden variants={{ hover: { y: [0, -14, 14, 0], transition: { duration: 0.45, times: [0, 0.45, 0.46, 1] } } }}>
                  <path d="M6 10V2m0 0L2.5 5.5M6 2l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </span>
            </motion.a>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}

/** One wordmark letter: rises in on reveal, lifts as the cursor passes and catches the spotlight. */
function Letter({ ch, i, px, py, o, show, lift }: { ch: string; i: number; px: MotionValue<number>; py: MotionValue<number>; o: Opts; show: boolean; lift: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const box = useRef({ left: 0, width: 0 });
  useEffect(() => {
    // offsetLeft is relative to the positioned wordmark row, the same box the pointer is measured in.
    const measure = () => {
      if (ref.current) box.current = { left: ref.current.offsetLeft, width: ref.current.offsetWidth };
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (ref.current?.parentElement?.parentElement) ro.observe(ref.current.parentElement.parentElement);
    return () => ro.disconnect();
  }, []);
  const near = useTransform(px, (x) => Math.max(0, 1 - Math.abs(x - box.current.left - box.current.width / 2) / 220));
  const y = useTransform(near, (n) => `${-n * lift}em`);
  const scaleY = useTransform(near, (n) => 1 + n * lift * 1.2);
  // Each letter offsets the shared spotlight by its own position, so the glow reads as one light.
  const lx = useTransform(px, (x) => x - box.current.left);
  const spot = useMotionTemplate`radial-gradient(260px circle at ${lx}px ${py}%, ${o.accent}, ${o.accent2} 35%, ${o.text} 70%)`;

  return (
    // Clipped only below the baseline: hides the reveal, but leaves room for the lift.
    <span className="inline-block pb-[0.04em]" style={{ clipPath: "inset(-1em -0.3em 0 -0.3em)" }}>
      <motion.span
        ref={ref}
        className="inline-block origin-bottom whitespace-pre"
        style={{ y, scaleY, backgroundImage: spot, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
        initial={{ translateY: "105%" }}
        animate={{ translateY: show ? "0%" : "105%" }}
        transition={{ duration: 1, delay: i * 0.05, ease: EASE }}
      >
        {ch}
      </motion.span>
    </span>
  );
}
