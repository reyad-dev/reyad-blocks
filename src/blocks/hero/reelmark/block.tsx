import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  brand: "Reyad Guide",
  badge: "Video guide preview",
  headline: "A closer look at Reyad",
  subline: "Find ideas for a day out in Reyad, from the old streets to the skyline after sunset.",
  ctaLabel: "Explore the guide",
  navLinks: "Districts, Landmarks, Culture, Dining",
  loginLabel: "Log in",
  signupLabel: "Sign up",
  carouselNote: "Drag to explore",
  guideNote: "Plan a visit",
  showNav: true,
  background: "#F5F8EF",
  accent: "#08482D",
  mint: "#DAE7C7",
  text: "#101410",
  speed: 45,
};
// @options-end

const VIDEO_SRC = "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/04fd3d5f-99d7-476e-98a4-46c08518ffb3.mp4";
const POSTER_SRC = "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b7ebb74a-8c8a-4f7e-8f80-55e2d74ecd05.webp";
// Loaded through React 19 resource hoisting (deduped in <head>); used only via inline font-family, never global classes.
const FONTS_HREF = "https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Inter+Tight:wght@700;800&display=swap";
const HAND = "'Caveat', cursive";
const DISPLAY = "'Inter Tight', ui-sans-serif, system-ui, sans-serif";

const CARD_COUNT = 10;
const CARD_PITCH = 196;
const TOTAL_WIDTH = CARD_COUNT * CARD_PITCH;
const CENTER = 520;

/** Cylinder projection for one card at a given scroll offset. Pure, so it can run outside React. */
function project(index: number, offset: number) {
  let relX = (index * CARD_PITCH - offset) % TOTAL_WIDTH;
  if (relX < -CARD_PITCH * 2) relX += TOTAL_WIDTH;
  if (relX > TOTAL_WIDTH - CARD_PITCH * 2) relX -= TOTAL_WIDTH;
  const dist = relX - CENTER;
  const n = Math.min(Math.abs(dist) / 600, 1.4);
  return {
    transform: `translate3d(${dist}px, ${Math.round(-10 * n * n)}px, 0) rotateZ(${dist * 0.016}deg)`,
    width: `${Math.round(168 + 36 * n * n)}px`,
    height: `${Math.round(270 + 75 * Math.pow(n, 2.2))}px`,
    zIndex: String(Math.round(20 - n * 10)),
  };
}

type NavProps = { brand: string; links?: { label: string; href: string }[]; accent: string; text: string; loginLabel?: string; signupLabel?: string; onLogin?: () => void; onSignup?: () => void };

/** The hero's own top bar. Standalone: it never reads or touches the host page's header. */
export function ReelmarkNav({ brand, links = NAV_LINKS, accent, text, loginLabel = defaults.loginLabel, signupLabel = defaults.signupLabel, onLogin, onSignup }: NavProps) {
  return (
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 pt-7 @2xl:px-12">
      <a href="#" className="flex items-center gap-2.5" aria-label={brand}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden style={{ color: accent }}>
          <path d="M19.5 4.5C14.5 4.5 9 8 8 13.5C7.2 11.2 8.5 8.5 10.5 7C7 7.5 4.5 10.5 4.5 14C4.5 18 8 19.5 12 19.5C17.5 19.5 20.5 14 19.5 4.5Z" fill="currentColor" />
          <path d="M8 13.5C12 11.5 16 7.5 16 7.5" stroke="#F5F8EF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span className="text-xl font-bold tracking-tight" style={{ color: accent }}>
          {brand}
        </span>
      </a>
      <nav aria-label={brand} className="hidden items-center gap-8 text-[15px] font-medium @3xl:flex">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="opacity-70 transition-opacity hover:opacity-100" style={{ color: text }}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2 @md:gap-3">
        <button type="button" onClick={onLogin} className="hidden rounded-full bg-white px-5 py-2 text-sm font-semibold shadow-sm transition-transform hover:bg-neutral-50 active:scale-95 @md:block" style={{ color: text }}>
          {loginLabel}
        </button>
        <button type="button" onClick={onSignup} className="rounded-full px-5 py-2 text-sm font-semibold text-white shadow-sm transition-transform active:scale-95" style={{ background: accent }}>
          {signupLabel}
        </button>
      </div>
    </div>
  );
}

const NAV_LINKS = ["Brands", "Creators", "Pricing", "Use Cases", "Contact"].map((label) => ({ label, href: `#${label.toLowerCase().replace(/\s+/g, "")}` }));

/**
 * Curved, draggable video reel. Positions are written straight to the DOM from one rAF loop
 * (no React re-render per frame), and the loop + videos pause while the reel is off-screen.
 */
export function ReelCarousel({ speed = 45, src = VIDEO_SRC, poster = POSTER_SRC }: { speed?: number; src?: string; poster?: string }) {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const s = useRef({ offset: 0, velocity: 0, dragging: false, startX: 0, startOffset: 0, lastX: 0, lastT: 0, visible: false });
  const speedRef = useRef(speed);
  speedRef.current = speed;

  const place = () => {
    cards.current.forEach((el, i) => {
      if (el) Object.assign(el.style, project(i, s.current.offset));
    });
  };

  useEffect(() => {
    place();
    const el = root.current!;
    let raf = 0;
    let last = performance.now();
    const loop = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.1);
      last = t;
      const st = s.current;
      if (!st.dragging) {
        st.velocity *= Math.pow(0.05, dt);
        st.offset = (((st.offset + speedRef.current * dt + st.velocity * dt) % TOTAL_WIDTH) + TOTAL_WIDTH) % TOTAL_WIDTH;
        place();
      }
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      s.current.visible = e.isIntersecting;
      videos.current.forEach((v) => (e.isIntersecting ? v?.play().catch(() => {}) : v?.pause()));
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !reduce) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    Object.assign(s.current, { dragging: true, startX: e.clientX, startOffset: s.current.offset, lastX: e.clientX, lastT: performance.now(), velocity: 0 });
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.dragging) return;
    const now = performance.now();
    const dt = (now - st.lastT) / 1000;
    if (dt > 0.005) st.velocity = -(e.clientX - st.lastX) / dt;
    st.lastX = e.clientX;
    st.lastT = now;
    st.offset = ((((st.startOffset - (e.clientX - st.startX)) % TOTAL_WIDTH) + TOTAL_WIDTH) % TOTAL_WIDTH);
    place();
  };
  const up = () => {
    s.current.dragging = false;
  };

  return (
    <div
      ref={root}
      aria-hidden
      className="relative mt-12 w-full cursor-grab touch-pan-y overflow-hidden pb-8 pt-4 active:cursor-grabbing"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      <div className="relative mx-auto flex h-[300px] items-center justify-center @2xl:h-[380px]">
        {Array.from({ length: CARD_COUNT }, (_, i) => (
          <div key={i} ref={(el) => void (cards.current[i] = el)} className="absolute will-change-transform" style={project(i, 0)}>
            <div className="relative size-full overflow-hidden rounded-[20px] transition-transform duration-200 hover:scale-[1.02]" style={{ background: "#121C14", boxShadow: "0 12px 30px -8px rgba(8, 72, 45, 0.15)" }}>
              {/* One shared 5×2 grid video; each card shows its own tile. */}
              <video
                ref={(el) => void (videos.current[i] = el)}
                src={src}
                poster={poster}
                muted
                loop
                playsInline
                preload="none"
                className="pointer-events-none absolute max-w-none"
                style={{ width: "500%", height: "200%", left: `-${(i % 5) * 100}%`, top: `-${Math.floor(i / 5) * 100}%`, objectFit: "cover" }}
              />
              <div className="absolute bottom-3.5 left-3.5 flex size-8 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
                  <path d="M3 2L10 6L3 10V2Z" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Headline({ text, color }: { text: string; color: string }) {
  // Break before " with " on wide frames (LTR copy); other copy renders as-is.
  const at = text.indexOf(" with ");
  return (
    <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.035em] @2xl:text-6xl @3xl:text-7xl @5xl:text-[80px] @5xl:leading-[1.04]" style={{ fontFamily: DISPLAY, color }}>
      {at > 0 ? (
        <>
          {text.slice(0, at)}
          <br className="hidden @2xl:inline" /> <span className="tracking-[-0.022em]">{text.slice(at + 1)}</span>
        </>
      ) : (
        text
      )}
    </h1>
  );
}

export default function ReelmarkHero(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const links = o.navLinks.split(",").map((label) => label.trim()).filter(Boolean).map((label, i) => ({ label, href: `#place-${i + 1}` }));

  return (
    <MotionConfig reducedMotion="user">
      <link rel="stylesheet" href={FONTS_HREF} precedence="default" />
      <section className="@container relative w-full select-none overflow-hidden" style={{ background: o.background, color: o.text }}>
        {o.showNav && <ReelmarkNav brand={o.brand} links={links} accent={o.accent} text={o.text} loginLabel={o.loginLabel} signupLabel={o.signupLabel} />}

        <div className="relative mx-auto max-w-5xl px-6 pt-12 text-center @2xl:pt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold @2xl:text-sm"
            style={{ background: o.mint, color: o.accent }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M8 0L9.8 5.6H15.6L11 9L12.7 14.6L8 11.2L3.3 14.6L5 9L0.4 5.6H6.2L8 0Z" />
            </svg>
            {o.badge}
          </motion.div>

          <Headline text={o.headline} color={o.text} />

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed opacity-70 @2xl:text-lg">{o.subline}</p>

          <div aria-hidden className="pointer-events-none absolute end-4 top-24 hidden rotate-[14deg] @5xl:block" style={{ color: o.accent }}>
            <span className="block text-2xl font-bold leading-tight" style={{ fontFamily: HAND }}>
              {o.carouselNote}
            </span>
            <svg width="68" height="80" viewBox="0 0 68 80" fill="none" className="mt-1 -translate-x-2 rtl:-scale-x-100" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4C30 20 54 42 42 68M42 68L30 58M42 68L54 59" />
            </svg>
          </div>
          <div aria-hidden className="pointer-events-none absolute start-8 top-36 hidden text-3xl font-bold opacity-70 @5xl:block" style={{ color: o.accent, fontFamily: HAND }}>
            //
          </div>
        </div>

        <ReelCarousel speed={o.speed} />

        <div className="mx-auto mb-16 mt-4 grid w-full justify-items-center @2xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] @2xl:items-center @2xl:gap-x-5">
          <div className="relative flex min-w-0 max-w-full items-center justify-center p-2 @2xl:col-start-2 @2xl:row-start-1">
            <div aria-hidden className="absolute inset-0 rounded-full border-2 border-dashed" style={{ borderColor: `${o.accent}55` }} />
            <button
              type="button"
              className="relative inline-flex min-h-14 min-w-0 items-center justify-center gap-2 rounded-full px-5 py-2 text-base font-semibold text-white transition-all hover:brightness-110 active:scale-95 @sm:px-9"
              style={{ background: o.accent, boxShadow: `0 8px 24px -6px ${o.accent}66` }}
            >
              <span className="wrap-anywhere">{o.ctaLabel}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden className="shrink-0 rtl:-scale-x-100">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div aria-hidden className="pointer-events-none hidden min-w-0 max-w-full items-center justify-self-end gap-2 @2xl:col-start-1 @2xl:row-start-1 @2xl:flex" style={{ color: o.accent }}>
            <span className="-rotate-12 text-end text-2xl leading-tight font-bold wrap-anywhere rtl:rotate-12" style={{ fontFamily: HAND }}>
              {o.guideNote}
            </span>
            <svg width="42" height="28" viewBox="0 0 42 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 rtl:-scale-x-100">
              <path d="M4 14C14 6 28 8 36 18M36 18L26 18M36 18L35 8" />
            </svg>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
