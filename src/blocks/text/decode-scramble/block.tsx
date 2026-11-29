import { useCallback, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  text: "Reyad is worth a closer look",
  charset: "symbols",
  font: "mono",
  size: 56,
  stage: "#06110D",
  color: "#E8FFF4",
  scrambleColor: "#2BFF88",
  tick: 34,
  spread: 24,
  hoverReplay: true,
};
// @options-end

type Opts = typeof defaults;

const CHARSETS: Record<string, string> = {
  letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  binary: "01",
  symbols: "!<>-_\\/[]{}—=+*^?#%&@$",
  blocks: "░▒▓█▚▞▙▟",
};

type Cell = { ch: string; done: boolean };

/** Each character gets its own random start/end frame, so the text resolves unevenly, like a decoder. */
function useScramble(text: string, o: Opts) {
  const reduced = useReducedMotion();
  const [cells, setCells] = useState<Cell[]>(() => [...text].map((ch) => ({ ch, done: true })));
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  const run = useCallback(() => {
    clearInterval(timer.current);
    const glyphs = CHARSETS[o.charset] ?? CHARSETS.symbols;
    const chars = [...text];
    if (reduced) return setCells(chars.map((ch) => ({ ch, done: true })));
    const plan = chars.map((ch, i) => {
      const start = Math.floor(Math.random() * (o.spread / 2)) + Math.floor(i / 3);
      return { ch, start, end: start + Math.floor(Math.random() * o.spread) + 4 };
    });
    let frame = 0;
    timer.current = setInterval(() => {
      let finished = 0;
      setCells(
        plan.map(({ ch, start, end }) => {
          if (ch === " " || frame >= end) {
            finished++;
            return { ch, done: true };
          }
          if (frame < start) return { ch: " ", done: false };
          return { ch: glyphs[Math.floor(Math.random() * glyphs.length)], done: false };
        }),
      );
      if (finished === plan.length) clearInterval(timer.current);
      frame++;
    }, o.tick);
  }, [text, o.charset, o.spread, o.tick, reduced]);

  useEffect(() => () => clearInterval(timer.current), []);
  return { cells, run };
}

export default function DecodeScramble(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const { cells, run } = useScramble(o.text, o);

  useEffect(() => {
    if (inView) run();
  }, [inView, run]);

  return (
    <div className="@container grid min-h-[380px] place-items-center p-10" style={{ background: o.stage }}>
      <h2
        ref={ref}
        aria-label={o.text}
        onPointerEnter={o.hoverReplay ? run : undefined}
        className={`max-w-4xl text-center font-semibold leading-[1.1] tracking-tight ${o.font === "mono" ? "font-mono" : "font-sans"}`}
        style={{ fontSize: `min(${o.size}px, 11cqw)`, color: o.color }}
      >
        {cells.map((c, i) => (
          <span key={i} aria-hidden style={c.done ? undefined : { color: o.scrambleColor, textShadow: `0 0 12px ${o.scrambleColor}` }}>
            {c.ch}
          </span>
        ))}
      </h2>
    </div>
  );
}
