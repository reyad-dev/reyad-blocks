import { useId, useState, type CSSProperties } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

// @options-start
const defaults = {
  headline: "The detail changes everything.",
  subheadline: "A material is only half the story. Find its light, and the whole space changes.",
  downloadLabel: "Save this specification",
  background: "#0B1118",
  accent: "#D6B98C",
  secondary: "#A9C6D9",
  text: "#F3F2EE",
  defaultMaterial: "Champagne metal",
  temperature: 3500,
  motionDuration: 0.6,
};
// @options-end

const materials = [
  { name: "Champagne metal", finish: "Satin anodised aluminium", color: "#B6A17E", highlight: "#F2E6CA", shadow: "#5D5448", roughness: "Satin", texture: "linear-gradient(125deg,#8f8068,#e5d4b2 38%,#a49376 62%,#d4c2a0)", note: "A warm metallic finish that catches the edge light. Ideal for a restrained, architectural presence." },
  { name: "Pearl ceramic", finish: "Fine textured porcelain", color: "#BBBAB3", highlight: "#F3F2EB", shadow: "#636D74", roughness: "Soft matte", texture: "radial-gradient(ellipse at 25% 30%,#f3f2eb,#bcbbb5 65%,#8f9496)", note: "A diffuse surface with a soft mineral character. Gentle light reveals the curvature without a hard reflection." },
  { name: "Graphite carbon", finish: "Woven composite surface", color: "#39434D", highlight: "#9AA9B5", shadow: "#101A23", roughness: "Textured", texture: "repeating-linear-gradient(135deg,#25313d 0 3px,#46535f 3px 5px,#1b2731 5px 8px)", note: "A dark, tactile finish that lets the lighting lead. Cool scenes emphasise the structure and surface rhythm." },
];

function LightStudy({ material, temperature, lights, secondary, duration }: { material: typeof materials[number]; temperature: number; lights: boolean; secondary: string; duration: number }) {
  const id = useId().replace(/:/g, "");
  const warm = Math.max(0, Math.min(1, (temperature - 2700) / 3800));
  const light = `rgb(${Math.round(255 - warm * 65)}, ${Math.round(191 + warm * 39)}, ${Math.round(124 + warm * 131)})`;
  return <svg viewBox="0 0 660 570" fill="none" aria-hidden="true" className="mll-svg">
    <defs>
      <linearGradient id={`${id}metal`} x1="150" y1="180" x2="490" y2="420" gradientUnits="userSpaceOnUse"><stop stopColor={material.shadow} /><stop offset=".28" stopColor={material.highlight} /><stop offset=".45" stopColor={material.color} /><stop offset=".7" stopColor={material.shadow} /><stop offset="1" stopColor={material.color} /></linearGradient>
      <linearGradient id={`${id}edge`}><stop stopColor={material.color} /><stop offset=".5" stopColor={material.highlight} /><stop offset="1" stopColor={material.shadow} /></linearGradient>
      <radialGradient id={`${id}pool`}><stop stopColor={light} stopOpacity=".3" /><stop offset="1" stopColor={light} stopOpacity="0" /></radialGradient>
      <linearGradient id={`${id}beam`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={light} stopOpacity=".13" /><stop offset="1" stopColor={light} stopOpacity="0" /></linearGradient>
      <pattern id={`${id}carbon`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v8M4 0v8" stroke="#D1DDE5" strokeOpacity=".12" strokeWidth="2" /></pattern>
      <filter id={`${id}glow`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" /></filter>
    </defs>
    <ellipse cx="330" cy="480" rx="265" ry="52" fill="#03070B" opacity=".6" />
    <motion.g animate={{ opacity: lights ? 1 : 0 }} transition={{ duration }}>
      <ellipse cx="330" cy="456" rx="310" ry="100" fill={`url(#${id}pool)`} />
      <path d="m210 105-140 400h520L450 105Z" fill={`url(#${id}beam)`} />
    </motion.g>
    <path d="M185 121V92m290 29V92" stroke="#64717E" strokeWidth="2" />
    <ellipse cx="330" cy="120" rx="149" ry="35" stroke="#38434C" strokeWidth="12" />
    <motion.ellipse cx="330" cy="124" rx="144" ry="31" stroke={light} strokeWidth="3" animate={{ opacity: lights ? 1 : .08 }} transition={{ duration }} />
    <motion.ellipse cx="330" cy="124" rx="144" ry="31" stroke={light} strokeWidth="7" filter={`url(#${id}glow)`} animate={{ opacity: lights ? .8 : 0 }} transition={{ duration }} />
    <motion.g key={material.name} initial={{ opacity: .4 }} animate={{ opacity: 1 }} transition={{ duration }}>
      <path d="M176 408V264c0-93 69-149 154-149s154 56 154 149v144h-63V266c0-59-41-91-91-91s-91 32-91 91v142Z" fill={`url(#${id}metal)`} stroke={material.highlight} strokeOpacity=".3" />
      <path d="M176 408v20h63v-20m182 0v20h63v-20" fill={material.shadow} />
      {material.name === "Graphite carbon" && <path d="M176 408V264c0-93 69-149 154-149s154 56 154 149v144h-63V266c0-59-41-91-91-91s-91 32-91 91v142Z" fill={`url(#${id}carbon)`} />}
      <path d="M239 408V266c0-59 41-91 91-91s91 32 91 91v142" stroke={`url(#${id}edge)`} strokeWidth="4" />
      <path d="m204 451 126-47 126 47-126 48Z" fill={material.color} stroke={material.highlight} strokeOpacity=".45" />
      <path d="M204 451v17l126 48 126-48v-17l-126 48Z" fill={material.shadow} />
    </motion.g>
    <motion.path d="M244 406V266c0-56 38-86 86-86s86 30 86 86v140" stroke={light} strokeWidth="2" animate={{ opacity: lights ? .9 : 0 }} transition={{ duration }} />
    <path d="M111 309h53m333 0h53M330 526v14" stroke={secondary} strokeOpacity=".35" />
    <circle cx="111" cy="309" r="3" fill={secondary} fillOpacity=".5" /><circle cx="550" cy="309" r="3" fill={secondary} fillOpacity=".5" />
  </svg>;
}

const css = `
.mll{container-type:inline-size;background:var(--mll-bg);color:var(--mll-text);overflow:hidden;font-family:inherit}.mll *{box-sizing:border-box}.mll button,.mll input{font:inherit}.mll :focus-visible{outline:2px solid var(--mll-accent);outline-offset:5px}.mll .mll-wrap{max-width:1400px;margin:auto;padding:38px 24px}.mll .mll-heading{display:grid;gap:18px;align-items:end}.mll h2{font-size:clamp(32px,4.7cqi,62px);line-height:1.1;letter-spacing:-.05em;font-weight:400;max-width:650px;margin:0}.mll .mll-sub{font-size:14px;line-height:1.7;opacity:.65;max-width:340px;margin:0}.mll .mll-grid{display:grid;margin-top:34px;border:1px solid #ffffff20;border-radius:8px;overflow:hidden}.mll .mll-view{position:relative;min-width:0;background:radial-gradient(ellipse at 50% 40%,#32405233,transparent 70%);border-bottom:1px solid #ffffff20}.mll .mll-svg{width:100%;display:block;max-height:570px}.mll .mll-view-label{position:absolute;top:22px;inset-inline-start:24px;font-size:11px;opacity:.5}.mll .mll-view-footer{position:absolute;bottom:16px;inset-inline:24px;display:flex;justify-content:space-between;gap:12px;font-size:10px;opacity:.55}.mll .mll-panel{padding:28px 22px;min-width:0}.mll .mll-field-title{display:block;font-size:12px;opacity:.6;margin-bottom:15px}.mll .mll-materials{display:flex;gap:10px}.mll .mll-swatch{border:1px solid #ffffff26;background:none;padding:5px;width:66px;height:66px;border-radius:50%;cursor:pointer;position:relative}.mll .mll-swatch[aria-pressed=true]{border-color:var(--mll-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--mll-accent) 12%,transparent)}.mll .mll-swatch span{display:block;width:100%;height:100%;border-radius:50%;box-shadow:inset 0 0 12px #0004}.mll .mll-material-info{min-height:108px;margin-top:22px}.mll h3{font-size:24px;font-weight:400;letter-spacing:-.03em;margin:0 0 9px}.mll .mll-material-info p{font-size:12px;line-height:1.75;opacity:.65;margin:0;max-width:340px}.mll .mll-divider{height:1px;background:#ffffff20;margin:25px 0}.mll .mll-light-head{display:flex;gap:12px;align-items:center;justify-content:space-between}.mll .mll-light-head label{font-size:12px;opacity:.6}.mll .mll-value{font-size:20px;letter-spacing:-.03em;font-variant-numeric:tabular-nums}.mll .mll-range{appearance:none;width:100%;height:4px;display:block;border-radius:8px;margin:25px 0 14px;background:linear-gradient(90deg,#FFC078,#F0ECE6,#ACDCFF);cursor:pointer;direction:ltr}.mll .mll-range::-webkit-slider-thumb{appearance:none;width:18px;height:18px;border-radius:50%;border:3px solid #15202A;background:#F3F2EE;box-shadow:0 0 0 1px #f3f2ee66}.mll .mll-range::-moz-range-thumb{width:13px;height:13px;border-radius:50%;border:3px solid #15202A;background:#F3F2EE}.mll .mll-range:disabled{opacity:.3;cursor:default}.mll .mll-range-labels{display:flex;justify-content:space-between;font-size:10px;opacity:.5;direction:ltr}.mll .mll-toggle-row{display:flex;gap:20px;align-items:center;justify-content:space-between;margin-top:25px;font-size:12px}.mll .mll-toggle{height:26px;width:46px;background:#ffffff18;border:1px solid #ffffff25;border-radius:20px;padding:3px;cursor:pointer;display:flex;align-items:center;direction:ltr}.mll .mll-toggle[aria-checked=true]{background:var(--mll-accent)}.mll .mll-toggle-dot{height:18px;width:18px;border-radius:50%;background:#F3F2EE;display:block;box-shadow:0 1px 3px #0003}.mll .mll-spec{display:flex;flex-wrap:wrap;gap:24px;margin:25px 0}.mll dt{font-size:10px;opacity:.5;margin-bottom:7px}.mll dd{font-size:12px;margin:0}.mll .mll-save{width:100%;min-height:46px;border:1px solid var(--mll-accent);background:var(--mll-accent);color:#111923;border-radius:5px;font-size:12px;padding:12px 15px;cursor:pointer}.mll .mll-status{font-size:11px;opacity:.7;margin:12px 0 0;line-height:1.6;min-height:18px}.mll .mll-note{font-size:10px;opacity:.45;margin:20px 0 0;line-height:1.6}
@container(min-width:800px){.mll .mll-wrap{padding:55px 48px}.mll .mll-heading{grid-template-columns:1.3fr 1fr;gap:48px}.mll .mll-sub{justify-self:end}.mll .mll-grid{grid-template-columns:1.4fr 1fr;margin-top:42px}.mll .mll-view{border-bottom:0;border-inline-end:1px solid #ffffff20;display:grid;align-items:center}.mll .mll-panel{padding:34px}.mll .mll-svg{min-height:470px}}
@media(prefers-reduced-motion:reduce){.mll *{animation:none!important;transition:none!important}}
`;

export default function MaterialLightLab(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  const [chosen, setChosen] = useState<{ baseline: string; value: string } | null>(null);
  const [manual, setManual] = useState<{ baseline: number; value: number } | null>(null);
  const [lights, setLights] = useState(true);
  const [status, setStatus] = useState("");
  const materialName = chosen?.baseline === o.defaultMaterial ? chosen.value : o.defaultMaterial;
  const material = materials.find(m => m.name === materialName) ?? materials[0];
  const temperature = Math.max(2700, Math.min(6500, manual?.baseline === o.temperature ? manual.value : o.temperature));
  const reduced = useReducedMotion();
  const id = useId();
  const duration = reduced ? 0 : o.motionDuration;
  const save = () => {
    const specification = { title: "Material & light concept specification", material: material.name, finish: material.finish, surface: material.roughness, temperatureKelvin: temperature, lightingEnabled: lights, palette: { background: o.background, accent: o.accent, secondary: o.secondary, text: o.text }, note: "Concept specification only. Appearance is illustrative; confirm physical samples and photometric specifications before production." };
    const url = URL.createObjectURL(new Blob([JSON.stringify(specification, null, 2)], { type: "application/json" }));
    const link = document.createElement("a"); link.href = url; link.download = "material-light-specification.json";
    document.body.appendChild(link); link.click(); link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Specification saved as material-light-specification.json");
  };
  return <MotionConfig reducedMotion="user"><section className="mll" style={{ "--mll-bg": o.background, "--mll-text": o.text, "--mll-accent": o.accent } as CSSProperties}>
    <style>{css}</style><div className="mll-wrap">
      <div className="mll-heading"><h2>{o.headline}</h2><p className="mll-sub">{o.subheadline}</p></div>
      <div className="mll-grid">
        <div className="mll-view"><span className="mll-view-label">Material & light study</span><LightStudy material={material} temperature={temperature} lights={lights} secondary={o.secondary} duration={duration} /><div className="mll-view-footer"><span>{material.finish}</span><span>{lights ? `${temperature} K` : "Lighting off"}</span></div></div>
        <div className="mll-panel">
          <span className="mll-field-title" id={`${id}-materials`}>Choose a surface</span>
          <div className="mll-materials" role="group" aria-labelledby={`${id}-materials`}>{materials.map(m => <button type="button" className="mll-swatch" key={m.name} title={m.name} aria-label={m.name} aria-pressed={material.name === m.name} onClick={() => { setChosen({ baseline: o.defaultMaterial, value: m.name }); setStatus(""); }}><span style={{ background: m.texture }} /></button>)}</div>
          <div className="mll-material-info" aria-live="polite" aria-atomic="true"><h3>{material.name}</h3><p>{material.note}</p></div>
          <div className="mll-divider" />
          <div className="mll-light-head"><label htmlFor={`${id}-temperature`}>Light temperature</label><output className="mll-value" htmlFor={`${id}-temperature`}>{temperature}<small> K</small></output></div>
          <input className="mll-range" id={`${id}-temperature`} type="range" min="2700" max="6500" step="100" value={temperature} aria-valuetext={`${temperature} kelvin`} disabled={!lights} onChange={e => { setManual({ baseline: o.temperature, value: Number(e.target.value) }); setStatus(""); }} />
          <div className="mll-range-labels"><span>Warm / 2700 K</span><span>Cool / 6500 K</span></div>
          <div className="mll-toggle-row"><span id={`${id}-light-label`}>Architectural lighting</span><button type="button" className="mll-toggle" role="switch" aria-checked={lights} aria-labelledby={`${id}-light-label`} onClick={() => { setLights(!lights); setStatus(""); }}><motion.span className="mll-toggle-dot" animate={{ x: lights ? 19 : 0 }} transition={{ duration: duration * .35 }} /></button></div>
          <dl className="mll-spec"><div><dt>Surface character</dt><dd>{material.roughness}</dd></div><div><dt>Lighting scene</dt><dd>{!lights ? "Ambient only" : temperature < 3500 ? "Warm hospitality" : temperature < 5000 ? "Balanced gallery" : "Cool exhibition"}</dd></div></dl>
          <button type="button" className="mll-save" onClick={save}>{o.downloadLabel}</button><p className="mll-status" role="status">{status}</p>
        </div>
      </div>
      <p className="mll-note">Illustrative material preview. Confirm finishes with physical samples. Saves a local specification file.</p>
    </div>
  </section></MotionConfig>;
}
