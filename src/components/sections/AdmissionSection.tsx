"use client";

import { TextField } from "@/components/fields/TextField";

export function AdmissionSection() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <TextField name="dateOfAdmission" label="Date of Admission" type="date" />
      <TextField name="dateOfSurgery" label="Date of Surgery" type="date" />
      <TextField name="dateOfDischarge" label="Date of Discharge" type="date" />
    </div>
  );
}
