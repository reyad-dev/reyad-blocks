import { useId, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  headline: "Spaces with a presence.",
  subheadline: "Three directions. One obsession with the extraordinary. Step inside our concept collection.",
  exploreLabel: "Explore the concept",
  closeLabel: "Close the details",
  background: "#080C12",
  accent: "#D6B98C",
  secondary: "#A9C6D9",
  text: "#F3F2EE",
  motionDuration: 0.7,
};
// @options-end

const projects = [
  { name: "The Meridian", type: "Flagship pavilion", location: "Dubai", area: "480 m²", form: "Circular", color: "#D6B98C", description: "A suspended halo frames a central gathering space. Open sightlines connect every approach; a quiet lounge sits within the architectural shell.", features: ["Suspended light canopy", "Open hospitality lounge", "Integrated media wall"] },
  { name: "Prism House", type: "Brand experience", location: "Riyadh", area: "320 m²", form: "Angular", color: "#A9C6D9", description: "Folded planes create a sequence of discovery. A generous entrance opens onto a luminous product gallery with a private conversation space beyond.", features: ["Faceted architectural fins", "Immersive product gallery", "Private meeting suite"] },
  { name: "Nocturne", type: "Immersive launch", location: "Abu Dhabi", area: "650 m²", form: "Layered", color: "#B6A3CB", description: "Concentric portals turn an arrival into a reveal. Light traces the architecture while a deep central stage anchors the entire experience.", features: ["Layered arrival portals", "Central performance stage", "Programmable light scenes"] },
];

function Architecture({ scene, accent, secondary }: { scene: number; accent: string; secondary: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 1000 590" fill="none" aria-hidden="true" className="spr-art">
      <defs>
        <linearGradient id={`${id}metal`} x1="130" y1="100" x2="800" y2="420" gradientUnits="userSpaceOnUse"><stop stopColor="#EEF1F2" /><stop offset=".28" stopColor="#535D69" /><stop offset=".5" stopColor="#C4C9CD" /><stop offset=".8" stopColor="#303945" /><stop offset="1" stopColor="#929CA8" /></linearGradient>
        <linearGradient id={`${id}floor`} x1="500" y1="270" x2="500" y2="580" gradientUnits="userSpaceOnUse"><stop stopColor="#333C48" /><stop offset="1" stopColor="#0C131C" /></linearGradient>
        <radialGradient id={`${id}ambient`}><stop stopColor={accent} stopOpacity=".24" /><stop offset="1" stopColor={accent} stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}screen`}><stop stopColor={secondary} stopOpacity=".08" /><stop offset=".5" stopColor={secondary} stopOpacity=".6" /><stop offset="1" stopColor={accent} stopOpacity=".2" /></linearGradient>
        <filter id={`${id}blur`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="13" /></filter>
      </defs>
      <ellipse cx="530" cy="330" rx="450" ry="250" fill={`url(#${id}ambient)`} />
      <path d="M38 438 500 252 966 438 500 606Z" fill={`url(#${id}floor)`} stroke="#F0F4FF" strokeOpacity=".12" />
      {[0, 1, 2, 3, 4, 5].map(i => <g key={i} stroke="#DCE4ED" strokeOpacity=".06"><path d={`M${100 + i * 65} ${463 + i * 24}  ${568 + i * 65} ${278 + i * 24}`} /><path d={`M${100 + i * 65} ${413 - i * 24} ${568 + i * 65} ${598 - i * 24}`} /></g>)}
      <ellipse cx="505" cy="448" rx="320" ry="76" fill="#000" opacity=".5" />
      {scene === 0 && <g>
        <ellipse cx="502" cy="421" rx="292" ry="102" fill="#242E39" stroke="#8C959D" strokeOpacity=".5" />
        <ellipse cx="502" cy="411" rx="292" ry="102" fill="#171F2A" stroke={accent} strokeOpacity=".6" />
        <path d="M218 195v210m568-210v210M347 158v196m310-196v196" stroke={`url(#${id}metal)`} strokeWidth="10" />
        <path d="M212 176c0-62 130-112 290-112s290 50 290 112v27c0 62-130 112-290 112s-290-50-290-112Z" fill={`url(#${id}metal)`} />
        <ellipse cx="502" cy="176" rx="290" ry="112" fill="#151E28" stroke="#C2C9CE" />
        <ellipse cx="502" cy="176" rx="247" ry="83" fill="#090F17" stroke={accent} strokeWidth="3" />
        <path d="M255 193c45 51 135 73 247 73s202-22 247-73" stroke={accent} strokeWidth="5" filter={`url(#${id}blur)`} />
        <path d="M338 282q164-40 328 0v101q-164-35-328 0Z" fill={`url(#${id}screen)`} stroke={secondary} strokeOpacity=".3" />
        <text x="502" y="338" textAnchor="middle" fill="#F5F2E9" fontSize="23" letterSpacing="7">MERIDIAN</text>
        <path d="m405 416 97-35 97 35-97 35Z" fill="#545B60" stroke={accent} strokeOpacity=".6" /><path d="m405 416v25l97 35 97-35v-25l-97 35Z" fill="#2E363D" />
      </g>}
      {scene === 1 && <g>
        <path d="m228 399 274-104 274 104-274 113Z" fill="#26323F" stroke={secondary} />
        {[0, 1, 2, 3].map(i => <g key={i} transform={`translate(${i * 91} ${-i * 14})`}><path d="m244 400-42-211 74-49 24 279Z" fill={`url(#${id}metal)`} stroke="#C2CED9" strokeOpacity=".5" /><path d="m202 189 165 44-67 186-24-279Z" fill="#141F2C" stroke={secondary} strokeOpacity=".4" /><path d="m202 189 165 44" stroke={secondary} strokeWidth="3" /></g>)}
        <path d="m618 180 126 62v156l-126-54Z" fill={`url(#${id}screen)`} stroke={secondary} />
        <text x="675" y="290" textAnchor="middle" fill="#E3EFF9" fontSize="15" transform="rotate(24 675 290)">PRISM HOUSE</text>
        <path d="m393 425 108-41 100 41-100 42Z" fill="#A3ABB3" /><path d="m393 425v32l108 42 100-42v-32l-100 42Z" fill="#465565" />
      </g>}
      {scene === 2 && <g>
        <path d="m220 435 285-118 285 118-285 112Z" fill="#252535" stroke={accent} strokeOpacity=".4" />
        {[0, 1, 2, 3].map(i => <g key={i} transform={`translate(${i * 49} ${-i * 18})`}><path d="M257 436V190q0-76 105-76h210q105 0 105 76v246" stroke={`url(#${id}metal)`} strokeWidth="28" /><path d="M257 436V190q0-76 105-76h210q105 0 105 76v246" stroke={i % 2 ? secondary : accent} strokeWidth="2" /></g>)}
        <ellipse cx="510" cy="424" rx="142" ry="55" fill="#1A1D2D" stroke={accent} strokeWidth="2" />
        <path d="M422 320q88-55 176 0v86H422Z" fill={`url(#${id}screen)`} /><text x="510" y="366" textAnchor="middle" fill="#EEE6F9" fontSize="15" letterSpacing="5">NOCTURNE</text>
      </g>}
      {[{ x: 320, y: 438 }, { x: 695, y: 440 }, { x: 729, y: 467 }].map((p, i) => <g key={i} opacity=".55"><ellipse cx={p.x} cy={p.y + 4} rx="12" ry="4" fill="#000" /><circle cx={p.x} cy={p.y - 35} r="5" fill="#C9C9C5" /><path d={`M${p.x} ${p.y - 27}v18m-5 13 5-13 5 13m-12-20 7-7 7 7`} stroke="#C9C9C5" strokeWidth="3" strokeLinecap="round" /></g>)}
    </svg>
  );
}

const css = `
.spr{container-type:inline-size;background:var(--spr-bg);color:var(--spr-text);isolation:isolate;overflow:hidden;font-family:inherit}.spr *{box-sizing:border-box}.spr button{font:inherit;color:inherit;cursor:pointer}.spr :focus-visible{outline:2px solid var(--spr-accent);outline-offset:5px}.spr .spr-inner{padding:38px 24px;max-width:1400px;margin:auto}.spr .spr-top{display:flex;justify-content:space-between;gap:24px;align-items:end}.spr h2{font-size:clamp(32px,4.8cqi,64px);line-height:1.08;letter-spacing:-.055em;font-weight:400;margin:0;max-width:680px}.spr .spr-intro{font-size:14px;line-height:1.7;max-width:300px;opacity:.64;margin:0}.spr .spr-stage{position:relative;margin-top:32px;min-height:350px;background:radial-gradient(ellipse at 50% 70%,#25313e55,transparent 65%);border-top:1px solid #ffffff1f;border-bottom:1px solid #ffffff1f}.spr .spr-art{width:100%;height:100%;display:block;max-height:570px}.spr .spr-scene{height:100%}.spr .spr-caption{position:absolute;top:22px;left:0;display:flex;gap:10px;align-items:center;font-size:11px;color:var(--spr-accent)}.spr .spr-caption:before{content:'';width:6px;height:6px;background:currentColor;border-radius:50%}.spr .spr-frame{position:absolute;right:0;top:22px;font-size:11px;opacity:.5}.spr .spr-bottom{display:grid;grid-template-columns:1fr;gap:28px;margin-top:26px}.spr .spr-info h3{margin:6px 0 0;font-size:30px;font-weight:400;letter-spacing:-.04em}.spr .spr-info span{font-size:12px;opacity:.6}.spr .spr-controls{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.spr .spr-arrow{width:44px;height:44px;border:1px solid #ffffff30;background:transparent;border-radius:50%;font-size:22px}.spr .spr-arrow:hover{background:#ffffff0d}.spr .spr-explore{min-height:44px;padding:10px 18px;border:1px solid #ffffff30;background:transparent;border-radius:30px;font-size:12px;display:flex;gap:18px;align-items:center}.spr .spr-explore:hover{border-color:var(--spr-accent)}.spr .spr-nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:30px}.spr .spr-choice{background:none;border:0;border-top:2px solid #ffffff20;padding:14px 0;text-align:start;display:flex;flex-direction:column;gap:5px;opacity:.5;transition:opacity .25s,border-color .25s}.spr .spr-choice[aria-pressed=true]{border-color:var(--spr-accent);opacity:1}.spr .spr-choice strong{font-size:13px;font-weight:500}.spr .spr-choice small{font-size:10px}.spr .spr-detail{overflow:hidden}.spr .spr-detail-inner{border-top:1px solid #ffffff20;padding-top:26px;margin-top:26px;display:grid;gap:24px}.spr .spr-detail p{font-size:14px;line-height:1.8;max-width:540px;opacity:.7;margin:0}.spr dl{display:flex;gap:34px;flex-wrap:wrap;margin:0}.spr dt{font-size:11px;opacity:.5;margin-bottom:7px}.spr dd{margin:0;font-size:16px}.spr .spr-features{display:flex;flex-wrap:wrap;gap:8px;grid-column:1/-1}.spr .spr-features span{border:1px solid #ffffff20;padding:8px 12px;border-radius:20px;font-size:11px}.spr .spr-note{font-size:10px;opacity:.45;margin:22px 0 0}.spr:dir(rtl) .spr-caption{right:0;left:auto}.spr:dir(rtl) .spr-frame{left:0;right:auto}
@container(min-width:720px){.spr .spr-inner{padding:55px 48px}.spr .spr-top{gap:48px}.spr .spr-bottom{grid-template-columns:1fr auto;align-items:center}.spr .spr-detail-inner{grid-template-columns:1.2fr 1fr}.spr .spr-stage{min-height:420px}}
@container(max-width:560px){.spr .spr-top{align-items:start;flex-direction:column;gap:18px}.spr .spr-stage{min-height:290px;display:grid;align-items:center}.spr .spr-art{min-height:280px}.spr .spr-intro{max-width:100%}.spr .spr-choice strong{font-size:12px}.spr .spr-choice small{font-size:9px}.spr .spr-nav{gap:10px}.spr .spr-controls{gap:8px}.spr .spr-explore{padding:10px 14px}.spr .spr-frame{font-size:9px}}
@media(prefers-reduced-motion:reduce){.spr *{transition:none!important;animation:none!important}}
`;

export default function SpatialProjectReel(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [active, setActive] = useState(0);
  const [details, setDetails] = useState(false);
  const reduced = useReducedMotion();
  const detailId = useId();
  const project = projects[active];
  const select = (index: number) => { setActive((index + projects.length) % projects.length); };
  const duration = reduced ? 0 : o.motionDuration;
  return (
    <MotionConfig reducedMotion="user">
      <section className="spr" style={{ "--spr-bg": o.background, "--spr-text": o.text, "--spr-accent": o.accent } as CSSProperties}>
        <style>{css}</style>
        <div className="spr-inner">
          <div className="spr-top"><h2>{o.headline}</h2><p className="spr-intro">{o.subheadline}</p></div>
          <div className="spr-stage">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div className="spr-scene" key={active} initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: reduced ? 1 : 1.03 }} transition={{ duration: duration * .55, ease: [.22, 1, .36, 1] }}>
                <Architecture scene={active} accent={o.accent} secondary={o.secondary} />
              </motion.div>
            </AnimatePresence>
            <span className="spr-caption">Concept collection</span><span className="spr-frame">Architectural study / {project.form}</span>
          </div>
          <div className="spr-bottom">
            <div className="spr-info" aria-live="polite" aria-atomic="true"><span>{project.type} · {project.location}</span><h3>{project.name}</h3></div>
            <div className="spr-controls"><button className="spr-arrow" type="button" onClick={() => select(active - 1)} aria-label="Previous concept">‹</button><button className="spr-arrow" type="button" onClick={() => select(active + 1)} aria-label="Next concept">›</button><button className="spr-explore" type="button" onClick={() => setDetails(!details)} aria-expanded={details} aria-controls={detailId}>{details ? o.closeLabel : o.exploreLabel}<span aria-hidden="true">{details ? "−" : "+"}</span></button></div>
          </div>
          <div className="spr-nav" role="group" aria-label="Choose a project concept">{projects.map((p, i) => <button type="button" className="spr-choice" key={p.name} aria-pressed={active === i} onClick={() => select(i)}><strong>{p.name}</strong><small>{p.type}</small></button>)}</div>
          <div id={detailId} className="spr-detail" hidden={!details}>
            {details && <motion.div className="spr-detail-inner" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: duration * .5 }}><p>{project.description}</p><dl><div><dt>Concept footprint</dt><dd>{project.area}</dd></div><div><dt>Spatial language</dt><dd>{project.form}</dd></div></dl><div className="spr-features">{project.features.map(f => <span key={f}>{f}</span>)}</div></motion.div>}
          </div>
          <p className="spr-note">Original concept studies. Illustrative architecture, locations and footprints.</p>
        </div>
      </section>
    </MotionConfig>
  );
}
