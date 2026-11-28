import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  title: "Built to scale",
  headline: "Every pixel, everywhere",
  subline: "The frame opens up as you scroll and hands the whole stage to your media.",
  scrollHint: "Scroll inside the frame",
  startWidth: 42,
  startHeight: 58,
  startRadius: 24,
  mediaZoom: 1.35,
  background: "#0C0F1F",
  accent: "#2F4BFF",
  text: "#F5F5FA",
};
// @options-end

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

export type ScrollExpandProps = {
  src?: string;
  mediaType?: "image" | "video";
  poster?: string;
  alt?: string;
  title?: string;
  scrollHint?: string;
  startWidth?: number;
  startHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  scrollDistance?: number;
  holdDistance?: number;
  smoothing?: number;
  overlayScrim?: number;
  useWindowScroll?: boolean;
  enabled?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80";

/**
 * ScrollExpand
 * A media frame that dynamically expands from a rounded inset card to full-bleed stage as you scroll.
 * Faithfully ports the `@react-bits/ScrollExpand-JS-CSS` component with clean inline-safe styles.
 */
export function ScrollExpand({
  src = DEFAULT_IMAGE,
  mediaType = "image",
  poster = "",
  alt = "Product showcase",
  title = "",
  scrollHint = "",
  startWidth = 42,
  startHeight = 58,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  overlayScrim = 0.45,
  useWindowScroll = false,
  enabled = true,
  children,
  className = "",
  style,
}: ScrollExpandProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const propsRef = useRef({
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
  });

  propsRef.current = {
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
  };

  const progressRef = useRef(0);
  const applyProgress = useCallback((p: number) => {
    progressRef.current = p;
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;
    const c = propsRef.current;

    const e = smoothstep(0, 1, p);

    const w = c.startWidth + (100 - c.startWidth) * e;
    const h = c.startHeight + (100 - c.startHeight) * e;
    const ix = Math.max(0, (100 - w) / 2);
    const iy = Math.max(0, (100 - h) / 2);
    const r = c.startRadius + (c.endRadius - c.startRadius) * e;

    frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;
    media.style.transform = `scale(${c.mediaZoom + (1 - c.mediaZoom) * e})`;

    if (scrimRef.current) {
      scrimRef.current.style.opacity = `${c.overlayScrim * e}`;
    }

    if (titleRef.current) {
      const out = smoothstep(0.4, 0.88, p);
      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform = `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`;
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.15, p);
      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
    }

    if (overlayRef.current) {
      const inn = smoothstep(0.68, 1, p);
      overlayRef.current.style.opacity = `${inn}`;
      overlayRef.current.style.transform = `translate3d(0, ${18 * (1 - inn)}px, 0)`;
    }
  }, []);

  // Re-draw the current frame when visual props change (live playground edits), not only on scroll.
  useEffect(() => applyProgress(progressRef.current), [applyProgress, startWidth, startHeight, startRadius, endRadius, mediaZoom, overlayScrim]);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let current = 0;
    let target = 0;
    let stageH = 0;
    let running = false;

    const measure = () => {
      const c = propsRef.current;
      stageH = c.useWindowScroll ? window.innerHeight : root.clientHeight;
      if (stageH <= 0) return;
      stage.style.height = `${stageH}px`;
      track.style.height = `${stageH * (1 + Math.max(0, c.scrollDistance) + Math.max(0, c.holdDistance))}px`;

      const w = root.clientWidth || stageH;
      stage.style.setProperty("--se-title-size", `${clamp(w * 0.07, 24, 80)}px`);
    };

    const readProgress = () => {
      const c = propsRef.current;
      if (!c.enabled) return 1;
      const span = stageH * Math.max(0.01, c.scrollDistance);
      if (c.useWindowScroll) {
        const top = track.getBoundingClientRect().top;
        return clamp(-top / span, 0, 1);
      }
      return clamp(root.scrollTop / span, 0, 1);
    };

    const tick = () => {
      const c = propsRef.current;
      const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * c.smoothing));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
      }
      applyProgress(current);
      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;
      running = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      if (propsRef.current.smoothing <= 0 || reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }
      kick();
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    measure();
    target = readProgress();
    current = target;
    applyProgress(current);

    const scroller = useWindowScroll ? window : root;
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(root);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [applyProgress, useWindowScroll]);

  return (
    <div
      ref={rootRef}
      className={`relative w-full h-full select-none ${
        useWindowScroll
          ? ""
          : "overflow-y-auto overflow-x-hidden [scrollbar-width:none] [-ms-overflow-style:none] overscroll-contain [&::-webkit-scrollbar]:hidden"
      } ${className}`.trim()}
      style={style}
    >
      <div ref={trackRef} className="relative w-full">
        <div
          ref={stageRef}
          className="sticky top-0 w-full overflow-hidden"
          style={{ "--se-title-size": "3.5rem" } as CSSProperties}
        >
          {/* Expanding Media Frame */}
          <div
            ref={frameRef}
            className="absolute inset-0 will-change-[clip-path]"
            style={{ clipPath: "inset(21% 29% 21% 29% round 24px)" }}
          >
            {mediaType === "video" ? (
              <video
                ref={mediaRef as unknown as React.RefObject<HTMLVideoElement>}
                className="absolute inset-0 size-full object-cover will-change-transform pointer-events-none"
                src={src}
                poster={poster}
                autoPlay
                muted
                loop
                playsInline
              />
            ) : (
              <img
                ref={mediaRef as unknown as React.RefObject<HTMLImageElement>}
                className="absolute inset-0 size-full object-cover will-change-transform pointer-events-none"
                src={src}
                alt={alt}
                draggable={false}
              />
            )}

            {/* Gradient Dark Scrim */}
            <div
              ref={scrimRef}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity"
              style={{
                background:
                  "linear-gradient(to top, rgba(12, 15, 31, 0.88), rgba(12, 15, 31, 0.25) 45%, rgba(12, 15, 31, 0.45))",
              }}
            />

            {/* In-Frame Revealed Overlay Content */}
            {children && (
              <div
                ref={overlayRef}
                className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center opacity-0 will-change-[opacity,transform]"
              >
                {children}
              </div>
            )}
          </div>

          {/* Initial Headline Title */}
          {title && (
            <div
              ref={titleRef}
              className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center font-bold tracking-tight text-white will-change-[opacity,transform]"
              style={{
                fontSize: "var(--se-title-size)",
                textShadow: "0 4px 30px rgba(0, 0, 0, 0.6)",
              }}
            >
              {title}
            </div>
          )}

          {/* Scroll Hint */}
          {scrollHint && (
            <div
              ref={hintRef}
              className="pointer-events-none absolute inset-x-0 bottom-6 flex items-center justify-center gap-2 text-center text-xs tracking-wider text-white/70 uppercase font-mono will-change-[opacity,transform]"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="animate-bounce"
              >
                <path d="M8 3v10M4 9l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{scrollHint}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ScrollExpandDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const reduce = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="@container relative w-full overflow-hidden"
        style={{ background: o.background, color: o.text }}
      >
        <div className="p-4 @2xl:p-8">
        {/* Intro Label */}
        <div className="mx-auto mb-6 max-w-4xl text-center">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wider"
            style={{
              background: `${o.accent}1F`,
              color: o.accent,
              border: `1px solid ${o.accent}40`,
            }}
          >
            <span className="size-1.5 rounded-full bg-current animate-pulse" />
            ScrollExpand · React Bits
          </span>
        </div>

        {/* Interactive Embedded Scroller Frame */}
        <div
          className="relative mx-auto w-full max-w-5xl rounded-3xl overflow-hidden border shadow-2xl"
          style={{
            height: "560px",
            borderColor: "rgba(255, 255, 255, 0.1)",
            boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.7)",
          }}
        >
          <ScrollExpand
            title={o.title}
            scrollHint={reduce ? "" : o.scrollHint}
            startWidth={o.startWidth}
            startHeight={o.startHeight}
            startRadius={o.startRadius}
            mediaZoom={o.mediaZoom}
            useWindowScroll={false}
          >
            <div className="max-w-xl space-y-4">
              <h2 className="text-3xl font-extrabold tracking-tight text-white @2xl:text-5xl">
                {o.headline}
              </h2>
              <p className="text-base leading-relaxed text-white/80 @2xl:text-lg">
                {o.subline}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  className="rounded-full px-7 py-3 text-sm font-semibold text-white shadow-lg transition-transform active:scale-95"
                  style={{
                    background: o.accent,
                    boxShadow: `0 8px 24px -6px ${o.accent}`,
                  }}
                >
                  Explore features
                </button>
              </div>
            </div>
          </ScrollExpand>
        </div>
        </div>
      </section>
    </MotionConfig>
  );
}
