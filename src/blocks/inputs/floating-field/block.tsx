import { useEffect, useId, useState, type ComponentPropsWithRef } from "react";
import { motion, MotionConfig } from "framer-motion";
import { AlertCircle, Check, Eye, EyeOff } from "lucide-react";

// @options-start
const defaults = {
  stage: "#101623", surface: "#1A2334", text: "#EDF2FD", accent: "#A3B8FF",
  emailLabel: "Email address", passwordLabel: "Password", hint: "Use the email for your Reyad Guide account.", error: "Enter a valid email and at least 8 password characters.", submitLabel: "Sign in to Reyad Guide", valid: "Form validated. No data was sent.", reveal: "Show password", conceal: "Hide password", disabled: false, duration: 0.2,
};
// @options-end

type FieldProps = Omit<ComponentPropsWithRef<"input">, "size"> & { label: string; hint?: string; error?: string; accent?: string; surface?: string; ink?: string; revealLabel?: string; concealLabel?: string; duration?: number };

/** Controlled or uncontrolled native input with caller-owned validation. */
export function FloatingField({ label, hint, error, accent = defaults.accent, surface = defaults.surface, ink = defaults.text, revealLabel = defaults.reveal, concealLabel = defaults.conceal, duration = defaults.duration, id, type = "text", value, defaultValue, onChange, style, ...props }: FieldProps) {
  const uid = useId();
  const fieldId = id ?? uid;
  const [focused, setFocused] = useState(false);
  const [internal, setInternal] = useState(defaultValue ?? "");
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const input = document.getElementById(fieldId) as HTMLInputElement | null;
    const form = input?.form;
    if (!form || !input) return;
    const reset = (e: Event) => queueMicrotask(() => { if (!e.defaultPrevented && input.isConnected) setInternal(input.value); });
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [fieldId]);
  const filled = String(value ?? internal).length > 0;
  const elevated = focused || filled;
  const messageId = `${fieldId}-message`;
  return <div className="min-w-0 w-full">
    <div className="relative rounded-xl border transition-[border-color,box-shadow] motion-reduce:transition-none" style={{ background: surface, borderColor: error ? "#FF9C9C" : focused ? accent : ink + "25", boxShadow: focused ? `0 0 0 3px ${accent}15` : undefined }}>
      <label htmlFor={fieldId} className="pointer-events-none absolute start-4 z-10 origin-top-left leading-none transition-[top,font-size,color] motion-reduce:transition-none rtl:origin-top-right" style={{ top: elevated ? 10 : 22, fontSize: elevated ? 10 : 13, color: error ? "#FF9C9C" : focused ? accent : ink + "AA", transitionDuration: `${duration}s` }}>{label}{props.required && <span aria-hidden="true"> *</span>}</label>
      <input {...props} id={fieldId} type={type === "password" && revealed ? "text" : type} value={value} defaultValue={value === undefined ? defaultValue : undefined}
        onChange={(e) => { setInternal(e.target.value); onChange?.(e); }} onFocus={(e) => { setFocused(true); props.onFocus?.(e); }} onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
        aria-invalid={Boolean(error)} aria-describedby={[props["aria-describedby"], hint || error ? messageId : ""].filter(Boolean).join(" ") || undefined}
        className={`h-15 w-full min-w-0 rounded-xl bg-transparent px-4 pb-2 pt-6 text-[13px] outline-none disabled:cursor-not-allowed disabled:opacity-40 ${type === "password" ? "pe-12" : ""} ${props.className ?? ""}`} style={{ color: ink, ...style }} />
      {type === "password" && <button type="button" disabled={props.disabled} aria-label={revealed ? concealLabel : revealLabel} aria-pressed={revealed} onClick={() => setRevealed((v) => !v)} className="absolute end-2 top-2 grid size-11 place-items-center rounded-lg opacity-60 disabled:opacity-30" style={{ color: ink }}>{revealed ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}</button>}
    </div>
    {(hint || error) && <p id={messageId} className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed" style={{ color: error ? "#FF9C9C" : ink + "99" }} role={error ? "alert" : undefined}>{error && <AlertCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />}{error || hint}</p>}
  </div>;
}

export default function FloatingFieldDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return <MotionConfig reducedMotion="user"><div className="@container" style={{ background: o.stage, color: o.text }}><div className="grid min-h-[380px] grid-cols-1 place-items-center px-6 py-9 @sm:px-10">
    <form noValidate className="w-full max-w-[340px] space-y-4" onSubmit={(e) => { e.preventDefault(); setTried(true); setDone(validEmail && password.length >= 8); }}>
      <FloatingField type="email" name="email" autoComplete="email" required label={o.emailLabel} hint={o.hint} value={email} onChange={(e) => { setEmail(e.target.value); setDone(false); }} disabled={o.disabled} accent={o.accent} surface={o.surface} ink={o.text} duration={o.duration} error={tried && !validEmail ? o.error : undefined} />
      <FloatingField type="password" name="password" autoComplete="current-password" required minLength={8} label={o.passwordLabel} value={password} onChange={(e) => { setPassword(e.target.value); setDone(false); }} disabled={o.disabled} accent={o.accent} surface={o.surface} ink={o.text} duration={o.duration} revealLabel={o.reveal} concealLabel={o.conceal} error={tried && password.length < 8 ? o.error : undefined} />
      <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={o.disabled} className="flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[13px] font-medium text-[#111A31] disabled:opacity-40" style={{ background: o.accent }}>{done && <Check size={15} aria-hidden="true" />}{o.submitLabel}</motion.button>
      <p role="status" className="min-h-5 text-center text-[11px] leading-relaxed opacity-65">{done ? o.valid : ""}</p>
    </form>
  </div></div></MotionConfig>;
}
