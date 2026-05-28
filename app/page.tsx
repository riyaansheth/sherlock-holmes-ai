"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  Camera,
  FileText,
  Sparkles,
  type LucideIcon
} from "lucide-react";
import { CaseReport } from "@/components/CaseReport";
import { Header } from "@/components/Header";
import { LoadingDetective } from "@/components/LoadingDetective";
import { EvidenceImage, UploadBox } from "@/components/UploadBox";
import { TextInputBox } from "@/components/TextInputBox";
import { Button } from "@/components/ui/button";
import { DetectiveReport } from "@/lib/types";

function isReport(value: unknown): value is DetectiveReport {
  if (!value || typeof value !== "object") {
    return false;
  }

  const report = value as Record<string, unknown>;
  return (
    typeof report.caseSummary === "string" &&
    Array.isArray(report.keyClues) &&
    Array.isArray(report.hiddenDetails) &&
    Array.isArray(report.possibleIntentions) &&
    Array.isArray(report.redFlags) &&
    Array.isArray(report.contradictions) &&
    typeof report.riskScore === "number" &&
    typeof report.confidenceScore === "number" &&
    typeof report.finalVerdict === "string" &&
    typeof report.recommendedAction === "string"
  );
}

function clampScore(score: number) {
  return Math.max(0, Math.min(100, Math.round(score)));
}

function normalizeReport(report: DetectiveReport): DetectiveReport {
  return {
    ...report,
    keyClues: report.keyClues.map(String),
    hiddenDetails: report.hiddenDetails.map(String),
    possibleIntentions: report.possibleIntentions.map(String),
    redFlags: report.redFlags.map(String),
    contradictions: report.contradictions.map(String),
    riskScore: clampScore(report.riskScore),
    confidenceScore: clampScore(report.confidenceScore)
  };
}

export default function Home() {
  const [image, setImage] = useState<EvidenceImage | null>(null);
  const [text, setText] = useState("");
  const [report, setReport] = useState<DetectiveReport | null>(null);
  const [streamText, setStreamText] = useState("");
  const [error, setError] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const hasEvidence = useMemo(() => Boolean(image || text.trim()), [image, text]);
  const dossierCards: Array<[string, string, LucideIcon]> = [
    ["Screenshot", "Unusual timing, cropped context, payment prompts", Camera],
    ["Transcript", "Tone shifts, pressure language, missing answers", FileText],
    ["Risk", "Scam indicators and manipulation signals", AlertTriangle],
    ["Verdict", "A careful conclusion framed as possibilities", Sparkles]
  ];

  async function analyzeCase() {
    if (!hasEvidence || isAnalyzing) {
      return;
    }

    setError("");
    setReport(null);
    setStreamText("");
    setIsAnalyzing(true);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text,
          image
        })
      });

      if (!response.ok || !response.body) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error || "Sherlock AI could not open the case file.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let raw = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        const chunk = decoder.decode(value, { stream: true });
        raw += chunk;
        setStreamText(raw);
      }

      raw += decoder.decode();
      const parsed = JSON.parse(raw) as unknown;
      if (!isReport(parsed)) {
        throw new Error("The detective report came back in an unexpected format.");
      }

      setReport(normalizeReport(parsed));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unknown analysis failure.");
    } finally {
      setIsAnalyzing(false);
    }
  }

  function resetCase() {
    setImage(null);
    setText("");
    setReport(null);
    setStreamText("");
    setError("");
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,158,11,0.08),transparent_30rem)]" />
      <div className="pointer-events-none absolute left-0 top-28 h-px w-[42vw] rotate-[16deg] bg-red-700/35 shadow-ember" />
      <div className="pointer-events-none absolute right-0 top-64 h-px w-[38vw] rotate-[-18deg] bg-red-700/35 shadow-ember" />

      <Header />

      <section className="container relative z-10 pb-14 pt-6 sm:pb-20 sm:pt-12">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-red-900/45 bg-red-950/25 px-3 py-2 font-mono text-xs uppercase tracking-[0.22em] text-red-100">
              <Sparkles className="h-4 w-4" />
              Cinematic AI Detective
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] text-stone-50 sm:text-6xl lg:text-7xl">
              Sherlock AI
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300">
              Upload a suspicious screenshot, drop in an image, or paste a conversation.
              Sherlock AI turns the evidence into a structured detective report with clues,
              contradictions, risk scoring, and a final verdict.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#case-desk"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-red-600 px-5 text-sm font-medium text-white shadow-ember transition hover:bg-red-700"
              >
                Open Case Desk
                <ArrowRight className="h-4 w-4" />
              </a>
              <div className="inline-flex h-11 items-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 text-sm text-stone-300">
                <BrainCircuit className="h-4 w-4 text-amber-100" />
                Vision + text analysis
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="glass relative min-h-[430px] overflow-hidden rounded-lg p-5 shadow-noir"
          >
            <div className="absolute left-12 top-20 h-3 w-3 rounded-full bg-red-400 shadow-ember" />
            <div className="absolute right-16 top-28 h-3 w-3 rounded-full bg-amber-200 shadow-ember" />
            <div className="absolute bottom-20 left-24 h-3 w-3 rounded-full bg-red-300 shadow-ember" />
            <div className="red-string left-12 top-[86px] w-72 rotate-[8deg]" />
            <div className="red-string right-16 top-[118px] w-80 rotate-[132deg]" />
            <div className="red-string bottom-[86px] left-24 w-72 rotate-[-27deg]" />

            <div className="relative grid h-full grid-cols-2 gap-4">
              {dossierCards.map(([title, copy, Icon], index) => (
                <motion.div
                  key={String(title)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22 + index * 0.08 }}
                  className="rounded-md border border-white/10 bg-black/35 p-4"
                >
                  <Icon className="h-5 w-5 text-red-100" />
                  <h3 className="mt-4 font-mono text-sm uppercase tracking-[0.16em] text-stone-100">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-400">{copy}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="case-desk" className="container relative z-10 pb-20">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-red-200/75">
              Case Desk
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-stone-100">
              Submit the evidence
            </h2>
          </div>
          <Button
            type="button"
            onClick={() => void analyzeCase()}
            disabled={!hasEvidence || isAnalyzing}
            className="w-full sm:w-auto"
          >
            <BrainCircuit className="h-4 w-4" />
            {isAnalyzing ? "Analyzing..." : "Analyze Case"}
          </Button>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <UploadBox image={image} onImageChange={setImage} disabled={isAnalyzing} />
          <TextInputBox value={text} onChange={setText} disabled={isAnalyzing} />
        </div>

        {error ? (
          <div className="mt-5 rounded-md border border-red-500/30 bg-red-950/35 p-4 text-sm text-red-100">
            {error}
          </div>
        ) : null}

        <div className="mt-6">
          {isAnalyzing ? <LoadingDetective streamText={streamText} /> : null}
          {report ? <CaseReport report={report} onReset={resetCase} /> : null}
        </div>
      </section>
    </main>
  );
}
