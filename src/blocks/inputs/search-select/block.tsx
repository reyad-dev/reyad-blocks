import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Check, ChevronDown, Search } from "lucide-react";

// @options-start
const defaults = {
  stage: "#0E1422", surface: "#192235", text: "#F1F5FF", accent: "#A4B7FF",
  label: "Reyad neighborhood", placeholder: "Choose a neighborhood", searchLabel: "Search neighborhoods", empty: "No neighborhoods found.", choices: "Al Olaya\nAl Malaz\nAl Murabba\nAl Batha\nAl Sulaymaniyah", hint: "Search, or use the arrow keys to choose.", selectedLabel: "Selected", disabled: false, duration: 0.18,
};
// @options-end

type SelectItem = { value: string; label: string };
type SelectProps = { label: string; items: SelectItem[]; value: string; onValueChange: (value: string) => void; placeholder?: string; searchLabel?: string; emptyLabel?: string; disabled?: boolean; name?: string; accent?: string; surface?: string; ink?: string; duration?: number };

/** Controlled select with a searchable listbox and form-compatible hidden value. */
export function SearchSelect({ label, items, value, onValueChange, placeholder = defaults.placeholder, searchLabel = defaults.searchLabel, emptyLabel = defaults.empty, disabled, name, accent = defaults.accent, surface = defaults.surface, ink = defaults.text, duration = defaults.duration }: SelectProps) {
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const filtered = useMemo(() => items.filter((i) => i.label.toLocaleLowerCase().includes(query.toLocaleLowerCase())), [items, query]);
  const index = Math.min(active, Math.max(0, filtered.length - 1));
  useEffect(() => {
    if (!open) return;
    search.current?.focus();
    const dismiss = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  useEffect(() => { if (disabled) setOpen(false); }, [disabled]);
  useEffect(() => { if (open && filtered[index]) document.getElementById(`${uid}-option-${encodeURIComponent(filtered[index].value)}`)?.scrollIntoView({ block: "nearest" }); }, [index, open, uid, filtered]);
  const choose = (item: SelectItem) => { onValueChange(item.value); setOpen(false); trigger.current?.focus(); };
  return <div ref={root} className="relative min-w-0 w-full" style={{ color: ink }}>
    <label id={`${uid}-label`} htmlFor={`${uid}-trigger`} className="mb-2.5 block text-xs font-medium">{label}</label>
    {name && <input type="hidden" name={name} value={value} disabled={disabled} />}
    <button ref={trigger} id={`${uid}-trigger`} type="button" disabled={disabled} aria-labelledby={`${uid}-label ${uid}-value`} aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? `${uid}-list` : undefined}
      onClick={() => { setQuery(""); setActive(Math.max(0, items.findIndex((i) => i.value === value))); setOpen((v) => !v); }}
      onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setQuery(""); setActive(e.key === "ArrowUp" ? items.length - 1 : Math.max(0, items.findIndex((i) => i.value === value))); setOpen(true); } }}
      className="flex min-h-12 w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-start text-[13px] outline-offset-4 disabled:cursor-not-allowed disabled:opacity-40" style={{ background: surface, borderColor: open ? accent : ink + "25", outlineColor: accent }}>
      <span id={`${uid}-value`} className="min-w-0 break-words" style={{ opacity: value ? 1 : 0.6 }}>{items.find((i) => i.value === value)?.label ?? placeholder}</span><motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration }} className="shrink-0"><ChevronDown size={16} aria-hidden="true" /></motion.span>
    </button>
    <AnimatePresence>{open && !disabled && <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration }} className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-xl border shadow-[0_18px_45px_#00000050]" style={{ background: surface, borderColor: ink + "25" }}>
      <div className="flex items-center gap-2 border-b px-3 py-3" style={{ borderColor: ink + "15" }}><Search size={14} className="shrink-0 opacity-50" aria-hidden="true" /><input ref={search} role="combobox" aria-label={searchLabel} aria-expanded="true" aria-autocomplete="list" aria-controls={`${uid}-list`} aria-activedescendant={filtered[index] ? `${uid}-option-${encodeURIComponent(filtered[index].value)}` : undefined} value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }} placeholder={searchLabel}
        onKeyDown={(e) => {
          if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) { e.preventDefault(); setActive(e.key === "Home" ? 0 : e.key === "End" ? Math.max(0, filtered.length - 1) : (index + (e.key === "ArrowDown" ? 1 : -1) + filtered.length) % (filtered.length || 1)); }
          if (e.key === "Enter") { e.preventDefault(); if (filtered[index]) choose(filtered[index]); }
          if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setOpen(false); trigger.current?.focus(); }
          if (e.key === "Tab") setOpen(false);
        }} className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-current/50" /></div>
      <ul id={`${uid}-list`} role="listbox" aria-labelledby={`${uid}-label`} className="max-h-[180px] overflow-y-auto p-1.5">
        {filtered.map((item, i) => <li key={item.value} id={`${uid}-option-${encodeURIComponent(item.value)}`} role="option" aria-selected={value === item.value} onPointerMove={() => setActive(i)}>
          <button type="button" tabIndex={-1} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(item)} className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-start text-xs" style={{ background: index === i ? accent + "20" : "transparent", color: index === i ? accent : ink }}><span>{item.label}</span>{value === item.value && <Check size={14} className="shrink-0" aria-hidden="true" />}</button>
        </li>)}
        {!filtered.length && <li role="presentation" className="px-3 py-5 text-center text-xs opacity-60">{emptyLabel}</li>}
      </ul>
    </motion.div>}</AnimatePresence>
  </div>;
}

export default function SearchSelectDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [value, setValue] = useState("");
  const items = useMemo(() => o.choices.split("\n").map((label) => label.trim()).filter(Boolean).map((label, i) => ({ value: String(i), label })), [o.choices]);
  useEffect(() => { if (value && !items.some((i) => i.value === value)) setValue(""); }, [items, value]);
  return <MotionConfig reducedMotion="user"><div className="@container" style={{ background: o.stage, color: o.text }}><div className="min-h-[420px] px-6 py-10 @sm:px-10">
    <div className="mx-auto w-full max-w-[340px] pt-2"><SearchSelect label={o.label} items={items} value={value} onValueChange={setValue} placeholder={o.placeholder} searchLabel={o.searchLabel} emptyLabel={o.empty} disabled={o.disabled} accent={o.accent} surface={o.surface} ink={o.text} duration={o.duration} /><p className="mt-4 text-[11px] leading-relaxed opacity-60" role="status">{value ? `${o.selectedLabel}: ${items.find((i) => i.value === value)?.label ?? ""}` : o.hint}</p></div>
  </div></div></MotionConfig>;
}
