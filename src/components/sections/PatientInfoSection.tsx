"use client";

import { TextField } from "@/components/fields/TextField";
import { SelectField } from "@/components/fields/SelectField";

export function PatientInfoSection() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div className="sm:col-span-2 lg:col-span-1">
        <TextField name="patientName" label="Patient Name" placeholder="Full name" maxLength={60} />
      </div>
      <TextField name="age" label="Age / Sex" placeholder="e.g. 54 / Male" maxLength={20} />
      <SelectField
        name="gender"
        label="Gender"
        options={["Male", "Female", "Other"]}
      />
      <SelectField
        name="department"
        label="Department"
        options={[
          "General Medicine",
          "General Surgery",
          "Orthopaedics",
          "Obstetrics & Gynaecology",
          "Paediatrics",
          "Cardiology",
          "Neurology",
          "ENT",
          "Ophthalmology",
        ]}
      />
      <TextField name="unit" label="Unit" placeholder="e.g. Unit II" maxLength={20} />
      <TextField name="ward" label="Ward" placeholder="e.g. Surgical Ward C" maxLength={30} />
      <TextField name="bedNumber" label="Bed Number" placeholder="e.g. C-214" maxLength={15} />
      <TextField name="mrNumber" label="MR Number" placeholder="Medical Record No." maxLength={25} />
      <TextField name="ipNumber" label="IP Number" placeholder="In-Patient No." maxLength={25} />
    </div>
  );
}
