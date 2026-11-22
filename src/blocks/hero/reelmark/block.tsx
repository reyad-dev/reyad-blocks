import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  badge: "Trusted by 120,000+ indie makers",
  headline: "Captivate Crowds with Snackable Reels",
  subline: "Grow your brand with short, snappy product clips by our handpicked video makers. Our crew is ready to lift your next launch higher.",
  ctaLabel: "Make a Reel",
  background: "#F5F8EF",
  accent: "#08482D",
  mint: "#DAE7C7",
  text: "#101410",
  speed: 45,
};
// @options-end

const VIDEO_SRC = "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/04fd3d5f-99d7-476e-98a4-46c08518ffb3.mp4";
const POSTER_SRC = "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b7ebb74a-8c8a-4f7e-8f80-55e2d74ecd05.webp";

const CARD_COUNT = 10;
const CARD_PITCH = 196;
const TOTAL_WIDTH = CARD_COUNT * CARD_PITCH; // 1960px

export default function ReelmarkHero(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const reduce = useReducedMotion();

  // Carousel physics state
  const [offset, setOffset] = useState(0);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastTimeRef = useRef(0);

  // Sync ref with state
  useEffect(() => {
    offsetRef.current = offset;
  }, [offset]);

  // Main animation / physics loop
  useEffect(() => {
    if (reduce) return;
    let animId: number;
    let lastTick = performance.now();

    const loop = (time: number) => {
      const dt = Math.min((time - lastTick) / 1000, 0.1);
      lastTick = time;

      if (!isDraggingRef.current) {
        // Coasting with friction + auto-drift
        velocityRef.current *= Math.pow(0.05, dt); // ~95% decay per second
        const drift = o.speed * dt;
        offsetRef.current = (offsetRef.current + drift + velocityRef.current * dt) % TOTAL_WIDTH;
        if (offsetRef.current < 0) offsetRef.current += TOTAL_WIDTH;
        setOffset(offsetRef.current);
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [reduce, o.speed]);

  // Pointer drag handlers
  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    lastPointerXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const dt = (now - lastTimeRef.current) / 1000;
    const dx = e.clientX - lastPointerXRef.current;

    if (dt > 0.005) {
      velocityRef.current = -dx / dt;
    }

    lastPointerXRef.current = e.clientX;
    lastTimeRef.current = now;

    const totalDx = e.clientX - dragStartXRef.current;
    let nextOffset = (dragStartOffsetRef.current - totalDx) % TOTAL_WIDTH;
    if (nextOffset < 0) nextOffset += TOTAL_WIDTH;
    offsetRef.current = nextOffset;
    setOffset(nextOffset);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="relative w-full overflow-hidden select-none font-sans"
        style={{
          background: o.background,
          color: o.text,
          minHeight: "920px",
        }}
      >
        {/* Google Fonts import for handwriting notes & tight headline */}
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Inter+Tight:wght@700;800&family=Inter:wght@400;500;600&display=swap');
          .font-handwriting { font-family: 'Caveat', cursive; }
          .font-headline { font-family: 'Inter Tight', sans-serif; }
        `}</style>

        {/* ── Top Navigation Bar ─────────────────────────────────────────── */}
        <header className="mx-auto flex max-w-7xl items-center justify-between px-6 pt-7 sm:px-12">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ color: o.accent }}>
              <path
                d="M19.5 4.5C14.5 4.5 9 8 8 13.5C7.2 11.2 8.5 8.5 10.5 7C7 7.5 4.5 10.5 4.5 14C4.5 18 8 19.5 12 19.5C17.5 19.5 20.5 14 19.5 4.5Z"
                fill="currentColor"
              />
              <path d="M8 13.5C12 11.5 16 7.5 16 7.5" stroke="#F5F8EF" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="text-xl font-bold tracking-tight" style={{ color: o.accent }}>
              Reelmark
            </span>
          </div>

          {/* Nav links (hidden on mobile) */}
          <nav className="hidden items-center gap-8 text-[15px] font-medium text-black/70 md:flex">
            <a href="#brands" className="transition-colors hover:text-black">Brands</a>
            <a href="#creators" className="transition-colors hover:text-black">Creators</a>
            <a href="#pricing" className="transition-colors hover:text-black">Pricing</a>
            <a href="#usecases" className="transition-colors hover:text-black">Use Cases</a>
            <a href="#contact" className="transition-colors hover:text-black">Contact</a>
          </nav>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black shadow-sm transition-transform active:scale-95 hover:bg-neutral-50"
            >
              Log in
            </button>
            <button
              type="button"
              className="rounded-full px-5 py-2 text-sm font-semibold text-white shadow-sm transition-transform active:scale-95"
              style={{ background: o.accent }}
            >
              Sign up
            </button>
          </div>
        </header>

        {/* ── Main Hero Header ───────────────────────────────────────────── */}
        <div className="relative mx-auto max-w-5xl px-6 pt-12 text-center sm:pt-16">
          {/* Mint Trust Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold sm:text-sm"
            style={{ background: o.mint, color: o.accent }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0L9.8 5.6H15.6L11 9L12.7 14.6L8 11.2L3.3 14.6L5 9L0.4 5.6H6.2L8 0Z" />
            </svg>
            {o.badge}
          </motion.div>

          {/* Large Bold Headline */}
          <h1 className="font-headline mt-6 text-4xl font-extrabold tracking-[-0.035em] text-[#101410] sm:text-6xl md:text-7xl lg:text-[80px] lg:leading-[1.04]">
            {o.headline.includes("with") ? (
              <>
                <span>{o.headline.split("with")[0]}</span>
                <br className="hidden sm:inline" />
                <span className="tracking-[-0.022em]">with{o.headline.split("with")[1]}</span>
              </>
            ) : (
              o.headline
            )}
          </h1>

          {/* Subline */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#5E5E61] sm:text-lg">
            {o.subline}
          </p>

          {/* ── Handwritten Note: "Be seen with clips" (Desktop) ─────────── */}
          <div
            className="pointer-events-none absolute right-4 top-24 hidden lg:block rotate-[14deg]"
            style={{ color: o.accent }}
          >
            <span className="font-handwriting block text-2xl font-bold leading-tight">
              Be seen<br />with clips
            </span>
            <svg
              width="68"
              height="80"
              viewBox="0 0 68 80"
              fill="none"
              className="mt-1 -translate-x-2"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 4C30 20 54 42 42 68M42 68L30 58M42 68L54 59" />
            </svg>
          </div>

          {/* ── Handwritten "//" doodle ──────────────────────────────────── */}
          <div
            className="pointer-events-none absolute left-8 top-36 hidden lg:block font-handwriting text-3xl font-bold opacity-70"
            style={{ color: o.accent }}
          >
            //
          </div>
        </div>

        {/* ── Curved Video Carousel ──────────────────────────────────────── */}
        <div
          className="relative mt-12 w-full overflow-hidden cursor-grab active:cursor-grabbing pb-8 pt-4"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div className="relative mx-auto flex h-[380px] items-center justify-center">
            {Array.from({ length: CARD_COUNT }).map((_, index) => {
              // Calculate x-position relative to container center (720px normalized)
              const cardBaseX = index * CARD_PITCH;
              let relX = (cardBaseX - offset) % TOTAL_WIDTH;
              if (relX < -CARD_PITCH * 2) relX += TOTAL_WIDTH;
              if (relX > TOTAL_WIDTH - CARD_PITCH * 2) relX -= TOTAL_WIDTH;

              // Center relative position (-720 to 720)
              const centerDist = relX - 520;
              const normD = Math.min(Math.abs(centerDist) / 600, 1.4);

              // Cylindrical projection curve
              const cardWidth = Math.round(168 + 36 * normD * normD);
              const cardHeight = Math.round(270 + 75 * Math.pow(normD, 2.2));
              const yOffset = Math.round(-10 * normD * normD);
              const perspectiveTilt = centerDist * 0.04;

              // Video 5x2 grid coordinates (0..9)
              const col = index % 5;
              const row = Math.floor(index / 5);

              return (
                <div
                  key={index}
                  className="absolute will-change-transform"
                  style={{
                    transform: `translate3d(${centerDist}px, ${yOffset}px, 0) rotateZ(${perspectiveTilt * 0.4}deg)`,
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                    zIndex: Math.round(20 - normD * 10),
                  }}
                >
                  <div
                    className="relative size-full overflow-hidden rounded-[20px] shadow-lg transition-transform duration-200 hover:scale-[1.02]"
                    style={{
                      background: "#121C14",
                      boxShadow: "0 12px 30px -8px rgba(8, 72, 45, 0.15)",
                    }}
                  >
                    {/* Synchronized 5x2 tile video */}
                    <div className="relative size-full overflow-hidden">
                      <video
                        src={VIDEO_SRC}
                        poster={POSTER_SRC}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="pointer-events-none absolute max-w-none"
                        style={{
                          width: "500%",
                          height: "200%",
                          left: `-${col * 100}%`,
                          top: `-${row * 100}%`,
                          objectFit: "cover",
                        }}
                      />
                    </div>

                    {/* Frosted Play Icon at Bottom-Left */}
                    <div
                      aria-hidden="true"
                      className="absolute bottom-3.5 left-3.5 flex size-8 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md"
                    >
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
                        <path d="M3 2L10 6L3 10V2Z" />
                      </svg>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── CTA Button & "Zero cost" Annotation ────────────────────────── */}
        <div className="relative mx-auto mt-4 mb-16 flex flex-col items-center justify-center">
          {/* Dashed outer ring container */}
          <div className="relative flex items-center justify-center p-2">
            {/* Dashed outline ring */}
            <div
              className="absolute inset-0 rounded-full border-2 border-dashed"
              style={{ borderColor: `${o.accent}55` }}
            />

            {/* Solid Forest-Green Pill Button */}
            <button
              type="button"
              className="relative inline-flex h-14 items-center justify-center gap-2 rounded-full px-9 text-base font-semibold text-white shadow-lg transition-all active:scale-95 hover:brightness-110"
              style={{
                background: o.accent,
                boxShadow: `0 8px 24px -6px ${o.accent}66`,
              }}
            >
              <span>{o.ctaLabel}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* "Zero cost" handwritten note with arrow */}
          <div
            className="pointer-events-none absolute left-1/2 -translate-x-44 top-4 hidden sm:flex items-center gap-2 rotate-[-12deg]"
            style={{ color: o.accent }}
          >
            <span className="font-handwriting text-2xl font-bold">Zero cost</span>
            <svg
              width="42"
              height="28"
              viewBox="0 0 42 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 14C14 6 28 8 36 18M36 18L26 18M36 18L35 8" />
            </svg>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
