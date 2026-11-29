import { useEffect, useState } from "react";
import { motion, MotionConfig, useMotionValue, useTransform, type PanInfo } from "framer-motion";

// @options-start
const defaults = {
  title: "Notes from a Reyad weekend",
  intro: "Swipe through sample impressions from a weekend in the city.",
  quote1: "Noura Salem | Weekend visitor | We walked through old Reyad, then paused for coffee near the market.",
  quote2: "Omar Nasser | Museum visitor | We left the museum with plenty of time to wander around the historical center.",
  quote3: "Lina Saad | Family outing | Keeping the afternoon to one neighborhood made the day feel relaxed.",
  quote4: "Faisal Ali | City walker | We saved the skyline for the evening and stayed out longer than we planned.",
  background: "#F2EEE6",
  ink: "#1B1A17",
  cardColor: "#FFFFFF",
  accent: "#3B5BFF",
  radius: 28,
  spread: 4,
  autoplay: true,
  interval: 4,
};
// @options-end

type Opts = typeof defaults;

type VisitorNote = { name: string; role: string; quote: string };

export default function SwipeDeck(props: Partial<Opts>) {
  const o = { ...defaults, ...props };
  const quotes = [o.quote1, o.quote2, o.quote3, o.quote4].map((line): VisitorNote => {
    const [name = "", role = "", quote = ""] = line.split("|").map((part) => part.trim());
    return { name, role, quote };
  });
  const [order, setOrder] = useState(() => quotes.map((_, i) => i));
  const [paused, setPaused] = useState(false);
  const next = () => setOrder((cur) => [...cur.slice(1), cur[0]]);

  useEffect(() => {
    if (!o.autoplay || paused) return;
    const t = setInterval(next, o.interval * 1000);
    return () => clearInterval(t);
  }, [o.autoplay, o.interval, paused]);

  return (
    <MotionConfig reducedMotion="user">
      <section className="@container overflow-hidden" style={{ background: o.background, color: o.ink }}>
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 @3xl:grid-cols-[1fr_1.1fr] @3xl:px-10 @3xl:py-28">
          <div>
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight @3xl:text-6xl">{o.title}</h2>
            <p className="mt-5 max-w-sm text-lg opacity-60">{o.intro}</p>
            <div className="mt-8 flex gap-2" aria-hidden>
              {quotes.map((_, i) => (
                <motion.span
                  key={i}
                  className="h-1.5 rounded-full"
                  animate={{ width: order[0] === i ? 28 : 8, background: order[0] === i ? o.accent : `${o.ink}33` }}
                  transition={{ type: "spring", stiffness: 300, damping: 26 }}
                />
              ))}
            </div>
          </div>

          <div
            className="relative mx-auto h-[340px] w-full max-w-[420px]"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            aria-live="polite"
          >
            {order
              .map((qi, pos) => <DeckCard key={qi} o={o} item={quotes[qi]} pos={pos} total={order.length} onSend={next} />)
              .reverse()}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

function DeckCard({ o, item, pos, total, onSend }: { o: Opts; item: VisitorNote; pos: number; total: number; onSend: () => void }) {
  const top = pos === 0;
  const x = useMotionValue(0);
  const dragRotate = useTransform(x, [-220, 220], [-16, 16]);
  const initials = item.name.split(" ").map((p) => p[0]).join("");

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 600) onSend();
  };

  return (
    <motion.div
      className="absolute inset-0"
      style={{ zIndex: total - pos }}
      animate={{
        y: pos * 16,
        scale: 1 - pos * 0.05,
        rotate: top ? 0 : (pos % 2 ? 1 : -1) * pos * o.spread,
        opacity: pos > 2 ? 0 : 1,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <motion.figure
        drag={top ? "x" : false}
        dragSnapToOrigin
        dragElastic={0.7}
        onDragEnd={onDragEnd}
        whileDrag={{ scale: 1.03, cursor: "grabbing" }}
        style={{ x, rotate: dragRotate, background: o.cardColor, borderRadius: o.radius, boxShadow: `0 ${top ? 30 : 10}px 60px -20px ${o.ink}40` }}
        className={`flex h-full flex-col justify-between p-8 ${top ? "cursor-grab touch-pan-y" : "pointer-events-none"}`}
      >
        <svg width="36" height="28" viewBox="0 0 36 28" aria-hidden>
          <path d="M0 28V16C0 7 5 1.5 14 0l1.5 4C10.5 5.5 8 9 8 14h7v14H0Zm21 0V16c0-9 5-14.5 14-16l1 4c-5 1.5-7.5 5-7.5 10H36v14H21Z" fill={o.accent} />
        </svg>
        <blockquote className="text-xl font-medium leading-snug @xl:text-2xl">{item.quote}</blockquote>
        <figcaption className="flex items-center gap-3">
          <span
            className="grid size-11 place-items-center rounded-full text-sm font-semibold text-white"
            style={{ background: `linear-gradient(135deg, ${o.accent}, ${o.ink})` }}
          >
            {initials}
          </span>
          <span>
            <span className="block font-medium">{item.name}</span>
            <span className="block text-sm opacity-55">{item.role}</span>
          </span>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}
