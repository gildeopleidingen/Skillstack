export const languages = [
  { slug: "cpp", name: "C++" },
 ] as const;

export type Language = (typeof languages)[number];
