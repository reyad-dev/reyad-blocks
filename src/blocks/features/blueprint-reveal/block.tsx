import { useId, useState, type CSSProperties } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  headline: "Every line. Brought to life.",
  subheadline: "Slide between the architectural drawing and its material expression. The same geometry, seen two ways.",
  drawingLabel: "Architectural drawing",
  finishLabel: "Material vision",
  sliderLabel: "Reveal the material vision",
  background: "#10151D",
  accent: "#D6B98C",
  secondary: "#88B9D8",
  text: "#F3F2EE",
  initialReveal: 52,
  showAnnotations: true,
  motionDuration: 0.5,
};
// @options-end

function PavilionDrawing({ finished }: { finished: boolean }) {
  const id = useId().replace(/:/g, "");
  const ink = finished ? "#84919F" : "var(--bpr-blue)";
  const panel = finished ? `url(#${id}panel)` : "#0D2032";
  return <svg viewBox="0 0 1000 560" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id={`${id}panel`} x1="240" y1="100" x2="740" y2="400" gradientUnits="userSpaceOnUse"><stop stopColor="#E4E0D6" /><stop offset=".3" stopColor="#6F777D" /><stop offset=".65" stopColor="#C4C4BA" /><stop offset="1" stopColor="#4D5761" /></linearGradient>
      <linearGradient id={`${id}glass`}><stop stopColor="#60828A" stopOpacity=".55" /><stop offset=".6" stopColor="#1A2B38" /><stop offset="1" stopColor="#9EACAC" stopOpacity=".4" /></linearGradient>
      <radialGradient id={`${id}light`}><stop stopColor="var(--bpr-accent)" stopOpacity=".32" /><stop offset="1" stopColor="var(--bpr-accent)" stopOpacity="0" /></radialGradient>
      <pattern id={`${id}grid`} width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" stroke={finished ? "#ffffff" : "var(--bpr-blue)"} strokeOpacity={finished ? ".025" : ".08"} /></pattern>
    </defs>
    <path fill={finished ? "#111A23" : "#0A1827"} d="M0 0h1000v560H0z" /><path fill={`url(#${id}grid)`} d="M0 0h1000v560H0z" />
    {finished && <ellipse cx="510" cy="270" rx="450" ry="270" fill={`url(#${id}light)`} />}
    <g stroke={ink} strokeWidth={finished ? 1 : 1.2} strokeLinejoin="round">
      <path d="m90 402 403-172 417 172-417 150Z" fill={finished ? "#222E39" : "#10243A"} />
      <path d="m204 392 289-122 299 122-299 112Z" fill={finished ? "#38434C" : "#11263B"} />
      <path d="M204 392v12l289 112 299-112v-12L493 504Z" fill={finished ? "#18232C" : "#0B1D2D"} />
      <path d="M253 372V193l240-100 249 100v179l-28-12V213L493 124 281 213v147Z" fill={panel} />
      <path d="m253 193 240 100 249-100" />
      <path d="M493 293v121" />
      <path d="m326 342 167-68 173 68V229l-173-69-167 69Z" fill={finished ? `url(#${id}glass)` : "#10283C"} />
      <path d="m326 229 167 69 173-69m-173 69v112m-97-154v112m195-112v112" strokeOpacity={finished ? ".45" : ".9"} />
      <path d="m253 193 240-100 249 100-249 100Z" fill={panel} />
      <path d="m295 193 198-81 207 81-207 81Z" fill={finished ? "#131E29" : "#0C2032"} />
      <path d="m295 193 198 81 207-81" stroke={finished ? "var(--bpr-accent)" : ink} strokeWidth={finished ? 3 : 1} />
      {[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`m${355 + i * 40} ${149 + i * 16}v18`} strokeOpacity=".5" />)}
      <path d="m385 407 108-42 114 42-114 45Z" fill={finished ? "#A89A80" : "#153049"} /><path d="M385 407v26l108 44 114-44v-26l-114 45Z" fill={finished ? "#625C52" : "#0E2337"} />
      <path d="m286 413 40-16 43 16-43 17Z" fill={finished ? "#557365" : "#14334A"} /><path d="M286 413v-40l40-16 43 16v40m-43-56v40" fill={finished ? "#30483D" : "#113047"} />
      <path d="m652 413 40-16 43 16-43 17Z" fill={finished ? "#557365" : "#14334A"} /><path d="M652 413v-40l40-16 43 16v40m-43-56v40" fill={finished ? "#30483D" : "#113047"} />
    </g>
    {finished ? <g fill="var(--bpr-accent)"><text x="493" y="256" textAnchor="middle" fontSize="13" letterSpacing="6">ATELIER</text><path d="m204 392 289 112 299-112" stroke="var(--bpr-accent)" strokeWidth="2" /><circle cx="303" cy="199" r="2" /><circle cx="684" cy="199" r="2" /></g> : <g stroke="var(--bpr-blue)" opacity=".55" strokeWidth="1"><path d="M253 193V70m489 123V70M253 81h489m-489-7v14m489-14v14M204 415v78m289 34v24m-289-68 289 58" strokeDasharray="4 4" /><text x="493" y="67" fill="var(--bpr-blue)" stroke="none" textAnchor="middle" fontSize="10" letterSpacing="2">12 000 mm</text><text x="325" y="527" fill="var(--bpr-blue)" stroke="none" fontSize="10" transform="rotate(22 325 527)">8 000 mm</text><path d="M170 160h55m-27-27v55m580 245h55m-27-27v55" /><circle cx="198" cy="160" r="16" /><circle cx="806" cy="433" r="16" /></g>}
  </svg>;
}

const points = [
  { x: 49, y: 26, title: "Floating canopy", detail: "A continuous light channel follows the inner edge of the suspended frame. The material view keeps the drawing’s exact silhouette." },
  { x: 60, y: 53, title: "Layered transparency", detail: "Glazed partitions retain open sightlines while separating hospitality and exhibition areas." },
  { x: 49, y: 77, title: "Central gathering point", detail: "A warm metallic counter creates a clear destination within the open pavilion footprint." },
];

const css = `
.bpr{container-type:inline-size;color:var(--bpr-text);background:var(--bpr-bg);overflow:hidden;font-family:inherit}.bpr *{box-sizing:border-box}.bpr button,.bpr input{font:inherit}.bpr :focus-visible{outline:2px solid var(--bpr-accent);outline-offset:5px}.bpr .bpr-wrap{max-width:1400px;margin:auto;padding:38px 24px}.bpr .bpr-head{display:grid;gap:18px;align-items:end}.bpr h2{margin:0;font-size:clamp(32px,4.5cqi,58px);font-weight:400;letter-spacing:-.05em;line-height:1.12}.bpr .bpr-sub{font-size:14px;line-height:1.7;opacity:.65;max-width:360px;margin:0}.bpr .bpr-viewport{position:relative;margin-top:32px;border:1px solid #ffffff22;border-radius:4px;overflow:hidden;direction:ltr;aspect-ratio:1000/560;min-height:260px;background:#0A1827}.bpr .bpr-layer{position:absolute;inset:0;pointer-events:none}.bpr .bpr-layer svg{height:100%;width:100%;object-fit:contain}.bpr .bpr-badge{position:absolute;top:16px;background:#0B1623d9;border:1px solid #ffffff20;padding:7px 11px;font-size:10px;border-radius:4px;pointer-events:none;max-width:43%;line-height:1.4;color:#F3F2EE}.bpr .bpr-badge-left{left:16px}.bpr .bpr-badge-right{right:16px}.bpr .bpr-line{position:absolute;inset-block:0;width:1px;background:var(--bpr-accent);pointer-events:none;box-shadow:0 0 24px #d6b98c44}.bpr .bpr-handle{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);height:46px;width:46px;display:grid;place-items:center;border-radius:50%;background:#E9E2D5;color:#17202B;border:5px solid #10151d80;box-shadow:0 4px 30px #0005;font-size:20px}.bpr .bpr-slider{position:absolute;inset:0;margin:0;width:100%;height:100%;opacity:0;cursor:ew-resize;z-index:2;touch-action:pan-y}.bpr .bpr-viewport:focus-within{outline:2px solid var(--bpr-accent);outline-offset:4px}.bpr .bpr-point{position:absolute;width:28px;height:28px;display:grid;place-items:center;border-radius:50%;border:1px solid var(--bpr-accent);color:var(--bpr-accent);background:#10151de6;transform:translate(-50%,-50%);z-index:3;cursor:pointer;font-size:16px}.bpr .bpr-point[aria-pressed=true]{background:var(--bpr-accent);color:#10151D}.bpr .bpr-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-top:20px}.bpr .bpr-position{font-size:12px;opacity:.65}.bpr .bpr-actions{display:flex;gap:8px;flex-wrap:wrap}.bpr .bpr-actions button{min-height:40px;background:transparent;border:1px solid #ffffff28;color:inherit;padding:9px 14px;border-radius:25px;font-size:11px;cursor:pointer}.bpr .bpr-actions button[aria-pressed=true]{border-color:var(--bpr-accent);color:var(--bpr-accent)}.bpr .bpr-explanation{margin-top:24px;border-inline-start:2px solid var(--bpr-accent);padding-inline-start:18px;max-width:650px}.bpr h3{font-size:16px;font-weight:500;margin:0 0 8px}.bpr .bpr-explanation p{margin:0;font-size:13px;line-height:1.7;opacity:.65}.bpr .bpr-note{font-size:10px;opacity:.45;margin:24px 0 0}
.bpr .bpr-art-frame{position:absolute;inset-inline:0;top:50%;aspect-ratio:1000/560;transform:translateY(-50%);pointer-events:none}.bpr .bpr-art-frame>svg{display:block;width:100%;height:100%}.bpr .bpr-art-frame .bpr-point{pointer-events:auto}.bpr .bpr-viewport>.bpr-art-frame:last-child{z-index:3}
@container(min-width:760px){.bpr .bpr-wrap{padding:55px 48px}.bpr .bpr-head{grid-template-columns:1.3fr 1fr;gap:48px}.bpr .bpr-sub{justify-self:end}.bpr .bpr-viewport{margin-top:42px}}
@container(max-width:450px){.bpr .bpr-art-frame{inset-inline:-30%}}
@container(max-width:450px){.bpr .bpr-badge{font-size:8px;top:10px;padding:6px}.bpr .bpr-badge-left{left:10px}.bpr .bpr-badge-right{right:10px}.bpr .bpr-handle{height:38px;width:38px}.bpr .bpr-point{height:24px;width:24px}.bpr .bpr-actions button{padding:9px 11px;font-size:10px}}
@media(prefers-reduced-motion:reduce){.bpr *{transition:none!important;animation:none!important}}
`;

export default function BlueprintReveal(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  // A prop-based baseline preserves playground updates until the user drags.
  const [manual, setManual] = useState<{ baseline: number; value: number } | null>(null);
  const reveal = Math.max(0, Math.min(100, manual?.baseline === o.initialReveal ? manual.value : o.initialReveal));
  const [annotations, setAnnotations] = useState(true);
  const [active, setActive] = useState<number | null>(null);
  const id = useId();
  const reduced = useReducedMotion();
  const showPoints = o.showAnnotations && annotations;
  return <MotionConfig reducedMotion="user"><section className="bpr" style={{ "--bpr-bg": o.background, "--bpr-text": o.text, "--bpr-accent": o.accent, "--bpr-blue": o.secondary } as CSSProperties}>
    <style>{css}</style><div className="bpr-wrap">
      <div className="bpr-head"><h2>{o.headline}</h2><p className="bpr-sub">{o.subheadline}</p></div>
      <div className="bpr-viewport">
        <div className="bpr-art-frame"><PavilionDrawing finished={false} /></div>
        <div className="bpr-layer" style={{ clipPath: `inset(0 0 0 ${reveal}%)` }}><div className="bpr-art-frame"><PavilionDrawing finished /></div></div>
        <div className="bpr-badge bpr-badge-left">{o.drawingLabel}</div><div className="bpr-badge bpr-badge-right">{o.finishLabel}</div>
        <div className="bpr-line" style={{ left: `${reveal}%` }} aria-hidden="true"><span className="bpr-handle">↔</span></div>
        <input className="bpr-slider" type="range" min="0" max="100" step="1" value={reveal} onChange={e => setManual({ baseline: o.initialReveal, value: Number(e.target.value) })} aria-label={o.sliderLabel} aria-valuetext={`${100 - reveal}% ${o.finishLabel}`} aria-describedby={`${id}-help`} />
        <div className="bpr-art-frame">{showPoints && points.map((point, i) => <button type="button" className="bpr-point" key={point.title} style={{ left: `${point.x}%`, top: `${point.y}%` }} aria-label={point.title} aria-pressed={active === i} aria-controls={`${id}-detail`} onClick={() => setActive(active === i ? null : i)}>+</button>)}</div>
      </div>
      <div className="bpr-toolbar"><span className="bpr-position" id={`${id}-help`}>Drag to compare · Arrow keys for precision</span><div className="bpr-actions">{o.showAnnotations && <button type="button" aria-pressed={showPoints} onClick={() => { setAnnotations(!annotations); setActive(null); }}>Design notes</button>}<button type="button" onClick={() => { setManual(null); setActive(null); }}>Reset view</button></div></div>
      <div id={`${id}-detail`} aria-live="polite">{active !== null && showPoints && <motion.div className="bpr-explanation" key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : o.motionDuration }}><h3>{points[active].title}</h3><p>{points[active].detail}</p></motion.div>}</div>
      <p className="bpr-note">Illustrative design study. Dimensions are conceptual; material view is an architectural illustration.</p>
    </div>
  </section></MotionConfig>;
}
