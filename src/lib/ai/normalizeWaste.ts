import { wasteTaxonomy, type WasteKey, type TaxonomyEntry } from './wasteTaxonomy';

export interface NormalizedWaste extends TaxonomyEntry {
  type: WasteKey;
  confidence: number;
  matchType: 'exact' | 'partial' | 'fallback';
  co2Reduction: string; // alias for co2Label — backward compat
}

const PLASTIC_KEYS = new Set<WasteKey>([
  'plastic_bottle',
  'plastic_bag',
  'styrofoam',
  'coffee_cup',
]);

function getPlasticRecyclabilityProfile(type: WasteKey, detectedText: string, baseline: number): number {
  if (!PLASTIC_KEYS.has(type)) return baseline;

  if (/(dirty|greasy|oily|food residue|contaminated|crushed|mixed plastic|multi-layer|multilayer)/.test(detectedText)) {
    return Math.min(18, baseline);
  }

  if (type === 'plastic_bottle') {
    if (/(pet bottle|clear bottle|mineral water|water bottle)/.test(detectedText)) return 38;
    if (/(soda|juice|beverage|drink bottle)/.test(detectedText)) return 34;
    if (/(hdpe|detergent|shampoo|opaque bottle)/.test(detectedText)) return 31;
    if (/(container|takeaway|food container)/.test(detectedText)) return 26;
    return 36;
  }

  if (type === 'plastic_bag') {
    if (/(cling wrap|plastic film|poly bag|bread bag)/.test(detectedText)) return 20;
    return 24;
  }

  if (type === 'styrofoam') {
    if (/(food|takeaway|container|cup)/.test(detectedText)) return 12;
    return 18;
  }

  if (type === 'coffee_cup') return 15;

  return Math.min(40, baseline);
}

export function normalizeWasteType(aiText: string): NormalizedWaste {
  const lower = aiText.toLowerCase().trim();

  for (const [key, entry] of Object.entries(wasteTaxonomy) as [WasteKey, TaxonomyEntry][]) {
    if (key === 'unknown') continue;

    const exactMatch = entry.keywords.some(k => lower === k);
    const partialMatch = !exactMatch && entry.keywords.some(k => lower.includes(k));

    if (exactMatch || partialMatch) {
      const recyclable = getPlasticRecyclabilityProfile(key, lower, entry.recyclable);

      return {
        type: key,
        confidence: exactMatch ? 96 : 84,
        matchType: exactMatch ? 'exact' : 'partial',
        ...entry,
        recyclable,
        co2Reduction: entry.co2Label,
      };
    }
  }

  const fallback = wasteTaxonomy.unknown;
  return {
    type: 'unknown',
    confidence: 58,
    matchType: 'fallback',
    ...fallback,
    co2Reduction: fallback.co2Label,
  };
}
