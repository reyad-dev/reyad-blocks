import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { highlight } from "@/lib/highlight";
import { CopyButton } from "./ui";

interface Props {
  code: string;
  lang: string;
  filename: string;
  copyLabel?: string;
}

export default function CodeView({ code, lang, filename, copyLabel = "Copy" }: Props) {
  const [html, setHtml] = useState<string | null>(null);

  // Debounced so dragging a slider doesn't re-highlight on every frame.
  useEffect(() => {
    let alive = true;
    const t = setTimeout(() => {
      highlight(code, lang).then((h) => alive && setHtml(h));
    }, 120);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [code, lang]);

  const download = () => {
    const url = URL.createObjectURL(new Blob([code], { type: "text/plain" }));
    Object.assign(document.createElement("a"), { href: url, download: filename }).click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl bg-plate text-white">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
        <span className="truncate font-mono text-xs text-white/50">{filename}</span>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={download}
            className="inline-flex size-9 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
            title={`Download ${filename}`}
            aria-label={`Download ${filename}`}
          >
            <Download size={16} />
          </button>
          <CopyButton text={code} label={copyLabel} dark />
        </div>
      </div>
      <div className={`code-view max-h-[min(560px,60dvh)] overflow-auto overscroll-contain ${lang === "markdown" ? "code-wrap" : ""}`}>
        {html ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre className="whitespace-pre text-white/70">{code}</pre>
        )}
      </div>
    </div>
  );
}
