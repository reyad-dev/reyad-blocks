import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { LayoutTemplate, Palette, X } from "lucide-react";
import { BRAND_PRESETS, setStudio, useStudio, type Brand, type MotionFeel } from "@/lib/studio";
import type { BrandToken } from "@/lib/types";

const FEELS: { value: MotionFeel; label: string; title: string }[] = [
  { value: "calm", label: "Calm", title: "Slower, subtler motion" },
  { value: "lively", label: "Lively", title: "Motion as designed" },
  { value: "wild", label: "Wild", title: "Faster, stronger motion" },
];

const COLOR_TOKENS: { key: Exclude<BrandToken, "radius">; label: string }[] = [
  { key: "primary", label: "Primary" },
  { key: "secondary", label: "Secondary" },
  { key: "tertiary", label: "Tertiary" },
  { key: "background", label: "Background" },
  { key: "surface", label: "Surface" },
  { key: "text", label: "Text" },
];

/** Floating control dock on every page: brand tokens, motion feel, language, page builder. */
export default function StudioDock({ builderHref }: { builderHref: string }) {
  const studio = useStudio();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const bump = useAnimationControls();
  const count = studio.page.length;
  const prevCount = useRef(count);

  useEffect(() => {
    if (count > prevCount.current) bump.start({ scale: [1, 1.35, 1], transition: { duration: 0.45 } });
    prevCount.current = count;
  }, [count, bump]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const setBrand = (patch: Partial<Brand>) => setStudio((s) => ({ ...s, brand: { ...s.brand, ...patch } }));
  const b = studio.brand;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-3 px-4">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="pointer-events-auto w-full max-w-md rounded-3xl bg-ink p-5 text-white shadow-[0_30px_80px_-20px_rgb(22_27_46/0.7)]"
            role="dialog"
            aria-label="Brand tokens"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-sm font-semibold">Brand tokens</p>
                <p className="mt-1 text-xs text-white/55">Applied to every block's preview, prompt and code.</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  role="switch"
                  aria-checked={b.enabled}
                  aria-label="Use brand tokens"
                  onClick={() => setBrand({ enabled: !b.enabled })}
                  className={`relative h-6 w-11 rounded-full transition-colors ${b.enabled ? "bg-cobalt" : "bg-white/20"}`}
                >
                  <span className={`absolute top-0.5 size-5 rounded-full bg-white transition-all duration-300 ${b.enabled ? "left-[22px]" : "left-0.5"}`} />
                </button>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid size-8 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white">
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-2">
              {BRAND_PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setBrand({ ...p.brand, enabled: true })}
                  className="group rounded-2xl border border-white/10 p-2 text-left hover:border-white/30"
                  style={{ background: p.brand.background }}
                >
                  <span className="flex -space-x-1.5">
                    {[p.brand.primary, p.brand.secondary, p.brand.tertiary].map((c) => (
                      <span key={c} className="size-4 rounded-full ring-2 transition-transform group-hover:scale-110" style={{ background: c, ["--tw-ring-color" as string]: p.brand.background }} />
                    ))}
                  </span>
                  <span className="mt-2 block text-[11px]" style={{ color: p.brand.text }}>
                    {p.name}
                  </span>
                </button>
              ))}
            </div>

            <div className={`mt-5 grid grid-cols-2 gap-x-4 gap-y-3 transition-opacity ${b.enabled ? "" : "opacity-50"}`}>
              {COLOR_TOKENS.map(({ key, label }) => (
                <label key={key} className="flex items-center justify-between gap-2 text-xs text-white/70">
                  {label}
                  <span className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] uppercase text-white/45">{b[key]}</span>
                    <input
                      type="color"
                      value={b[key]}
                      onChange={(e) => setBrand({ [key]: e.target.value.toUpperCase(), enabled: true } as Partial<Brand>)}
                      className="size-7 cursor-pointer rounded-full border border-white/20 bg-transparent [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0.5"
                    />
                  </span>
                </label>
              ))}
              <label className="col-span-2 mt-1 space-y-2 text-xs text-white/70">
                <span className="flex justify-between">
                  Corner radius <span className="font-mono text-white">{b.radius}px</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={40}
                  step={2}
                  value={b.radius}
                  onChange={(e) => setBrand({ radius: Number(e.target.value), enabled: true })}
                  className="range w-full"
                  style={{ ["--fill" as string]: `${(b.radius / 40) * 100}%` }}
                />
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.6 }}
        className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-ink/95 p-1.5 text-sm text-white shadow-[0_20px_50px_-15px_rgb(22_27_46/0.6)] backdrop-blur-xl"
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className={`flex h-9 shrink-0 items-center gap-2 rounded-full px-3 transition-colors ${open ? "bg-white text-ink" : "hover:bg-white/10"}`}
        >
          <Palette size={16} />
          <span className="hidden sm:inline">Brand</span>
          <span className={`flex -space-x-1 transition-opacity ${b.enabled ? "" : "opacity-35"}`} aria-hidden>
            {[b.primary, b.secondary, b.tertiary].map((c, i) => (
              <span key={i} className="size-3 rounded-full ring-2 ring-ink" style={{ background: c }} />
            ))}
          </span>
        </button>

        <span className="mx-1 h-5 w-px shrink-0 bg-white/15" aria-hidden />

        <div className="flex shrink-0 items-center" role="radiogroup" aria-label="Motion feel">
          {FEELS.map((f) => (
            <button
              key={f.value}
              type="button"
              role="radio"
              aria-checked={studio.feel === f.value}
              title={f.title}
              onClick={() => setStudio((s) => ({ ...s, feel: f.value }))}
              className={`relative h-9 rounded-full px-3 transition-colors ${studio.feel === f.value ? "text-ink" : "text-white/65 hover:text-white"}`}
            >
              {studio.feel === f.value && <motion.span layoutId="dock-feel" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
              <span className="relative z-10">{f.label}</span>
            </button>
          ))}
        </div>

        <span className="mx-1 h-5 w-px shrink-0 bg-white/15" aria-hidden />

        <button
          type="button"
          onClick={() => setStudio((s) => ({ ...s, lang: s.lang === "ar" ? "en" : "ar" }))}
          title={studio.lang === "ar" ? "Switch previews to English (LTR)" : "Switch previews to Arabic (RTL)"}
          className="relative h-9 shrink-0 overflow-hidden rounded-full px-3 hover:bg-white/10"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={studio.lang}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              className="block"
            >
              {studio.lang === "ar" ? "عربي" : "EN"}
            </motion.span>
          </AnimatePresence>
        </button>

        <span className="mx-1 h-5 w-px shrink-0 bg-white/15" aria-hidden />

        <a href={builderHref} className="flex h-9 shrink-0 items-center gap-2 rounded-full px-3 hover:bg-white/10">
          <LayoutTemplate size={16} />
          <span className="hidden sm:inline">Page</span>
          <motion.span animate={bump} className="grid min-w-5 place-items-center rounded-full bg-cobalt px-1.5 text-xs font-semibold">
            {count}
          </motion.span>
        </a>
      </motion.div>
    </div>
  );
}
