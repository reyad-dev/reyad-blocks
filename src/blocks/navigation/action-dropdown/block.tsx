import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Archive, ChevronDown, Copy, Pencil, Trash2 } from "lucide-react";

// @options-start
const defaults = {
  stage: "#0E1422", surface: "#192235", text: "#F1F5FF", accent: "#A4B7FF",
  trigger: "Options", edit: "Edit", duplicate: "Duplicate", archive: "Archive", remove: "Delete", selected: "Selected", hint: "A menu for the actions you use every day.", disabled: false, duration: 0.18,
};
// @options-end

type MenuItem = { id: string; label: string; icon?: ReactNode; destructive?: boolean; disabled?: boolean; onSelect: () => void };
type MenuProps = { label: string; items: MenuItem[]; disabled?: boolean; accent?: string; surface?: string; ink?: string; duration?: number };

/** Callback-driven menu with roving focus, outside dismissal and keyboard navigation. */
export function DropdownMenu({ label, items, disabled, accent = defaults.accent, surface = defaults.surface, ink = defaults.text, duration = defaults.duration }: MenuProps) {
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const initialFocus = useRef(0);
  const [open, setOpen] = useState(false);
  const enabled = items.map((item, i) => !item.disabled ? i : -1).filter((i) => i >= 0);
  useEffect(() => {
    if (!open) return;
    refs.current[initialFocus.current]?.focus();
    const dismiss = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  useEffect(() => { if (disabled) setOpen(false); }, [disabled]);
  return <div ref={root} className="relative inline-block max-w-full text-start" style={{ color: ink }}>
    <button ref={trigger} id={`${uid}-trigger`} type="button" disabled={disabled} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? `${uid}-menu` : undefined}
      onPointerDown={(e) => { if (open) e.preventDefault(); }} onClick={() => { initialFocus.current = enabled[0] ?? -1; setOpen((v) => !v); }} onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); initialFocus.current = (e.key === "ArrowUp" ? enabled.at(-1) : enabled[0]) ?? -1; setOpen(true); } }}
      className="flex min-h-12 items-center justify-between gap-7 rounded-xl border px-4 text-[13px] font-medium outline-offset-4 disabled:cursor-not-allowed disabled:opacity-40" style={{ background: surface, borderColor: open ? accent : ink + "25", outlineColor: accent }}>{label}<motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration }}><ChevronDown size={15} aria-hidden="true" /></motion.span></button>
    <AnimatePresence>{open && !disabled && <motion.div id={`${uid}-menu`} role="menu" aria-labelledby={`${uid}-trigger`} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration }} className="absolute start-0 top-full z-20 mt-2 w-[210px] max-w-[calc(100cqw-3rem)] rounded-xl border p-1.5 shadow-[0_16px_40px_#00000050]" style={{ background: surface, borderColor: ink + "25" }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}>
      {items.map((item, i) => <button key={item.id} ref={(el) => { refs.current[i] = el; }} type="button" role="menuitem" disabled={item.disabled} tabIndex={-1}
        onClick={() => { setOpen(false); trigger.current?.focus(); item.onSelect(); }}
        onKeyDown={(e) => {
          if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setOpen(false); trigger.current?.focus(); return; }
          if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) { e.preventDefault(); const pos = enabled.indexOf(i); const next = e.key === "Home" ? enabled[0] : e.key === "End" ? enabled.at(-1)! : enabled[(pos + (e.key === "ArrowDown" ? 1 : -1) + enabled.length) % enabled.length]; refs.current[next]?.focus(); }
        }} className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-start text-xs outline-none hover:bg-white/5 focus-visible:bg-white/10 disabled:opacity-35" style={{ color: item.destructive ? "#FFADAD" : ink }}>{item.icon}<span>{item.label}</span></button>)}
    </motion.div>}</AnimatePresence>
  </div>;
}

export default function ActionDropdown(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [selection, setSelection] = useState("");
  const items = [{ id: "edit", label: o.edit, icon: <Pencil size={14} aria-hidden="true" /> }, { id: "duplicate", label: o.duplicate, icon: <Copy size={14} aria-hidden="true" /> }, { id: "archive", label: o.archive, icon: <Archive size={14} aria-hidden="true" /> }, { id: "delete", label: o.remove, icon: <Trash2 size={14} aria-hidden="true" />, destructive: true }].map((item) => ({ ...item, onSelect: () => setSelection(item.label) }));
  return <MotionConfig reducedMotion="user"><div className="@container min-h-[380px] px-6 py-10 @sm:px-10" style={{ background: o.stage, color: o.text }}>
    <div className="mx-auto w-full max-w-[340px] pt-3"><DropdownMenu label={o.trigger} items={items} disabled={o.disabled} accent={o.accent} surface={o.surface} ink={o.text} duration={o.duration} /><p className="mt-5 text-[11px] leading-relaxed opacity-60" role="status">{selection ? `${o.selected}: ${selection}` : o.hint}</p></div>
  </div></MotionConfig>;
}
