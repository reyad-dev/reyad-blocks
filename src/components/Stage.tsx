import { Component, useEffect, useRef, useState, type ComponentType, type MouseEvent, type ReactNode } from "react";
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
  /**
   * Gallery mode: load the block only when it nears the viewport, and unmount it again once it is
   * far away (keeping its height), so dozens of animated blocks never run at the same time.
   */
  lazy?: boolean;
}

/** Distance from the viewport at which a lazy block mounts / unmounts. */
const MOUNT_MARGIN = "500px 0px";
const UNMOUNT_MARGIN = "1000px 0px";

export default function Stage({ componentPath, values, width = "100%", replayKey = 0, lang = "en", lazy = false }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(!lazy);
  const [Block, setBlock] = useState<ComponentType<Record<string, unknown>> | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const [reserved, setReserved] = useState<number | undefined>(undefined);

  // Lazy mount / unmount driven by two observers with different margins (hysteresis, no flicker).
  useEffect(() => {
    if (!lazy || !frame.current || typeof IntersectionObserver === "undefined") return setNear(true);
    const el = frame.current;
    const mount = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: MOUNT_MARGIN });
    const unmount = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) return;
        // Keep the measured height so the page does not jump when the block is released.
        setReserved(el.offsetHeight || undefined);
        setNear(false);
      },
      { rootMargin: UNMOUNT_MARGIN },
    );
    mount.observe(el);
    unmount.observe(el);
    return () => {
      mount.disconnect();
      unmount.disconnect();
    };
  }, [lazy]);

  useEffect(() => {
    if (!near || Block) return;
    const load = componentLoaders[componentPath];
    if (!load) return setFailed(`No component at ${componentPath}`);
    let alive = true;
    load()
      .then((m) => alive && setBlock(() => m.default))
      .catch((e: unknown) => alive && setFailed(String(e)));
    return () => {
      alive = false;
    };
  }, [componentPath, near, Block]);

  // A block's own links ("#pricing", "#") are demo links: never let them move or re-hash the host page.
  const keepLinksInside = (e: MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest?.("a[href]");
    if (a && a.getAttribute("href")!.startsWith("#")) e.preventDefault();
  };

  return (
    <div
      ref={frame}
      dir={lang === "ar" ? "rtl" : "ltr"}
      lang={lang}
      onClickCapture={keepLinksInside}
      // `contain: layout paint` + `isolation` make the frame a sealed box: fixed/sticky layers, z-index
      // stacks and overflow inside a block resolve against the preview, never against the site header.
      className="relative isolate mx-auto overflow-hidden transition-[width] duration-500 ease-[cubic-bezier(.22,1,.36,1)] [contain:layout_paint]"
      style={{ width, maxWidth: "100%", fontFamily: lang === "ar" ? '"IBM Plex Sans Arabic", var(--font-sans)' : undefined, minHeight: near ? undefined : reserved }}
    >
      {failed ? (
        <StageError message={failed} />
      ) : Block && near ? (
        <Boundary key={replayKey}>
          <Block {...values} />
        </Boundary>
      ) : (
        <div className="grid min-h-[420px] place-items-center bg-plate" style={{ minHeight: reserved }}>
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
