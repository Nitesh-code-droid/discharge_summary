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

/** Generate and download an editable MS Word document (.doc) containing the report details. */
export function exportToWord(data: DischargeData) {
  const filename = `${fileSafeName(data)}-discharge-summary.doc`;
  
  const meds = (data.medications ?? []).filter(
    (m) => m && (m.name || m.dosage || m.frequency || m.route || m.notes)
  );

  const docTableRows = meds.map((m, i) => `
    <tr style="mso-yfti-irow: ${i + 1};">
      <td style="border: 1px solid #cbd5e1; padding: 6px; text-align: center;">${i + 1}</td>
      <td style="border: 1px solid #cbd5e1; padding: 6px; font-weight: bold;">${m.name || "—"}</td>
      <td style="border: 1px solid #cbd5e1; padding: 6px;">${m.route || "—"}</td>
      <td style="border: 1px solid #cbd5e1; padding: 6px;">${m.dosage || "—"}</td>
      <td style="border: 1px solid #cbd5e1; padding: 6px;">${m.frequency || "—"}</td>
      <td style="border: 1px solid #cbd5e1; padding: 6px; color: #475569;">${m.notes || "—"}</td>
    </tr>
  `).join("");

  const medsContent = meds.length > 0 ? `
    <table border="1" cellspacing="0" cellpadding="0" style="width: 100%; border-collapse: collapse; border: 1px solid #cbd5e1; font-family: 'Segoe UI', Arial, sans-serif; font-size: 10pt; margin-top: 10px;">
      <thead>
        <tr style="background-color: #f1f5f9; font-weight: bold; text-align: left; mso-yfti-firstrow: yes;">
          <th style="border: 1px solid #cbd5e1; padding: 8px; width: 5%; text-align: center;">#</th>
          <th style="border: 1px solid #cbd5e1; padding: 8px; width: 30%;">Medication</th>
          <th style="border: 1px solid #cbd5e1; padding: 8px; width: 13%;">Route</th>
          <th style="border: 1px solid #cbd5e1; padding: 8px; width: 13%;">Dosage</th>
          <th style="border: 1px solid #cbd5e1; padding: 8px; width: 13%;">Frequency</th>
          <th style="border: 1px solid #cbd5e1; padding: 8px; width: 26%;">Notes</th>
        </tr>
      </thead>
      <tbody>
        ${docTableRows}
      </tbody>
    </table>
  ` : `<p style="font-family: 'Segoe UI', Arial, sans-serif; font-size: 10pt; font-style: italic; color: #64748b; margin-top: 8px; margin-bottom: 0; padding-left: 10px;">No medications listed.</p>`;

  const doctorSlots = [0, 1, 2].map((i) => {
    const doc = data.signingDoctors?.[i];
    return `
      <td style="text-align: center; width: 33%; vertical-align: top;">
        <div style="margin-top: 40px; font-family: 'Segoe UI', Arial, sans-serif;">
          <div style="border-bottom: 1px solid #94a3b8; width: 80%; margin: 0 auto; height: 1px;"></div>
          <p style="margin: 6px 0 0 0; font-weight: bold; font-size: 10.5pt; color: #1e293b;">${doc?.name || "—"}</p>
          <p style="margin: 2px 0 0 0; font-size: 8.5pt; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">Reg. No: ${doc?.regNo || "—"}</p>
        </div>
      </td>
    `;
  }).join("");

  const sectionsContent = [
    { label: "Final Diagnosis", val: data.finalDiagnosis },
    { label: "Surgical Procedure", val: data.surgicalProcedure },
    { label: "Operative Procedure (if any)", val: data.operativeProcedure },
    { label: "Brief History & Findings", val: data.history },
    { label: "Investigations", val: data.investigations },
    { label: "Treatment Given", val: data.treatmentGiven },
    { label: "Hospital Course", val: data.hospitalCourse },
    { label: "Condition at Discharge", val: data.conditionAtDischarge }
  ].map((sec) => `
    <div style="margin-top: 16px; margin-bottom: 4px; font-family: 'Segoe UI', Arial, sans-serif;">
      <p style="border-left: 3px solid #0284c7; padding-left: 8px; font-weight: bold; font-size: 10.5pt; color: #0f172a; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 4px 0;">
        ${sec.label}
      </p>
      <p style="font-size: 10.5pt; color: #334155; padding-left: 11px; white-space: pre-wrap; margin: 0; mso-line-height-rule: exactly; line-height: 140%;">
        ${sec.val?.trim() || "—"}
      </p>
    </div>
  `).join("");

  const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <title>${data.patientName || "Patient"}-Discharge-Summary</title>
      <!--[if gte mso 9]>
      <xml>
        <w:WordDocument>
          <w:View>Print</w:View>
          <w:Zoom>100</w:Zoom>
          <w:DoNotOptimizeForBrowser/>
        </w:WordDocument>
      </xml>
      <![endif]-->
      <style>
        @page {
          size: 8.27in 11.69in; /* A4 size */
          margin: 1.0in 1.0in 1.0in 1.0in;
        }
        body {
          font-family: 'Segoe UI', Arial, sans-serif;
          color: #0f172a;
          line-height: 1.4;
        }
        h1 {
          font-family: 'Segoe UI', Arial, sans-serif;
          font-size: 18pt;
          font-weight: bold;
          color: #0c4a6e;
          text-align: center;
          margin: 0;
        }
        p {
          font-family: 'Segoe UI', Arial, sans-serif;
          margin: 0;
        }
      </style>
    </head>
    <body>
      <div style="width: 100%; max-width: 600pt; margin: 0 auto;">
        
        <!-- Hospital Header -->
        <table border="0" cellspacing="0" cellpadding="0" style="width: 100%; border-bottom: 3px solid #075985; padding-bottom: 12px; font-family: 'Segoe UI', Arial, sans-serif; margin-bottom: 15px;">
          <tr>
            <td style="width: 100%; text-align: center;">
              <h1>VELS MEDICAL COLLEGE &amp; HOSPITAL</h1>
              <p style="font-size: 10.5pt; font-weight: bold; color: #0369a1; text-transform: uppercase; letter-spacing: 0.1em; margin: 4px 0 0 0;">General Surgery Department</p>
              <p style="font-size: 9pt; color: #64748b; margin: 2px 0 0 0;">Manjankaranai, Uthukottai taluk, Tiruvallur district - 601102</p>
            </td>
          </tr>
        </table>

        <!-- Title Badge -->
        <table border="0" cellspacing="0" cellpadding="0" style="width: 100%; margin-top: 10px; margin-bottom: 15px;">
          <tr>
            <td style="text-align: center;">
              <span style="background-color: #f0f9ff; border: 1px solid #e0f2fe; padding: 6px 20px; font-size: 10.5pt; font-weight: bold; color: #0369a1; text-transform: uppercase; border-radius: 12px; letter-spacing: 0.15em;">
                Discharge Summary
              </span>
            </td>
          </tr>
        </table>

        <!-- Patient Info Grid -->
        <table border="1" cellspacing="0" cellpadding="6" style="width: 100%; border-collapse: collapse; border: 1px solid #cbd5e1; background-color: #fafafa; font-family: 'Segoe UI', Arial, sans-serif; font-size: 9.5pt; margin-top: 10px; margin-bottom: 15px;">
          <tr>
            <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #0369a1; width: 18%; background-color: #f8fafc;">Patient Name:</td>
            <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #1e293b; width: 32%;">${data.patientName || "—"}</td>
            <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #0369a1; width: 18%; background-color: #f8fafc;">Age / Sex:</td>
            <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #1e293b; width: 32%;">${data.age || "—"} / ${data.gender || "—"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #0369a1; background-color: #f8fafc;">Department:</td>
            <td style="border: 1px solid #cbd5e1; color: #334155;">${data.department || "—"}</td>
            <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #0369a1; background-color: #f8fafc;">Unit:</td>
            <td style="border: 1px solid #cbd5e1; color: #334155;">${data.unit || "—"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #0369a1; background-color: #f8fafc;">Ward / Bed:</td>
            <td style="border: 1px solid #cbd5e1; color: #334155;">${data.ward || "—"} / ${data.bedNumber || "—"}</td>
            <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #0369a1; background-color: #f8fafc;">MR / IP No:</td>
            <td style="border: 1px solid #cbd5e1; color: #334155;">${data.mrNumber || "—"} / ${data.ipNumber || "—"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #0369a1; background-color: #f8fafc;">Admitted:</td>
            <td style="border: 1px solid #cbd5e1; color: #334155;">${data.dateOfAdmission || "—"}</td>
            <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #0369a1; background-color: #f8fafc;">Surgery:</td>
            <td style="border: 1px solid #cbd5e1; color: #334155;">${data.dateOfSurgery || "—"}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; font-weight: bold; color: #0369a1; background-color: #f8fafc;">Discharged:</td>
            <td style="border: 1px solid #cbd5e1; color: #334155;" colspan="3">${data.dateOfDischarge || "—"}</td>
          </tr>
        </table>

        <!-- Medical Sections -->
        ${sectionsContent}

        <!-- Medications Section -->
        <div style="margin-top: 18px; margin-bottom: 4px; font-family: 'Segoe UI', Arial, sans-serif;">
          <p style="border-left: 3px solid #0284c7; padding-left: 8px; font-weight: bold; font-size: 10.5pt; color: #0f172a; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 4px 0;">
            Medications on Discharge
          </p>
          ${medsContent}
        </div>

        <!-- Advice Section -->
        <div style="margin-top: 16px; margin-bottom: 4px; font-family: 'Segoe UI', Arial, sans-serif;">
          <p style="border-left: 3px solid #0284c7; padding-left: 8px; font-weight: bold; font-size: 10.5pt; color: #0f172a; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 4px 0;">
            Discharge Advice
          </p>
          <p style="font-size: 10.5pt; color: #334155; padding-left: 11px; white-space: pre-wrap; margin: 0; mso-line-height-rule: exactly; line-height: 140%;">
            ${data.dischargeAdvice?.trim() || "—"}
          </p>
        </div>

        <!-- Follow Up Section -->
        <div style="margin-top: 16px; margin-bottom: 4px; font-family: 'Segoe UI', Arial, sans-serif;">
          <p style="border-left: 3px solid #0284c7; padding-left: 8px; font-weight: bold; font-size: 10.5pt; color: #0f172a; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 4px 0;">
            Follow Up
          </p>
          <div style="font-size: 10.5pt; color: #334155; padding-left: 11px; margin: 0; mso-line-height-rule: exactly; line-height: 140%;">
            <p style="margin: 0;"><strong>Review Date:</strong> ${data.reviewDate || "—"}</p>
            <p style="margin: 4px 0 0 0; white-space: pre-wrap;">${data.followUpInstructions?.trim() || "—"}</p>
          </div>
        </div>

        <!-- Signatures -->
        <table border="0" cellspacing="0" cellpadding="0" style="width: 100%; margin-top: 25px; margin-bottom: 25px;">
          <tr>
            ${doctorSlots}
          </tr>
        </table>

        <!-- Notice -->
        <div style="margin-top: 40px; border-top: 1px solid #e2e8f0; padding-top: 8px; font-size: 8.5pt; color: #94a3b8; font-style: italic; font-family: 'Segoe UI', Arial, sans-serif;">
          This is a computer-generated discharge summary document.
        </div>

      </div>
    </body>
    </html>
  `;

  downloadFile(filename, htmlContent, "application/msword;charset=utf-8");
}
