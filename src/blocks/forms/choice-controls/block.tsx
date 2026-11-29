import { useEffect, useId, useState, type ComponentPropsWithRef } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Check } from "lucide-react";

// @options-start
const defaults = {
  stage: "#0E1422", surface: "#192235", text: "#F1F5FF", accent: "#A4B7FF",
  checkboxLabel: "Save this stop to my Reyad route", checkboxHint: "Keep the stop in your itinerary.", switchLabel: "Reyad weekend updates", switchHint: "Choose whether to receive new ideas for your weekend.", onLabel: "On", offLabel: "Off", disabled: false, duration: 0.18,
};
// @options-end

type ChoiceProps = Omit<ComponentPropsWithRef<"input">, "type" | "size"> & { label: string; hint?: string; accent?: string; ink?: string; duration?: number };

function useNativeReset(id: string, update: (checked: boolean) => void) {
  useEffect(() => {
    const input = document.getElementById(id) as HTMLInputElement | null;
    const form = input?.form;
    if (!input || !form) return;
    const reset = (e: Event) => queueMicrotask(() => { if (!e.defaultPrevented && input.isConnected) update(input.checked); });
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [id, update]);
}

/** Native checkbox input preserves name/value, required, form and onChange behavior. */
export function Checkbox({ label, hint, accent = defaults.accent, ink = defaults.text, duration = defaults.duration, id, checked, defaultChecked, onChange, ...props }: ChoiceProps) {
  const uid = useId();
  const [local, setLocal] = useState(Boolean(defaultChecked));
  useNativeReset(id ?? uid, setLocal);
  const selected = checked ?? local;
  return <label className={`flex items-start gap-3 ${props.disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer"}`} style={{ color: ink }}>
    <span className="relative mt-0.5 shrink-0"><input {...props} id={id ?? uid} type="checkbox" checked={checked} defaultChecked={checked === undefined ? defaultChecked : undefined} onChange={(e) => { setLocal(e.target.checked); onChange?.(e); }} aria-label={label} aria-describedby={hint ? `${uid}-hint` : props["aria-describedby"]} className="peer absolute inset-0 z-10 size-full cursor-inherit opacity-0" />
      <span className="grid size-5 place-items-center rounded-md border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4" style={{ background: selected ? accent : "transparent", borderColor: selected ? accent : ink + "55", outlineColor: accent }}>
        <motion.span initial={false} animate={{ scale: selected ? 1 : 0, opacity: selected ? 1 : 0 }} transition={{ duration }} className="text-[#111A31]"><Check size={13} strokeWidth={3} aria-hidden="true" /></motion.span>
      </span>
    </span><span><span className="block text-[13px] font-medium">{label}</span>{hint && <span id={`${uid}-hint`} className="mt-1.5 block max-w-[240px] text-[11px] leading-relaxed opacity-60">{hint}</span>}</span>
  </label>;
}

/** Native checkbox with switch semantics, so it participates in HTML forms. */
export function Switch({ label, hint, accent = defaults.accent, ink = defaults.text, duration = defaults.duration, id, checked, defaultChecked, onChange, ...props }: ChoiceProps) {
  const uid = useId();
  const [local, setLocal] = useState(Boolean(defaultChecked));
  useNativeReset(id ?? uid, setLocal);
  const selected = checked ?? local;
  return <label className={`flex items-start justify-between gap-5 ${props.disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer"}`} style={{ color: ink }}>
    <span><span className="block text-[13px] font-medium">{label}</span>{hint && <span id={`${uid}-hint`} className="mt-1.5 block max-w-[240px] text-[11px] leading-relaxed opacity-60">{hint}</span>}</span>
    <span className="relative mt-0.5 shrink-0"><input {...props} id={id ?? uid} role="switch" type="checkbox" checked={checked} defaultChecked={checked === undefined ? defaultChecked : undefined} onChange={(e) => { setLocal(e.target.checked); onChange?.(e); }} aria-describedby={hint ? `${uid}-hint` : props["aria-describedby"]} aria-label={label} className="peer absolute inset-0 z-10 size-full cursor-inherit opacity-0" />
      <span className="relative block h-[26px] w-[46px] rounded-full border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4" style={{ background: selected ? accent : ink + "15", borderColor: selected ? accent : ink + "35", outlineColor: accent }}>
        <motion.span initial={false} animate={{ left: selected ? 23 : 3 }} transition={{ duration, ease: [0.22, 1, 0.36, 1] }} className="absolute top-[3px] size-[18px] rounded-full shadow-sm" style={{ background: selected ? "#111A31" : ink }} />
      </span>
    </span>
  </label>;
}

export default function ChoiceControls(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [agreed, setAgreed] = useState(false);
  const [notifications, setNotifications] = useState(true);
  return <MotionConfig reducedMotion="user"><div className="@container" style={{ background: o.stage, color: o.text }}><div className="grid min-h-[380px] grid-cols-1 place-items-center px-6 py-10 @sm:px-10">
    <div className="w-full max-w-[350px] space-y-7"><Checkbox label={o.checkboxLabel} hint={o.checkboxHint} checked={agreed} onChange={(e) => setAgreed(e.target.checked)} disabled={o.disabled} accent={o.accent} ink={o.text} duration={o.duration} /><div className="h-px" style={{ background: o.surface }} aria-hidden="true" /><Switch label={o.switchLabel} hint={o.switchHint} checked={notifications} onChange={(e) => setNotifications(e.target.checked)} disabled={o.disabled} accent={o.accent} ink={o.text} duration={o.duration} /><p className="text-[11px] opacity-60" role="status">{o.switchLabel}: {notifications ? o.onLabel : o.offLabel}</p></div>
  </div></div></MotionConfig>;
}
