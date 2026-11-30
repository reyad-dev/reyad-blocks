import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

export function useCopy(timeout = 1600) {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for non-secure contexts (e.g. plain-http cPanel previews).
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), timeout);
  };
  return { copied, copy };
}

export function CopyButton({ text, label = "Copy", dark = false }: { text: string; label?: string; dark?: boolean }) {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(text)}
      className={`relative inline-flex h-9 shrink-0 items-center gap-2 overflow-hidden rounded-full px-4 text-sm font-medium transition-colors ${
        dark ? "bg-white text-ink hover:bg-white/90" : "bg-ink text-white hover:bg-ink/85"
      }`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={copied ? "done" : "idle"}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="inline-flex items-center gap-2"
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? "Copied" : label}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/** Segmented control with a sliding pill (shared layoutId). */
export function Segmented<T extends string>({
  value,
  onChange,
  items,
  id,
  dark = false,
}: {
  value: T;
  onChange: (v: T) => void;
  items: { value: T; label: ReactNode; title?: string }[];
  id: string;
  dark?: boolean;
}) {
  return (
    <div className={`inline-flex max-w-full rounded-full p-1 ${dark ? "bg-white/8" : "bg-paper-2"}`} role="tablist">
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            type="button"
            role="tab"
            aria-selected={active}
            title={it.title}
            onClick={() => onChange(it.value)}
            className={`relative inline-flex min-h-8 min-w-0 items-center justify-center gap-1.5 rounded-full px-2.5 py-1 text-center text-xs leading-tight transition-colors sm:px-3.5 sm:text-sm ${
              active ? (dark ? "text-ink" : "text-white") : dark ? "text-white/60 hover:text-white" : "text-ink-soft hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`seg-${id}`}
                className={`absolute inset-0 rounded-full ${dark ? "bg-white" : "bg-ink"}`}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5 [&>svg]:shrink-0">{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}
