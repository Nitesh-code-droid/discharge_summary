"use client";

import { TextAreaField } from "@/components/fields/TextAreaField";

export function TreatmentSection() {
  return (
    <div className="space-y-4">
      <TextAreaField
        name="operativeProcedure"
        label="Operative Procedure (if any)"
        rows={3}
        placeholder="Details of the operative procedure, if performed…"
        maxLength={3000}
      />
      <TextAreaField
        name="treatmentGiven"
        label="Treatment Given"
        rows={4}
        placeholder="Medical/surgical management during stay…"
        maxLength={3000}
      />
      <TextAreaField
        name="hospitalCourse"
        label="Hospital Course"
        rows={4}
        placeholder="Progress through the hospital stay…"
        maxLength={3000}
      />
      <TextAreaField
        name="conditionAtDischarge"
        label="Patient Condition at Discharge"
        rows={3}
        placeholder="Vitals, mobility, wound status…"
        maxLength={1500}
      />
    </div>
  );
}
