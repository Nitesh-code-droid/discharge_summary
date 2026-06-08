import { z } from "zod";

export const medicationSchema = z.object({
  name: z.string().default(""),
  route: z.string().default(""),
  dosage: z.string().default(""),
  frequency: z.string().default(""),
  notes: z.string().default(""),
});

export const dischargeSchema = z.object({
  // 1. Patient Information
  patientName: z.string().default(""),
  age: z.string().default(""),
  gender: z.string().default(""),
  department: z.string().default(""),
  unit: z.string().default(""),
  ward: z.string().default(""),
  bedNumber: z.string().default(""),
  mrNumber: z.string().default(""),
  ipNumber: z.string().default(""),

  // 2. Admission Details
  dateOfAdmission: z.string().default(""),
  dateOfSurgery: z.string().default(""),
  dateOfDischarge: z.string().default(""),

  // 3. Medical Information
  finalDiagnosis: z.string().default(""),
  surgicalProcedure: z.string().default(""),
  history: z.string().default(""),
  investigations: z.string().default(""),

  // 4. Treatment Details
  treatmentGiven: z.string().default(""),
  hospitalCourse: z.string().default(""),
  conditionAtDischarge: z.string().default(""),

  // 5. Medications
  medications: z.array(medicationSchema).default([]),

  // 6. Follow Up
  dischargeAdvice: z.string().default(""),
  reviewDate: z.string().default(""),
  followUpInstructions: z.string().default(""),

  // Signature
  doctorName: z.string().default(""),
  doctorDesignation: z.string().default(""),
});

export type Medication = z.infer<typeof medicationSchema>;
export type DischargeData = z.infer<typeof dischargeSchema>;

export const emptyMedication: Medication = {
  name: "",
  route: "",
  dosage: "",
  frequency: "",
  notes: "",
};

export const defaultValues: DischargeData = {
  patientName: "",
  age: "",
  gender: "",
  department: "",
  unit: "",
  ward: "",
  bedNumber: "",
  mrNumber: "",
  ipNumber: "",
  dateOfAdmission: "",
  dateOfSurgery: "",
  dateOfDischarge: "",
  finalDiagnosis: "",
  surgicalProcedure: "",
  history: "",
  investigations: "",
  treatmentGiven: "",
  hospitalCourse: "",
  conditionAtDischarge: "",
  medications: [{ ...emptyMedication }],
  dischargeAdvice: "",
  reviewDate: "",
  followUpInstructions: "",
  doctorName: "",
  doctorDesignation: "",
};
