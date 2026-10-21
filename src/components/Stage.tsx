import { Component, useEffect, useState, type ComponentType, type ReactNode } from "react";
import { componentLoaders } from "@/lib/components";
import type { OptionValues } from "@/lib/types";

interface Props {
  componentPath: string;
  values: OptionValues;
  /** CSS width of the frame — blocks use container queries, so they respond to it. */
  width?: string;
  /** Changing this remounts the block, replaying its entrance animations. */
  replayKey?: number;
  /** "ar" renders the block right-to-left with an Arabic typeface. */
  lang?: "en" | "ar";
}

export default function Stage({ componentPath, values, width = "100%", replayKey = 0, lang = "en" }: Props) {
  const [Block, setBlock] = useState<ComponentType<Record<string, unknown>> | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  useEffect(() => {
    const load = componentLoaders[componentPath];
    if (!load) return setFailed(`No component at ${componentPath}`);
    load()
      .then((m) => setBlock(() => m.default))
      .catch((e: unknown) => setFailed(String(e)));
  }, [componentPath]);

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      lang={lang}
      className="mx-auto overflow-hidden transition-[width] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
      style={{ width, maxWidth: "100%", fontFamily: lang === "ar" ? '"IBM Plex Sans Arabic", var(--font-sans)' : undefined }}
    >
      {failed ? (
        <StageError message={failed} />
      ) : Block ? (
        <Boundary key={replayKey}>
          <Block {...values} />
        </Boundary>
      ) : (
        <div className="grid min-h-[420px] place-items-center bg-plate">
          <span className="size-6 animate-spin rounded-full border-2 border-white/20 border-t-white/80" />
        </div>
      )}
    </div>
  );
}

function StageError({ message }: { message: string }) {
  return (
    <div className="grid min-h-[320px] place-items-center bg-plate p-8 text-center text-sm text-red-300">
      <div>
        <p className="font-medium">This block failed to render.</p>
        <p className="mt-2 font-mono text-xs text-red-300/70">{message}</p>
      </div>
    </div>
  );
}

class Boundary extends Component<{ children: ReactNode }, { error: string | null }> {
  state = { error: null as string | null };
  static getDerivedStateFromError(e: unknown) {
    return { error: String(e) };
  }
  render() {
    return this.state.error ? <StageError message={this.state.error} /> : this.props.children;
  }
}
