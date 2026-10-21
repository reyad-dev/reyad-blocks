// Effective base values for a block = defaults → language → brand tokens → motion feel.
// Preview, prompt and code are all produced from these values, so they never drift.

import type { BlockMeta, OptionValues } from "./types";
import { defaultsOf } from "./types";
import type { MotionFeel, StudioState } from "./studio";

const FEEL: Record<MotionFeel, { duration: number; intensity: number }> = {
  calm: { duration: 1.6, intensity: 0.5 },
  lively: { duration: 1, intensity: 1 },
  wild: { duration: 0.6, intensity: 1.7 },
};

export function baseValues(meta: BlockMeta, studio: Pick<StudioState, "brand" | "feel" | "lang">): OptionValues {
  const v = defaultsOf(meta);
  if (studio.lang === "ar" && meta.i18n?.ar) Object.assign(v, meta.i18n.ar);

  for (const [key, def] of Object.entries(meta.options)) {
    if (studio.brand.enabled && def.token) {
      const t = studio.brand[def.token];
      if (def.type === "range" && typeof t === "number") v[key] = Math.min(def.max, Math.max(def.min, t));
      else if (def.type === "color" && typeof t === "string") v[key] = t;
    }
    if (def.type === "range" && def.motionRole && studio.feel !== "lively") {
      const step = def.step ?? 1;
      const raw = def.default * FEEL[studio.feel][def.motionRole];
      const snapped = Math.round(raw / step) * step;
      v[key] = Number(Math.min(def.max, Math.max(def.min, snapped)).toFixed(3));
    }
  }
  return v;
}

/** Keys whose value differs from `base` — what a viewer actually changed. */
export function diff(values: OptionValues, base: OptionValues): OptionValues {
  return Object.fromEntries(Object.entries(values).filter(([k, v]) => base[k] !== v));
}
