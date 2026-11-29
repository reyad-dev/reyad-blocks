export const galleryGroups = [
  { id: "sections", title: "Sections", intro: "Full-width page sections. Drop one in and you have a finished part of a page.", kind: "section" },
  { id: "components", title: "Components", intro: "Smaller pieces you can place anywhere: buttons, text effects, cards.", kind: "component" },
] as const;

const categoryLabels: Record<string, string> = {
  hero: "Hero sections", logos: "Logo clouds", features: "Features", stats: "Stats", pricing: "Pricing",
  testimonials: "Testimonials", faq: "FAQ", cta: "Call to action", footer: "Footers", buttons: "Buttons",
  text: "Text effects", cards: "Cards", cursor: "Cursors", inputs: "Inputs", forms: "Form controls", navigation: "Navbars",
};

export const categoryLabel = (id: string) => categoryLabels[id] ?? id.charAt(0).toUpperCase() + id.slice(1);
