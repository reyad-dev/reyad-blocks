import { useRef } from "react";
import { X } from "lucide-react";
import { BRAND_PRESETS, resetStudioSettings, setStudio, useStudio, type Brand, type MotionFeel } from "@/lib/studio";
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

export default function StudioSettings() {
  const { brand: b, feel, lang } = useStudio();
  const dialog = useRef<HTMLDialogElement>(null);
  const setBrand = (patch: Partial<Brand>) => setStudio((s) => ({ ...s, brand: { ...s.brand, ...patch } }));

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}
        className="inline-flex min-h-11 items-center rounded-full px-2 hover:bg-paper-2 hover:text-ink sm:px-3">
        Studio
      </button>
      <dialog ref={dialog} aria-labelledby="studio-title" className="fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-md overflow-y-auto overscroll-contain rounded-3xl bg-ink p-4 text-white shadow-2xl backdrop:bg-ink/50 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 id="studio-title" className="font-display text-base font-semibold">Studio settings</h2>
          <form method="dialog">
            <button type="submit" aria-label="Close Studio settings" className="grid size-11 place-items-center rounded-full text-white/75 hover:bg-white/10 hover:text-white">
              <X size={18} />
            </button>
          </form>
        </div>

        <button type="button" onClick={resetStudioSettings}
          className="mt-1 inline-flex min-h-11 items-center rounded-lg border border-white/25 px-3 text-sm font-medium text-white hover:bg-white/10">
          Reset to defaults
        </button>

        <div className="mt-3 grid gap-3 min-[400px]:grid-cols-2">
          <label className="grid gap-1 text-sm text-white/75">
            Motion feel
            <select value={feel} onChange={(e) => setStudio((s) => ({ ...s, feel: e.target.value as MotionFeel }))} className="min-h-11 w-full rounded-xl bg-white px-3 text-ink">
              {FEELS.map((f) => <option key={f.value} value={f.value} title={f.title}>{f.label}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-sm text-white/75">
            Preview language
            <select value={lang} onChange={(e) => setStudio((s) => ({ ...s, lang: e.target.value === "ar" ? "ar" : "en" }))} className="min-h-11 w-full rounded-xl bg-white px-3 text-ink">
              <option value="en">English</option>
              <option value="ar" lang="ar">عربي</option>
            </select>
          </label>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/15 pt-4">
          <div>
            <h3 className="font-display text-sm font-semibold">Brand tokens</h3>
            <p className="mt-1 text-xs text-white/65">Applied to block previews, prompts and code.</p>
          </div>
          <label className="flex size-11 shrink-0 cursor-pointer items-center justify-center">
            <input type="checkbox" checked={b.enabled} onChange={(e) => setBrand({ enabled: e.target.checked })} aria-label="Use brand tokens" className="size-5 accent-cobalt" />
          </label>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-2">
          {BRAND_PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setBrand({ ...p.brand, enabled: true })}
              className="group rounded-xl border border-white/10 px-1.5 py-2 text-left hover:border-white/30"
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

        <div className={`mt-5 grid grid-cols-1 gap-x-4 gap-y-3 transition-opacity min-[400px]:grid-cols-2 ${b.enabled ? "" : "opacity-50"}`}>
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
          <label className="col-span-full mt-1 space-y-2 text-xs text-white/70">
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
      </dialog>
    </>
  );
}
