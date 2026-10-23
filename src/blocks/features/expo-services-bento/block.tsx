import { useEffect, useState, type CSSProperties } from "react";
import { motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  headline: "Every discipline. One extraordinary delivery.",
  subheadline:
    "Architecture meets production intelligence. Explore the systems behind an exceptional Dubai event.",
  scanLabel: "Real-Time Scans",
  background: "#05060A",
  gold: "#D4AF37",
  cyan: "#38BDF8",
  text: "#F5F3EB",
  motionDuration: 1,
};
// @options-end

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

.expo.services .bento{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px;margin-top:42px}.expo.services .service-card{position:relative;padding:25px;overflow:hidden;grid-column:span 12}.expo.services .service-card:before{content:'';position:absolute;inset:0;border-radius:inherit;padding:1px;background:radial-gradient(340px circle at var(--gx,-400px) var(--gy,-400px),var(--gold),var(--cyan) 30%,transparent 80%);mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude;pointer-events:none}.expo.services .layer-visual{height:240px;position:relative;perspective:600px;margin:10px 0 28px}.expo.services .architect-layer{position:absolute;left:19%;width:62%;height:90px;background:#14212bea;border:1px solid var(--gold);box-shadow:0 10px 30px #0005}.expo.services .architect-layer:nth-of-type(odd){border-color:var(--cyan);background:#17334499}.expo.services .architect-layer span{font-size:12px;position:absolute;left:12px;top:8px;color:#fff}.expo.services .dimension{position:absolute;top:5px;right:0;font-size:10px;color:var(--gold);border-bottom:1px solid var(--gold);padding:6px}.expo.services .av-visual{height:255px;position:relative;overflow:hidden;display:flex;align-items:flex-end;padding:40px 0}.expo.services .spotlight{position:absolute;inset:-40% 10% 0;background:conic-gradient(from 150deg at 50% 0%,transparent, #38bdf815 20deg,#d4af3730 30deg,transparent 60deg);transform-origin:top;animation:stageBeam calc(6s * var(--tempo,1)) ease-in-out infinite alternate}.expo.services .equalizer{display:flex;gap:5px;width:100%;height:130px;align-items:flex-end;position:relative}.expo.services .equalizer i{flex:1;background:linear-gradient(var(--gold),var(--cyan));animation:equalizerPulse calc(.9s * var(--tempo,1)) ease-in-out infinite alternate;transform-origin:bottom;opacity:.8}.expo.services .radar{height:230px;position:relative;margin:10px -10px;background:repeating-radial-gradient(circle at 50% 50%,transparent 0 32px,#38bdf817 33px 34px);border-radius:50%;overflow:hidden}.expo.services .radar svg{width:100%;height:100%}.expo.services .radar-beam{position:absolute;inset:0;background:conic-gradient(transparent 270deg,#d4af3725 355deg,transparent 360deg);animation:radarSweep calc(7s * var(--tempo,1)) linear infinite}.expo.services .radar-node{position:absolute;display:flex;gap:7px;align-items:center;font-size:9px;z-index:1}.expo.services .node-0{top:18%;left:16%}.expo.services .node-1{top:42%;left:57%}.expo.services .node-2{top:56%;left:24%}.expo.services .node-3{top:80%;left:58%}.expo.services .nfc-pass{position:relative;width:170px;height:120px;border-radius:14px;padding:18px;margin:38px auto 30px;display:flex;flex-direction:column;justify-content:space-between;text-align:start;color:var(--cyan);border:1px solid var(--cyan);background:linear-gradient(120deg,#38bdf822,#d4af3711);transform:rotate(-10deg);animation:floatCard calc(5s * var(--tempo,1)) ease-in-out infinite;box-shadow:0 15px 40px #38bdf80c}.expo.services .nfc-wave{position:absolute;inset:-5px;border:1px solid var(--cyan);border-radius:inherit;opacity:0}.expo.services .nfc-pass:hover .nfc-wave,.expo.services .nfc-pass:focus-visible .nfc-wave{animation:hotspotPulse calc(2s * var(--tempo,1)) infinite}
@container(min-width:760px){.expo.services .wide{grid-column:span 7}.expo.services .medium{grid-column:span 5}.expo.services .small{grid-column:span 4}.expo.services .small{padding:20px}}
@keyframes equalizerPulse{to{transform:scaleY(.2)}}@keyframes stageBeam{from{transform:rotate(-25deg)}to{transform:rotate(25deg)}}@keyframes radarSweep{to{transform:rotate(360deg)}}@keyframes floatCard{50%{transform:translateY(-10px) rotate(-6deg)}}

.expo .primary.beam:after{background:linear-gradient(120deg,var(--gold),#F3E5AB)}
.expo select option{background:var(--bg);color:var(--ink)}
`;

const serviceSpring = { type: "spring" as const, stiffness: 160, damping: 18 };
const layers = [
  "Base Platform",
  "Main Structure",
  "LED Fascia",
  "Upper VIP Deck",
];
const checks = [
  "DWTC Engineering",
  "Dubai Municipality",
  "Civil Defense Safety",
  "DET Event Permits",
];
export default function ExpoServicesBento(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props },
    [expanded, setExpanded] = useState(false),
    [hovered, setHovered] = useState(false),
    [tech, setTech] = useState([true, true, false]),
    [scans, setScans] = useState(14820),
    [checked, setChecked] = useState(0),
    [running, setRunning] = useState(true);
  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) setScans((n) => n + 1);
    }, 3400);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!running || checked >= 4) return;
    const timer = setTimeout(() => setChecked((n) => n + 1), 850);
    return () => clearTimeout(timer);
  }, [checked, running]);
  return (
    <MotionConfig reducedMotion="user" transition={serviceSpring}>
      <section
        className="expo services gridbg"
        style={
          {
            "--bg": o.background,
            "--gold": o.gold,
            "--cyan": o.cyan,
            "--ink": o.text,
            "--tempo": o.motionDuration,
          } as CSSProperties
        }
      >
        <style>{styles}</style>
        <div className="wrap">
          <div className="eyebrow">THE ART OF TURNKEY</div>
          <h2 style={{ maxWidth: 720 }}>{o.headline}</h2>
          <p className="muted" style={{ maxWidth: 580, marginTop: 18 }}>
            {o.subheadline}
          </p>
          <div
            className="bento"
            onPointerMove={(e) => {
              for (const card of e.currentTarget.querySelectorAll<HTMLElement>(
                ".service-card",
              )) {
                const r = card.getBoundingClientRect();
                card.style.setProperty("--gx", `${e.clientX - r.left}px`);
                card.style.setProperty("--gy", `${e.clientY - r.top}px`);
              }
            }}
          >
            <motion.article
              className="glass service-card wide"
              onHoverStart={() => setHovered(true)}
              onHoverEnd={() => setHovered(false)}
            >
              <div
                className="row micro muted"
                style={{ justifyContent: "space-between" }}
              >
                <span>SPATIAL ARCHITECTURE</span>
                <span>01 / 05</span>
              </div>
              <div
                className="layer-visual"
                aria-label="Four-layer pavilion blueprint"
              >
                <div className="dimension">12m × 18m · 6m height limit</div>
                {layers.map((layer, i) => (
                  <motion.div
                    className="architect-layer"
                    key={layer}
                    style={{
                      zIndex: i + 1,
                      bottom: 25 + i * 27,
                      rotateX: 55,
                      rotateZ: -28,
                    }}
                    animate={{ y: expanded || hovered ? -i * 13 : 0 }}
                    transition={serviceSpring}
                  >
                    <span>{layer}</span>
                  </motion.div>
                ))}
              </div>
              <h3>Bespoke Double-Decker Pavilions & Architectural Stands</h3>
              <p className="muted" style={{ fontSize: 13, marginTop: 12 }}>
                Precision structures. Exceptional presence. Every square metre
                working harder.
              </p>
              <button
                className="pill"
                style={{ marginTop: 18 }}
                aria-pressed={expanded}
                onClick={() => {
                  setExpanded(!expanded);
                  setHovered(false);
                }}
              >
                {expanded
                  ? "Collapse architectural layers"
                  : "Explode architectural layers"}{" "}
                ↗
              </button>
            </motion.article>
            <article className="glass service-card medium">
              <div
                className="row micro muted"
                style={{ justifyContent: "space-between" }}
              >
                <span>IMMERSIVE PRODUCTION</span>
                <span>02 / 05</span>
              </div>
              <div className="av-visual" aria-hidden="true">
                <div className="spotlight" />
                <div className="equalizer">
                  {Array.from({ length: 20 }, (_, i) => (
                    <i
                      key={i}
                      style={{
                        height: 18 + ((i * 17) % 65) + "%",
                        animationDelay: `${i * 0.09}s`,
                        animationDuration: `${0.6 + (i % 4) * 0.2}s`,
                        animationPlayState: tech.some(Boolean)
                          ? "running"
                          : "paused",
                      }}
                    />
                  ))}
                </div>
              </div>
              <h3>Immersive Keynote Stages & AV Production</h3>
              <div className="row" style={{ gap: 7, marginTop: 20 }}>
                {[
                  "Anamorphic 3D LED",
                  "Dolby Spatial Audio",
                  "Kinetic Winches",
                ].map((label, i) => (
                  <button
                    className="pill"
                    key={label}
                    aria-pressed={tech[i]}
                    onClick={() =>
                      setTech(tech.map((v, j) => (i === j ? !v : v)))
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>
            </article>
            <article className="glass service-card small">
              <div className="micro muted">DELEGATE EXPERIENCE</div>
              <div className="radar" aria-label="Stylized Dubai logistics map">
                <div className="radar-beam" aria-hidden="true" />
                {["DXB Airport", "Downtown Dubai", "DWTC", "Expo City"].map(
                  (name, i) => (
                    <div className={"radar-node node-" + i} key={name}>
                      <span className="dot" />
                      <span>{name}</span>
                    </div>
                  ),
                )}
                <svg viewBox="0 0 260 210" aria-hidden="true">
                  <path
                    d="m62 42 113 48-87 32 105 52"
                    stroke="var(--gold)"
                    strokeDasharray="4 6"
                    fill="none"
                  />
                </svg>
              </div>
              <h3>VIP Protocol, Royal Majlis & Delegate Logistics</h3>
              <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>
                Airport arrivals to the final farewell, orchestrated as one
                journey.
              </p>
            </article>
            <article className="glass service-card small">
              <div className="micro muted">INTELLIGENT CONNECTIONS</div>
              <button
                className="nfc-pass"
                aria-label="Simulate scanning an NFC VIP pass"
                onClick={() => setScans((n) => n + 1)}
              >
                <span className="micro">NEXUS / ALL ACCESS</span>
                <span style={{ fontSize: 28, letterSpacing: 4 }}>VIP</span>
                <span className="micro">NFC ENABLED　)))</span>
                <span className="nfc-wave" aria-hidden="true" />
              </button>
              <strong
                style={{
                  display: "block",
                  color: o.cyan,
                  fontSize: 25,
                  fontWeight: 400,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {scans.toLocaleString("en-US")}+
              </strong>
              <span className="micro muted">{o.scanLabel} · simulation</span>
              <h3 style={{ marginTop: 18 }}>
                Smart Event Tech, AI Badging & Lead Telemetry
              </h3>
            </article>
            <article className="glass service-card small">
              <div className="micro muted">ENGINEERED ASSURANCE</div>
              <div style={{ margin: "26px 0" }}>
                {checks.map((check, i) => (
                  <div key={check} style={{ marginBottom: 17 }}>
                    <div
                      className="row"
                      style={{
                        justifyContent: "space-between",
                        fontSize: 11,
                        marginBottom: 7,
                      }}
                    >
                      <span>{check}</span>
                      <motion.span
                        animate={{ color: checked > i ? "#6ee7b7" : "#7b8290" }}
                      >
                        {checked > i ? "✓ Cleared" : "In review"}
                      </motion.span>
                    </div>
                    <div className="progress">
                      <motion.span
                        initial={{ width: 0 }}
                        animate={{ width: checked > i ? "100%" : "0%" }}
                        transition={{ duration: 0.65 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <h3>Turnkey Dubai Authority Approvals & Engineering</h3>
              <button
                className="pill"
                style={{ marginTop: 16 }}
                onClick={() => {
                  setChecked(0);
                  setRunning(true);
                }}
              >
                Replay approval sequence
              </button>
              <p className="note">
                Illustrative workflow; no live authority status.
              </p>
            </article>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
