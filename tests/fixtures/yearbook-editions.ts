import { yearbookEditions, type YearbookEdition } from "../../src/data/club-life-yearbook";

export const previewCounts = [1, 2, 3, 6, 14] as const;

export function yearbookPreview(count: number): readonly YearbookEdition[] {
  const current = yearbookEditions[0];
  const styles = ["plum", "cranberry", "rosewood"] as const;
  return [
    current,
    ...Array.from({ length: count - 1 }, (_, index): YearbookEdition => {
      const academicYearStart = 2027 + index;
      return {
        ...current,
        id: `preview-yearbook-${index + 2}`,
        slug: `preview-yearbook-${index + 2}`,
        featured: false,
        academicYearStart,
        year: `${academicYearStart}–${academicYearStart + 1}`,
        volume: String(index + 2).padStart(2, "0"),
        subtitle: "Development sample",
        coverStyle: styles[(index + 1) % styles.length],
      };
    }),
  ];
}
