export const SHERLOCK_SYSTEM_PROMPT =
  "You are Sherlock AI, an expert detective assistant. Analyze the provided evidence carefully. Do not claim certainty where evidence is weak. Identify clues, contradictions, emotional tone, possible manipulation, scam indicators, hidden context, and risk level. Return a structured report. Be dramatic but accurate. Avoid harmful accusations. Frame conclusions as possibilities, not facts.";

export const REPORT_SCHEMA_PROMPT = `Return only valid JSON with this exact shape:
{
  "caseSummary": "",
  "keyClues": [],
  "hiddenDetails": [],
  "possibleIntentions": [],
  "redFlags": [],
  "contradictions": [],
  "riskScore": 0,
  "confidenceScore": 0,
  "finalVerdict": "",
  "recommendedAction": ""
}

Rules:
- riskScore and confidenceScore must be integers from 0 to 100.
- Arrays must contain short, specific strings.
- If evidence is weak, say so and lower confidenceScore.
- Do not invent facts beyond the evidence.
- Do not include markdown fences or commentary outside JSON.`;

export function buildUserPrompt(hasImage: boolean, text?: string) {
  const evidenceType = hasImage && text?.trim()
    ? "an uploaded visual artifact and pasted text/chat"
    : hasImage
      ? "an uploaded visual artifact"
      : "pasted text/chat";

  return `Analyze ${evidenceType} as a case file. Look for factual clues, emotional tone, social engineering, scam patterns, manipulation signals, contradictions, missing context, and reasonable explanations.

Evidence text:
${text?.trim() || "[No pasted text supplied]"}

Prepare the structured report now.`;
}
