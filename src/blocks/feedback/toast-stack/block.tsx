import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

// @options-start
const defaults = {
  stage: "#0E1422", surface: "#192235", text: "#F1F5FF", accent: "#A4B7FF",
  successButton: "Show success", errorButton: "Show error", successTitle: "Changes saved", successBody: "Your changes have been saved successfully.", errorTitle: "Something went wrong", errorBody: "Try again in a moment.", closeLabel: "Dismiss notification", regionLabel: "Notifications", hint: "Preview notifications. Hover or focus to pause dismissal.", dismissAfter: 5, duration: 0.22,
};
// @options-end

export type ToastMessage = { id: string; title: string; description?: string; tone?: "success" | "error" | "info"; action?: { label: string; onClick: () => void } };
type StackProps = { messages: ToastMessage[]; onDismiss: (id: string) => void; dismissAfter?: number; closeLabel?: string; label?: string; accent?: string; surface?: string; ink?: string; duration?: number };

function ToastItem({ message, onDismiss, dismissAfter, closeLabel, accent, surface, ink, duration }: Required<Omit<StackProps, "messages" | "label">> & { message: ToastMessage }) {
  const [paused, setPaused] = useState(false);
  const dismiss = useRef(onDismiss);
  useEffect(() => { dismiss.current = onDismiss; }, [onDismiss]);
  useEffect(() => {
    if (paused || dismissAfter <= 0) return;
    const timer = setTimeout(() => dismiss.current(message.id), dismissAfter * 1000);
    return () => clearTimeout(timer);
  }, [paused, dismissAfter, message.id]);
  const Icon = message.tone === "error" ? AlertCircle : message.tone === "success" ? CheckCircle2 : Info;
  const color = message.tone === "error" ? "#FFADAD" : message.tone === "success" ? "#A2DDB9" : accent;
  return <motion.div layout initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, x: 20 }} transition={{ duration }}
    role={message.tone === "error" ? "alert" : "status"} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false); }}
    className="flex items-start gap-3 rounded-xl border p-4 shadow-[0_12px_30px_#00000025]" style={{ background: surface, color: ink, borderColor: ink + "20" }}>
    <Icon size={18} className="mt-0.5 shrink-0" style={{ color }} aria-hidden="true" /><div className="min-w-0 flex-1"><p className="text-xs font-medium">{message.title}</p>{message.description && <p className="mt-1.5 text-[11px] leading-relaxed opacity-60">{message.description}</p>}{message.action && <button type="button" className="mt-2 text-[11px] underline underline-offset-4" style={{ color: accent }} onClick={message.action.onClick}>{message.action.label}</button>}</div>
    <button type="button" aria-label={`${closeLabel}: ${message.title}`} onClick={() => onDismiss(message.id)} className="-me-1 -mt-1 grid size-8 shrink-0 place-items-center rounded-lg opacity-55 hover:bg-white/5 hover:opacity-100"><X size={14} aria-hidden="true" /></button>
  </motion.div>;
}

/** Controlled toast stack; place the wrapper wherever the application needs it. */
export function ToastStack({ messages, onDismiss, dismissAfter = defaults.dismissAfter, closeLabel = defaults.closeLabel, label = defaults.regionLabel, accent = defaults.accent, surface = defaults.surface, ink = defaults.text, duration = defaults.duration }: StackProps) {
  return <div role="region" aria-label={label} className="relative w-full space-y-2"><AnimatePresence initial={false} mode="popLayout">{messages.map((message) => <ToastItem key={message.id} message={message} onDismiss={onDismiss} dismissAfter={dismissAfter} closeLabel={closeLabel} accent={accent} surface={surface} ink={ink} duration={duration} />)}</AnimatePresence></div>;
}

export default function ToastStackDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [messages, setMessages] = useState<ToastMessage[]>([]);
  const id = useRef(0);
  const dismiss = useCallback((toastId: string) => setMessages((all) => all.filter((item) => item.id !== toastId)), []);
  const add = (tone: "success" | "error") => {
    const message = { id: String(++id.current), tone, title: tone === "success" ? o.successTitle : o.errorTitle, description: tone === "success" ? o.successBody : o.errorBody };
    setMessages((all) => [...all.slice(-2), message]);
  };
  return <MotionConfig reducedMotion="user"><div className="@container flex min-h-[380px] flex-col gap-7 px-6 py-9 @sm:px-10" style={{ background: o.stage, color: o.text }}>
    <div className="mx-auto w-full max-w-[360px]"><div className="flex flex-wrap gap-2"><button type="button" onClick={() => add("success")} className="min-h-11 rounded-xl px-4 text-xs font-medium text-[#111A31]" style={{ background: o.accent }}>{o.successButton}</button><button type="button" onClick={() => add("error")} className="min-h-11 rounded-xl border px-4 text-xs" style={{ background: o.surface, borderColor: o.text + "25" }}>{o.errorButton}</button></div><p className="mt-4 text-[11px] leading-relaxed opacity-60">{o.hint}</p></div>
    <div className="mx-auto mt-auto w-full max-w-[360px]"><ToastStack messages={messages} onDismiss={dismiss} dismissAfter={o.dismissAfter} closeLabel={o.closeLabel} label={o.regionLabel} accent={o.accent} surface={o.surface} ink={o.text} duration={o.duration} /></div>
  </div></MotionConfig>;
}
