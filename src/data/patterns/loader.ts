import { getPatternMetaBySlug } from "@/data/catalog-meta";
import type { DsaPattern } from "@/types/dsa";

export async function loadPatternBySlug(slug: string): Promise<DsaPattern | null> {
  const meta = getPatternMetaBySlug(slug);
  if (!meta) return null;

  switch (meta.batch) {
    case 1: {
      const { PATTERNS_BATCH_1 } = await import("@/data/patterns/batch1");
      return PATTERNS_BATCH_1.find((p) => p.slug === slug) ?? null;
    }
    case 2: {
      const { PATTERNS_BATCH_2 } = await import("@/data/patterns/batch2");
      return PATTERNS_BATCH_2.find((p) => p.slug === slug) ?? null;
    }
    case 3: {
      const { PATTERNS_BATCH_3 } = await import("@/data/patterns/batch3");
      return PATTERNS_BATCH_3.find((p) => p.slug === slug) ?? null;
    }
    case 4: {
      const { PATTERNS_BATCH_4 } = await import("@/data/patterns/batch4");
      return PATTERNS_BATCH_4.find((p) => p.slug === slug) ?? null;
    }
    case 5: {
      const { PATTERNS_BATCH_5 } = await import("@/data/patterns/batch5");
      return PATTERNS_BATCH_5.find((p) => p.slug === slug) ?? null;
    }
    default:
      return null;
  }
}
