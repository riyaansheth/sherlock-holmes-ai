import type { DetectiveReport } from "@/lib/types";

function addWrappedText(
  doc: import("jspdf").jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const lines = doc.splitTextToSize(text || "None observed.", maxWidth);
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

function ensureSpace(doc: import("jspdf").jsPDF, y: number, needed = 28) {
  if (y + needed < 280) {
    return y;
  }

  doc.addPage();
  return 24;
}

export async function exportReportAsPdf(report: DetectiveReport) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const margin = 16;
  const width = 210 - margin * 2;
  let y = 22;

  doc.setFillColor(14, 10, 8);
  doc.rect(0, 0, 210, 297, "F");
  doc.setTextColor(244, 232, 210);
  doc.setFont("courier", "bold");
  doc.setFontSize(22);
  doc.text("SHERLOCK AI CASE FILE", margin, y);

  y += 10;
  doc.setDrawColor(153, 27, 27);
  doc.line(margin, y, 210 - margin, y);
  y += 12;

  doc.setFontSize(11);
  doc.setFont("courier", "normal");
  doc.setTextColor(213, 201, 182);
  doc.text(`Risk Score: ${report.riskScore}/100`, margin, y);
  doc.text(`Confidence: ${report.confidenceScore}/100`, margin + 78, y);
  y += 12;

  const sections: Array<[string, string | string[]]> = [
    ["Case Summary", report.caseSummary],
    ["Key Clues", report.keyClues],
    ["Hidden Details", report.hiddenDetails],
    ["Possible Intentions", report.possibleIntentions],
    ["Red Flags", report.redFlags],
    ["Contradictions", report.contradictions],
    ["Final Sherlock Verdict", report.finalVerdict],
    ["Recommended Action", report.recommendedAction]
  ];

  sections.forEach(([title, value]) => {
    y = ensureSpace(doc, y, 36);
    doc.setFont("courier", "bold");
    doc.setTextColor(248, 196, 92);
    doc.setFontSize(13);
    doc.text(title.toUpperCase(), margin, y);
    y += 7;

    doc.setFont("courier", "normal");
    doc.setTextColor(237, 226, 207);
    doc.setFontSize(10);
    const body = Array.isArray(value)
      ? value.map((item) => `- ${item}`).join("\n")
      : value;
    y = addWrappedText(doc, body, margin, y, width, 5) + 7;
  });

  doc.save("sherlock-ai-case-file.pdf");
}
