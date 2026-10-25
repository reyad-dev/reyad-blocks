import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  eyebrow: "FAQ",
  headline: "Questions, answered.",
  subheadline: "Everything you need to know before you start. Can't find it here? We reply within a day.",
  searchPlaceholder: "Search questions",
  emptyText: "No question matches that search.",
  contactTitle: "Still curious?",
  contactText: "Talk to a real person, usually within a few hours.",
  contactLabel: "Contact us",
  q1: "How long does a typical project take?",
  a1: "Most projects ship in four to eight weeks. We agree on a timeline in the first call and share progress every week.",
  q2: "Can I change my plan later?",
  a2: "Yes. Upgrade, downgrade or pause at any time, and billing adjusts automatically on your next cycle.",
  q3: "Do you offer refunds?",
  a3: "If you are not happy within the first 30 days, we refund the full amount. No forms, no awkward calls.",
  q4: "Is my data secure?",
  a4: "Everything is encrypted in transit and at rest, backed up daily and never shared with third parties.",
  q5: "Do you work with international clients?",
  a5: "Absolutely. We work across time zones and handle invoices in your local currency.",
  multiple: false,
  background: "#F6F5F1",
  surface: "#FFFFFF",
  text: "#14151A",
  accent: "#FF5A1F",
  bounce: 0.2,
};
// @options-end

type Opts = typeof defaults;
type QA = { q: string; a: string };

/** Wraps every case-insensitive match of `query` in a highlight. */
function highlight(text: string, query: string, color: string): ReactNode {
  if (!query.trim()) return text;
  const safe = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.split(new RegExp(`(${safe})`, "gi")).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="rounded px-0.5" style={{ background: `${color}33`, color: "inherit" }}>
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** Accessible accordion with spring height, a morphing plus/minus and optional multi-open. */
export function SpringAccordion({ items, query = "", multiple = false, accent = defaults.accent, surface = defaults.surface, ink = defaults.text, bounce = 0.2 }: { items: QA[]; query?: string; multiple?: boolean; accent?: string; surface?: string; ink?: string; bounce?: number }) {
  const uid = useId();
  // Keyed by question text so filtering never re-targets an open item.
  const [open, setOpen] = useState<string[]>(items[0] ? [items[0].q] : []);
  const spring = { type: "spring" as const, bounce, duration: 0.55 };
  const toggle = (q: string) => setOpen((o) => (o.includes(q) ? o.filter((x) => x !== q) : multiple ? [...o, q] : [q]));

  return (
    <motion.ul layout className="space-y-3">
      <AnimatePresence initial={false} mode="popLayout">
        {items.map(({ q, a }, i) => {
          const isOpen = open.includes(q) || (query.trim() !== "" && a.toLowerCase().includes(query.trim().toLowerCase()));
          return (
            <motion.li
              key={q}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, backgroundColor: isOpen ? surface : `${surface}00`, boxShadow: isOpen ? `0 20px 40px -28px ${ink}66` : `0 0 0 0 ${ink}00` }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={spring}
              className="overflow-hidden rounded-2xl border"
              style={{ borderColor: isOpen ? "transparent" : `${ink}14` }}
            >
              <h3>
                <button
                  type="button"
                  id={`${uid}-b${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-p${i}`}
                  onClick={() => toggle(q)}
                  className="flex w-full items-center gap-4 px-5 py-5 text-start text-base font-semibold outline-none focus-visible:ring-2 focus-visible:ring-inset @md:px-6 @md:text-lg"
                  style={{ ["--tw-ring-color" as string]: accent }}
                >
                  <span className="flex-1">{highlight(q, query, accent)}</span>
                  <motion.span
                    aria-hidden
                    className="relative grid size-9 shrink-0 place-items-center rounded-full"
                    animate={{ backgroundColor: isOpen ? accent : `${ink}0D`, rotate: isOpen ? 180 : 0 }}
                    transition={spring}
                  >
                    <span className="absolute h-0.5 w-3.5 rounded-full" style={{ background: isOpen ? "#fff" : ink }} />
                    <motion.span className="absolute h-3.5 w-0.5 rounded-full" style={{ background: isOpen ? "#fff" : ink }} animate={{ scaleY: isOpen ? 0 : 1 }} transition={spring} />
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`${uid}-p${i}`}
                    role="region"
                    aria-labelledby={`${uid}-b${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={spring}
                  >
                    <motion.p initial={{ y: -8 }} animate={{ y: 0 }} exit={{ y: -8 }} transition={spring} className="max-w-prose px-5 pb-6 text-[15px] leading-relaxed @md:px-6" style={{ color: `${ink}A6` }}>
                      {highlight(a, query, accent)}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </motion.ul>
  );
}

export default function SpringFaq(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const searchId = useId();
  const [query, setQuery] = useState("");
  const all: QA[] = [
    { q: o.q1, a: o.a1 },
    { q: o.q2, a: o.a2 },
    { q: o.q3, a: o.a3 },
    { q: o.q4, a: o.a4 },
    { q: o.q5, a: o.a5 },
  ].filter((x) => x.q);
  const term = query.trim().toLowerCase();
  const items = term ? all.filter((x) => `${x.q} ${x.a}`.toLowerCase().includes(term)) : all;

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container" style={{ background: o.background, color: o.text }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-20 @3xl:grid-cols-[0.9fr_1.4fr] @3xl:px-10 @3xl:py-24">
          <div className="@3xl:sticky @3xl:top-8 @3xl:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: o.accent }}>
              {o.eyebrow}
            </p>
            <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] @xl:text-5xl">{o.headline}</h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed" style={{ color: `${o.text}99` }}>
              {o.subheadline}
            </p>
            <div className="relative mt-8 max-w-sm">
              <label htmlFor={searchId} className="sr-only">
                {o.searchPlaceholder}
              </label>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2" style={{ color: `${o.text}66` }}>
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <input id={searchId} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={o.searchPlaceholder} className="h-12 w-full rounded-full border bg-transparent pe-4 ps-11 text-sm outline-none transition-[border-color,box-shadow] focus:shadow-[0_0_0_4px_var(--ring)]" style={{ borderColor: `${o.text}1F`, ["--ring" as string]: `${o.accent}26` }} />
            </div>
            <motion.div whileHover={{ y: -3 }} className="mt-10 hidden max-w-sm rounded-3xl p-6 @3xl:block" style={{ background: o.text, color: o.background }}>
              <p className="text-lg font-semibold">{o.contactTitle}</p>
              <p className="mt-1 text-sm opacity-70">{o.contactText}</p>
              <a href="#" className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold outline-none focus-visible:underline" style={{ color: o.accent }}>
                {o.contactLabel}
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
                  <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </motion.div>
          </div>

          <div>
            <SpringAccordion items={items} query={query} multiple={o.multiple} accent={o.accent} surface={o.surface} ink={o.text} bounce={o.bounce} />
            <AnimatePresence>
              {items.length === 0 && (
                <motion.p role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl border border-dashed p-8 text-center text-sm" style={{ borderColor: `${o.text}26`, color: `${o.text}80` }}>
                  {o.emptyText}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
