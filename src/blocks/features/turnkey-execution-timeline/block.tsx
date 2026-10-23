import { useId, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  headline: "From 3D blueprint to opening gala.",
  subheadline:
    "One integrated team. Five precisely orchestrated stages. Your vision, delivered without a missing detail.",
  background: "#04060B",
  gold: "#D4AF37",
  cyan: "#00F0FF",
  text: "#F5F3EB",
  motionDuration: 1,
};
// @options-end

const spring = { type: "spring" as const, stiffness: 150, damping: 16 };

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

.expo.timeline .timeline-track{position:relative;display:flex;overflow-x:auto;gap:8px;padding:20px 0;margin:26px 0}.expo.timeline .timeline-track>.energy{position:absolute;left:0;right:0;top:47px}.expo.timeline .stage-tab{position:relative;background:transparent;border:0;color:inherit;text-align:start;min-width:130px;flex:1;padding:0 8px}.expo.timeline .stage-number{position:relative;display:grid;place-items:center;width:54px;height:54px;background:var(--bg);border:1px solid #ffffff25;border-radius:50%;font-size:13px;margin-bottom:17px}.expo.timeline .stage-tab[aria-selected=true] .stage-number{border-color:var(--gold);color:var(--gold);box-shadow:0 0 30px #d4af3720}.expo.timeline .stage-tab strong{font-weight:500;font-size:14px;display:block}.expo.timeline .stage-tab small{font-size:10px;opacity:.5;display:block;margin-top:6px}.expo.timeline .command-view{position:relative;display:grid;overflow:hidden;gap:20px}.expo.timeline .command-view:before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 20% 50%,#d4af3710,transparent 70%);animation:activeGlow calc(4s * var(--tempo,1)) ease-in-out infinite;pointer-events:none}.expo.timeline .stage-copy{padding:32px;position:relative}.expo.timeline .deliverables{padding:0;list-style:none;margin:26px 0;display:grid;gap:14px}.expo.timeline .deliverables li{display:flex;gap:12px;font-size:13px}.expo.timeline .deliverables li span{color:var(--gold)}.expo.timeline .guarantee{border-top:1px solid #ffffff15;padding-top:22px;font-size:13px}.expo.timeline .stage-visual{position:relative;display:grid;place-items:center;min-height:360px;overflow:hidden}.expo.timeline .schematic-corner{position:absolute;top:24px;left:20px;font-size:8px;letter-spacing:.1em;opacity:.5}.expo.timeline .visual-footer{position:absolute;bottom:24px;left:20px;font-size:9px}.expo.timeline .cad-cube{width:130px;height:130px;position:relative;transform-style:preserve-3d;animation:blueprintRotate calc(16s * var(--tempo,1)) linear infinite}.expo.timeline .cad-cube span{position:absolute;inset:0;border:1px solid var(--cyan);background:#00f0ff05;box-shadow:0 0 20px #00f0ff12}.expo.timeline .permit{position:relative;width:200px;height:170px;border:1px solid var(--gold);padding:22px;font-size:9px;overflow:hidden}.expo.timeline .permit-lines{height:50px;margin:18px 0;background:repeating-linear-gradient(transparent 0 10px,#ffffff20 11px 12px)}.expo.timeline .permit strong{color:var(--gold);border:1px solid var(--gold);padding:8px;display:inline-block;transform:rotate(-8deg)}.expo.timeline .permit-scan{position:absolute;left:0;right:0;height:2px;background:var(--cyan);box-shadow:0 0 20px var(--cyan);animation:permitScan calc(3s * var(--tempo,1)) infinite}.expo.timeline .cnc-bed{position:relative;width:220px;height:160px;border:1px solid var(--gold);transform:perspective(500px) rotateX(40deg) rotateZ(-15deg);background:repeating-linear-gradient(90deg,#ffffff05 0 20px,#ffffff18 21px 22px)}.expo.timeline .cnc-head{position:absolute;top:-20px;left:20%;width:25px;height:100px;background:#202c38;border:1px solid var(--cyan);animation:cutterMove calc(4s * var(--tempo,1)) ease-in-out infinite alternate}.expo.timeline .cnc-head:after{content:'';position:absolute;bottom:-5px;left:10px;width:3px;height:80px;background:var(--gold);box-shadow:0 0 20px var(--gold)}.expo.timeline .cut-path{position:absolute;inset:25px;border:1px dashed var(--gold)}.expo.timeline .rig{width:260px;height:180px;position:relative}.expo.timeline .truss{height:15px;border:1px solid var(--gold);background:repeating-linear-gradient(45deg,transparent 0 10px,#d4af3777 11px 12px)}.expo.timeline .rig-light{position:absolute;top:15px;width:60px;height:170px;background:linear-gradient(#00f0ff55,transparent);clip-path:polygon(45% 0,55% 0,100% 100%,0 100%);transform-origin:top;animation:rigSweep calc(4s * var(--tempo,1)) ease-in-out infinite alternate}.expo.timeline .crowd{display:grid;grid-template-columns:repeat(7,1fr);gap:15px;width:230px}.expo.timeline .crowd span{width:12px;height:22px;border-radius:10px;background:var(--cyan);box-shadow:0 0 12px #00f0ff44;animation:crowdPulse calc(2s * var(--tempo,1)) infinite alternate}
@container(min-width:760px){.expo.timeline .command-view{grid-template-columns:1.1fr 1fr}.expo.timeline .stage-copy{padding:40px}}
@keyframes activeGlow{50%{opacity:.3}}@keyframes blueprintRotate{from{transform:rotateX(25deg) rotateY(0deg) rotateZ(20deg)}to{transform:rotateX(25deg) rotateY(360deg) rotateZ(20deg)}}@keyframes permitScan{from{top:0}to{top:100%}}@keyframes cutterMove{to{left:80%}}@keyframes rigSweep{from{transform:rotate(-20deg)}to{transform:rotate(20deg)}}@keyframes crowdPulse{to{opacity:1;transform:translateY(-5px)}}

.expo .primary.beam:after{background:linear-gradient(120deg,var(--gold),#F3E5AB)}
.expo select option{background:var(--bg);color:var(--ink)}
`;

const stages = [
  {
    name: "Spatial Architecture & 3D Unreal Rendering",
    period: "Weeks 1–2",
    short: "Imagine",
    items: [
      "Spatial strategy & visitor journey",
      "3D architectural renders & material palette",
      "Floorplan, access and sightline study",
    ],
    metric: "Every perspective reviewed before fabrication",
    visual: "cad",
  },
  {
    name: "Structural Engineering & Dubai Authority Permits",
    period: "Weeks 3–4",
    short: "Engineer",
    items: [
      "Structural load calculations",
      "DWTC, Municipality & Civil Defense submissions",
      "Fire safety and accessibility review",
    ],
    metric: "Engineering reviewed against venue requirements",
    visual: "stamp",
  },
  {
    name: "In-House CNC Fabrication & Custom Millwork",
    period: "Weeks 5–7",
    short: "Fabricate",
    items: [
      "CNC-cut structure and custom joinery",
      "Finish samples and assembly quality checks",
      "Packing, labels and installation sequence",
    ],
    metric: "Dubai Industrial City warehouse production scenario",
    visual: "cnc",
  },
  {
    name: "On-Site Rigging, AV Calibration & Stand Assembly",
    period: "72 Hours Pre-Show",
    short: "Transform",
    items: [
      "Rigging & structural assembly",
      "LED content mapping and spatial audio calibration",
      "Technical rehearsal and safety sign-off",
    ],
    metric: "One coordinated technical readiness checklist",
    visual: "rig",
  },
  {
    name: "Live Show Command, VIP Hospitality & Dismantling",
    period: "Show Days",
    short: "Go live",
    items: [
      "Show calling & live systems monitoring",
      "VIP hospitality and delegate support",
      "Lead reporting, dismantling & handover",
    ],
    metric: "From first arrival to final venue handover",
    visual: "crowd",
  },
];
function StageVisual({ stage }: { stage: number }) {
  return (
    <div
      className="stage-visual gridbg"
      aria-label={stages[stage].name + " schematic"}
      role="img"
    >
      <div className="schematic-corner">
        NEXUS / PRODUCTION SYSTEM 0{stage + 1}
      </div>
      {stage === 0 ? (
        <div className="cad-cube">
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ transform: `rotateY(${i * 60}deg)` }} />
          ))}
        </div>
      ) : stage === 1 ? (
        <div className="permit">
          <span>ENGINEERING REVIEW</span>
          <div className="permit-lines" />
          <strong>✓ VERIFIED</strong>
          <div className="permit-scan" />
        </div>
      ) : stage === 2 ? (
        <div className="cnc-bed">
          <div className="cnc-head" />
          <div className="cut-path" />
        </div>
      ) : stage === 3 ? (
        <div className="rig">
          <div className="truss" />
          {[0, 1, 2, 3].map((i) => (
            <div
              className="rig-light"
              key={i}
              style={{ left: 15 + i * 22 + "%", animationDelay: i * 0.4 + "s" }}
            />
          ))}
        </div>
      ) : (
        <div className="crowd">
          {Array.from({ length: 35 }, (_, i) => (
            <span
              key={i}
              style={{
                animationDelay: i * 0.08 + "s",
                opacity: 0.2 + (i % 4) * 0.2,
              }}
            />
          ))}
        </div>
      )}
      <div className="visual-footer">
        <span className="dot" /> {stages[stage].period}{" "}
        <span className="muted">/ CONCEPT VISUALIZATION</span>
      </div>
    </div>
  );
}
export default function TurnkeyExecutionTimeline(
  props: Partial<typeof defaults>,
) {
  const o = { ...defaults, ...props },
    [active, setActive] = useState(0),
    id = useId(),
    refs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = stages[active];
  const navigate = (n: number, focus = false) => {
    const next = Math.max(0, Math.min(4, n));
    setActive(next);
    if (focus) refs.current[next]?.focus();
  };
  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <section
        className="expo timeline"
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
          <div className="eyebrow">PRECISION, AT EVERY STAGE</div>
          <h2>{o.headline}</h2>
          <p className="muted" style={{ maxWidth: 600, marginTop: 20 }}>
            {o.subheadline}
          </p>
          <div
            className="timeline-track"
            role="tablist"
            aria-label="Execution stages"
            onKeyDown={(e) => {
              if (
                [
                  "ArrowRight",
                  "ArrowDown",
                  "ArrowLeft",
                  "ArrowUp",
                  "Home",
                  "End",
                ].includes(e.key)
              ) {
                e.preventDefault();
                navigate(
                  e.key === "Home"
                    ? 0
                    : e.key === "End"
                      ? 4
                      : active +
                        (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1),
                  true,
                );
              }
            }}
          >
            <div className="energy" aria-hidden="true" />
            {stages.map((s, i) => (
              <button
                key={s.name}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                id={id + "-tab-" + i}
                className="stage-tab"
                role="tab"
                aria-selected={active === i}
                aria-controls={id + "-panel"}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
              >
                <span className="stage-number">0{i + 1}</span>
                <strong>{s.short}</strong>
                <small>{s.period}</small>
              </button>
            ))}
          </div>
          <div
            role="tabpanel"
            id={id + "-panel"}
            aria-labelledby={id + "-tab-" + active}
            tabIndex={0}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="glass command-view"
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={spring}
              >
                <div className="stage-copy">
                  <div className="eyebrow">
                    STAGE 0{active + 1} / {current.period}
                  </div>
                  <h3 style={{ fontSize: 28 }}>{current.name}</h3>
                  <ul className="deliverables">
                    {current.items.map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ ...spring, delay: i * 0.08 }}
                      >
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ ...spring, delay: i * 0.08 }}
                        >
                          ✓
                        </motion.span>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                  <div className="guarantee">
                    <span className="micro muted">QUALITY CHECKPOINT</span>
                    <p style={{ marginTop: 8 }}>{current.metric}</p>
                  </div>
                </div>
                <StageVisual stage={active} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div
            className="row"
            style={{ justifyContent: "space-between", marginTop: 22 }}
          >
            <span className="micro muted">
              0{active + 1} / 05 · USE ARROW KEYS TO EXPLORE
            </span>
            <div className="row">
              <button
                className="button"
                disabled={active === 0}
                onClick={() => navigate(active - 1)}
              >
                ← Previous stage
              </button>
              <button
                className="button primary"
                disabled={active === 4}
                onClick={() => navigate(active + 1)}
              >
                Next stage →
              </button>
            </div>
          </div>
          <p className="note">
            Indicative programme and operational scenarios. Final timelines
            depend on scope, venue access and authority approvals.
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}
