// classificationService.ts
// ─────────────────────────────────────────────────────────────────────────────
// Bridges Gemini's raw detection output with the local wasteTaxonomy rules.
//
// Architecture:
//   Gemini API (/api/analyze)
//     └─► GeminiAnalysisResult  (full structured analysis)
//           │
//           ├─► Used directly by AIWasteScanner (primary path)
//           │
//           └─► toDetectionResult() → GeminiDetectionResult
//                 └─► classifyWaste() → FinalWasteClassification
//                       (taxonomy-enriched, useful for local overrides)
// ─────────────────────────────────────────────────────────────────────────────

import { normalizeWasteType } from './normalizeWaste';

export interface GeminiDetectionResult {
  /** Raw object name returned by Gemini, e.g. "plastic bottle" */
  detectedObject: string;
  /** Short environmental description from Gemini (optional) */
  aiDescription?: string;
}

export interface FinalWasteClassification {
  /** Taxonomy key, e.g. "plastic_bottle", "battery", "unknown" */
  type: string;
  /** Human-readable category, e.g. "PET Plastic" */
  category: string;
  /** 0–100 recyclability score from taxonomy */
  recyclable: number;
  /** Danger level string, e.g. "Low", "High" */
  hazard: string;
  /** Recommended disposal method */
  disposal: string;
  /** CO₂ reduction impact label */
  co2Reduction: string;
  /** Tailwind color token used for UI theming, e.g. "green", "red" */
  color: string;
  /** Optional description forwarded from Gemini */
  aiDescription?: string;
}

/**
 * Classify a Gemini detection result using the local wasteTaxonomy rules.
 *
 * This provides a fast, offline-capable fallback classification layer on top
 * of the primary Gemini structured output. Useful for:
 *  - Enriching taxonomy color/disposal data not returned by the AI
 *  - A/B comparison between AI and rule-based classification
 *  - Extending classification without additional API calls
 *
 * @example
 *   const detection = toDetectionResult(geminiResult);
 *   const classification = classifyWaste(detection);
 */
export function classifyWaste(
  geminiResult: GeminiDetectionResult,
): FinalWasteClassification {
  const normalized = normalizeWasteType(geminiResult.detectedObject);

  return {
    type: normalized.type,
    category: normalized.category,
    recyclable: normalized.recyclable,
    hazard: normalized.hazard,
    disposal: normalized.disposal,
    co2Reduction: normalized.co2Reduction,
    color: normalized.color,
    aiDescription: geminiResult.aiDescription ?? '',
  };
}

/**
 * Convenience helper — classifies a plain object-name string directly,
 * without needing to construct a GeminiDetectionResult first.
 *
 * @example
 *   const cls = classifyByName('aluminum can');
 *   // → { type: 'aluminum_can', category: 'Metal Waste', recyclable: 97, ... }
 */
export function classifyByName(objectName: string): FinalWasteClassification {
  return classifyWaste({ detectedObject: objectName });
}
