import { useEffect, useRef, useState, type ComponentPropsWithRef, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Loader2, Plus } from "lucide-react";

// @options-start
const defaults = {
  stage: "#0E1422", surface: "#1A2436", text: "#F1F5FF", accent: "#A4B7FF",
  label: "Save changes", loadingLabel: "Saving", successLabel: "Saved", secondaryLabel: "Cancel", ghostLabel: "Learn more", iconLabel: "Add item",
  hint: "Click to preview loading and success states.", disabledLabel: "Disabled", size: "md", duration: 0.2,
};
// @options-end

type ButtonProps = Omit<ComponentPropsWithRef<"button">, "color"> & {
  variant?: "primary" | "outline" | "ghost"; size?: "sm" | "md" | "lg";
  state?: "idle" | "loading" | "success"; loadingLabel?: string; successLabel?: string;
  accent?: string; ink?: string; icon?: ReactNode; duration?: number;
};

/** A native button: accepts form attributes, event handlers, refs and children. */
export function Button({ variant = "primary", size = "md", state = "idle", loadingLabel = defaults.loadingLabel, successLabel = defaults.successLabel,
  accent = defaults.accent, ink = defaults.text, icon, duration = defaults.duration, children, disabled, style, ...props }: ButtonProps) {
  const reduced = useReducedMotion();
  const filled = variant === "primary";
  return <button {...props} disabled={disabled || state === "loading"} aria-busy={state === "loading"}
    className={`relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-xl border font-medium transition-[background,opacity,box-shadow] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-40 ${size === "sm" ? "h-9 px-3 text-xs" : size === "lg" ? "h-13 px-6 text-sm" : "h-11 px-4 text-[13px]"} ${props.className ?? ""}`}
    style={{ color: filled ? "#111A31" : ink, background: filled ? accent : "transparent", borderColor: filled ? accent : variant === "outline" ? ink + "35" : "transparent", outlineColor: accent, ...style }}>
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span key={state} initial={{ opacity: 0, y: reduced ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration }} className="flex items-center justify-center gap-2">
        {state === "loading" ? <Loader2 size={15} className={reduced ? "" : "animate-spin"} aria-hidden="true" /> : state === "success" ? <Check size={15} aria-hidden="true" /> : icon}
        {state === "loading" ? loadingLabel : state === "success" ? successLabel : children}
      </motion.span>
    </AnimatePresence>
  </button>;
}

export default function ActionStates(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const preview = () => {
    timers.current.forEach(clearTimeout); setState("loading");
    timers.current = [setTimeout(() => setState("success"), 1000), setTimeout(() => setState("idle"), 2600)];
  };
  const shared = { accent: o.accent, ink: o.text, size: o.size as "sm" | "md" | "lg", duration: o.duration };
  return <MotionConfig reducedMotion="user"><div className="@container grid min-h-[380px] grid-cols-1 content-center gap-8 px-6 py-10 @sm:px-10" style={{ background: o.stage, color: o.text }}>
    <div className="mx-auto flex w-full max-w-[380px] flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3"><Button {...shared} state={state} loadingLabel={o.loadingLabel} successLabel={o.successLabel} icon={<ArrowRight size={15} className="rtl:rotate-180" aria-hidden="true" />} onClick={preview}>{o.label}</Button><Button {...shared} variant="outline" onClick={() => { timers.current.forEach(clearTimeout); setState("idle"); }}>{o.secondaryLabel}</Button></div>
      <div className="h-px w-full" style={{ background: o.surface }} aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-3"><Button {...shared} variant="ghost" onClick={preview}>{o.ghostLabel}<ArrowRight size={14} className="rtl:rotate-180" aria-hidden="true" /></Button><Button {...shared} variant="outline" disabled>{o.disabledLabel}</Button><Button {...shared} variant="outline" aria-label={o.iconLabel} onClick={preview}><Plus size={16} aria-hidden="true" /></Button></div>
      <p className="text-xs leading-relaxed opacity-60" role="status">{o.hint}</p>
    </div>
  </div></MotionConfig>;
}
