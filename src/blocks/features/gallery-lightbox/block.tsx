import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, LayoutGroup, motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "Reyad places gallery",
  headline: "Eight stops around Reyad",
  items: "Al Masmak|Heritage, Souq Al Zal|Heritage, At-Turaif|Heritage, National Museum|Culture, Saudi coffee|Dining, Kingdom Centre|Skyline, Wadi Hanifah|Outdoors, Reyad at night|Skyline",
  allLabel: "All",
  imageUrls: "",
  closeLabel: "Close",
  prevLabel: "Previous",
  nextLabel: "Next",
  background: "#0E0E10",
  text: "#F5F4F0",
  accent: "#FFD23F",
  accent2: "#FF5E7E",
  accent3: "#4FD1C5",
  spring: 30,
};
// @options-end

type Opts = typeof defaults;
type Item = { i: number; title: string; cat: string; url?: string };

const slide = {
  enter: (d: number) => ({ x: `${d * 100}%`, opacity: 0.4 }),
  center: { x: "0%", opacity: 1 },
  leave: (d: number) => ({ x: `${d * -100}%`, opacity: 0.4 }),
};

export default function GalleryLightbox(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const uid = useId();
  const urls = o.imageUrls.split(",").map((s) => s.trim()).filter(Boolean);
  const items: Item[] = o.items
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s, i) => {
      const [title, cat = ""] = s.split("|").map((x) => x.trim());
      return { i, title, cat, url: urls[i] };
    });
  const cats = [o.allLabel, ...Array.from(new Set(items.map((it) => it.cat).filter(Boolean)))];
  const [filter, setFilter] = useState(o.allLabel);
  const [open, setOpen] = useState<{ origin: number; current: number } | null>(null);
  const [dir, setDir] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTile = useRef<HTMLElement | null>(null);
  const visible = items.filter((it) => filter === o.allLabel || it.cat === filter);
  const spring = { type: "spring" as const, stiffness: 300, damping: o.spring };

  const step = (d: number) => {
    if (!open) return;
    const pos = visible.findIndex((v) => v.i === open.current);
    const next = visible[(pos + d + visible.length) % visible.length];
    setDir(d);
    setOpen({ ...open, current: next.i });
  };
  const close = () => {
    // Fly back to whichever item is showing, not the one that was opened.
    setOpen((v) => (v ? { origin: v.current, current: v.current } : v));
    requestAnimationFrame(() => setOpen(null));
    lastTile.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, visible.length]);

  const current = open ? items[open.current] : null;

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto max-w-6xl px-6 py-20 @3xl:px-10 @3xl:py-24">
          <div className="flex flex-col gap-6 @3xl:flex-row @3xl:items-end @3xl:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: o.accent }}>
                {o.eyebrow}
              </p>
              <h2 className="mt-4 max-w-xl text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-5xl">{o.headline}</h2>
            </div>
            <LayoutGroup id={`${uid}-f`}>
              <div role="tablist" aria-label={o.eyebrow} className="flex w-fit max-w-full shrink-0 gap-1 overflow-x-auto rounded-full p-1" style={{ background: `${o.text}0D` }}>
                {cats.map((c) => (
                  <button key={c} type="button" role="tab" aria-selected={filter === c} onClick={() => setFilter(c)} className="relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium outline-none focus-visible:ring-2">
                    {filter === c && <motion.span layoutId="chip" className="absolute inset-0 rounded-full" style={{ background: o.text }} transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
                    <span className="relative" style={{ color: filter === c ? o.background : `${o.text}B3` }}>
                      {c}
                    </span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
          </div>

          <motion.ul layout className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 @2xl:grid-cols-3 @4xl:grid-cols-4 @3xl:auto-rows-[190px] @3xl:gap-4">
            <AnimatePresence mode="popLayout">
              {visible.map((it, k) => (
                <motion.li key={it.i} layout initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }} transition={spring} className={k % 5 === 0 ? "@2xl:row-span-2" : ""}>
                  <motion.button
                    type="button"
                    layoutId={`${uid}-${it.i}`}
                    onClick={(e) => {
                      lastTile.current = e.currentTarget;
                      setOpen({ origin: it.i, current: it.i });
                    }}
                    transition={spring}
                    className="group relative block size-full overflow-hidden rounded-2xl text-start outline-none focus-visible:ring-4"
                    style={{ ...art(it, o), ["--tw-ring-color" as string]: o.accent }}
                    aria-label={`${it.title}, ${it.cat}`}
                  >
                    <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <span className="absolute bottom-3 start-3 translate-y-2 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      {it.title}
                    </span>
                  </motion.button>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>

        <AnimatePresence>
          {open && current && (
            <motion.div key="lightbox" className="fixed inset-0 z-50 grid place-items-center p-4 @md:p-10" role="dialog" aria-modal="true" aria-label={current.title}>
              <motion.div aria-hidden className="absolute inset-0 backdrop-blur-md" style={{ background: `${o.background}D9` }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
              <motion.div layoutId={`${uid}-${open.origin}`} transition={spring} className="relative w-full max-w-4xl overflow-hidden rounded-3xl" style={{ background: o.background }}>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <AnimatePresence initial={false} custom={dir} mode="popLayout">
                    <motion.div
                      key={current.i}
                      custom={dir}
                      className="absolute inset-0 cursor-grab active:cursor-grabbing"
                      style={art(current, o)}
                      variants={slide}
                      initial="enter"
                      animate="center"
                      exit="leave"
                      transition={{ type: "spring", stiffness: 260, damping: 30 }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.4}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -80) step(1);
                        else if (info.offset.x > 80) step(-1);
                      }}
                    />
                  </AnimatePresence>
                </div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }} className="flex items-center justify-between gap-4 p-5 @md:p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: o.accent }}>
                      {current.cat}
                    </p>
                    <p className="mt-1 text-xl font-semibold tracking-tight @md:text-2xl">{current.title}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {[
                      { d: -1, label: o.prevLabel, path: "M10 3L5 8l5 5" },
                      { d: 1, label: o.nextLabel, path: "M6 3l5 5-5 5" },
                    ].map((b) => (
                      <button key={b.d} type="button" onClick={() => step(b.d)} aria-label={b.label} className="grid size-11 place-items-center rounded-full border outline-none transition-colors hover:bg-white/10 focus-visible:ring-2" style={{ borderColor: `${o.text}26` }}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                          <path d={b.path} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    ))}
                    <button ref={closeRef} type="button" onClick={close} aria-label={o.closeLabel} className="ms-2 grid size-11 place-items-center rounded-full outline-none focus-visible:ring-2" style={{ background: o.text, color: o.background }}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                        <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}

function art(it: Item, o: Opts): CSSProperties {
  if (it.url) return { backgroundImage: `url("${it.url}")`, backgroundSize: "cover", backgroundPosition: "center" };
  const [a, b, c] = [[o.accent, o.accent2, o.accent3], [o.accent2, o.accent3, o.accent], [o.accent3, o.accent, o.accent2]][it.i % 3];
  const bg = o.background;
  const looks = [
    `radial-gradient(70% 60% at 25% 25%, ${a}, transparent 70%), radial-gradient(60% 60% at 80% 75%, ${b}, transparent 70%), ${c}`,
    `radial-gradient(circle at 50% 50%, ${a} 0 18%, transparent 19%), repeating-radial-gradient(circle at 50% 50%, ${b} 0 10px, ${bg} 10px 22px)`,
    `linear-gradient(135deg, ${a} 0 33%, ${b} 33% 66%, ${c} 66%)`,
    `conic-gradient(from 90deg at 30% 70%, ${a}, ${b}, ${c}, ${a})`,
    `radial-gradient(${bg}40 2px, transparent 2.5px) 0 0 / 16px 16px, linear-gradient(180deg, ${b}, ${a})`,
    `repeating-linear-gradient(90deg, ${a} 0 12px, ${bg} 12px 14px), ${a}`,
    `radial-gradient(100% 100% at 100% 0%, ${c}, transparent 60%), radial-gradient(100% 100% at 0% 100%, ${a}, transparent 60%), ${bg}`,
    `linear-gradient(200deg, ${c}, ${b} 60%, ${bg})`,
  ];
  return { background: looks[it.i % looks.length] };
}
