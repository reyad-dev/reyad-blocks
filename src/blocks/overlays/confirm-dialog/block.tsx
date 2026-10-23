import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";

// @options-start
const defaults = {
  stage: "#0E1422", surface: "#192235", text: "#F1F5FF", accent: "#A4B7FF",
  trigger: "Open confirmation", title: "Remove this item?", description: "This example shows a confirmation dialog. No real data will be removed.", cancelLabel: "Keep item", confirmLabel: "Remove item", closeLabel: "Close dialog", hint: "Escape to close. Tab stays inside the dialog.", done: "Demo action confirmed.", destructive: true, duration: 0.2,
};
// @options-end

type DialogProps = { open: boolean; onOpenChange: (open: boolean) => void; title: string; children: ReactNode; cancelLabel: string; confirmLabel: string; closeLabel: string; onConfirm: () => void; destructive?: boolean; accent?: string; surface?: string; ink?: string; duration?: number };

/** Native dialog provides top-layer rendering, background inertness and focus trapping. */
export function ConfirmDialog({ open, onOpenChange, title, children, cancelLabel, confirmLabel, closeLabel, onConfirm, destructive = false, accent = defaults.accent, surface = defaults.surface, ink = defaults.text, duration = defaults.duration }: DialogProps) {
  const uid = useId();
  const ref = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) { dialog.showModal(); cancel.current?.focus(); }
    else if (!open && dialog.open) dialog.close();
  }, [open]);
  return <dialog ref={ref} aria-labelledby={`${uid}-title`} aria-describedby={`${uid}-body`} onCancel={(e) => { e.preventDefault(); onOpenChange(false); }} onClose={() => { if (open) onOpenChange(false); }}
    onKeyDown={(e) => {
      if (e.key !== "Tab") return;
      const controls = [...e.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.getClientRects().length > 0);
      const first = controls[0];
      const last = controls.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    }}
    onClick={(e) => { if (e.target !== e.currentTarget) return; const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onOpenChange(false); }}
    className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[420px] overflow-y-auto rounded-[20px] border p-0 shadow-[0_28px_100px_#00000080] backdrop:bg-[#050A16]/75 backdrop:backdrop-blur-sm" style={{ background: surface, color: ink, borderColor: ink + "25" }}>
    {open && <motion.div initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration }} className="relative p-6 @sm:p-8">
      <button type="button" onClick={() => onOpenChange(false)} aria-label={closeLabel} className="absolute end-3 top-3 grid size-9 place-items-center rounded-lg opacity-60 hover:bg-white/5"><X size={16} aria-hidden="true" /></button>
      <h2 id={`${uid}-title`} className="pe-8 text-xl font-semibold tracking-tight">{title}</h2>
      <div id={`${uid}-body`} className="mb-7 mt-3 text-[13px] leading-relaxed opacity-65">{children}</div>
      <div className="flex flex-wrap justify-end gap-2"><button ref={cancel} type="button" onClick={() => onOpenChange(false)} className="min-h-11 rounded-xl border px-4 text-xs" style={{ borderColor: ink + "30" }}>{cancelLabel}</button><button type="button" onClick={onConfirm} className="min-h-11 rounded-xl px-4 text-xs font-semibold text-[#111A31]" style={{ background: destructive ? "#FFADAD" : accent }}>{confirmLabel}</button></div>
    </motion.div>}
  </dialog>;
}

export default function ConfirmDialogDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  return <MotionConfig reducedMotion="user"><div className="@container grid min-h-[380px] grid-cols-1 place-items-center px-6 py-10 @sm:px-10" style={{ background: o.stage, color: o.text }}>
    <div className="max-w-[330px] text-center"><motion.button type="button" whileTap={{ scale: 0.98 }} onClick={() => { setConfirmed(false); setOpen(true); }} className="min-h-12 rounded-xl border px-5 text-[13px] font-medium" style={{ background: o.surface, borderColor: o.text + "25" }}>{o.trigger}</motion.button><p className="mt-5 text-xs leading-relaxed opacity-60">{o.hint}</p><p role="status" className="mt-4 flex min-h-5 items-center justify-center gap-2 text-xs" style={{ color: o.accent }}>{confirmed && <><Check size={14} aria-hidden="true" />{o.done}</>}</p></div>
    <ConfirmDialog open={open} onOpenChange={setOpen} title={o.title} cancelLabel={o.cancelLabel} confirmLabel={o.confirmLabel} closeLabel={o.closeLabel} destructive={o.destructive} onConfirm={() => { setOpen(false); setConfirmed(true); }} accent={o.accent} surface={o.surface} ink={o.text} duration={o.duration}>{o.description}</ConfirmDialog>
  </div></MotionConfig>;
}
