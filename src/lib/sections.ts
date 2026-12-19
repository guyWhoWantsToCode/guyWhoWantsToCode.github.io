/** Page sections, named after the parts of a Unix manual page. */
export const SECTIONS = [
  { id: "name", label: "NAME" },
  { id: "description", label: "DESCRIPTION" },
  { id: "files", label: "FILES" },
  { id: "dependencies", label: "DEPENDENCIES" },
  { id: "history", label: "HISTORY" },
  { id: "see-also", label: "SEE ALSO" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export function sectionElements(): HTMLElement[] {
  return SECTIONS.map((s) => document.getElementById(s.id)).filter(
    (el): el is HTMLElement => el !== null,
  );
}
