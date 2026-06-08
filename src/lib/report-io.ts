import type { DischargeData } from "./schema";

/** Trigger a browser download of the given text content. */
function downloadFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function fileSafeName(data: DischargeData) {
  const base = data.patientName?.trim() || "discharge-summary";
  return base.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
}

export function saveAsJson(data: DischargeData) {
  downloadFile(
    `${fileSafeName(data)}.json`,
    JSON.stringify(data, null, 2),
    "application/json"
  );
}

export async function loadFromJson(file: File): Promise<DischargeData> {
  const text = await file.text();
  return JSON.parse(text) as DischargeData;
}

/** Generate an A4 PDF from the live preview node using html2pdf.js. */
export async function generatePdf(data: DischargeData) {
  const element = document.getElementById("report-print-area");
  if (!element) throw new Error("Report element not found");

  // html2pdf.js relies on the DOM; import only on the client.
  const html2pdf = (await import("html2pdf.js")).default;

  await html2pdf()
    .set({
      margin: [8, 8, 8, 8],
      filename: `${fileSafeName(data)}-discharge-summary.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff" },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["css", "legacy"] },
    })
    .from(element)
    .save();
}
