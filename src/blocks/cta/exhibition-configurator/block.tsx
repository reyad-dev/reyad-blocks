import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useSpring,
} from "framer-motion";

// @options-start
const defaults = {
  headline: "Your next landmark starts here.",
  subheadline:
    "Shape the space. Layer the experience. See your pavilion take form in real time.",
  ctaLabel: "Lock Specifications & Request 3D Concept Render",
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

.expo.configurator fieldset{border:0;padding:0;margin:0 0 30px;min-width:0}.expo.configurator legend{display:flex;align-items:center;gap:12px;margin-bottom:18px;font-size:15px}.expo.configurator legend>span{color:var(--gold);font-size:10px;border:1px solid #d4af3744;border-radius:50%;width:27px;height:27px;display:grid;place-items:center}.expo.configurator .experience-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.expo.configurator .experience{display:flex;align-items:center;gap:10px;text-align:start;padding:17px 12px;border:1px solid #ffffff20;border-radius:12px;background:#ffffff03;color:inherit;font-size:11px;min-height:72px}.expo.configurator .experience>span:last-child{margin-inline-start:auto;color:var(--gold)}.expo.configurator .experience[aria-pressed=true]{border-color:var(--gold);background:#d4af370a}.expo.configurator .experience-icon{font-size:25px;color:var(--gold)}.expo.configurator .addon{display:flex;gap:12px;align-items:center;border:1px solid #ffffff12;border-radius:9px;background:#ffffff02;color:inherit;text-align:start;font-size:12px;padding:12px}.expo.configurator .addon[aria-pressed=true]{border-color:#d4af3755}.expo.configurator .check{display:grid;place-items:center;width:22px;height:22px;flex-shrink:0;border:1px solid #ffffff30;border-radius:6px;color:var(--gold)}.expo.configurator .preview-panel{overflow:hidden;position:relative}.expo.configurator .preview-grid{position:relative;min-height:270px;display:grid;align-items:center;background-color:#070d15;overflow:hidden}.expo.configurator .preview-grid svg{width:100%;display:block}.expo.configurator .area-dimension{position:absolute;bottom:16px;width:100%;text-align:center;font-size:9px;color:var(--gold)}.expo.configurator .telemetry{display:grid;gap:16px}.expo.configurator .telemetry>div{display:flex;gap:12px;justify-content:space-between;align-items:center;font-size:11px}.expo.configurator .telemetry strong{font-size:16px;font-weight:400;color:var(--gold);text-align:end}.expo.configurator .brief-dialog{background:var(--bg);color:var(--ink);border:1px solid var(--gold);border-radius:24px;padding:28px;max-width:490px;width:calc(100% - 32px);max-height:85vh;overflow-y:auto;margin:auto;box-shadow:0 0 100px #000}.expo.configurator .brief-dialog::backdrop{background:#000b;backdrop-filter:blur(12px)}.expo.configurator input:invalid:not(:focus):not(:placeholder-shown){border-color:#ffffff25}.expo.configurator select option{background:var(--bg)}
@container(min-width:760px){.expo.configurator .preview-panel{position:sticky;top:24px}}
@keyframes screenGlow{50%{opacity:.5;filter:drop-shadow(0 0 8px var(--cyan))}}

.expo .primary.beam:after{background:linear-gradient(120deg,var(--gold),#F3E5AB)}
.expo select option{background:var(--bg);color:var(--ink)}
`;

const experiences = [
  "Bespoke Exhibition Pavilion",
  "Full International Conference",
  "Government Delegation Lounge",
  "Immersive Product Launch",
];
const addons = [
  "Upper-Deck VIP Majlis (+25% Space Efficiency)",
  "Anamorphic 3D Corner LED Wall",
  "Interactive Touch Table & Hologram Display",
  "Barista & Emirati VIP Hospitality Crew",
  "AI Lead Capture & Smart NFC Badges",
];
const venueNames = [
  "DWTC",
  "Expo City Dubai",
  "Madinat Jumeirah",
  "ADNEC",
  "Other UAE Venue",
];
type Contact = { name: string; email: string; company: string; phone: string };
export default function ExhibitionConfigurator(
  props: Partial<typeof defaults>,
) {
  const o = { ...defaults, ...props },
    [experience, setExperience] = useState(0),
    [area, setArea] = useState(300),
    [extras, setExtras] = useState([true, true, false, false, true]),
    [venue, setVenue] = useState("DWTC"),
    [open, setOpen] = useState(false),
    [saved, setSaved] = useState(false),
    [error, setError] = useState(""),
    [contact, setContact] = useState<Contact>({
      name: "",
      email: "",
      company: "",
      phone: "",
    });
  const dialog = useRef<HTMLDialogElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    id = useId();
  const [touched, setTouched] = useState<
    Partial<Record<keyof Contact, boolean>>
  >({});
  const phoneDigits = contact.phone.replace(/\D/g, "");
  const fieldErrors: Contact = {
    name: contact.name.trim() ? "" : "Enter your full name.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())
      ? ""
      : "Enter a valid corporate email.",
    company: contact.company.trim() ? "" : "Enter your company name.",
    phone:
      /^\+?[\d\s().-]+$/.test(contact.phone.trim()) &&
      phoneDigits.length >= 7 &&
      phoneDigits.length <= 15
        ? ""
        : "Enter a valid phone number with country code.",
  };
  const usableArea = Math.round(area * (extras[0] ? 1.25 : 1)),
    crew =
      Math.ceil(area / 18) +
      extras.filter(Boolean).length * 2 +
      (experience === 1 ? 8 : 0),
    weeks = Math.ceil(3 + area / 220 + extras.filter(Boolean).length * 0.35),
    visitors = Math.floor(
      usableArea / (experience === 1 ? 1.6 : experience === 2 ? 3 : 2),
    );
  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    if (!open && dialog.current?.open) dialog.current.close();
  }, [open]);
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const saveBrief = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setTouched({ name: true, email: true, company: true, phone: true });
    if (Object.values(fieldErrors).some(Boolean)) {
      setError(
        "Enter your name, corporate email, company and a valid phone number.",
      );
      const invalidKey = (Object.keys(fieldErrors) as (keyof Contact)[]).find(
        (key) => fieldErrors[key],
      );
      if (invalidKey) document.getElementById(id + "-" + invalidKey)?.focus();
      return;
    }
    try {
      const brief = {
        project: "Dubai 3D Concept Brief",
        createdAt: new Date().toISOString(),
        experience: experiences[experience],
        areaSqm: area,
        effectiveAreaSqm: usableArea,
        venue,
        addons: addons.filter((_, i) => extras[i]),
        estimates: {
          fabricationWeeks: `${weeks}–${weeks + 2}`,
          crew,
          visitorCapacity: visitors,
        },
        contact,
        deliveryStatus: "Downloaded locally. Not submitted to an agency.",
      };
      const url = URL.createObjectURL(
        new Blob([JSON.stringify(brief, null, 2)], {
          type: "application/json",
        }),
      );
      const link = document.createElement("a");
      link.href = url;
      link.download = "dubai-pavilion-concept-brief.json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setSaved(true);
    } catch {
      setError("The brief could not be downloaded. Please try again.");
    }
  };
  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <section
        className="expo configurator"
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
          <div className="eyebrow">THE EXPERIENCE STUDIO</div>
          <h2>{o.headline}</h2>
          <p className="muted" style={{ maxWidth: 600, marginTop: 18 }}>
            {o.subheadline}
          </p>
          <div className="split" style={{ marginTop: 40, alignItems: "start" }}>
            <div className="controls-panel">
              <fieldset>
                <legend>
                  <span>01</span>Select your experience
                </legend>
                <div className="experience-grid">
                  {experiences.map((name, i) => (
                    <button
                      key={name}
                      className="experience"
                      aria-pressed={experience === i}
                      onClick={() => setExperience(i)}
                    >
                      <span className="experience-icon" aria-hidden="true">
                        {["◇", "◎", "⌂", "✧"][i]}
                      </span>
                      {name}
                      <span aria-hidden="true">
                        {experience === i ? "●" : "○"}
                      </span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>
                  <span>02</span>Define the footprint
                </legend>
                <div
                  className="row"
                  style={{ justifyContent: "space-between", marginBottom: 18 }}
                >
                  <label htmlFor={id + "-area"} className="muted">
                    Exhibition space
                  </label>
                  <output
                    htmlFor={id + "-area"}
                    style={{ fontSize: 28, color: o.gold }}
                  >
                    {area.toLocaleString("en-US")}{" "}
                    <small style={{ fontSize: 12 }}>sqm</small>
                  </output>
                </div>
                <input
                  id={id + "-area"}
                  type="range"
                  min={50}
                  max={1500}
                  step={10}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  style={{
                    width: "100%",
                    accentColor: o.gold,
                    cursor: "pointer",
                  }}
                />
                <div
                  className="row micro muted"
                  style={{
                    justifyContent: "space-between",
                    margin: "8px 0 16px",
                  }}
                >
                  <span>50 sqm</span>
                  <span>1,500 sqm</span>
                </div>
                <div className="row">
                  {[
                    [100, "Island Stand"],
                    [300, "Double-Decker"],
                    [800, "Mega Pavilion"],
                  ].map(([value, label]) => (
                    <button
                      className="pill"
                      key={value}
                      aria-pressed={area === value}
                      onClick={() => setArea(Number(value))}
                    >
                      {label} · {value} sqm
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>
                  <span>03</span>Layer the experience
                </legend>
                <div style={{ display: "grid", gap: 8 }}>
                  {addons.map((name, i) => (
                    <button
                      className="addon"
                      key={name}
                      aria-pressed={extras[i]}
                      onClick={() =>
                        setExtras(extras.map((v, j) => (i === j ? !v : v)))
                      }
                    >
                      <span className="check" aria-hidden="true">
                        {extras[i] ? "✓" : "+"}
                      </span>
                      {name}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>
                  <span>04</span>Choose your destination
                </legend>
                <div className="row">
                  {venueNames.map((name) => (
                    <button
                      key={name}
                      className="pill"
                      aria-pressed={venue === name}
                      onClick={() => setVenue(name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
            <aside className="glass preview-panel">
              <div
                className="row micro"
                style={{ justifyContent: "space-between", padding: 22 }}
              >
                <span>LIVE CONCEPT PREVIEW</span>
                <span style={{ color: o.cyan }}>
                  <span className="dot" /> REACTIVE
                </span>
              </div>
              <div className="preview-grid gridbg">
                <Tilt>
                  <Pavilion
                    upper={extras[0]}
                    led={extras[1]}
                    scale={0.7 + (area / 1500) * 0.3}
                  />
                </Tilt>
                <span className="area-dimension">
                  {area} sqm footprint / {usableArea} sqm effective
                </span>
              </div>
              <div style={{ padding: 24 }}>
                <div
                  className="row"
                  style={{ justifyContent: "space-between", marginBottom: 22 }}
                >
                  <span style={{ fontSize: 12 }}>
                    {experiences[experience]}
                  </span>
                  <span className="pill">{venue}</span>
                </div>
                <div
                  className="telemetry"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {[
                    [`${weeks}–${weeks + 2} Weeks`, "Estimated fabrication"],
                    [`${crew} Specialists`, "Recommended crew"],
                    [`${visitors} Visitors`, "Estimated simultaneous capacity"],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <span className="muted">{label}</span>
                      <motion.strong
                        key={value}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {value}
                      </motion.strong>
                    </div>
                  ))}
                </div>
                <button
                  ref={trigger}
                  className="button primary beam"
                  style={{ width: "100%", marginTop: 24, fontSize: 12 }}
                  onClick={() => {
                    setSaved(false);
                    setError("");
                    setOpen(true);
                  }}
                >
                  {o.ctaLabel} ↗
                </button>
                <p className="note">
                  Planning estimates only. Generates a downloadable brief; final
                  engineering and commercial proposal follow agency review.
                </p>
              </div>
            </aside>
          </div>
        </div>
        <dialog
          ref={dialog}
          className="brief-dialog"
          aria-labelledby={id + "-title"}
          onCancel={close}
          onClose={() => {
            setOpen(false);
            trigger.current?.focus();
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              const r = e.currentTarget.getBoundingClientRect();
              if (
                e.clientX < r.left ||
                e.clientX > r.right ||
                e.clientY < r.top ||
                e.clientY > r.bottom
              )
                close();
            }
          }}
        >
          <div
            className="row"
            style={{ justifyContent: "space-between", marginBottom: 22 }}
          >
            <span className="micro" style={{ color: o.gold }}>
              YOUR NEXT LANDMARK
            </span>
            <button
              type="button"
              className="pill"
              onClick={close}
              aria-label="Close project brief"
            >
              ×
            </button>
          </div>
          {saved ? (
            <div role="status" style={{ padding: "28px 0" }}>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={spring}
                style={{ fontSize: 48, color: o.gold, marginBottom: 15 }}
              >
                ✦
              </motion.div>
              <h3 id={id + "-title"} style={{ fontSize: 28 }}>
                Your concept brief is ready.
              </h3>
              <p className="muted" style={{ fontSize: 14, marginTop: 16 }}>
                Your specifications and contact details have been exported to a
                JSON file. Share it with your agency to request the 3D concept
                render. No request has been sent.
              </p>
              <button
                className="button primary"
                style={{ marginTop: 24 }}
                onClick={close}
              >
                Back to the studio
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={saveBrief}>
              <h3 id={id + "-title"} style={{ fontSize: 28 }}>
                Make the vision concrete.
              </h3>
              <p
                className="muted"
                style={{ fontSize: 13, margin: "12px 0 24px" }}
              >
                {area} sqm · {venue} · {extras.filter(Boolean).length}{" "}
                enhancements. Add your details to prepare the brief.
              </p>
              <div style={{ display: "grid", gap: 16 }}>
                {(["name", "email", "company", "phone"] as const).map((key) => (
                  <label key={key} htmlFor={id + "-" + key}>
                    {
                      {
                        name: "Full name",
                        email: "Corporate email",
                        company: "Company",
                        phone: "Phone / WhatsApp",
                      }[key]
                    }
                    <input
                      id={id + "-" + key}
                      name={key}
                      autoComplete={
                        {
                          name: "name",
                          email: "email",
                          company: "organization",
                          phone: "tel",
                        }[key]
                      }
                      required
                      type={
                        key === "email"
                          ? "email"
                          : key === "phone"
                            ? "tel"
                            : "text"
                      }
                      maxLength={key === "phone" ? 24 : 160}
                      aria-invalid={Boolean(touched[key] && fieldErrors[key])}
                      aria-describedby={
                        touched[key] && fieldErrors[key]
                          ? id + "-" + key + "-error"
                          : undefined
                      }
                      className="field"
                      style={{ marginTop: 6 }}
                      value={contact[key]}
                      onChange={(e) =>
                        setContact({ ...contact, [key]: e.target.value })
                      }
                      onBlur={() =>
                        setTouched((previous) => ({ ...previous, [key]: true }))
                      }
                    />
                    {touched[key] && fieldErrors[key] && (
                      <span
                        id={id + "-" + key + "-error"}
                        style={{
                          display: "block",
                          marginTop: 5,
                          color: "#fda4af",
                          fontSize: 11,
                        }}
                      >
                        {fieldErrors[key]}
                      </span>
                    )}
                  </label>
                ))}
              </div>
              {error && (
                <p
                  role="alert"
                  style={{ fontSize: 12, color: "#fda4af", marginTop: 14 }}
                >
                  {error}
                </p>
              )}
              <p className="note">
                Your details stay in this browser until you download and share
                the brief.
              </p>
              <button
                className="button primary"
                type="submit"
                style={{ width: "100%", marginTop: 22 }}
              >
                Download my concept brief ↗
              </button>
            </form>
          )}
        </dialog>
      </section>
    </MotionConfig>
  );
}
