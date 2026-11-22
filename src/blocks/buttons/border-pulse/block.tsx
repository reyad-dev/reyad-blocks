import { useState, type ReactNode } from "react";
import { motion, MotionConfig, useReducedMotion, type HTMLMotionProps } from "framer-motion";

// @options-start
const defaults = {
  label: "Deploy to production",
  secondLabel: "Get access",
  thirdLabel: "Explore docs",
  stage: "#0c0f1f",
  surface: "#161b2e",
  text: "#e7eaf0",
  accent: "#2f4bff",
  duration: 2.4,
};
// @options-end

type PulseButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  children: string;
  variant?: "sweep" | "breathe" | "expand";
  surface?: string;
  text?: string;
  accent?: string;
  duration?: number;
  icon?: ReactNode;
  badge?: string;
};

/**
 * BottomBorderPulseButton
 * A tactile button with an animated bottom border stroke pulse in the site's signature cobalt theme.
 * Sleek, minimal and restrained — no spinners, no radar rings, just crisp light physics.
 */
export function BottomBorderPulseButton({
  children,
  variant = "sweep",
  surface = defaults.surface,
  text = defaults.text,
  accent = defaults.accent,
  duration = defaults.duration,
  icon,
  badge,
  className = "",
  ...props
}: PulseButtonProps) {
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="button"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`group relative isolate inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-xl px-6 text-[13.5px] font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
      style={{
        background: surface,
        color: text,
        outlineColor: accent,
        boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 0 0 1px rgba(255, 255, 255, 0.06), 0 4px 16px -4px rgba(0, 0, 0, 0.5)`,
      }}
      {...props}
    >
      {/* ── Subtle bottom highlight reflection inside button ── */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 transition-opacity duration-500 ease-out"
        style={{
          opacity: hovered ? 0.35 : 0.15,
          background: `radial-gradient(ellipse 65% 100% at 50% 100%, ${accent}, transparent 75%)`,
        }}
      />

      {/* ── Base hairline bottom border ── */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px]"
        style={{ background: "rgba(255, 255, 255, 0.1)" }}
      />

      {/* ── Active Bottom Border Stroke Pulse ── */}
      {variant === "sweep" && (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden">
          {reduce ? (
            <span
              className="absolute inset-0"
              style={{
                background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
                boxShadow: `0 0 8px 1px ${accent}`,
              }}
            />
          ) : (
            <motion.span
              className="absolute bottom-0 h-full w-[45%]"
              initial={{ left: "-45%" }}
              animate={{ left: ["-45%", "100%"] }}
              transition={{
                duration,
                repeat: Infinity,
                ease: [0.4, 0, 0.2, 1],
                repeatDelay: 0.3,
              }}
              style={{
                background: `linear-gradient(90deg, transparent, ${accent}80 30%, #ffffff 50%, ${accent} 70%, transparent 100%)`,
                boxShadow: `0 0 12px 1.5px ${accent}, 0 0 4px #ffffff`,
              }}
            />
          )}
        </div>
      )}

      {variant === "breathe" && (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px]">
          {reduce ? (
            <span
              className="absolute inset-x-2 bottom-0 h-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
              }}
            />
          ) : (
            <motion.span
              className="absolute inset-x-2 bottom-0 h-full"
              animate={{
                opacity: hovered ? [0.8, 1, 0.8] : [0.35, 0.9, 0.35],
                scaleX: hovered ? [0.95, 1, 0.95] : [0.7, 0.95, 0.7],
              }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                background: `linear-gradient(90deg, transparent 0%, ${accent} 25%, #ffffff 50%, ${accent} 75%, transparent 100%)`,
                boxShadow: `0 0 10px 1px ${accent}`,
              }}
            />
          )}
        </div>
      )}

      {variant === "expand" && (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px]">
          <motion.span
            className="absolute inset-x-0 bottom-0 h-full origin-center"
            initial={false}
            animate={{
              scaleX: hovered ? 1 : 0.3,
              opacity: hovered ? 1 : 0.4,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            style={{
              background: `linear-gradient(90deg, transparent, ${accent} 30%, #ffffff 50%, ${accent} 70%, transparent)`,
              boxShadow: hovered ? `0 0 12px 2px ${accent}` : `0 0 6px ${accent}66`,
            }}
          />
        </div>
      )}

      {/* ── Ambient downward glow blur cast onto the stage ── */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-1 left-1/2 h-2 -translate-x-1/2 rounded-full transition-all duration-300"
        style={{
          width: hovered ? "75%" : "50%",
          background: accent,
          filter: "blur(6px)",
          opacity: hovered ? 0.6 : 0.25,
        }}
      />

      {/* ── Content ── */}
      {icon && (
        <span className="relative shrink-0 text-white/70 transition-colors duration-200 group-hover:text-white">
          {icon}
        </span>
      )}

      <span className="relative z-10 font-medium">{children}</span>

      {badge && (
        <span
          className="relative z-10 rounded-full px-2 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider"
          style={{
            background: "rgba(255, 255, 255, 0.08)",
            color: text,
            border: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          {badge}
        </span>
      )}
    </motion.button>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Icons
────────────────────────────────────────────────────────────────── */
const RocketIcon = (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M13.5 2.5C10.5 2 7 4 5.5 6.5C4.5 8.1 4.7 9.8 5 11L2 14L5 11C6.2 11.3 7.9 11.5 9.5 10.5C12 9 14 5.5 13.5 2.5Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M10 6L10.01 6.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const SparklesIcon = (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M8 1.5L9.2 5.3C9.4 5.9 9.9 6.4 10.5 6.6L14.3 7.8C14.6 7.9 14.6 8.3 14.3 8.4L10.5 9.6C9.9 9.8 9.4 10.3 9.2 10.9L8 14.7C7.9 15 7.5 15 7.4 14.7L6.2 10.9C6 10.3 5.5 9.8 4.9 9.6L1.1 8.4C0.8 8.3 0.8 7.9 1.1 7.8L4.9 6.6C5.5 6.4 6 5.9 6.2 5.3L7.4 1.5C7.5 1.2 7.9 1.2 8 1.5Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowRightIcon = (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ──────────────────────────────────────────────────────────────────
   Demo
────────────────────────────────────────────────────────────────── */
export default function BorderPulseDemo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const shared = {
    surface: o.surface,
    text: o.text,
    accent: o.accent,
    duration: o.duration,
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="@container grid min-h-[400px] place-items-center px-6 py-14"
        style={{ background: o.stage, color: o.text }}
      >
        <div className="flex w-full max-w-2xl flex-col items-center gap-10">
          {/* Header */}
          <div className="text-center">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider"
              style={{
                background: "rgba(47, 75, 255, 0.12)",
                color: o.accent,
                border: "1px solid rgba(47, 75, 255, 0.25)",
              }}
            >
              <span className="size-1.5 rounded-full bg-current animate-pulse" />
              Bottom Border Stroke Pulse
            </span>
            <p className="mt-2.5 text-xs text-white/50">
              Clean bottom-edge light stroke that pulses with subtle ambient glow reflection
            </p>
          </div>

          {/* Buttons showcase */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <BottomBorderPulseButton
              {...shared}
              variant="sweep"
              icon={RocketIcon}
              badge="v2.0"
            >
              {o.label}
            </BottomBorderPulseButton>

            <BottomBorderPulseButton
              {...shared}
              variant="breathe"
              icon={SparklesIcon}
            >
              {o.secondLabel}
            </BottomBorderPulseButton>

            <BottomBorderPulseButton
              {...shared}
              variant="expand"
              icon={ArrowRightIcon}
            >
              {o.thirdLabel}
            </BottomBorderPulseButton>
          </div>

          {/* Captions describing the pulse motions */}
          <div className="grid grid-cols-1 gap-4 text-center text-[11px] font-mono text-white/40 @sm:grid-cols-3">
            <div>
              <span className="text-white/70 block mb-0.5">Laser Sweep</span>
              Continuous light pulse
            </div>
            <div>
              <span className="text-white/70 block mb-0.5">Breathing Pulse</span>
              Gentle luminous pulse
            </div>
            <div>
              <span className="text-white/70 block mb-0.5">Center Expand</span>
              Reacts to cursor hover
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
