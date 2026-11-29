import { useEffect, useId, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, MotionConfig, useMotionValue, useSpring, useTransform } from "framer-motion";

// @options-start
const defaults = {
  productName: "Reyad Explorer Bottle",
  tagline: "A reusable steel bottle for walks through Reyad.",
  colorNames: "Sunset, Sky, Palm, Sand, Night",
  colorHexes: "#FF6F59, #2F80ED, #2E7D5B, #E3C08D, #23263A",
  finishes: "Matte, Gloss, Metallic",
  sizes: "500 ml:49, 750 ml:59, 1 L:69",
  colorLabel: "Color",
  finishLabel: "Finish",
  sizeLabel: "Size",
  engraveLabel: "Engraving",
  engravePlaceholder: "Add a name or place",
  addLabel: "Add to cart",
  addedLabel: "Added",
  currency: "SAR ",
  background: "#EFEDE8",
  surface: "#FFFFFF",
  text: "#151515",
  fillSeconds: 0.9,
};
// @options-end

type Opts = typeof defaults;
const EASE = [0.22, 1, 0.36, 1] as const;
const list = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);
const BODY = "M58 120 Q58 108 70 108 L130 108 Q142 108 142 120 L146 352 Q146 372 126 372 L74 372 Q54 372 54 352 Z";

export default function ProductCustomizer(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const uid = useId().replace(/:/g, "");
  const names = list(o.colorNames);
  const hexes = list(o.colorHexes).filter((h) => /^#[0-9a-f]{6}$/i.test(h));
  const colors = hexes.map((hex, i) => ({ hex, name: names[i] ?? hex }));
  const finishes = list(o.finishes);
  const sizes = list(o.sizes).map((s) => {
    const at = s.lastIndexOf(":");
    return { name: at < 0 ? s : s.slice(0, at).trim(), price: Number(s.slice(at + 1)) || 0 };
  });

  const [color, setColor] = useState(0);
  const [fills, setFills] = useState([{ id: 0, hex: colors[0]?.hex ?? "#888888" }]);
  const [finish, setFinish] = useState(0);
  const [size, setSize] = useState(Math.min(1, sizes.length - 1));
  const [name, setName] = useState("");
  const [added, setAdded] = useState(false);
  const hex = colors[color]?.hex ?? "#888888";
  const price = (sizes[size]?.price ?? 0) + (name ? 5 : 0);

  useEffect(() => {
    if (!added) return;
    const id = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(id);
  }, [added]);

  const pick = (i: number) => {
    if (i === color) return;
    setColor(i);
    // Each pick pours a new layer of color over the last one.
    setFills((f) => [...f.slice(-2), { id: (f.at(-1)?.id ?? 0) + 1, hex: colors[i].hex }]);
  };

  // Gentle pointer tilt on the product stage.
  const px = useMotionValue(0);
  const rot = useSpring(useTransform(px, [-1, 1], [-8, 8]), { stiffness: 120, damping: 14 });
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
  };
  const scaleY = [0.82, 1, 1.14][size] ?? 1;

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 @3xl:grid-cols-2 @3xl:px-10 @3xl:py-20">
          <div onPointerMove={onMove} onPointerLeave={() => px.set(0)} className="relative grid aspect-square place-items-center overflow-hidden rounded-[32px]" style={{ background: `radial-gradient(60% 55% at 50% 45%, ${hex}33, transparent 70%), ${o.surface}` }}>
            <motion.div aria-hidden className="absolute bottom-[12%] h-6 w-[38%] rounded-[50%] blur-xl" animate={{ background: `${hex}88`, scaleX: scaleY }} transition={{ duration: 0.6 }} />
            <motion.svg viewBox="0 0 200 400" className="absolute inset-x-0 top-[7%] mx-auto h-[80%] w-full overflow-visible" style={{ rotate: rot, originY: "100%" }} aria-hidden>
              <defs>
                <clipPath id={`${uid}-body`}>
                  <path d={BODY} />
                </clipPath>
                <linearGradient id={`${uid}-gloss`} x1="0" x2="1">
                  <stop offset="0" stopColor="#000" stopOpacity="0.25" />
                  <stop offset="0.22" stopColor="#fff" stopOpacity="0.55" />
                  <stop offset="0.3" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.85" stopColor="#000" stopOpacity="0.05" />
                  <stop offset="1" stopColor="#000" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id={`${uid}-metal`} x1="0" x2="1">
                  <stop offset="0" stopColor="#000" stopOpacity="0.35" />
                  <stop offset="0.18" stopColor="#fff" stopOpacity="0.45" />
                  <stop offset="0.35" stopColor="#000" stopOpacity="0.1" />
                  <stop offset="0.55" stopColor="#fff" stopOpacity="0.35" />
                  <stop offset="0.75" stopColor="#000" stopOpacity="0.15" />
                  <stop offset="1" stopColor="#000" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id={`${uid}-matte`} x1="0" x2="1">
                  <stop offset="0" stopColor="#000" stopOpacity="0.18" />
                  <stop offset="0.35" stopColor="#fff" stopOpacity="0.12" />
                  <stop offset="1" stopColor="#000" stopOpacity="0.22" />
                </linearGradient>
              </defs>
              <motion.g animate={{ scaleY }} transition={{ type: "spring", stiffness: 160, damping: 16 }} style={{ originY: "100%", originX: "50%" }}>
                {/* Cap */}
                <rect x="72" y="58" width="56" height="54" rx="12" fill={o.text} />
                <rect x="84" y="46" width="32" height="16" rx="6" fill={o.text} />
                <rect x="72" y="58" width="56" height="54" rx="12" fill={`url(#${uid}-gloss)`} opacity="0.6" />
                {/* Body: each new color rises like liquid over the previous one */}
                <g clipPath={`url(#${uid}-body)`}>
                  {fills.map((f, i) => (
                    <motion.g key={f.id} initial={i === 0 ? false : { y: 300 }} animate={{ y: 0 }} transition={{ duration: o.fillSeconds, ease: EASE }}>
                      <motion.path
                        d="M-100 100 Q-75 88 -50 100 T0 100 T50 100 T100 100 T150 100 T200 100 T250 100 T300 100 V420 H-100 Z"
                        fill={f.hex}
                        animate={{ x: [0, 100] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                      />
                    </motion.g>
                  ))}
                  <rect x="40" y="100" width="120" height="280" fill={`url(#${uid}-${["matte", "gloss", "metal"][finish] ?? "matte"})`} />
                  {finish === 0 && <rect x="40" y="100" width="120" height="280" fill="#000" opacity="0.04" />}
                </g>
                <AnimatePresence>
                  {name && (
                    <motion.text key="name" x="100" y="250" textAnchor="middle" fontSize="15" fontWeight="600" letterSpacing="2" fill="#fff" fillOpacity="0.85" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ mixBlendMode: "overlay" }}>
                      {name.toUpperCase()}
                    </motion.text>
                  )}
                </AnimatePresence>
              </motion.g>
            </motion.svg>
            <span className="absolute bottom-5 start-5 rounded-full px-3 py-1 text-xs font-semibold" style={{ background: `${o.text}0D` }}>
              {colors[color]?.name} · {finishes[finish]} · {sizes[size]?.name}
            </span>
          </div>

          <div>
            <h2 className="text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-5xl">{o.productName}</h2>
            <p className="mt-3 max-w-md text-base leading-relaxed" style={{ color: `${o.text}99` }}>
              {o.tagline}
            </p>
            <p className="mt-5 text-3xl font-semibold tabular-nums" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={price} className="inline-block" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }}>
                  {o.currency}
                  {price}
                </motion.span>
              </AnimatePresence>
            </p>

            <Group label={`${o.colorLabel} — ${colors[color]?.name ?? ""}`} o={o}>
              <LayoutGroup id={`${uid}-c`}>
                <div role="radiogroup" aria-label={o.colorLabel} className="flex flex-wrap gap-3">
                  {colors.map((c, i) => (
                    <button key={c.hex} type="button" role="radio" aria-checked={color === i} aria-label={c.name} onClick={() => pick(i)} className="relative grid size-11 place-items-center rounded-full outline-none focus-visible:ring-2" style={{ ["--tw-ring-color" as string]: o.text }}>
                      {color === i && <motion.span layoutId="ring" className="absolute inset-0 rounded-full border-2" style={{ borderColor: o.text }} transition={{ type: "spring", stiffness: 500, damping: 34 }} />}
                      <motion.span whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }} className="size-8 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, #ffffff66, ${c.hex} 55%)`, boxShadow: `inset 0 0 0 1px ${o.text}14` }} />
                    </button>
                  ))}
                </div>
              </LayoutGroup>
            </Group>

            <Group label={o.finishLabel} o={o}>
              <Segmented options={finishes} value={finish} onChange={setFinish} o={o} id={`${uid}-f`} />
            </Group>
            <Group label={o.sizeLabel} o={o}>
              <Segmented options={sizes.map((s) => s.name)} value={size} onChange={setSize} o={o} id={`${uid}-s`} />
            </Group>

            <Group label={o.engraveLabel} o={o}>
              <div className="relative">
                <input value={name} maxLength={12} onChange={(e) => setName(e.target.value)} placeholder={o.engravePlaceholder} aria-label={o.engraveLabel} className="h-12 w-full rounded-2xl border bg-transparent px-4 text-sm outline-none transition-colors focus:border-current" style={{ borderColor: `${o.text}26` }} />
                <span className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 font-mono text-xs" style={{ color: `${o.text}66` }}>
                  {name.length}/12
                </span>
              </div>
            </Group>

            <motion.button type="button" onClick={() => setAdded(true)} whileTap={{ scale: 0.97 }} className="relative mt-8 flex h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-2xl text-sm font-semibold outline-none focus-visible:ring-4" animate={{ background: hex }} style={{ color: "#fff" }} transition={{ duration: 0.5 }}>
              <motion.svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden key={added ? "a" : "b"} initial={{ y: added ? -16 : 0 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 500, damping: 12 }}>
                {added ? <path d="M5 10.5l3.2 3.2L15 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M4 6h12l-1 10H5zM7.5 6V5a2.5 2.5 0 015 0v1" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />}
              </motion.svg>
              <span role="status">{added ? o.addedLabel : o.addLabel}</span>
            </motion.button>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

function Group({ label, o, children }: { label: string; o: Opts; children: ReactNode }) {
  return (
    <div className="mt-7">
      <p className="mb-3 text-sm font-semibold" style={{ color: `${o.text}CC` }}>
        {label}
      </p>
      {children}
    </div>
  );
}

function Segmented({ options, value, onChange, o, id }: { options: string[]; value: number; onChange: (i: number) => void; o: Opts; id: string }) {
  return (
    <LayoutGroup id={id}>
      <div role="radiogroup" className="inline-flex flex-wrap gap-1 rounded-2xl p-1" style={{ background: `${o.text}0A` }}>
        {options.map((opt, i) => (
          <button key={opt} type="button" role="radio" aria-checked={value === i} onClick={() => onChange(i)} className="relative rounded-xl px-4 py-2.5 text-sm font-medium outline-none focus-visible:ring-2">
            {value === i && <motion.span layoutId="pill" className="absolute inset-0 rounded-xl shadow-sm" style={{ background: o.surface }} transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
            <span className="relative" style={{ color: value === i ? o.text : `${o.text}80` }}>
              {opt}
            </span>
          </button>
        ))}
      </div>
    </LayoutGroup>
  );
}
