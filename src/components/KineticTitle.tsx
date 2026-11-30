import { useEffect, useRef } from "react";

/**
 * Site headline: letters thicken (variable font weight) and lift near the pointer.
 * While the pointer is away, a slow weight wave rolls across the word.
 */
export default function KineticTitle({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const letters = [...el.querySelectorAll<HTMLSpanElement>("[data-l]")];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pointer: { x: number; y: number } | null = null;
    const weights = letters.map(() => 300);
    let raf = 0;

    const tick = (t: number) => {
      letters.forEach((l, i) => {
        let target: number;
        if (pointer) {
          const r = l.getBoundingClientRect();
          const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
          target = 250 + 650 * Math.max(0, 1 - d / 260);
        } else {
          target = 300 + 350 * (0.5 + 0.5 * Math.sin(t / 700 - i * 0.45));
        }
        weights[i] += (target - weights[i]) * 0.12;
        l.style.fontWeight = String(Math.round(weights[i]));
        l.style.transform = `translateY(${-(weights[i] - 300) / 40}px)`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const move = (e: PointerEvent) => (pointer = { x: e.clientX, y: e.clientY });
    const leave = () => (pointer = null);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <h1 ref={ref} aria-label={text} className="select-none font-display text-[clamp(2rem,11vw,10rem)] font-light leading-[0.9] tracking-[-0.04em] text-ink">
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap pr-[0.25em]" aria-hidden>
          {[...word].map((ch, ci) => (
            <span key={ci} data-l className="inline-block will-change-transform">
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
