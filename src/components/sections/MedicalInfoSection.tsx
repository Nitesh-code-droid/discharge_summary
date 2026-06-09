"use client";

import { TextAreaField } from "@/components/fields/TextAreaField";

export function MedicalInfoSection() {
  return (
    <div className="space-y-4">
      <TextAreaField
        name="finalDiagnosis"
        label="Final Diagnosis"
        rows={3}
        placeholder="Primary and secondary diagnoses…"
        maxLength={1500}
      />
      <TextAreaField
        name="surgicalProcedure"
        label="Surgical Procedure"
        rows={3}
        placeholder="Procedure performed, anaesthesia, findings…"
        maxLength={2000}
      />
      <TextAreaField
        name="history"
        label="Brief History & Findings"
        rows={5}
        placeholder="Presenting complaints, examination findings, relevant history…"
        maxLength={3500}
      />
      <TextAreaField
        name="investigations"
        label="Investigations"
        rows={5}
        placeholder="Lab values, imaging, ECG, etc."
        maxLength={3500}
      />
    </div>
  );
}
