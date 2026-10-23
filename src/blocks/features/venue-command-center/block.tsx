import { useId, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  headline: "Iconic venues. Commanding possibilities.",
  subheadline:
    "Explore the spaces. Imagine the experience. Inspect the production zones that bring it all together.",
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

.expo.venues .venue-console{display:grid;gap:20px;margin-top:40px}.expo.venues .venue-list{display:flex;flex-direction:column;gap:8px}.expo.venues .venue-option{display:flex;gap:14px;align-items:center;text-align:start;background:#ffffff03;color:inherit;padding:22px 16px;border:1px solid #ffffff12;border-radius:12px;width:100%}.expo.venues .venue-option[aria-pressed=true]{border-color:var(--gold);background:linear-gradient(90deg,#d4af3715,transparent)}.expo.venues .venue-option>span:nth-child(2){flex:1}.expo.venues .venue-option strong{display:block;font-size:13px;font-weight:500}.expo.venues .venue-option small{display:block;font-size:10px;opacity:.55;margin-top:6px}.expo.venues .venue-number{font-size:10px;opacity:.4}.expo.venues .venue-stats{display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:22px;border-top:1px solid #ffffff15}.expo.venues .venue-stats strong{display:block;font-size:18px;color:var(--gold);font-weight:400}.expo.venues .venue-stats span{font-size:10px;opacity:.6}.expo.venues .laser{position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold),var(--cyan),transparent);box-shadow:0 0 15px var(--cyan);animation:laserScan calc(5s * var(--tempo,1)) linear infinite;z-index:2;pointer-events:none}.expo.venues .zone-node:after{animation:nodePulse calc(2s * var(--tempo,1)) infinite}.expo.venues .floating-hud{position:absolute;bottom:35px;right:18px;padding:12px;border:1px solid #ffffff20;border-radius:8px;background:#060a12bb;font-size:8px;animation:floatHUD calc(5s * var(--tempo,1)) ease-in-out infinite;pointer-events:none}
@container(min-width:800px){.expo.venues .venue-console{grid-template-columns:4fr 8fr}.expo.venues .venue-option{min-height:92px}.expo.venues .blueprint{min-height:350px}}
@keyframes laserScan{0%{top:0;opacity:0}10%,90%{opacity:1}100%{top:100%;opacity:0}}@keyframes nodePulse{50%{transform:scale(1.7);opacity:0}}@keyframes floatHUD{50%{transform:translateY(-8px)}}

.expo .primary.beam:after{background:linear-gradient(120deg,var(--gold),#F3E5AB)}
.expo select option{background:var(--bg);color:var(--ink)}
`;

const venues = [
  {
    name: "Dubai World Trade Centre",
    detail: "DWTC · Halls 1–8 & Arena",
    capacity: "25,000+ Pax",
    space: "120,000 sqm",
    height: "8.5m planning envelope",
    projects: "140+ projects",
    layout: [60, 65, 480, 220],
    cells: 8,
  },
  {
    name: "Expo City Dubai",
    detail: "Dubai Exhibition Centre · DEC",
    capacity: "18,000 Pax",
    space: "58,000 sqm",
    height: "12m planning envelope",
    projects: "80+ projects",
    layout: [90, 45, 420, 260],
    cells: 6,
  },
  {
    name: "Madinat Jumeirah",
    detail: "Joharah & Arena Ballrooms",
    capacity: "4,500 Pax",
    space: "8,000 sqm",
    height: "6m planning envelope",
    projects: "65+ projects",
    layout: [130, 80, 340, 190],
    cells: 4,
  },
  {
    name: "Museum of the Future",
    detail: "Immersion Halls & Podium",
    capacity: "1,000 Pax",
    space: "3,000 sqm",
    height: "5m planning envelope",
    projects: "24+ projects",
    layout: [150, 55, 300, 250],
    cells: 3,
  },
  {
    name: "Coca-Cola Arena & Burj Park",
    detail: "Arena & outdoor lawn scenarios",
    capacity: "17,000 Pax",
    space: "35,000 sqm",
    height: "Venue-specific rigging",
    projects: "40+ projects",
    layout: [80, 55, 440, 250],
    cells: 5,
  },
];
const zones = [
  {
    name: "Main Plenary Stage",
    description:
      "Sightline planning, broadcast-ready AV, accessible stage routes and show-calling positions coordinated as one performance environment.",
    x: 50,
    y: 28,
  },
  {
    name: "Double-Decker Pavilion Zone",
    description:
      "Modular footprints, structural calculations, accessible circulation and upper-deck hospitality designed around the approved load schedule.",
    x: 29,
    y: 52,
  },
  {
    name: "VIP Majlis Suite",
    description:
      "Private hospitality, discreet delegate circulation, acoustic separation and dedicated protocol access.",
    x: 72,
    y: 58,
  },
  {
    name: "Heavy Rigging Grid",
    description:
      "Suspension points, load distribution, motor control and secondary safety reviewed against the venue engineering plan.",
    x: 48,
    y: 78,
  },
];
export default function VenueCommandCenter(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props },
    [active, setActive] = useState(0),
    [zone, setZone] = useState<number | null>(null);
  const id = useId(),
    v = venues[active],
    [x, y, w, h] = v.layout;
  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <section
        className="expo venues"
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
          <div
            className="row"
            style={{ justifyContent: "space-between", marginBottom: 20 }}
          >
            <div className="eyebrow" style={{ margin: 0 }}>
              DUBAI / VENUE INTELLIGENCE
            </div>
            <span className="micro muted">
              <span className="dot" /> CONCEPT PLANNING MODE
            </span>
          </div>
          <h2 style={{ maxWidth: 720 }}>{o.headline}</h2>
          <p className="muted" style={{ maxWidth: 600, marginTop: 18 }}>
            {o.subheadline}
          </p>
          <div className="venue-console">
            <div className="venue-list" aria-label="Select a Dubai venue">
              {venues.map((venue, i) => (
                <button
                  className="venue-option"
                  key={venue.name}
                  aria-pressed={active === i}
                  aria-controls={id + "-viewport"}
                  onClick={() => {
                    setActive(i);
                    setZone(null);
                  }}
                >
                  <span className="venue-number">0{i + 1}</span>
                  <span>
                    <strong>{venue.name}</strong>
                    <small>{venue.detail}</small>
                  </span>
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <div
              id={id + "-viewport"}
              className="glass"
              style={{ minWidth: 0, overflow: "hidden" }}
            >
              <div
                className="row micro"
                style={{
                  justifyContent: "space-between",
                  padding: "18px 22px",
                }}
              >
                <span>{v.name}</span>
                <span className="muted">SCHEMATIC / 0{active + 1}</span>
              </div>
              <div className="blueprint gridbg">
                <div className="laser" aria-hidden="true" />
                <svg
                  viewBox="0 0 600 350"
                  role="img"
                  aria-label={`Illustrative ${v.name} floorplan`}
                >
                  <motion.rect
                    animate={{
                      x,
                      y,
                      width: w,
                      height: h,
                      rx: active === 3 ? 85 : 5,
                    }}
                    fill="#00f0ff04"
                    stroke="var(--gold)"
                    strokeWidth="1.5"
                    transition={spring}
                  />
                  {Array.from({ length: v.cells }, (_, i) => (
                    <motion.rect
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{
                        x:
                          x +
                          15 +
                          ((i % (v.cells > 4 ? 4 : 2)) * (w - 30)) /
                            (v.cells > 4 ? 4 : 2),
                        y:
                          y +
                          15 +
                          (Math.floor(i / (v.cells > 4 ? 4 : 2)) * (h - 30)) /
                            2,
                        width: (w - 45) / (v.cells > 4 ? 4 : 2),
                        height: (h - 50) / 2,
                        opacity: 1,
                      }}
                      transition={spring}
                      fill="#ffffff05"
                      stroke="var(--cyan)"
                      strokeOpacity=".35"
                    />
                  ))}
                  <path
                    d="M20 320h560M30 315v10m540-10v10"
                    stroke="var(--gold)"
                    strokeOpacity=".5"
                  />
                  <text
                    x="300"
                    y="340"
                    textAnchor="middle"
                    fill="var(--gold)"
                    fontSize="9"
                    letterSpacing="3"
                  >
                    ILLUSTRATIVE PLAN · NOT TO SCALE
                  </text>
                </svg>
                {zones.map((z, i) => (
                  <button
                    className="hotspot zone-node"
                    key={z.name}
                    style={{
                      left: z.x + (active % 2 ? 3 : -2) + "%",
                      top: z.y + "%",
                    }}
                    aria-label={z.name}
                    aria-expanded={zone === i}
                    aria-controls={id + "-zone"}
                    onClick={() => setZone(zone === i ? null : i)}
                  >
                    <span>{i + 1}</span>
                  </button>
                ))}
                <div className="floating-hud micro" aria-hidden="true">
                  {v.cells} CONNECTED ZONES
                  <br />
                  <span style={{ color: o.cyan }}>SYSTEMS COORDINATED</span>
                </div>
              </div>
              <AnimatePresence mode="wait">
                {zone !== null && (
                  <motion.div
                    key={active + "-" + zone}
                    id={id + "-zone"}
                    className="hud"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    style={{ margin: 16 }}
                  >
                    <div
                      className="row"
                      style={{
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <strong>{zones[zone].name}</strong>
                      <button
                        className="pill"
                        aria-label="Close zone detail"
                        onClick={() => setZone(null)}
                      >
                        ×
                      </button>
                    </div>
                    <p className="muted">{zones[zone].description}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              <motion.div
                key={active}
                className="venue-stats"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                aria-live="polite"
              >
                {[
                  [v.capacity, "Max delegate capacity"],
                  [v.space, "Gross exhibition space"],
                  [v.height, "Ceiling & rigging"],
                  [v.projects, "Delivered event scenario"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
          <p className="note">
            Illustrative venue configurations and portfolio figures, supplied
            for design preview. Capacities, rigging and permissions must be
            confirmed for the selected hall and event layout.
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}
