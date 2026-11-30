import type { OptionDef, OptionValue, OptionValues } from "@/lib/types";

interface Props {
  options: Record<string, OptionDef>;
  values: OptionValues;
  onChange: (key: string, value: OptionValue) => void;
}

export default function Controls({ options, values, onChange }: Props) {
  const groups = new Map<string, [string, OptionDef][]>();
  for (const entry of Object.entries(options)) {
    const g = entry[1].group ?? "Options";
    groups.set(g, [...(groups.get(g) ?? []), entry]);
  }

  return (
    <div className="space-y-7">
      {[...groups].map(([group, entries]) => (
        <fieldset key={group} className="min-w-0 space-y-4">
          <legend className="mb-3 font-display text-xs font-semibold text-ink">{group}</legend>
          {entries.map(([key, def]) => (
            <Control key={key} id={key} def={def} value={values[key]} onChange={(v) => onChange(key, v)} />
          ))}
        </fieldset>
      ))}
    </div>
  );
}

function Control({ id, def, value, onChange }: { id: string; def: OptionDef; value: OptionValue; onChange: (v: OptionValue) => void }) {
  const inputId = `opt-${id}`;
  const label = (
    <label htmlFor={inputId} className="text-sm text-ink-soft">
      {def.label}
    </label>
  );
  const field = "w-full rounded-xl border border-line bg-white px-3 py-2 text-base text-ink sm:text-sm placeholder:text-ink-soft/60";

  switch (def.type) {
    case "color":
      return (
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          {label}
          <div className="flex items-center gap-2">
            <input
              aria-label={`${def.label} hex`}
              value={String(value)}
              onChange={(e) => /^#[0-9a-fA-F]{6}$/.test(e.target.value) && onChange(e.target.value)}
              className="w-20 rounded-lg border border-line bg-white px-2 py-1 font-mono text-xs uppercase"
            />
            <input id={inputId} type="color" value={String(value)} onChange={(e) => onChange(e.target.value.toUpperCase())} className="size-8 cursor-pointer rounded-full border border-line bg-transparent [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0.5" />
          </div>
        </div>
      );
    case "range": {
      const n = Number(value);
      const fill = ((n - def.min) / (def.max - def.min)) * 100;
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            {label}
            <span className="font-mono text-xs text-ink">
              {n}
              {def.unit}
            </span>
          </div>
          <input
            id={inputId}
            type="range"
            min={def.min}
            max={def.max}
            step={def.step ?? 1}
            value={n}
            onChange={(e) => onChange(Number(e.target.value))}
            className="range w-full"
            style={{ ["--fill" as string]: `${fill}%` }}
          />
        </div>
      );
    }
    case "toggle":
      return (
        <div className="flex items-center justify-between">
          {label}
          <button
            id={inputId}
            type="button"
            role="switch"
            aria-checked={Boolean(value)}
            onClick={() => onChange(!value)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${value ? "bg-cobalt" : "bg-line"}`}
          >
            <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-all duration-300 ${value ? "left-[22px]" : "left-0.5"}`} />
          </button>
        </div>
      );
    case "select":
      return (
        <div className="space-y-2">
          {label}
          <div className="flex flex-wrap gap-1.5">
            {def.values.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => onChange(v)}
                aria-pressed={v === value}
                className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                  v === value ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-soft hover:border-ink/40"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      );
    case "textarea":
      return (
        <div className="space-y-2">
          {label}
          <textarea id={inputId} rows={3} value={String(value)} onChange={(e) => onChange(e.target.value)} className={`${field} resize-y`} />
        </div>
      );
    default:
      return (
        <div className="space-y-2">
          {label}
          <input id={inputId} value={String(value)} onChange={(e) => onChange(e.target.value)} className={field} />
        </div>
      );
  }
}
