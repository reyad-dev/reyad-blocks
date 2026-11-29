import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent, type UIEvent } from "react";
import { AnimatePresence, LayoutGroup, motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  brand: "Reyad Guide",
  links: "Districts, Landmarks, Culture, Dining",
  ctaLabel: "Explore Reyad",
  menuLabel: "Menu",
  pageTitle: "Get to know Reyad",
  pageDescription: "Explore the city's neighborhoods, landmarks, cultural spaces, and places to eat.",
  stage: "#0E0F14",
  bar: "#1A1C24",
  text: "#F4F5F8",
  accent: "#FF7A45",
  bounce: 0.25,
};
// @options-end

const sectionDescriptions = new Map([
  ["Districts", "Walk through the old city center or explore the streets of Reyad’s newer neighborhoods."],
  ["Landmarks", "Discover the city’s history at Al Masmak Palace and its modern skyline at Kingdom Centre."],
  ["Culture", "Explore Saudi heritage at the National Museum and discover local art in the city’s galleries."],
  ["Dining", "Try Najdi dishes, stop for Saudi coffee, or find somewhere to share a meal with friends."],
  ["الأحياء", "تمشَّ في وسط الرياض القديم واستكشف شوارع أحيائها الحديثة."],
  ["المعالم", "تعرّف على تاريخ الرياض في قصر المصمك وشاهد أفقها الحديث عند برج المملكة."],
  ["الثقافة", "تعرّف على التراث السعودي في المتحف الوطني واكتشف الفن المحلي في معارض المدينة."],
  ["المطاعم", "جرّب أطباق المطبخ النجدي، أو خذ استراحة مع القهوة السعودية، أو شارك أصدقاءك وجبة."],
]);

type NavItem = { label: string; href: string };
type NavbarProps = {
  brand: string;
  items: NavItem[];
  active?: string;
  onNavigate?: (href: string, e: MouseEvent<HTMLAnchorElement>) => void;
  ctaLabel?: string;
  onCta?: () => void;
  /** Shrunk state, typically when the page is scrolled. */
  compact?: boolean;
  /** Slides the bar out of view, typically while scrolling down. */
  hidden?: boolean;
  menuLabel?: string;
  bar?: string;
  text?: string;
  accent?: string;
  bounce?: number;
};

/** Floating pill navigation: hover highlight, active dot, scroll shrink and a pill-to-panel mobile menu. */
export function MorphNavbar({ brand, items, active, onNavigate, ctaLabel, onCta, compact = false, hidden = false, menuLabel = "Menu", bar = defaults.bar, text = defaults.text, accent = defaults.accent, bounce = 0.25 }: NavbarProps) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const spring = { type: "spring" as const, bounce, duration: 0.6 };

  useEffect(() => {
    if (open) firstLink.current?.focus();
  }, [open]);

  const close = (focusToggle = false) => {
    setOpen(false);
    if (focusToggle) toggle.current?.focus();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && open) close(true);
  };
  const navigate = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.(href, e);
    setOpen(false);
  };

  return (
    <motion.header
      className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center px-3 pt-3"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden && !open ? -96 : 0, opacity: 1 }}
      transition={spring}
      onKeyDown={onKeyDown}
    >
      <motion.nav
        layout
        aria-label={brand}
        transition={spring}
        className={`@container pointer-events-auto w-full overflow-hidden border backdrop-blur-xl ${compact && !open ? "max-w-[720px]" : "max-w-[880px]"}`}
        style={{ borderRadius: open ? 26 : 32, background: `${bar}E6`, borderColor: `${text}14`, color: text, boxShadow: compact ? "0 18px 40px -18px rgba(0,0,0,.7)" : "0 0 0 rgba(0,0,0,0)" }}
      >
        <motion.div layout="position" transition={spring} className={`flex items-center gap-3 ps-4 pe-2 ${compact && !open ? "h-12" : "h-14"}`}>
          <a href="#" onClick={navigate("#")} className="flex min-w-0 items-center gap-2 rounded-full text-sm font-semibold outline-none focus-visible:ring-2" style={{ outlineColor: accent }}>
            <motion.span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold" style={{ background: accent, color: bar }} animate={{ scale: compact ? 0.88 : 1 }} transition={spring}>
              {Array.from(brand.trim())[0]?.toUpperCase()}
            </motion.span>
            <span className="truncate">{brand}</span>
          </a>

          <LayoutGroup id={`${uid}-links`}>
            <ul className="mx-auto hidden items-center gap-1 @2xl:flex" onPointerLeave={() => setHovered(null)}>
              {items.map((item) => (
                <li key={item.href} className="relative">
                  <a
                    href={item.href}
                    onClick={navigate(item.href)}
                    onPointerEnter={() => setHovered(item.href)}
                    onFocus={() => setHovered(item.href)}
                    onBlur={() => setHovered(null)}
                    aria-current={active === item.href ? "page" : undefined}
                    className="relative block rounded-full px-4 py-2 text-sm font-medium outline-none transition-colors"
                    style={{ color: active === item.href || hovered === item.href ? text : `${text}A6` }}
                  >
                    {hovered === item.href && <motion.span layoutId="hover" className="absolute inset-0 rounded-full" style={{ background: `${text}14` }} transition={spring} />}
                    <span className="relative">{item.label}</span>
                    {active === item.href && <motion.span layoutId="active" className="absolute bottom-0.5 left-1/2 -ml-[3px] size-1.5 rounded-full" style={{ background: accent }} transition={spring} />}
                  </a>
                </li>
              ))}
            </ul>
          </LayoutGroup>

          {ctaLabel && (
            <button
              type="button"
              onClick={onCta}
              className="group relative ms-auto hidden h-10 shrink-0 items-center gap-2 overflow-hidden rounded-full px-4 text-sm font-semibold outline-none transition-transform active:scale-95 focus-visible:ring-2 @md:inline-flex @2xl:ms-0"
              style={{ background: text, color: bar }}
            >
              <span aria-hidden className="absolute inset-0 translate-y-full rounded-full transition-transform duration-300 ease-out group-hover:translate-y-0" style={{ background: accent }} />
              <span className="relative">{ctaLabel}</span>
            </button>
          )}

          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls={`${uid}-panel`}
            aria-label={menuLabel}
            onClick={() => setOpen((v) => !v)}
            className={`relative ms-auto grid size-10 shrink-0 place-items-center rounded-full outline-none focus-visible:ring-2 @2xl:hidden ${ctaLabel ? "@md:ms-0" : ""}`}
            style={{ background: `${text}12` }}
          >
            <motion.span className="absolute h-[1.5px] w-4 rounded-full" style={{ background: text }} animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3 }} transition={spring} />
            <motion.span className="absolute h-[1.5px] w-4 rounded-full" style={{ background: text }} animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3 }} transition={spring} />
          </button>
        </motion.div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={`${uid}-panel`}
              key="panel"
              layout="position"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="px-3 pb-3 @2xl:hidden"
            >
              <ul className="border-t pt-2" style={{ borderColor: `${text}14` }}>
                {items.map((item, i) => (
                  <motion.li key={item.href} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.05 + i * 0.05 }}>
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={item.href}
                    onClick={navigate(item.href)}
                      aria-current={active === item.href ? "page" : undefined}
                      className="group flex items-center justify-between rounded-2xl px-3 py-3 text-2xl font-semibold tracking-tight outline-none transition-colors hover:bg-white/5 focus-visible:bg-white/5"
                    >
                      {item.label}
                      <span aria-hidden className="ms-3 size-2 shrink-0 rounded-full transition-transform group-hover:scale-150" style={{ background: active === item.href ? accent : `${text}26` }} />
                    </a>
                  </motion.li>
                ))}
              </ul>
              {ctaLabel && (
                <motion.button
                  type="button"
                  onClick={() => {
                    close(true);
                    onCta?.();
                  }}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.05 + items.length * 0.05 }}
                  className="mt-2 flex h-12 w-full items-center justify-center rounded-2xl text-sm font-semibold outline-none focus-visible:ring-2 @md:hidden"
                  style={{ background: accent, color: bar }}
                >
                  {ctaLabel}
                </motion.button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </motion.header>
  );
}

export default function MorphNavbarDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const id = useId();
  const items = o.links
    .split(",")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((label, i) => ({ label, href: `#${id}-section-${i + 1}` }));
  const [active, setActive] = useState(items[0]?.href);
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  const preview = useRef<HTMLDivElement>(null);

  const goTo = (href: string) => {
    const scrollArea = preview.current;
    const heading = document.getElementById(href === "#" ? `${id}-title` : href.slice(1));
    if (!scrollArea || !heading) return;

    const top = href === "#" ? 0 : scrollArea.scrollTop + heading.getBoundingClientRect().top - scrollArea.getBoundingClientRect().top - 88;
    scrollArea.scrollTop = top;
    last.current = scrollArea.scrollTop;
    setCompact(last.current > 40);
    setHidden(false);
    setActive(href === "#" ? items[0]?.href : href);
    heading.focus({ preventScroll: true });
  };

  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const y = e.currentTarget.scrollTop;
    setCompact(y > 40);
    // Hide while reading downward, reveal as soon as the user scrolls back up.
    setHidden(y > 180 && y > last.current);
    last.current = y;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="@container relative h-[480px] overflow-hidden" style={{ background: o.stage, color: o.text }}>
        <MorphNavbar
          brand={o.brand}
          items={items}
          active={active}
          onNavigate={(href, e) => {
            e.preventDefault();
            goTo(href);
          }}
          ctaLabel={items.length ? o.ctaLabel : undefined}
          onCta={() => goTo(items[0]?.href ?? "#")}
          menuLabel={o.menuLabel}
          compact={compact}
          hidden={hidden}
          bar={o.bar}
          text={o.text}
          accent={o.accent}
          bounce={o.bounce}
        />
        <div ref={preview} onScroll={onScroll} className="h-full overflow-y-auto [scrollbar-width:thin]" style={{ scrollbarColor: `${o.text}52 transparent` }}>
          <div className="mx-auto max-w-3xl px-6 pb-32 pt-32">
            <h2 id={`${id}-title`} tabIndex={-1} className="max-w-lg text-3xl font-semibold leading-tight @2xl:text-5xl">{o.pageTitle}</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed" style={{ color: `${o.text}BF` }}>{o.pageDescription}</p>
            <div className="mt-8 grid grid-cols-1 gap-3 @md:grid-cols-2">
              {items.map(({ href, label }, i) => (
                <section key={href} className="min-h-40 rounded-2xl border p-5" style={{ borderColor: `${o.text}12`, background: i === 1 ? `${o.accent}14` : `${o.text}05` }}>
                  <h3 id={href.slice(1)} tabIndex={-1} className="text-lg font-semibold">{label}</h3>
                  {sectionDescriptions.has(label) && (
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: `${o.text}BF` }}>{sectionDescriptions.get(label)}</p>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
