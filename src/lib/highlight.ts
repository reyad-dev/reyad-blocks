// Lazy Shiki highlighter — loaded only when a code/prompt panel opens.
import type { HighlighterCore } from "shiki";

let highlighter: Promise<HighlighterCore> | null = null;
const loaded = new Set<string>();

export async function highlight(code: string, lang: string): Promise<string> {
  const { createHighlighter } = await import("shiki");
  highlighter ??= createHighlighter({ themes: ["vitesse-dark"], langs: [] });
  const h = await highlighter;
  if (!loaded.has(lang)) {
    try {
      await h.loadLanguage(lang as Parameters<HighlighterCore["loadLanguage"]>[0]);
    } catch {
      lang = "text";
    }
    loaded.add(lang);
  }
  return h.codeToHtml(code, { lang, theme: "vitesse-dark" });
}
