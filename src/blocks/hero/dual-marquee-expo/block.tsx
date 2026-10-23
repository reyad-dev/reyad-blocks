import {
  useEffect,
  useId,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
  useSpring,
} from "framer-motion";

// @options-start
const defaults = {
  brand: "AURA EXPO DUBAI",
  headline: "Extraordinary spaces. Unforgettable encounters.",
  subheadline:
    "Turnkey exhibition stands, sovereign summits and immersive brand environments. Conceived without limits. Delivered in Dubai.",
  background: "#05060A",
  gold: "#D4AF37",
  cyan: "#38BDF8",
  text: "#F5F3EB",
  motionDuration: 1,
};
// @options-end

const spring = { type: "spring" as const, stiffness: 150, damping: 16 };

function Magnetic({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  const x = useSpring(0, spring),
    y = useSpring(0, spring),
    reduced = useReducedMotion();
  return (
    <motion.button
      type="button"
      className="button primary shimmer"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.12);
        y.set((e.clientY - r.top - r.height / 2) * 0.2);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}

const styles = `
.expo{--gold:#D4AF37;--cyan:#38BDF8;position:relative;isolation:isolate;overflow:hidden;container-type:inline-size;font-family:Arial,Helvetica,sans-serif;color:var(--ink);background:var(--bg);line-height:1.5}
.expo *{box-sizing:border-box}.expo button,.expo input,.expo select{font:inherit}.expo button,.expo a{touch-action:manipulation}.expo button{cursor:pointer}.expo button:disabled{cursor:default;opacity:.45}.expo :focus-visible{outline:2px solid var(--cyan);outline-offset:5px}.expo h1,.expo h2,.expo h3,.expo p{margin:0}.expo h1{font-size:clamp(38px,6.6cqi,86px);line-height:1.04;letter-spacing:-.055em;font-weight:500}.expo h2{font-size:clamp(32px,4.8cqi,60px);line-height:1.1;letter-spacing:-.045em;font-weight:500}.expo h3{font-size:21px;line-height:1.25;letter-spacing:-.025em}.expo .wrap{max-width:1280px;margin:auto;padding:64px 28px}.expo .muted{opacity:.65}.expo .micro{font-size:11px;letter-spacing:.1em}.expo .eyebrow{color:var(--gold);font-size:11px;letter-spacing:.16em;margin-bottom:22px}.expo .glass{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(24px);border-radius:24px}.expo .glass:hover{border-color:color-mix(in srgb,var(--gold) 60%,transparent)}.expo .button{display:inline-flex;align-items:center;justify-content:center;gap:12px;text-decoration:none;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:15px 20px;color:inherit;background:rgba(255,255,255,.03);font-size:13px;position:relative;overflow:hidden;min-height:48px}.expo .primary{background:linear-gradient(120deg,var(--gold),#F3E5AB);color:#171408;border-color:transparent}.expo .row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}.expo .pill{border:1px solid rgba(255,255,255,.15);border-radius:999px;background:rgba(255,255,255,.03);color:inherit;padding:9px 13px;font-size:12px}.expo .pill[aria-pressed=true]{border-color:var(--gold);color:var(--gold);background:color-mix(in srgb,var(--gold) 10%,transparent)}.expo .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.expo .stats strong{display:block;font-weight:400;font-size:25px;color:var(--gold);letter-spacing:-.03em}.expo .stats small{font-size:10px;opacity:.65}.expo .split{display:grid;gap:32px;grid-template-columns:1fr}.expo .gridbg{background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:32px 32px}.expo .beam{position:relative;overflow:hidden;isolation:isolate}.expo .beam:before{content:'';position:absolute;inset:-250%;z-index:-2;background:conic-gradient(from 0deg,transparent 60%,var(--gold),var(--cyan),transparent 88%);animation:borderBeam calc(4s * var(--tempo,1)) linear infinite}.expo .beam:after{content:'';position:absolute;inset:1px;z-index:-1;background:var(--bg);border-radius:inherit}.expo .dot{display:inline-block;width:6px;height:6px;background:var(--cyan);border-radius:50%;box-shadow:0 0 12px var(--cyan);position:relative}.expo .dot:after{content:'';position:absolute;inset:-3px;border:1px solid var(--cyan);border-radius:50%;animation:statusPing calc(2s * var(--tempo,1)) infinite}.expo .divider{height:1px;background:rgba(255,255,255,.12);margin:28px 0}.expo .note{font-size:10px;opacity:.5;margin-top:20px}.expo .blueprint{position:relative;min-height:320px;border-radius:20px;overflow:hidden;background-color:#080e16}.expo .blueprint svg{width:100%;height:100%;min-height:300px}.expo .hud{padding:14px;background:rgba(7,12,20,.94);border:1px solid var(--gold);border-radius:12px;font-size:12px;box-shadow:0 16px 50px #0008}.expo .hotspot{position:absolute;width:28px;height:28px;border:1px solid var(--gold);border-radius:50%;background:#0a111b;color:var(--gold);display:grid;place-items:center;padding:0;z-index:3}.expo .hotspot:after{content:'';position:absolute;inset:0;border:1px solid var(--gold);border-radius:50%;animation:hotspotPulse calc(2s * var(--tempo,1)) cubic-bezier(.16,1,.3,1) infinite}.expo .field{width:100%;background:#ffffff08;border:1px solid #ffffff25;border-radius:8px;padding:12px;color:inherit;min-height:46px}.expo label{font-size:12px}.expo .field:focus{border-color:var(--gold)}.expo .shimmer:after{content:'';position:absolute;inset:-50%;background:linear-gradient(100deg,transparent 40%,#fff8 50%,transparent 60%);animation:shimmerSweep calc(3.5s * var(--tempo,1)) infinite;pointer-events:none}.expo .energy{height:2px;background:linear-gradient(90deg,transparent,var(--gold),var(--cyan),transparent);background-size:200% 100%;animation:energyFlow calc(3s * var(--tempo,1)) linear infinite}.expo .progress{height:3px;background:#ffffff14;overflow:hidden;border-radius:5px}.expo .progress span{height:100%;display:block;background:linear-gradient(90deg,var(--gold),var(--cyan))}
@keyframes borderBeam{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes statusPing{to{transform:scale(2.5);opacity:0}}
@keyframes hotspotPulse{from{transform:scale(1);opacity:.8}to{transform:scale(2.4);opacity:0}}
@keyframes shimmerSweep{0%,65%{transform:translateX(-100%)}100%{transform:translateX(100%)}}
@keyframes energyFlow{to{background-position:200% 0}}
@container(min-width:760px){.expo .split{grid-template-columns:7fr 5fr}.expo .wrap{padding:80px 48px}}
@media(prefers-reduced-motion:reduce){.expo *,.expo *:before,.expo *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}

.expo.dual:before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(650px circle at var(--mouse-x,25%) var(--mouse-y,35%),rgba(212,175,55,.10),transparent 40%)}.expo.dual .marquee-window{height:680px;display:grid;grid-template-columns:1fr 1fr;gap:14px;overflow:hidden;mask-image:linear-gradient(to bottom,transparent,black 12%,black 88%,transparent);transform:perspective(1200px) rotateY(-6deg) rotateZ(3deg)}.expo.dual .marquee-col{height:max-content;will-change:transform}.expo.dual .marquee-col.up{animation:marqueeUp calc(28s * var(--tempo,1)) linear infinite}.expo.dual .marquee-col.down{animation:marqueeDown calc(32s * var(--tempo,1)) linear infinite}.expo.dual .marquee-window:hover .marquee-col,.expo.dual .marquee-window:focus-within .marquee-col{animation-play-state:paused}.expo.dual .event{margin-bottom:16px;border-radius:14px;overflow:hidden;transition:border-color .3s}.expo.dual .event-art{height:165px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 80%,#1e4563,#070b12 70%);display:grid;place-items:center}.expo.dual .event-art span{position:absolute;width:65%;height:95px;transform:skewY(-18deg);border:1px solid var(--gold);box-shadow:0 0 18px #d4af371a}.expo.dual .event-art span:nth-child(2){width:48%;height:65px;border-color:var(--cyan)}.expo.dual .event-art span:nth-child(3){width:30%;height:35px}.expo.dual .event-art i{position:absolute;bottom:20px;width:90%;height:1px;background:var(--gold);box-shadow:0 0 25px var(--gold)}.expo.dual .art-1{filter:hue-rotate(25deg)}.expo.dual .art-2 span{border-radius:50%;transform:rotateX(35deg)}.expo.dual .art-3 span{transform:rotate(45deg);height:90px;width:90px}.expo.dual .art-4 span{border-radius:45%;transform:rotate(-20deg)}
@keyframes marqueeUp{from{transform:translateY(0%)}to{transform:translateY(-50%)}}@keyframes marqueeDown{from{transform:translateY(-50%)}to{transform:translateY(0%)}}
@container(max-width:759px){.expo.dual .marquee-window{height:380px;transform:none}.expo.dual .marquee-window .event-art{height:130px}.expo.dual .stats strong{font-size:20px}}

.expo .primary.beam:after{background:linear-gradient(120deg,var(--gold),#F3E5AB)}
.expo select option{background:var(--bg);color:var(--ink)}
`;

const eventTypes = [
  {
    name: "Mega Exhibitions",
    scale: "15,000+",
    time: "8–12 weeks",
    result: "30,000 visits",
    label: "Typical attendance",
  },
  {
    name: "Global Congresses",
    scale: "5,000 delegates",
    time: "10–16 weeks",
    result: "95% target",
    label: "Attendance goal",
  },
  {
    name: "Bespoke Pavilions",
    scale: "300–1,500 sqm",
    time: "4–8 weeks",
    result: "2,000 leads",
    label: "Engagement goal",
  },
  {
    name: "Luxury Brand Galas",
    scale: "500 guests",
    time: "6–10 weeks",
    result: "100% invited",
    label: "Guest experience",
  },
];
const events = [
  {
    title: "Future FinTech Summit",
    venue: "DWTC",
    area: "1,200 sqm",
    count: "15,000+",
    shape: 0,
  },
  {
    title: "Arab Health Bespoke Pavilion",
    venue: "DWTC",
    area: "800 sqm",
    count: "8,500+",
    shape: 1,
  },
  {
    title: "GITEX AI Mainstage",
    venue: "Expo City",
    area: "2,400 sqm",
    count: "20,000+",
    shape: 2,
  },
  {
    title: "COP Legacy Expo Forum",
    venue: "Madinat Jumeirah",
    area: "1,600 sqm",
    count: "6,000+",
    shape: 3,
  },
  {
    title: "Tomorrow, Reimagined",
    venue: "Museum of the Future",
    area: "600 sqm",
    count: "1,200+",
    shape: 4,
  },
];
function EventCard({ event }: { event: (typeof events)[number] }) {
  return (
    <article className="glass event">
      <div className={"event-art art-" + event.shape} aria-hidden="true">
        <span />
        <span />
        <span />
        <i />
      </div>
      <div style={{ padding: 16 }}>
        <span className="micro" style={{ color: "var(--gold)" }}>
          {event.venue}
        </span>
        <h3 style={{ fontSize: 16, margin: "10px 0 18px" }}>{event.title}</h3>
        <div
          className="row micro muted"
          style={{ justifyContent: "space-between", gap: 5 }}
        >
          <span>{event.area}</span>
          <span>{event.count} delegates</span>
        </div>
      </div>
    </article>
  );
}
export default function DualMarqueeExpo(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props },
    [active, setActive] = useState(0),
    [time, setTime] = useState(""),
    [configure, setConfigure] = useState(false);
  const id = useId();
  const metric = eventTypes[active];
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Dubai",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  const deck = () => {
    const escape = (value: string) =>
      value.replace(
        /[&<>"']/g,
        (character) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[character]!,
      );
    const text = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(o.brand)} · 2026 Capabilities</title><style>body{margin:0;background:#05060a;color:#f5f3eb;font:18px/1.6 Arial,sans-serif}main{max-width:1000px;margin:auto;padding:60px 30px}section{padding:60px 0;border-bottom:1px solid #d4af3744;break-inside:avoid}h1{font-size:clamp(40px,8vw,80px);line-height:1.05;letter-spacing:-.04em}h2{font-size:36px;font-weight:400;color:#d4af37}small{color:#d4af37;letter-spacing:.1em}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:24px}article{border:1px solid #ffffff30;padding:24px;border-radius:12px}p{max-width:700px;opacity:.8}footer{padding-top:40px;font-size:12px;opacity:.6}@media print{body{background:white;color:#111}section{break-after:page}h2,small{color:#735e1d}}</style><main><section><small>${escape(o.brand)} / DUBAI, UAE</small><h1>Extraordinary spaces.<br>Unforgettable encounters.</h1><p>2026 Dubai Capabilities Deck</p><p>Turnkey exhibition architecture, conference production, bespoke pavilions and luxury brand environments.</p></section><section><h2>Four ways to make your presence felt.</h2><div class="grid">${eventTypes.map((event) => `<article><h3>${escape(event.name)}</h3><p>Typical scale: ${escape(event.scale)}</p><p>Indicative delivery: ${escape(event.time)}</p></article>`).join("")}</div></section><section><h2>From blueprint to opening gala.</h2><ol><li>Spatial architecture & 3D rendering</li><li>Structural engineering & authority coordination</li><li>CNC fabrication & custom millwork</li><li>Rigging, AV calibration & on-site assembly</li><li>Live show command, hospitality & handover</li></ol><p>Architecture, engineering, fabrication and show operations coordinated through one project programme.</p></section><section><h2>Start with the right brief.</h2><p>Define your experience type, footprint, technical enhancements, target venue and show date. Share these specifications with your agency to request a tailored 3D concept and commercial proposal.</p><p>Venue planning scenarios: DWTC, Expo City Dubai, Madinat Jumeirah, Museum of the Future and other UAE destinations.</p></section><footer>Illustrative capabilities and planning scenarios. Figures are not verified venue specifications or a delivery commitment. Venue permissions, fabrication programmes and project scope require confirmation. Open this file in a browser and print to PDF to share a paginated deck.</footer></main></html>`;
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/html;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "2026-dubai-capabilities.html";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <section
        className="expo dual"
        style={
          {
            "--bg": o.background,
            "--gold": o.gold,
            "--cyan": o.cyan,
            "--ink": o.text,
            "--tempo": o.motionDuration,
          } as CSSProperties
        }
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--mouse-x",
            `${e.clientX - r.left}px`,
          );
          e.currentTarget.style.setProperty(
            "--mouse-y",
            `${e.clientY - r.top}px`,
          );
        }}
      >
        <style>{styles}</style>
        <div className="wrap split" style={{ alignItems: "center" }}>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div className="eyebrow">{o.brand}</div>
            <div
              className="row micro muted"
              style={{ gap: 18, marginBottom: 34 }}
            >
              <span>
                <span className="dot" /> {time || "Dubai time"} · GST UTC+4
              </span>
              <span>● Peak Exhibition Season Active</span>
              <span>DWTC & DET approval coordination</span>
            </div>
            <motion.h1
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08 } },
              }}
            >
              {o.headline.split(" ").map((w, i) => (
                <motion.span
                  key={i}
                  style={{ display: "inline-block", marginInlineEnd: ".22em" }}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: spring },
                  }}
                >
                  {w}
                </motion.span>
              ))}
            </motion.h1>
            <p
              className="muted"
              style={{ fontSize: 15, maxWidth: 510, marginTop: 24 }}
            >
              {o.subheadline}
            </p>
            <div
              className="row"
              aria-label="Event type"
              style={{ gap: 8, marginTop: 30 }}
            >
              {eventTypes.map((e, i) => (
                <button
                  key={e.name}
                  className="pill"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                >
                  {e.name}
                </button>
              ))}
            </div>
            <div className="divider" />
            <AnimatePresence mode="wait">
              <motion.div
                className="stats"
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={spring}
                aria-live="polite"
              >
                <div>
                  <strong>{metric.scale}</strong>
                  <small>Typical scale</small>
                </div>
                <div>
                  <strong>{metric.time}</strong>
                  <small>Turnkey delivery</small>
                </div>
                <div>
                  <strong>{metric.result}</strong>
                  <small>{metric.label}</small>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="row" style={{ marginTop: 30 }}>
              <Magnetic onClick={() => setConfigure(!configure)}>
                Configure Your Pavilion ↗
              </Magnetic>
              <button className="button" onClick={deck}>
                Download 2026 Dubai Capabilities Deck
              </button>
            </div>
            {configure && (
              <motion.div
                className="hud"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginTop: 18 }}
              >
                <label htmlFor={id}>Choose your starting footprint</label>
                <select id={id} className="field" style={{ marginTop: 8 }}>
                  <option>100 sqm · Island stand</option>
                  <option>300 sqm · Double-decker</option>
                  <option>800 sqm · Mega pavilion</option>
                </select>
                <p style={{ fontSize: 12, marginTop: 10 }}>
                  Selected experience: {metric.name}. Allow {metric.time} for
                  initial planning. Add the Exhibition Configurator block to
                  collect a complete project brief.
                </p>
              </motion.div>
            )}
            <p className="note">
              Illustrative showcase concepts and planning metrics. Approvals are
              coordinated per project.
            </p>
          </div>
          <div
            className="marquee-window"
            aria-label="Illustrative event showcase"
          >
            <div className="marquee-col up">
              {[0, 1].map((copy) => (
                <div key={copy} aria-hidden={copy === 1 ? true : undefined}>
                  {events.slice(0, 3).map((event) => (
                    <EventCard key={event.title} event={event} />
                  ))}
                </div>
              ))}
            </div>
            <div className="marquee-col down">
              {[0, 1].map((copy) => (
                <div key={copy} aria-hidden={copy === 1 ? true : undefined}>
                  {events.slice(2).map((event) => (
                    <EventCard key={event.title} event={event} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
