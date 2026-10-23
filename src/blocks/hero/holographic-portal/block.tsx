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
  brand: "NEXUS EXPO DUBAI",
  headline: "Where Global Visionaries Meet",
  highlight: "Iconic Stage Architecture.",
  badge: "OFFICIAL TURNKEY ARCHITECTS • DUBAI MEGA-SUMMITS 2026",
  seasonDate: "2026-11-16T09:00:00+04:00",
  allocation: 84,
  background: "#04060B",
  gold: "#D4AF37",
  cyan: "#00F0FF",
  text: "#F5F3EB",
  motionDuration: 1,
};
// @options-end

const spring = { type: "spring" as const, stiffness: 150, damping: 16 };
function Tilt({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const x = useSpring(0, spring),
    y = useSpring(0, spring);
  return (
    <motion.div
      className={className}
      style={{ rotateX: x, rotateY: y, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((0.5 - (e.clientY - r.top) / r.height) * 8);
        y.set(((e.clientX - r.left) / r.width - 0.5) * 10);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
function Pavilion({
  upper = true,
  led = true,
  scale = 1,
}: {
  upper?: boolean;
  led?: boolean;
  scale?: number;
}) {
  return (
    <svg
      aria-label="Isometric exhibition pavilion architectural preview"
      role="img"
      viewBox="0 0 640 380"
      style={{ transform: `scale(${scale})`, transition: "transform .5s" }}
    >
      <path
        d="M50 277 320 120 593 277 320 365Z"
        fill="#0b1721"
        stroke="var(--cyan)"
        strokeOpacity=".4"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M${90 + i * 48} ${300 - i * 28}l230 132 M${90 + i * 48} ${254 + i * 28}l230-132`}
          stroke="var(--cyan)"
          strokeOpacity=".1"
        />
      ))}
      <path
        d="m125 245 195-113 200 113-200 114Z"
        fill="#15202a"
        stroke="var(--gold)"
      />
      <path
        d="M125 245v-116l195-113 200 113v116l-28-16V144L320 45 153 144v85Z"
        fill="#18222c"
        stroke="var(--gold)"
      />
      <path
        d="m153 144 167-98 172 98-172 99Z"
        fill="#ffffff04"
        stroke="var(--gold)"
        strokeOpacity=".4"
      />
      <path
        d="m185 249 135-79 140 79-140 80Z"
        fill="#ffffff05"
        stroke="#ffffff30"
      />
      <path
        d="M220 267v-77l100-58 105 58v77"
        fill="#ffffff04"
        stroke="var(--cyan)"
        strokeOpacity=".6"
      />
      {led && (
        <g style={{ animation: "screenGlow 3s ease-in-out infinite" }}>
          <path
            d="M154 143 320 48v46l-166 96Z"
            fill="var(--cyan)"
            fillOpacity=".25"
            stroke="var(--cyan)"
          />
          <path
            d="m320 48 171 96v47L320 94Z"
            fill="var(--gold)"
            fillOpacity=".2"
            stroke="var(--gold)"
          />
          <text
            x="322"
            y="118"
            textAnchor="middle"
            fill="#fff"
            fontSize="10"
            letterSpacing="5"
          >
            N E X U S
          </text>
        </g>
      )}
      {upper && (
        <g>
          <path
            d="m170 191 150-86 155 86-155 90Z"
            fill="#182631"
            fillOpacity=".85"
            stroke="var(--gold)"
          />
          <path
            d="M170 191v-28l150 86 155-86v28L320 281Z"
            fill="#ffffff0c"
            stroke="var(--cyan)"
            strokeOpacity=".6"
          />
          <path
            d="M195 215v71m255-71v71M320 281v65"
            stroke="var(--gold)"
            strokeWidth="3"
          />
        </g>
      )}
      {[250, 290, 350, 390].map((x, i) => (
        <g key={x}>
          <ellipse
            cx={x}
            cy={270 + (i % 2) * 22}
            rx="8"
            ry="4"
            fill="var(--gold)"
            fillOpacity=".4"
          />
          <path
            d={`M${x} ${270 + (i % 2) * 22}v-15`}
            stroke="#F3E5AB"
            strokeWidth="3"
          />
        </g>
      ))}
    </svg>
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

.expo.portal .ambient{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 55%,#381b603b,transparent 52%),radial-gradient(ellipse at 65% 40%,#00f0ff0a,transparent 45%)}.expo.portal .floor{pointer-events:none;position:absolute;bottom:-180px;left:-50%;width:200%;height:550px;transform:perspective(600px) rotateX(60deg);background-image:linear-gradient(#d4af3722 1px,transparent 1px),linear-gradient(90deg,#d4af3722 1px,transparent 1px);background-size:64px 64px;animation:perspectiveGrid calc(3s * var(--tempo,1)) linear infinite;mask-image:linear-gradient(transparent,#000)}.expo.portal .topbadge{display:inline-flex;align-items:center;gap:10px;padding:12px 20px;border-radius:100px;font-size:9px;letter-spacing:.08em;max-width:100%}.expo.portal .metal{display:block;background:linear-gradient(110deg,var(--gold),#fff4d5,#fff,var(--gold),#F3E5AB);background-size:200% 100%;background-clip:text;color:transparent;animation:textShimmer calc(5s * var(--tempo,1)) ease-in-out infinite}.expo.portal .countdown{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:30px;border-radius:16px;max-width:650px;padding:18px 25px;margin:32px auto 0}.expo.portal .pavilion{position:relative;border-radius:16px;box-shadow:0 0 100px #00f0ff08}.expo.portal .pavilion svg{display:block;width:100%;max-height:390px}.expo.portal .orbit{position:absolute;inset:15% -4%;border:1px solid #d4af3755;border-radius:50%;animation:orbitRing calc(20s * var(--tempo,1)) linear infinite;pointer-events:none}.expo.portal .orbit.reverse{inset:10% 0;border-color:#00f0ff30;animation-direction:reverse;animation-duration:28s}
@keyframes perspectiveGrid{from{background-position:0 0}to{background-position:0 64px}}@keyframes textShimmer{from{background-position:0% 50%}to{background-position:200% 50%}}@keyframes orbitRing{from{transform:rotate(0deg) scaleY(.8)}to{transform:rotate(360deg) scaleY(.8)}}@keyframes screenGlow{50%{opacity:.5;filter:drop-shadow(0 0 8px var(--cyan))}}

.expo .primary.beam:after{background:linear-gradient(120deg,var(--gold),#F3E5AB)}
.expo select option{background:var(--bg);color:var(--ink)}
`;

const specs = [
  "Anamorphic 3D LED Fascia (8K Pixel Pitch)",
  "Double-Decker VIP Majlis & Sky Lounge",
  "Spatial Audio & Kinetic Stage Lighting Rig",
  "AI Crowd Telemetry & NFC Lead Capture",
];
export default function HolographicPortal(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [now, setNow] = useState<number | null>(null),
    [active, setActive] = useState<number | null>(null),
    [overview, setOverview] = useState(false);
  const id = useId();
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const target = Date.parse(o.seasonDate),
    valid = Number.isFinite(target),
    remaining =
      now !== null && valid
        ? Math.max(0, Math.floor((target - now) / 1000))
        : 0;
  const values = [
    Math.floor(remaining / 86400),
    Math.floor(remaining / 3600) % 24,
    Math.floor(remaining / 60) % 60,
    remaining % 60,
  ];
  const allocation = Math.max(0, Math.min(100, o.allocation));
  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <section
        className="expo portal"
        style={
          {
            "--bg": o.background,
            "--gold": o.gold,
            "--cyan": o.cyan,
            "--ink": o.text,
            "--tempo": o.motionDuration,
          } as CSSProperties
        }
        aria-label={o.brand}
      >
        <style>{styles}</style>
        <div className="ambient" aria-hidden="true" />
        <div className="floor" aria-hidden="true" />
        <div
          className="wrap"
          style={{ textAlign: "center", position: "relative" }}
        >
          <div
            className="row"
            style={{ justifyContent: "space-between", marginBottom: 50 }}
          >
            <span style={{ fontSize: 14, letterSpacing: 3 }}>{o.brand}</span>
            <span className="micro muted">DUBAI, UAE · 25.2048° N</span>
          </div>
          <span className="beam topbadge">
            <span className="dot" /> {o.badge}
          </span>
          <motion.h1
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
            style={{ maxWidth: 1050, margin: "28px auto 20px" }}
          >
            {o.headline.split(" ").map((word, i) => (
              <motion.span
                key={i}
                style={{ display: "inline-block", marginInlineEnd: ".22em" }}
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  show: { opacity: 1, y: 0, transition: spring },
                }}
              >
                {word}
              </motion.span>
            ))}
            <span className="metal">{o.highlight}</span>
          </motion.h1>
          <p
            className="muted"
            style={{ maxWidth: 540, margin: "0 auto", fontSize: 15 }}
          >
            From the first architectural sketch to the opening spotlight.
            Extraordinary environments, engineered in Dubai.
          </p>
          <div
            className="row"
            style={{ justifyContent: "center", marginTop: 28 }}
          >
            <button
              className="button primary"
              onClick={() => {
                setActive(0);
                document.getElementById(id + "-pavilion")?.scrollIntoView({
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches
                    ? "auto"
                    : "smooth",
                  block: "center",
                });
              }}
            >
              Explore the pavilion <span aria-hidden="true">↗</span>
            </button>
            <button
              className="button"
              aria-expanded={overview}
              onClick={() => setOverview(!overview)}
            >
              Our turnkey approach
            </button>
          </div>
          {overview && (
            <div className="hud" style={{ maxWidth: 560, margin: "16px auto" }}>
              Architecture, engineering, fabrication, AV and show operations
              come together in one delivery team. Inspect the four pavilion
              systems below.
            </div>
          )}
          <div
            className="beam countdown"
            role="group"
            aria-label="Flagship season countdown"
          >
            <div>
              <span className="micro muted">DUBAI FLAGSHIP SEASON</span>
              <div
                className="row"
                style={{ justifyContent: "center", marginTop: 7, gap: 18 }}
              >
                {values.map((n, i) => (
                  <div key={i}>
                    <strong
                      style={{
                        fontSize: 25,
                        fontWeight: 400,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {now === null || !valid
                        ? "--"
                        : String(n).padStart(2, "0")}
                    </strong>
                    <small
                      style={{ display: "block", fontSize: 9, opacity: 0.6 }}
                    >
                      {["Days", "Hours", "Minutes", "Seconds"][i]}
                    </small>
                  </div>
                ))}
              </div>
              {!valid ? (
                <p className="note">
                  Enter an ISO date with timezone in Season date.
                </p>
              ) : now !== null && remaining === 0 ? (
                <p className="note">The flagship season is now open.</p>
              ) : null}
            </div>
            <div style={{ textAlign: "start", maxWidth: 240 }}>
              <span style={{ fontSize: 11 }}>
                {allocation}% of DWTC & Expo City Pavilion Slots Allocated
              </span>
              <div
                className="progress"
                role="progressbar"
                aria-label="Illustrative slot allocation"
                aria-valuenow={allocation}
                aria-valuemin={0}
                aria-valuemax={100}
                style={{ marginTop: 10 }}
              >
                <span style={{ width: allocation + "%" }} />
              </div>
              <p className="note" style={{ marginTop: 7 }}>
                Illustrative allocation · editable season date
              </p>
            </div>
          </div>
          <div
            id={id + "-pavilion"}
            style={{
              maxWidth: 850,
              margin: "30px auto 0",
              position: "relative",
            }}
          >
            <div className="orbit" aria-hidden="true" />
            <div className="orbit reverse" aria-hidden="true" />
            <Tilt className="glass pavilion">
              <div
                className="row micro"
                style={{
                  justifyContent: "space-between",
                  padding: "18px 22px",
                }}
              >
                <span>THE SIGNATURE PAVILION</span>
                <span style={{ color: o.cyan }}>INTERACTIVE PREVIEW</span>
              </div>
              <div style={{ position: "relative" }}>
                <Pavilion />
                {[
                  [27, 35],
                  [59, 54],
                  [73, 30],
                  [42, 76],
                ].map(([left, top], i) => (
                  <button
                    key={i}
                    className="hotspot"
                    style={{ left: left + "%", top: top + "%" }}
                    aria-label={specs[i]}
                    aria-expanded={active === i}
                    aria-controls={id + "-spec"}
                    onFocus={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                {active !== null && (
                  <motion.div
                    id={id + "-spec"}
                    key={active}
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={spring}
                    className="hud"
                    style={{
                      position: "relative",
                      margin: "0 20px 20px",
                      textAlign: "start",
                    }}
                  >
                    <div
                      className="row"
                      style={{ justifyContent: "space-between" }}
                    >
                      <span>{specs[active]}</span>
                      <button
                        className="pill"
                        aria-label="Close specification"
                        onClick={() => setActive(null)}
                      >
                        ×
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Tilt>
          </div>
          <p className="note">
            Concept architecture · select a marker to inspect its systems
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}
