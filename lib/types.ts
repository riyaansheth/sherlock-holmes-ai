export type DetectiveReport = {
  caseSummary: string;
  keyClues: string[];
  hiddenDetails: string[];
  possibleIntentions: string[];
  redFlags: string[];
  contradictions: string[];
  riskScore: number;
  confidenceScore: number;
  finalVerdict: string;
  recommendedAction: string;
};

export const emptyReport: DetectiveReport = {
  caseSummary: "",
  keyClues: [],
  hiddenDetails: [],
  possibleIntentions: [],
  redFlags: [],
  contradictions: [],
  riskScore: 0,
  confidenceScore: 0,
  finalVerdict: "",
  recommendedAction: ""
};
