import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, LayoutGroup, motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "Reyad trip planner",
  headline: "Estimate the cost of a Reyad tour",
  subheadline: "Choose a route, add guests, and see an example total as you plan.",
  serviceLabel: "Choose a route",
  services: "Old Reyad walk:150, Diriyah visit:250, City highlights:400",
  unitLabel: "Additional guests",
  unitPrice: 80,
  unitMax: 30,
  addonsLabel: "Add to your tour",
  addons: "Coffee tasting:40, Photo stop:60, Private transport:180",
  rushLabel: "Same-day planning (+25%)",
  currency: "SAR ",
  totalLabel: "Estimated total",
  ctaLabel: "Save this estimate",
  successText: "Your itinerary estimate is ready.",
  note: "Example prices for planning your itinerary.",
  background: "#F4F2FB",
  surface: "#FFFFFF",
  text: "#16131F",
  accent: "#6A4CFF",
  accent2: "#FFB020",
  spring: 220,
};
// @options-end

type Opts = typeof defaults;
type Item = { name: string; price: number };
const EASE = [0.22, 1, 0.36, 1] as const;

const parse = (list: string): Item[] =>
  list
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      const at = s.lastIndexOf(":");
      return at < 0 ? { name: s, price: 0 } : { name: s.slice(0, at).trim(), price: Number(s.slice(at + 1)) || 0 };
    });

/** Odometer-style number: each digit is a 0–9 column that springs to its value. */
export function RollingNumber({ value, prefix = "", stiffness = 220 }: { value: number; prefix?: string; stiffness?: number }) {
  const chars = Math.round(value).toLocaleString("en-US").split("");
  return (
    <span className="inline-flex overflow-hidden leading-none" aria-label={`${prefix}${Math.round(value).toLocaleString("en-US")}`} style={{ fontVariantNumeric: "tabular-nums" }}>
      <span aria-hidden>{prefix}</span>
      {chars.map((c, i) => {
        const key = chars.length - i; // keyed from the right so columns stay put as the number grows
        if (!/\d/.test(c))
          return (
            <span key={`s${key}`} aria-hidden>
              {c}
            </span>
          );
        return (
          <span key={key} aria-hidden className="relative inline-block h-[1em] w-[0.62em] overflow-hidden">
            <motion.span className="absolute inset-x-0 top-0 flex flex-col" initial={false} animate={{ y: `${-Number(c) * 10}%` }} transition={{ type: "spring", stiffness, damping: 24 }}>
              {Array.from({ length: 10 }, (_, d) => (
                <span key={d} className="flex h-[1em] items-center justify-center">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

export default function QuoteBuilder(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const uid = useId();
  const services = parse(o.services);
  const addons = parse(o.addons);
  const [service, setService] = useState(Math.min(1, services.length - 1));
  const [units, setUnits] = useState(Math.min(5, o.unitMax));
  const [picked, setPicked] = useState<number[]>([0]);
  const [rush, setRush] = useState(false);
  const [sent, setSent] = useState(false);

  const lines: Item[] = [
    services[service] ?? { name: "—", price: 0 },
    { name: `${o.unitLabel} × ${units}`, price: units * o.unitPrice },
    ...picked.map((i) => addons[i]).filter(Boolean),
  ];
  const subtotal = lines.reduce((s, l) => s + l.price, 0);
  const total = rush ? subtotal * 1.25 : subtotal;
  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    // Demo only: send `lines` and `total` to your own endpoint here.
    setSent(true);
  };
  const money = (n: number) => `${o.currency}${Math.round(n).toLocaleString("en-US")}`;
  const fill = ((units - 1) / Math.max(1, o.unitMax - 1)) * 100;

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container" style={{ background: o.background, color: o.text }}>
        <form onSubmit={submit} className="mx-auto max-w-6xl px-6 py-20 @3xl:px-10 @3xl:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: o.accent }}>
              {o.eyebrow}
            </p>
            <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-5xl">{o.headline}</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed" style={{ color: `${o.text}99` }}>
              {o.subheadline}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 @3xl:grid-cols-[1.6fr_1fr] @3xl:items-start">
            <div className="space-y-6">
              {/* 1. Service: native radios, shared-layout highlight */}
              <fieldset className="rounded-3xl p-5 @md:p-7" style={{ background: o.surface }}>
                <legend className="sr-only">{o.serviceLabel}</legend>
                <StepLabel n={1} o={o} label={o.serviceLabel} />
                <LayoutGroup id={`${uid}-svc`}>
                  <div className="mt-4 grid grid-cols-1 gap-3 @md:grid-cols-3">
                    {services.map((s, i) => (
                      <label key={s.name} className="relative cursor-pointer rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-2" style={{ borderColor: service === i ? "transparent" : `${o.text}14` }}>
                        <input type="radio" name={`${uid}-service`} className="sr-only" checked={service === i} onChange={() => setService(i)} />
                        {service === i && <motion.span layoutId="ring" className="absolute inset-0 rounded-2xl border-2" style={{ borderColor: o.accent, background: `${o.accent}0D` }} transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                        <span className="relative block text-sm font-semibold">{s.name}</span>
                        <span className="relative mt-1 block text-xs" style={{ color: `${o.text}80` }}>
                          from {money(s.price)}
                        </span>
                      </label>
                    ))}
                  </div>
                </LayoutGroup>
              </fieldset>

              {/* 2. Quantity slider */}
              <div className="rounded-3xl p-5 @md:p-7" style={{ background: o.surface }}>
                <div className="flex items-center justify-between">
                  <StepLabel n={2} o={o} label={o.unitLabel} />
                  <span className="rounded-full px-3 py-1 text-lg font-semibold" style={{ background: `${o.accent}12`, color: o.accent }}>
                    <RollingNumber value={units} stiffness={o.spring} />
                  </span>
                </div>
                <div className="relative mt-6 h-6">
                  <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full" style={{ background: `${o.text}10` }} />
                  <motion.div className="absolute start-0 top-1/2 h-2 -translate-y-1/2 rounded-full" style={{ background: `linear-gradient(90deg, ${o.accent}, ${o.accent2})` }} animate={{ width: `${fill}%` }} transition={{ type: "spring", stiffness: 400, damping: 40 }} />
                  <input
                    type="range"
                    min={1}
                    max={o.unitMax}
                    value={units}
                    onChange={(e) => setUnits(Number(e.target.value))}
                    aria-label={o.unitLabel}
                    className="relative h-6 w-full cursor-pointer appearance-none bg-transparent outline-none [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[var(--thumb)] [&::-webkit-slider-thumb]:bg-[var(--thumb)] [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:transition-transform active:[&::-webkit-slider-thumb]:scale-125 focus-visible:[&::-webkit-slider-thumb]:ring-4"
                    style={{ ["--thumb" as string]: o.accent, ["--tw-ring-color" as string]: `${o.accent}55` }}
                  />
                </div>
              </div>

              {/* 3. Add-ons + rush */}
              <div className="rounded-3xl p-5 @md:p-7" style={{ background: o.surface }}>
                <StepLabel n={3} o={o} label={o.addonsLabel} />
                <div className="mt-4 flex flex-wrap gap-2">
                  {addons.map((a, i) => {
                    const on = picked.includes(i);
                    return (
                      <motion.label key={a.name} whileTap={{ scale: 0.95 }} className="flex cursor-pointer items-center gap-2 rounded-full border py-2 pe-4 ps-2 text-sm font-medium transition-colors has-[:focus-visible]:ring-2" style={{ borderColor: on ? o.accent : `${o.text}1A`, background: on ? `${o.accent}12` : "transparent" }}>
                        <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(i)} />
                        <span className="grid size-6 place-items-center rounded-full transition-colors" style={{ background: on ? o.accent : `${o.text}0F` }}>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                            <motion.path d="M2.5 6.2l2.2 2.2 4.8-4.8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={{ duration: 0.25 }} />
                          </svg>
                        </span>
                        {a.name}
                        <span style={{ color: `${o.text}73` }}>+{money(a.price)}</span>
                      </motion.label>
                    );
                  })}
                </div>
                <label className="mt-6 flex cursor-pointer items-center justify-between gap-4 rounded-2xl p-4 has-[:focus-visible]:ring-2" style={{ background: rush ? `${o.accent2}1F` : `${o.text}06` }}>
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <motion.svg width="18" height="18" viewBox="0 0 18 18" aria-hidden animate={rush ? { rotate: [0, -12, 12, 0] } : { rotate: 0 }} transition={{ duration: 0.4 }}>
                      <path d="M10 1.5L3.5 10h5l-1 6.5L14.5 8h-5z" fill={rush ? o.accent2 : `${o.text}40`} />
                    </motion.svg>
                    {o.rushLabel}
                  </span>
                  <input type="checkbox" role="switch" className="sr-only" checked={rush} onChange={() => setRush((r) => !r)} />
                  <span className="flex h-7 w-12 items-center rounded-full p-1 transition-colors" style={{ background: rush ? o.accent2 : `${o.text}1F`, justifyContent: rush ? "flex-end" : "flex-start" }}>
                    <motion.span layout transition={{ type: "spring", stiffness: 600, damping: 32 }} className="size-5 rounded-full bg-white shadow" />
                  </span>
                </label>
              </div>
            </div>

            {/* Summary */}
            <div className="@3xl:sticky @3xl:top-6">
              <div className="overflow-hidden rounded-3xl p-6 @md:p-8" style={{ background: o.text, color: o.background }}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-60">{o.totalLabel}</p>
                <p className="mt-3 text-5xl font-semibold tracking-tight @md:text-6xl" dir="ltr">
                  <RollingNumber value={total} prefix={o.currency} stiffness={o.spring} />
                </p>
                <ul className="mt-6 space-y-2 border-t pt-5 text-sm" style={{ borderColor: `${o.background}1F` }}>
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li key={l.name.split(" × ")[0]} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: EASE }} className="flex justify-between gap-3 overflow-hidden">
                        <span className="opacity-70">{l.name}</span>
                        <span className="font-medium tabular-nums">{money(l.price)}</span>
                      </motion.li>
                    ))}
                    {rush && (
                      <motion.li key="rush" layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex justify-between gap-3 overflow-hidden" style={{ color: o.accent2 }}>
                        <span>{o.rushLabel}</span>
                        <span className="font-medium tabular-nums">+{money(subtotal * 0.25)}</span>
                      </motion.li>
                    )}
                  </AnimatePresence>
                </ul>
                <AnimatePresence mode="wait" initial={false}>
                  {sent ? (
                    <motion.p key="sent" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-7 flex items-start gap-3 rounded-2xl p-4 text-sm font-medium" style={{ background: `${o.background}14` }}>
                      <svg width="20" height="20" viewBox="0 0 20 20" className="shrink-0" aria-hidden>
                        <circle cx="10" cy="10" r="9" fill={o.accent2} />
                        <motion.path d="M6 10.5l2.6 2.6L14 7.5" stroke={o.text} strokeWidth="2" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.15 }} />
                      </svg>
                      {o.successText}
                    </motion.p>
                  ) : (
                    <motion.button key="cta" type="submit" exit={{ opacity: 0, y: -8 }} whileTap={{ scale: 0.97 }} className="group relative mt-7 flex h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl text-sm font-semibold outline-none focus-visible:ring-4" style={{ background: o.accent, color: "#fff" }}>
                      <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                      <span className="relative">{o.ctaLabel}</span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="relative transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
                        <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </motion.button>
                  )}
                </AnimatePresence>
                <p className="mt-4 text-xs opacity-50">{o.note}</p>
              </div>
            </div>
          </div>
        </form>
      </section>
    </MotionConfig>
  );
}

function StepLabel({ n, o, label }: { n: number; o: Opts; label: string }) {
  return (
    <span className="flex items-center gap-3 text-base font-semibold">
      <span className="grid size-7 place-items-center rounded-full font-mono text-xs" style={{ background: `${o.accent}14`, color: o.accent }} aria-hidden>
        {n}
      </span>
      {label}
    </span>
  );
}
