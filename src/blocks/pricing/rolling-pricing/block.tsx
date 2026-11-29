import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  title: "Reyad Guide passes",
  ctaLabel: "Choose a pass",
  currency: "SAR ",
  starterCopy: "City Guide | For a first look at Reyad. | Neighborhood guide, Three saved places, One walking route",
  proCopy: "Weekend | For regular days out. | Unlimited saved places, Printable routes, Weekend suggestions",
  scaleCopy: "Group | For planning with friends. | Everything in Weekend, Shared itineraries, Group route planning",
  starterPrice: 12,
  proPrice: 39,
  scalePrice: 129,
  yearlyDiscount: 20,
  featured: "Pro",
  background: "#08080C",
  surface: "#121219",
  accent: "#FF6B3D",
  accent2: "#FFD23F",
  radius: 22,
  borderSpeed: 4,
};
// @options-end

type Opts = typeof defaults;
type Billing = "monthly" | "yearly";

export default function RollingPricing(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const [billing, setBilling] = useState<Billing>("monthly");

  const plans = [
    { id: "Starter", price: o.starterPrice, copy: o.starterCopy },
    { id: "Pro", price: o.proPrice, copy: o.proCopy },
    { id: "Scale", price: o.scalePrice, copy: o.scaleCopy },
  ];
  const priceOf = (p: number) => (billing === "yearly" ? Math.round(p * (1 - o.yearlyDiscount / 100)) : p);

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container" style={{ background: o.background }}>
        <div className="mx-auto max-w-6xl px-6 py-20 @3xl:px-10 @3xl:py-28">
          <div className="flex flex-col items-center text-center">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-white @3xl:text-5xl">{o.title}</h2>
            <BillingSwitch o={o} value={billing} onChange={setBilling} />
          </div>

          <div className="mt-14 grid items-stretch gap-5 @3xl:grid-cols-3">
            {plans.map((p, i) => {
              const [name, blurb, features = ""] = p.copy.split("|").map((part) => part.trim());
              const featured = p.id === o.featured;
              const body = (
                <div className="flex h-full flex-col p-7" style={{ background: o.surface, borderRadius: Math.max(o.radius - 1.5, 0) }}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-white">{name || p.id}</h3>
                    {featured && (
                      <span className="rounded-full px-2.5 py-1 text-xs font-medium text-black" style={{ background: `linear-gradient(90deg, ${o.accent}, ${o.accent2})` }}>
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-white/55">{blurb}</p>
                  <div className="mt-8 flex items-end gap-1.5 text-white">
                    <span className="pb-1.5 text-2xl font-medium text-white/70">{o.currency.trim()}</span>
                    <RollingNumber value={priceOf(p.price)} className="text-6xl font-semibold tracking-tight" />
                    <span className="pb-2 text-sm text-white/50">/ mo</span>
                  </div>
                  <p className="mt-1 h-5 text-xs text-white/40">{billing === "yearly" ? "Billed yearly" : "Billed monthly"}</p>
                  <ul className="mt-7 flex-1 space-y-3">
                    {features.split(",").map((feature) => feature.trim()).filter(Boolean).map((f, fi) => (
                      <motion.li
                        key={f}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + i * 0.1 + fi * 0.06 }}
                        className="flex items-center gap-3 text-sm text-white/75"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                          <circle cx="8" cy="8" r="8" fill={featured ? o.accent : "rgba(255,255,255,0.12)"} />
                          <path d="m5 8.2 2 2 4-4.2" stroke={featured ? "#000" : "#fff"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {f}
                      </motion.li>
                    ))}
                  </ul>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-8 h-12 rounded-full text-sm font-medium outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                    style={featured ? { background: `linear-gradient(90deg, ${o.accent}, ${o.accent2})`, color: "#000" } : { background: "rgba(255,255,255,0.08)", color: "#fff" }}
                  >
                    {o.ctaLabel}
                  </motion.button>
                </div>
              );

              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative overflow-hidden p-[1.5px] ${featured ? "@3xl:-my-4" : ""}`}
                  style={{ borderRadius: o.radius, background: featured ? "transparent" : "rgba(255,255,255,0.08)" }}
                >
                  {featured && (
                    <motion.div
                      aria-hidden
                      className="absolute left-1/2 top-1/2 aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2"
                      style={{ background: `conic-gradient(from 0deg, transparent 0 55%, ${o.accent} 75%, ${o.accent2} 88%, transparent 100%)` }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: o.borderSpeed, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                  <div className="relative h-full">{body}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

function BillingSwitch({ o, value, onChange }: { o: Opts; value: Billing; onChange: (v: Billing) => void }) {
  return (
    <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1" role="radiogroup" aria-label="Billing period">
      {(["monthly", "yearly"] as const).map((b) => (
        <button
          key={b}
          type="button"
          role="radio"
          aria-checked={value === b}
          onClick={() => onChange(b)}
          className={`relative h-10 rounded-full px-5 text-sm font-medium capitalize transition-colors ${value === b ? "text-black" : "text-white/60 hover:text-white"}`}
        >
          {value === b && <motion.span layoutId="billing-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
          <span className="relative z-10 flex items-center gap-2">
            {b}
            {b === "yearly" && o.yearlyDiscount > 0 && (
              <span className="rounded-full px-1.5 py-0.5 text-[11px] font-semibold text-black" style={{ background: o.accent2 }}>
                −{o.yearlyDiscount}%
              </span>
            )}
          </span>
        </button>
      ))}
    </div>
  );
}

/** Each digit slides vertically when it changes; keyed from the right so place values line up. */
function RollingNumber({ value, className = "" }: { value: number; className?: string }) {
  const digits = String(value).split("");
  return (
    <span className={`inline-flex tabular-nums ${className}`} aria-label={String(value)}>
      {digits.map((d, i) => (
        <span key={digits.length - i} className="relative inline-block h-[1.1em] overflow-hidden leading-[1.1em]" aria-hidden>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={d}
              className="inline-block"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28, delay: i * 0.05 }}
            >
              {d}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  );
}
