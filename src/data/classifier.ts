import type { ClassificationResult, Language, LegalDomain } from "@/lib/types";
import { DOMAINS } from "./legalDomains";

/** Twi cue words used to detect Twi input (simplified detection). */
const TWI_MARKERS = [
  "mepɛ", "mefiri", "mehyia", "medaase", "aboa", "mmara", "adwuma", "adwumayɛ",
  "efie", "akyiri", "asɛm", "akoma", "bɔne", "yare", "sɛ", "wɔ", "ɛsɛ", "kwan",
  "wo", "me", "yɛn", "ɔba", "krataa", "dan", "sukuukɔ", "sukufoɔ", "ɔbranimfoɔ",
  "bɔ", "toto", "sida", "ntɛm", "nti", "esi", "brɛ", "akwankyerɛ",
];

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function countMatches(haystack: string, keyword: string): number {
  // word-boundary match; allows internal spaces (e.g. "48 hours")
  const re = new RegExp(`(?<=^|[^a-z0-9])${escapeRegex(keyword)}(?=$|[^a-z0-9])`, "gi");
  return (haystack.match(re) || []).length;
}

/**
 * Classify a free-text legal situation into one of the six Ghanaian legal
 * domains. Returns the best match, a confidence estimate and any runner-ups.
 */
export function classify(rawText: string): ClassificationResult {
  const text = rawText.toLowerCase();
  const matched: { domain: LegalDomain; score: number; hits: string[] }[] = [];

  for (const domain of DOMAINS) {
    let score = 0;
    const hits: string[] = [];
    for (const kw of domain.keywords) {
      const n = countMatches(text, kw);
      if (n > 0) {
        score += n;
        hits.push(kw);
      }
    }
    if (score > 0) matched.push({ domain, score, hits });
  }

  matched.sort((a, b) => b.score - a.score);

  // Language detection
  const lower = " " + text + " ";
  let twiHits = 0;
  for (const m of TWI_MARKERS) {
    if (lower.includes(m)) twiHits++;
  }
  const language: Language = twiHits >= 1 ? "twi" : "english";

  if (matched.length === 0) {
    return {
      primary: null,
      confidence: 0,
      matchedKeywords: [],
      runnersUp: [],
      language,
      rawText,
    };
  }

  const top = matched[0];
  const second = matched[1];
  const total = matched.reduce((s, m) => s + m.score, 0);
  const share = top.score / total;

  let confidence: number;
  if (top.score <= 1) {
    confidence = Math.round(54 + share * 16); // 54–70
  } else {
    confidence = Math.round(60 + share * 38); // 60–98
  }
  // Tighten when a strong runner-up exists
  if (second && second.score / top.score > 0.7) {
    confidence = Math.min(confidence, 68);
  }
  confidence = Math.max(35, Math.min(97, confidence));

  return {
    primary: top.domain,
    confidence,
    matchedKeywords: top.hits,
    runnersUp: matched.slice(1, 3).map((m) => ({ domain: m.domain, score: m.score })),
    language,
    rawText,
  };
}

export function getAllExamples(): string[] {
  return DOMAINS.flatMap((d) => d.examples);
}
