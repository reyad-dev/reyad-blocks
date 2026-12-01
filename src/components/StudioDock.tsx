import { MotionConfig, motion } from "framer-motion";
import { LayoutTemplate, Palette } from "lucide-react";
import { MOTION_FEELS, setStudio, useStudio } from "@/lib/studio";

export default function StudioDock({ builderHref }: { builderHref: string }) {
  const { brand, feel, lang, page } = useStudio();
  const divider = <span className="h-5 w-px shrink-0 bg-white/15" aria-hidden="true" />;

  return (
    <MotionConfig reducedMotion="user">
      <div role="group" aria-label="Studio dock" data-studio-dock
        className="fixed bottom-[max(0.875rem,calc(env(safe-area-inset-bottom)+0.5rem))] left-1/2 z-30 flex max-w-[calc(100%-0.75rem)] -translate-x-1/2 items-center overflow-x-auto rounded-full bg-ink/95 px-1 py-1.5 text-sm text-white shadow-[0_20px_50px_-15px_#161b2e99] backdrop-blur-xl [scrollbar-width:none] min-[375px]:gap-1 min-[375px]:px-1.5 sm:gap-2">
        <button type="button" data-open-studio aria-label="Studio brand settings" aria-haspopup="dialog" aria-controls="studio-settings"
          className="flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full px-2 hover:bg-white/10 focus-visible:outline-offset-[-3px] sm:px-3">
          <Palette size={17} aria-hidden="true" />
          <span className="hidden sm:inline">Brand</span>
          <span className={`hidden -space-x-1 min-[400px]:flex ${brand.enabled ? "" : "opacity-40"}`} aria-hidden="true">
            {[brand.primary, brand.secondary, brand.tertiary].map((color, i) => (
              <span key={i} className="size-3 rounded-full ring-2 ring-ink" style={{ backgroundColor: color }} />
            ))}
          </span>
        </button>
        {divider}
        <div className="flex shrink-0 items-center" role="group" aria-label="Motion feel">
          {MOTION_FEELS.map((option) => (
            <button key={option.value} type="button" aria-pressed={feel === option.value} title={option.title}
              onClick={() => setStudio((s) => ({ ...s, feel: option.value }))}
              className={`relative h-11 min-w-10 rounded-full px-2 text-xs transition-colors focus-visible:outline-offset-[-3px] sm:px-3 sm:text-sm ${feel === option.value ? "text-ink" : "text-white/70 hover:text-white"}`}>
              {feel === option.value && (
                <motion.span aria-hidden="true" layoutId="dock-motion-feel" className="absolute inset-x-0 inset-y-1 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }} />
              )}
              <span className="relative">{option.label}</span>
            </button>
          ))}
        </div>
        {divider}
        <button type="button" onClick={() => setStudio((s) => ({ ...s, lang: s.lang === "ar" ? "en" : "ar" }))}
          aria-label={lang === "ar" ? "Switch previews to English" : "Switch previews to Arabic"}
          className="h-11 min-w-11 shrink-0 rounded-full px-2 hover:bg-white/10 focus-visible:outline-offset-[-3px] sm:px-3">
          <span lang={lang}>{lang === "ar" ? "عربي" : "EN"}</span>
        </button>
        {divider}
        <a href={builderHref} aria-label={`Page builder, ${page.length} saved blocks`}
          className="flex h-11 shrink-0 items-center gap-1.5 rounded-full px-2 hover:bg-white/10 focus-visible:outline-offset-[-3px] sm:gap-2 sm:px-3">
          <LayoutTemplate size={17} aria-hidden="true" />
          <span className="hidden sm:inline">Page</span>
          <span className="grid min-w-5 place-items-center rounded-full bg-cobalt px-1.5 text-xs font-semibold">{page.length}</span>
        </a>
      </div>
    </MotionConfig>
  );
}
