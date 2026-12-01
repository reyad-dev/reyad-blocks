// Global "Studio" state shared by every island on the page (and across tabs):
// brand tokens, motion feel, language/direction and the page-builder list.
// Persisted per viewer in localStorage; every read/write is guarded.

import { useSyncExternalStore } from "react";
import type { BrandToken, OptionValues } from "./types";

export type MotionFeel = "calm" | "lively" | "wild";
export type Lang = "en" | "ar";

export const MOTION_FEELS: { value: MotionFeel; label: string; title: string }[] = [
  { value: "calm", label: "Calm", title: "Slower, subtler motion" },
  { value: "lively", label: "Lively", title: "Motion as designed" },
  { value: "wild", label: "Wild", title: "Faster, stronger motion" },
];

export type Brand = { enabled: boolean } & Record<Exclude<BrandToken, "radius">, string> & { radius: number };

export interface PageItem {
  uid: string;
  /** Block id, "<category>/<slug>". */
  id: string;
  /** Values the viewer changed for this instance (applied on top of brand/motion/lang). */
  overrides: OptionValues;
}

export interface StudioState {
  brand: Brand;
  feel: MotionFeel;
  lang: Lang;
  page: PageItem[];
}

export const BRAND_PRESETS: { name: string; brand: Omit<Brand, "enabled"> }[] = [
  { name: "Midnight", brand: { background: "#070A1A", surface: "#10142B", text: "#F4F5FF", primary: "#6D5BFF", secondary: "#00D4C8", tertiary: "#FF4FA3", radius: 20 } },
  { name: "Ember", brand: { background: "#0E0907", surface: "#1A120E", text: "#FFF4EC", primary: "#FF6B3D", secondary: "#FFD23F", tertiary: "#FF3D7F", radius: 14 } },
  { name: "Mint", brand: { background: "#04120D", surface: "#0A1F17", text: "#E8FFF4", primary: "#2BFF88", secondary: "#00C2FF", tertiary: "#D4FF3A", radius: 24 } },
  // Dark presets only for now: several blocks hard-code white text (see PROJECT.md roadmap).
  { name: "Grape", brand: { background: "#0D0614", surface: "#1A0F26", text: "#F6EEFF", primary: "#B45CFF", secondary: "#FF7AD9", tertiary: "#5CE1FF", radius: 32 } },
];

const DEFAULT: StudioState = {
  brand: { enabled: false, ...BRAND_PRESETS[0].brand },
  feel: "lively",
  lang: "en",
  page: [],
};

const KEY = "bc:studio:v1";
const listeners = new Set<() => void>();

function load(): StudioState {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<StudioState>;
    return { ...DEFAULT, ...saved, brand: { ...DEFAULT.brand, ...saved.brand } };
  } catch {
    return DEFAULT;
  }
}

let state: StudioState = load();

export function setStudio(update: (s: StudioState) => StudioState) {
  state = update(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

export function resetStudioSettings() {
  setStudio((s) => ({ ...DEFAULT, page: s.page }));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    state = load();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useStudio(): StudioState {
  return useSyncExternalStore(subscribe, () => state, () => DEFAULT);
}

export function addToPage(id: string, overrides: OptionValues = {}) {
  const uid = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  setStudio((s) => ({ ...s, page: [...s.page, { uid, id, overrides }] }));
}
