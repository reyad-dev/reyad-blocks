import { useId, useRef, useState, type ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  stage: "#0E1422", surface: "#192235", text: "#F1F5FF", accent: "#A4B7FF",
  label: "Content views", tab1: "Overview", tab2: "Details", tab3: "Reviews", title1: "Everything in one place.", body1: "A quick introduction to the content, product or service you're presenting.", title2: "The details that matter.", body2: "Use this panel for specifications, features or additional information.", title3: "A little social proof.", body3: "Add customer reviews, ratings or feedback in this panel.", variant: "pill", duration: 0.22,
};
// @options-end

type TabItem = { value: string; label: string; content: ReactNode; disabled?: boolean };
type TabsProps = { items: TabItem[]; value: string; onValueChange: (value: string) => void; label: string; variant?: "pill" | "underline"; accent?: string; surface?: string; ink?: string; duration?: number };

/** Controlled tabs keep panels mounted and support RTL arrow-key navigation. */
export function Tabs({ items, value, onValueChange, label, variant = "pill", accent = defaults.accent, surface = defaults.surface, ink = defaults.text, duration = defaults.duration }: TabsProps) {
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const enabled = items.map((item, i) => !item.disabled ? i : -1).filter((i) => i >= 0);
  const selected = items.findIndex((i) => i.value === value && !i.disabled);
  const active = selected >= 0 ? selected : enabled[0] ?? -1;
  return <div className="min-w-0 w-full" style={{ color: ink }}>
    <div role="tablist" aria-label={label} className={`flex min-w-0 gap-1 ${variant === "pill" ? "rounded-xl p-1" : "border-b"}`} style={{ background: variant === "pill" ? surface : "transparent", borderColor: ink + "20" }}>
      {items.map((item, i) => <button key={item.value} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`${uid}-tab-${i}`} aria-controls={`${uid}-panel-${i}`} aria-selected={active === i} tabIndex={active === i ? 0 : -1} disabled={item.disabled}
        onClick={() => onValueChange(item.value)} onKeyDown={(e) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key) || !enabled.length) return;
          e.preventDefault();
          const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
          const direction = e.key === "ArrowRight" ? (rtl ? -1 : 1) : (rtl ? 1 : -1);
          const position = enabled.indexOf(i);
          const next = e.key === "Home" ? enabled[0] : e.key === "End" ? enabled.at(-1)! : enabled[(position + direction + enabled.length) % enabled.length];
          onValueChange(items[next].value); refs.current[next]?.focus();
        }} className="relative min-w-0 flex-1 rounded-lg px-2 py-3 text-xs font-medium outline-offset-2 disabled:opacity-35" style={{ color: active === i ? accent : ink + "99", outlineColor: accent }}>
        {active === i && <motion.span layoutId={`${uid}-indicator`} className={variant === "pill" ? "pointer-events-none absolute inset-0 rounded-lg" : "pointer-events-none absolute inset-x-0 -bottom-px h-0.5 rounded-full"} style={{ background: accent, opacity: variant === "pill" ? 0.12 : 1 }} transition={{ duration, ease: [0.22, 1, 0.36, 1] }} aria-hidden="true" />}
        <span className="relative break-words">{item.label}</span>
      </button>)}
    </div>
    {items.map((item, i) => <div key={item.value} id={`${uid}-panel-${i}`} role="tabpanel" aria-labelledby={`${uid}-tab-${i}`} tabIndex={0} hidden={active !== i} className="mt-6 rounded-lg outline-offset-4" style={{ outlineColor: accent }}>{item.content}</div>)}
  </div>;
}

export default function SlidingTabs(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [value, setValue] = useState("overview");
  const panel = (title: string, body: string) => <div className="py-3"><h3 className="text-xl font-medium tracking-tight">{title}</h3><p className="mt-3 text-[13px] leading-relaxed opacity-65">{body}</p></div>;
  return <MotionConfig reducedMotion="user"><div className="@container grid min-h-[380px] grid-cols-1 place-items-center px-6 py-10 @sm:px-10" style={{ background: o.stage, color: o.text }}>
    <div className="w-full max-w-[370px]"><Tabs label={o.label} value={value} onValueChange={setValue} variant={o.variant as "pill" | "underline"} accent={o.accent} surface={o.surface} ink={o.text} duration={o.duration} items={[{ value: "overview", label: o.tab1, content: panel(o.title1, o.body1) }, { value: "details", label: o.tab2, content: panel(o.title2, o.body2) }, { value: "reviews", label: o.tab3, content: panel(o.title3, o.body3) }]} /></div>
  </div></MotionConfig>;
}
