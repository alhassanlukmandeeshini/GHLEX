import { jsPDF } from "jspdf";
import type { Language, LegalDomain } from "@/lib/types";
import { CONTACTS } from "@/data/contacts";

/** Build a plain-text summary used for both WhatsApp and PDF exports. */
export function buildSummaryText(
  domain: LegalDomain,
  language: Language,
  situation: string
): string {
  const rights = language === "twi" && domain.rightsTwi.length ? domain.rightsTwi : domain.rights;
  const steps = language === "twi" && domain.stepsTwi.length ? domain.stepsTwi : domain.steps;
  const L = rights === domain.rightsTwi ? "Twi" : "English";

  const lines: string[] = [];
  lines.push("⚖️ GHlex — My Legal Rights Summary");
  lines.push("");
  lines.push(`Area of law: ${domain.title} (${L})`);
  lines.push(`Key statute: ${domain.statute}`);
  lines.push("");
  lines.push("My situation:");
  lines.push(`"${situation.trim() || "I described my situation on GHlex."}"`);
  lines.push("");
  lines.push("My rights:");
  rights.forEach((r, i) => lines.push(`${i + 1}. ${r}`));
  lines.push("");
  lines.push("What I should do:");
  steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
  lines.push("");
  lines.push("Where to get free help:");
  domain.referrals.forEach((ref) => {
    const c = CONTACTS[ref.contactId];
    if (c) lines.push(`• ${c.short}${c.phone ? " — " + c.phone : ""}`);
  });
  lines.push("");
  lines.push("⚠️ This is legal information, not legal advice. Speak to a qualified lawyer for your specific case.");
  lines.push("— Generated with GHlex");
  return lines.join("\n");
}

export function shareWhatsApp(domain: LegalDomain, language: Language, situation: string) {
  const text = buildSummaryText(domain, language, situation);
  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

export function downloadPDF(domain: LegalDomain, language: Language, situation: string) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 48;
  let y = margin;

  const rights = language === "twi" && domain.rightsTwi.length ? domain.rightsTwi : domain.rights;
  const steps = language === "twi" && domain.stepsTwi.length ? domain.stepsTwi : domain.steps;
  const L = rights === domain.rightsTwi ? "Twi" : "English";

  // Kente-style header bar
  const barW = (pageW - margin * 2) / 3;
  doc.setFillColor(206, 17, 38); // red
  doc.rect(margin, y - 8, barW, 6, "F");
  doc.setFillColor(246, 208, 77); // gold
  doc.rect(margin + barW, y - 8, barW, 6, "F");
  doc.setFillColor(0, 107, 63); // green
  doc.rect(margin + barW * 2, y - 8, barW, 6, "F");
  y += 18;

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(16, 96, 60);
  doc.text("GHlex", margin, y);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(120, 120, 120);
  doc.text("Ghana Legal Rights — Summary", margin + 70, y - 4);
  y += 26;

  doc.setDrawColor(230, 230, 230);
  doc.line(margin, y, pageW - margin, y);
  y += 22;

  const heading = (label: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(16, 96, 60);
    doc.text(label, margin, y);
    y += 16;
  };
  const meta = (label: string, value: string) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    doc.text(`${label}: `, margin, y);
    const labelW = doc.getTextWidth(`${label}: `);
    doc.setTextColor(20, 20, 20);
    const lines = doc.splitTextToSize(value, pageW - margin * 2 - labelW - 4);
    doc.text(lines, margin + labelW + 4, y);
    y += 14 * lines.length + 4;
  };
  const bullet = (text: string) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(45, 45, 45);
    const lines = doc.splitTextToSize(text, pageW - margin * 2 - 16);
    doc.text("•", margin + 2, y);
    doc.text(lines, margin + 16, y);
    y += 14 * lines.length + 3;
    if (y > pageH - margin - 60) {
      doc.addPage();
      y = margin;
    }
  };

  heading("Area of Law");
  meta("Domain", domain.title);
  meta("Language", L);
  meta("Key Statute", domain.statuteFull);
  y += 8;

  heading("My Situation");
  meta("Summary", situation.trim() || "Described on the GHlex platform.");
  y += 8;

  heading("My Rights (Plain Language)");
  rights.forEach(bullet);
  y += 8;

  heading("Practical Next Steps");
  steps.forEach(bullet);
  y += 8;

  heading("Where to Get Free Help");
  domain.referrals.forEach((ref) => {
    const c = CONTACTS[ref.contactId];
    if (!c) return;
    bullet(`${c.short} — ${c.phone ?? c.address ?? ""}${c.note ? "" : ""}`);
  });
  y += 10;

  // Disclaimer footer box
  doc.setFillColor(252, 248, 227);
  doc.setDrawColor(230, 200, 120);
  const boxY = Math.min(y, pageH - margin - 70);
  doc.roundedRect(margin, boxY, pageW - margin * 2, 56, 6, 6, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(120, 80, 0);
  doc.text("Important", margin + 12, boxY + 16);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(80, 60, 10);
  const disc = doc.splitTextToSize(
    "This document provides general legal information about Ghanaian law, not legal advice for a specific case. GHlex does not replace a qualified legal practitioner. Speak to a lawyer or a legal-aid office about your situation.",
    pageW - margin * 2 - 24
  );
  doc.text(disc, margin + 12, boxY + 32);

  doc.save(`GHlex-${domain.id}-rights-summary.pdf`);
}
