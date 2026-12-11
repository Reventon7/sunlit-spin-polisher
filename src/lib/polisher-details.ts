export const POLISHER_VARIANTS = ["Fine", "Medium"] as const;
export type PolisherVariant = (typeof POLISHER_VARIANTS)[number];

export const POLISHER_DETAILS = {
  Medium: {
    step: 1,
    title: "Diamond pre-polishing spiral",
    hero: "Smooths surface irregularities and prepares composite for final polishing.",
    benefits: [
      "Removes scratches from initial finishing",
      "Smooths surface irregularities and reduces roughness",
      "Prepares composite for final polishing",
    ],
  },
  Fine: {
    step: 2,
    title: "Diamond high-gloss polishing spiral",
    hero: "Brings composite veneers to a high-gloss finish, including at contact areas.",
    benefits: [
      "Creates a high-gloss finish on composite",
      "Reduces microscopic surface roughness",
      "Helps reduce staining and plaque build-up",
    ],
  },
} satisfies Record<PolisherVariant, { step: number; title: string; hero: string; benefits: string[] }>;

export const POLISHER_APPLICATIONS = [
  { image: "composite-veneers", title: "Composite veneers" },
  { image: "contact-areas", title: "Interproximal and contact areas" },
  { image: "class-iii-iv", title: "Class III and IV restorations" },
  { image: "anterior-posterior", title: "Anterior and posterior composites" },
  { image: "final-finishing", title: "Final finishing after contouring" },
  { image: "refreshing-composites", title: "Refreshing existing composites" },
] as const;
