"use client";

import { motion } from "framer-motion";
import { Clipboard, Download, RotateCcw, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DetectiveReport } from "@/lib/types";
import { exportReportAsPdf } from "@/lib/pdf";

type CaseReportProps = {
  report: DetectiveReport;
  onReset: () => void;
};

function scoreColor(score: number) {
  if (score >= 75) {
    return "text-red-200";
  }
  if (score >= 45) {
    return "text-amber-200";
  }
  return "text-emerald-200";
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-md border border-white/10 bg-black/20 p-4">
      <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-amber-200">
        {title}
      </h3>
      <div className="mt-3 text-sm leading-6 text-stone-200">{children}</div>
    </section>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <Section title={title}>
      {items.length ? (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={`${title}-${index}`} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-stone-400">None observed.</p>
      )}
    </Section>
  );
}

function reportToText(report: DetectiveReport) {
  return [
    "SHERLOCK AI CASE FILE",
    "",
    `Risk Score: ${report.riskScore}/100`,
    `Confidence Score: ${report.confidenceScore}/100`,
    "",
    `Case Summary:\n${report.caseSummary}`,
    "",
    `Key Clues:\n${report.keyClues.map((item) => `- ${item}`).join("\n")}`,
    "",
    `Hidden Details:\n${report.hiddenDetails.map((item) => `- ${item}`).join("\n")}`,
    "",
    `Possible Intentions:\n${report.possibleIntentions.map((item) => `- ${item}`).join("\n")}`,
    "",
    `Red Flags:\n${report.redFlags.map((item) => `- ${item}`).join("\n")}`,
    "",
    `Contradictions:\n${report.contradictions.map((item) => `- ${item}`).join("\n")}`,
    "",
    `Final Sherlock Verdict:\n${report.finalVerdict}`,
    "",
    `Recommended Action:\n${report.recommendedAction}`
  ].join("\n");
}

export function CaseReport({ report, onReset }: CaseReportProps) {
  async function copyReport() {
    await navigator.clipboard.writeText(reportToText(report));
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="case-paper relative overflow-hidden rounded-lg border border-amber-100/15 shadow-noir"
    >
      <div className="absolute right-6 top-6 rotate-6 rounded-md border border-red-800/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.32em] text-red-200/80">
        Classified
      </div>
      <div className="border-b border-amber-100/10 p-5 sm:p-7">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-red-200/80">
            Investigation Complete
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-stone-100 sm:text-4xl">
            Sherlock Case File
          </h2>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-red-900/40 bg-red-950/20 p-4">
            <div className="flex items-center gap-2 text-sm text-stone-300">
              <ShieldAlert className="h-4 w-4 text-red-200" />
              Risk Score
            </div>
            <p className={`mt-2 font-mono text-4xl font-semibold ${scoreColor(report.riskScore)}`}>
              {report.riskScore}/100
            </p>
          </div>
          <div className="rounded-md border border-amber-200/20 bg-amber-200/10 p-4">
            <p className="text-sm text-stone-300">Confidence Score</p>
            <p className="mt-2 font-mono text-4xl font-semibold text-amber-100">
              {report.confidenceScore}/100
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button type="button" onClick={() => void exportReportAsPdf(report)}>
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
          <Button type="button" variant="secondary" onClick={() => void copyReport()}>
            <Clipboard className="h-4 w-4" />
            Copy Report
          </Button>
          <Button type="button" variant="outline" onClick={onReset}>
            <RotateCcw className="h-4 w-4" />
            Reset Case
          </Button>
        </div>
      </div>

      <div className="grid gap-4 p-5 font-mono sm:p-7 lg:grid-cols-2">
        <Section title="Case Summary">
          <p>{report.caseSummary}</p>
        </Section>
        <Section title="Final Sherlock Verdict">
          <p>{report.finalVerdict}</p>
        </Section>
        <ListSection title="Key Clues" items={report.keyClues} />
        <ListSection title="Hidden Details" items={report.hiddenDetails} />
        <ListSection title="Possible Intentions" items={report.possibleIntentions} />
        <ListSection title="Red Flags" items={report.redFlags} />
        <ListSection title="Contradictions" items={report.contradictions} />
        <Section title="Recommended Action">
          <p>{report.recommendedAction}</p>
        </Section>
      </div>
    </motion.article>
  );
}
