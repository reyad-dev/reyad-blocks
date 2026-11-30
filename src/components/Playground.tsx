import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, Code2, Link2, Monitor, Play, Plus, RotateCcw, Shuffle, Smartphone, Sparkles, Tablet } from "lucide-react";
import type { BlockData, OptionValue, OptionValues } from "@/lib/types";
import { defaultsOf } from "@/lib/types";
import { addToPage, useStudio } from "@/lib/studio";
import { baseValues, diff } from "@/lib/resolve";
import Stage from "./Stage";
import Controls from "./Controls";
import OutputPanel, { type OutputMode } from "./OutputPanel";
import { Segmented, useCopy } from "./ui";

type Device = "desktop" | "tablet" | "mobile";
const WIDTHS: Record<Device, string> = { desktop: "100%", tablet: "768px", mobile: "390px" };

function readHash(defaults: OptionValues): OptionValues {
  const m = location.hash.match(/#o=(.+)$/);
  if (!m) return {};
  try {
    const parsed = JSON.parse(decodeURIComponent(m[1])) as OptionValues;
    return Object.fromEntries(Object.entries(parsed).filter(([k]) => k in defaults));
  } catch {
    return {};
  }
}

/** Harmonious random palette: shared hue offset, varied lightness. */
function randomize(block: BlockData): OptionValues {
  const baseHue = Math.random() * 360;
  const spread = 70 + Math.random() * 80;
  let colorIndex = 0;
  const next: OptionValues = {};
  for (const [k, d] of Object.entries(block.meta.options)) {
    if (d.type === "color") {
      const isBg = /background|surface|bg|stage/i.test(k);
      const h = (baseHue + colorIndex++ * spread) % 360;
      next[k] = isBg ? hsl(h, 45, 6) : hsl(h, 85, 62);
    } else if (d.type === "range" && d.group === "Motion") {
      const step = d.step ?? 1;
      next[k] = Number((d.min + Math.round((Math.random() * (d.max - d.min)) / step) * step).toFixed(3));
    } else if (d.type === "select" && d.group !== "Prices") {
      next[k] = d.values[Math.floor(Math.random() * d.values.length)];
    }
  }
  return next;
}
function hsl(h: number, s: number, l: number) {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const c = l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(c * 255).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

export default function Playground({ block }: { block: BlockData }) {
  const studio = useStudio();
  const defaults = useMemo(() => defaultsOf(block.meta), [block]);
  // Base = defaults + global brand / motion feel / language. The viewer's edits sit on top.
  const base = useMemo(() => baseValues(block.meta, studio), [block, studio.brand, studio.feel, studio.lang]);
  const [overrides, setOverrides] = useState<OptionValues>({});
  const values = useMemo(() => ({ ...base, ...overrides }), [base, overrides]);

  const [device, setDevice] = useState<Device>("desktop");
  const [mode, setMode] = useState<OutputMode>("prompt");
  const [replay, setReplay] = useState(0);
  const [added, setAdded] = useState(false);
  const { copied, copy } = useCopy();

  useEffect(() => setOverrides(readHash(defaults)), [defaults]);
  useEffect(() => {
    const d = diff(overrides, base);
    const hash = Object.keys(d).length ? `#o=${encodeURIComponent(JSON.stringify(d))}` : "";
    history.replaceState(null, "", location.pathname + location.search + hash);
  }, [overrides, base]);

  const set = useCallback((k: string, v: OptionValue) => setOverrides((cur) => ({ ...cur, [k]: v })), []);
  const share = () => {
    // Share links carry the full difference from plain defaults, so they work without the sender's Studio settings.
    const d = diff(values, defaults);
    const url = location.origin + location.pathname + (Object.keys(d).length ? `#o=${encodeURIComponent(JSON.stringify(d))}` : "");
    copy(url);
  };
  const add = () => {
    addToPage(block.id, diff(values, base));
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };
  const toolBtn = "inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-1 text-xs sm:min-h-9 sm:gap-2 sm:px-3.5 sm:text-sm text-ink-soft hover:bg-paper-2 hover:text-ink";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0 space-y-8">
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <Segmented
              id="device"
              value={device}
              onChange={setDevice}
              items={[
                { value: "desktop", label: <Monitor size={16} />, title: "Desktop" },
                { value: "tablet", label: <Tablet size={16} />, title: "Tablet (768px)" },
                { value: "mobile", label: <Smartphone size={16} />, title: "Mobile (390px)" },
              ]}
            />
            <div className="grid w-full grid-cols-4 items-center gap-1 sm:flex sm:w-auto sm:flex-wrap">
              <button type="button" className={toolBtn} onClick={() => setReplay((n) => n + 1)}>
                <Play size={15} /> Replay
              </button>
              <button type="button" className={toolBtn} onClick={() => setOverrides(randomize(block))}>
                <Shuffle size={15} /> Remix
              </button>
              <button type="button" className={toolBtn} onClick={() => setOverrides({})}>
                <RotateCcw size={15} /> Reset
              </button>
              <button type="button" className={toolBtn} onClick={share}>
                <Link2 size={15} /> {copied ? "Copied" : "Share"}
              </button>
              <button type="button" onClick={add} className="col-span-full inline-flex min-h-11 items-center justify-center gap-2 rounded-full sm:ml-1 sm:min-h-9 bg-cobalt px-4 text-sm font-medium text-white hover:bg-cobalt/90">
                {added ? <Check size={15} /> : <Plus size={15} />} {added ? "Added to page" : "Add to page"}
              </button>
            </div>
          </div>
          <div className="overflow-hidden rounded-[28px] bg-[repeating-linear-gradient(45deg,var(--color-paper-2)_0_10px,var(--color-paper)_10px_20px)] ring-1 ring-ink/10">
            <div className={device === "desktop" ? "" : "py-6"}>
              <div className={device === "desktop" ? "" : "mx-auto overflow-hidden rounded-2xl shadow-2xl"} style={{ width: WIDTHS[device], maxWidth: "100%" }}>
                <Stage componentPath={block.componentPath} values={values} replayKey={replay} lang={studio.lang} />
              </div>
            </div>
          </div>
        </div>

        <section>
          <div className="mb-4">
            <Segmented
              id="mode"
              value={mode}
              onChange={setMode}
              items={[
                { value: "prompt", label: <><Sparkles size={15} /> AI prompt</> },
                { value: "code", label: <><Code2 size={15} /> Code</> },
              ]}
            />
          </div>
          <OutputPanel block={block} values={values} mode={mode} lang={studio.lang} />
        </section>
      </div>

      <aside className="min-w-0 lg:sticky lg:top-32 lg:max-h-[calc(100dvh-9rem)] lg:self-start lg:overflow-y-auto">
        <div className="rounded-3xl border border-line bg-white/70 p-4 backdrop-blur sm:p-6">
          <p className="mb-6 text-sm text-ink-soft">
            Changes apply to the preview, the prompt and the code at once.
            {(studio.brand.enabled || studio.feel !== "lively" || studio.lang === "ar") && " Studio settings are already applied."}
          </p>
          <Controls options={block.meta.options} values={values} onChange={set} />
        </div>
      </aside>
    </div>
  );
}
