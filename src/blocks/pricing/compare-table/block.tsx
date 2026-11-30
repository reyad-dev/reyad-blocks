import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "Reyad Guide plans",
  headline: "Compare plans for exploring Reyad",
  subheadline: "Sample plans for a casual visit, regular weekends out, or group trips.",
  monthlyLabel: "Monthly",
  yearlyLabel: "Yearly",
  saveLabel: "Yearly savings",
  diffLabel: "Only show differences",
  featureLabel: "Features",
  currency: "SAR ",
  perLabel: "/mo",
  featuredLabel: "Most popular",
  ctaLabel: "Choose plan",
  plan1Name: "City Guide",
  plan1Desc: "For browsing on your own",
  plan1Price: 0,
  plan2Name: "Weekend",
  plan2Desc: "For regular days out",
  plan2Price: 24,
  plan3Name: "Group",
  plan3Desc: "For shared itineraries",
  plan3Price: 59,
  yearlyDiscount: 17,
  featured: "2",
  features: "# Explore the city\nSaved places | 5 | Unlimited | Unlimited\nWalking routes | 1 | 5 | 10\nNeighborhood guide | yes | yes | yes\nPrintable routes | no | yes | yes\n# Plan together\nTravelers | 1 | 2 | 8\nShare your itinerary | no | yes | yes\nCollaborative notes | no | no | yes\n# Extras\nWeekend suggestions | yes | yes | yes\nOffline city map | no | yes | yes\nGroup route planning | no | no | yes",
  background: "#EEF0F5",
  surface: "#FFFFFF",
  text: "#121521",
  accent: "#4C5BFF",
  radius: 24,
  bounce: 0.25,
};
// @options-end

type Opts = typeof defaults;
export type Row = { group: string } | { name: string; values: string[] };

const YES = /^(yes|✓|true)$/i;
const NO = /^(no|—|-|false)$/i;

/** Parses "# Group" headers and "Feature | a | b | c" rows. */
export function parseRows(text: string): Row[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => (l.startsWith("#") ? { group: l.replace(/^#+\s*/, "") } : (([name, ...values]) => ({ name, values }))(l.split("|").map((s) => s.trim()))));
}

/** Digits roll vertically to their new value; keyed from the right so columns stay put. */
export function RollingNumber({ value, prefix = "" }: { value: number; prefix?: string }) {
  const chars = Math.round(value).toLocaleString("en-US").split("");
  return (
    <span className="inline-flex overflow-hidden leading-none" aria-label={`${prefix}${Math.round(value).toLocaleString("en-US")}`} style={{ fontVariantNumeric: "tabular-nums" }}>
      <span aria-hidden>{prefix}</span>
      {chars.map((c, i) => {
        const key = chars.length - i;
        if (!/\d/.test(c))
          return (
            <span key={`s${key}`} aria-hidden>
              {c}
            </span>
          );
        return (
          <span key={key} aria-hidden className="relative inline-block h-[1em] w-[0.62em] overflow-hidden">
            <motion.span className="absolute inset-x-0 top-0 flex flex-col" initial={false} animate={{ y: `${-Number(c) * 10}%` }} transition={{ type: "spring", stiffness: 220, damping: 24 }}>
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

function Cell({ value, accent, ink, delay }: { value: string; accent: string; ink: string; delay: number }) {
  if (YES.test(value))
    return (
      <span className="inline-grid size-6 place-items-center rounded-full" style={{ background: `${accent}1A` }}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" role="img" aria-label="Included">
          <motion.path d="M2.5 6.3l2.3 2.2 4.7-5" stroke={accent} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.45, delay, ease: "easeOut" }} />
        </svg>
      </span>
    );
  if (NO.test(value) || !value)
    return (
      <span role="img" aria-label="Not included" className="inline-block h-0.5 w-3 rounded-full" style={{ background: `${ink}2E` }} />
    );
  return <span className="text-sm font-medium">{value}</span>;
}

export default function CompareTablePricing(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const uid = useId();
  const [yearly, setYearly] = useState(false);
  const [diffOnly, setDiffOnly] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const featured = Number(o.featured) - 1;
  const [mobilePlan, setMobilePlan] = useState(featured);
  useEffect(() => setMobilePlan(featured), [featured]);

  const plans = [
    { name: o.plan1Name, desc: o.plan1Desc, price: o.plan1Price },
    { name: o.plan2Name, desc: o.plan2Desc, price: o.plan2Price },
    { name: o.plan3Name, desc: o.plan3Desc, price: o.plan3Price },
  ];
  const price = (p: number) => (yearly ? Math.round(p * (1 - o.yearlyDiscount / 100)) : p);

  const rows = parseRows(o.features);
  // With the filter on, drop rows where every plan says the same thing, then drop groups left empty.
  const visible = rows.filter((r) => !diffOnly || "group" in r || new Set(r.values.map((v) => v.toLowerCase())).size > 1);
  const shown = visible.filter((r, i) => !("group" in r) || (visible[i + 1] && !("group" in visible[i + 1])));

  // Measure plan header cells so one highlight can glide between columns.
  const wrap = useRef<HTMLDivElement>(null);
  const heads = useRef<(HTMLTableCellElement | null)[]>([]);
  const [rects, setRects] = useState<{ left: number; width: number }[]>([]);
  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      setRects(heads.current.map((h) => (h ? { left: h.getBoundingClientRect().left - box.left, width: h.offsetWidth } : { left: 0, width: 0 })));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const active = hover ?? featured;
  const glide = { type: "spring" as const, bounce: o.bounce, duration: 0.55 };
  const col = (j: number) => (j === mobilePlan ? "" : "hidden @2xl:table-cell");
  const r = o.radius;

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto max-w-6xl px-5 py-20 @3xl:px-10 @3xl:py-24">
          <div className="flex flex-col items-start justify-between gap-8 @3xl:flex-row @3xl:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: o.accent }}>
                {o.eyebrow}
              </p>
              <h2 className="mt-4 max-w-xl text-[2rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-5xl">{o.headline}</h2>
              <p className="mt-4 max-w-md text-base leading-relaxed" style={{ color: `${o.text}99` }}>
                {o.subheadline}
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 @3xl:items-end">
              <div role="radiogroup" aria-label={`${o.monthlyLabel} / ${o.yearlyLabel}`} className="relative flex rounded-full p-1" style={{ background: `${o.text}0F` }}>
                {[false, true].map((y) => (
                  <button key={String(y)} type="button" role="radio" aria-checked={yearly === y} onClick={() => setYearly(y)} className="relative flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold outline-none focus-visible:ring-2" style={{ color: yearly === y ? o.surface : o.text, ["--tw-ring-color" as string]: o.accent }}>
                    {yearly === y && <motion.span layoutId={`${uid}-bill`} className="absolute inset-0 rounded-full" style={{ background: o.text }} transition={glide} />}
                    <span className="relative">{y ? o.yearlyLabel : o.monthlyLabel}</span>
                    {y && o.saveLabel && (
                      <span className="relative rounded-full px-2 py-0.5 text-[11px]" style={{ background: o.accent, color: "#fff" }}>
                        {o.saveLabel}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
                <input type="checkbox" className="peer sr-only" checked={diffOnly} onChange={(e) => setDiffOnly(e.target.checked)} />
                <span className={`flex h-6 w-10 rounded-full p-1 transition-colors peer-focus-visible:ring-2 ${diffOnly ? "justify-end" : "justify-start"}`} style={{ background: diffOnly ? o.accent : `${o.text}26`, ["--tw-ring-color" as string]: o.accent }}>
                  <motion.span layout className="size-4 rounded-full bg-white shadow" transition={glide} />
                </span>
                {o.diffLabel}
              </label>
            </div>
          </div>

          {/* Narrow containers show one plan at a time. */}
          <div className="mt-10 flex gap-1 rounded-full p-1 @2xl:hidden" style={{ background: `${o.text}0F` }}>
            {plans.map((p, j) => (
              <button key={j} type="button" aria-pressed={mobilePlan === j} onClick={() => setMobilePlan(j)} className="relative h-10 flex-1 rounded-full text-sm font-semibold outline-none focus-visible:ring-2" style={{ color: mobilePlan === j ? "#fff" : o.text, ["--tw-ring-color" as string]: o.accent }}>
                {mobilePlan === j && <motion.span layoutId={`${uid}-tab`} className="absolute inset-0 rounded-full" style={{ background: o.accent }} transition={glide} />}
                <span className="relative">{p.name}</span>
              </button>
            ))}
          </div>

          <div ref={wrap} className="relative mt-6 @2xl:mt-12" onPointerLeave={() => setHover(null)}>
            {rects[active] && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 hidden @2xl:block"
                initial={false}
                animate={{ left: rects[active].left, width: rects[active].width }}
                transition={glide}
                style={{ borderRadius: r, background: o.surface, boxShadow: `0 30px 60px -40px ${o.text}55, 0 0 0 1px ${o.text}0A` }}
              >
                <motion.span className="absolute inset-x-6 top-0 h-[3px] rounded-b-full" style={{ background: o.accent }} />
              </motion.div>
            )}
            {/* Mobile: the single visible plan column gets a plain card behind it. */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 end-0 w-[52%] @2xl:hidden" style={{ borderRadius: r, background: o.surface }} />

            <table className="relative w-full table-auto border-separate @2xl:table-fixed border-spacing-0 text-start">
              <caption className="sr-only">{o.headline}</caption>
              <colgroup>
                <col className="w-[48%] @2xl:w-[31%]" />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col" className="px-2 py-4 align-bottom text-start text-xs font-semibold uppercase tracking-[0.16em] @sm:px-4 @2xl:p-6" style={{ color: `${o.text}80` }}>
                    {o.featureLabel}
                  </th>
                  {plans.map((p, j) => (
                    <th key={j} scope="col" ref={(el) => void (heads.current[j] = el)} onPointerEnter={() => setHover(j)} className={`px-2 py-4 text-start align-top font-normal @sm:px-4 @2xl:p-6 ${col(j)}`}>
                      <div className="flex min-h-6 flex-wrap items-center gap-2">
                        <span className="text-base font-semibold">{p.name}</span>
                        {j === featured && o.featuredLabel && (
                          <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ background: `${o.accent}1A`, color: o.accent }}>
                            {o.featuredLabel}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs" style={{ color: `${o.text}8C` }}>
                        {p.desc}
                      </p>
                      <p className="mt-4 flex flex-wrap items-end gap-1">
                        <span className="text-2xl font-semibold tracking-tight @sm:text-[2.1rem] @3xl:text-[2.6rem]">
                          <RollingNumber value={price(p.price)} prefix={o.currency} />
                        </span>
                        <span className="pb-1 text-xs" style={{ color: `${o.text}8C` }}>
                          {o.perLabel}
                        </span>
                      </p>
                      <motion.a
                        href="#"
                        whileTap={{ scale: 0.96 }}
                        className="mt-5 flex h-10 items-center justify-center rounded-full text-sm font-semibold outline-none transition-colors focus-visible:ring-2"
                        style={j === active ? { background: o.accent, color: "#fff", ["--tw-ring-color" as string]: o.accent } : { boxShadow: `inset 0 0 0 1px ${o.text}26`, ["--tw-ring-color" as string]: o.accent }}
                      >
                        {o.ctaLabel}
                      </motion.a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <AnimatePresence initial={false}>
                  {shown.map((row, i) =>
                    "group" in row ? (
                      <motion.tr key={`g-${row.group}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <th colSpan={4} scope="colgroup" className="px-4 pb-2 pt-8 text-start text-xs font-semibold uppercase tracking-[0.16em] @2xl:px-6" style={{ color: o.accent }}>
                          {row.group}
                        </th>
                      </motion.tr>
                    ) : (
                      <motion.tr key={`r-${row.name}`} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="transition-colors hover:bg-[var(--row)]" style={{ ["--row" as string]: `${o.text}06` }}>
                        <th scope="row" className="border-t px-2 py-3.5 text-start text-sm font-medium @sm:px-4 @2xl:px-6" style={{ borderColor: `${o.text}10` }}>
                          {row.name}
                        </th>
                        {plans.map((_, j) => (
                          <td key={j} onPointerEnter={() => setHover(j)} className={`border-t px-2 py-3.5 @sm:px-4 @2xl:px-6 ${col(j)}`} style={{ borderColor: `${o.text}10` }}>
                            <Cell value={row.values[j] ?? ""} accent={o.accent} ink={o.text} delay={0.1 + i * 0.03} />
                          </td>
                        ))}
                      </motion.tr>
                    ),
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
