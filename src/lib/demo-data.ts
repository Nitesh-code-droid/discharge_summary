import type { DischargeData } from "./schema";

export const demoData: DischargeData = {
  patientName: "Rajesh Kumar",
  age: "54 / Male",
  gender: "Male",
  department: "General Surgery",
  unit: "Unit II",
  ward: "Surgical Ward C",
  bedNumber: "C-214",
  mrNumber: "MR-2026-008471",
  ipNumber: "IP-114520",
  dateOfAdmission: "2026-05-28",
  dateOfSurgery: "2026-05-29",
  dateOfDischarge: "2026-06-04",
  finalDiagnosis:
    "Acute calculous cholecystitis with cholelithiasis. No evidence of common bile duct obstruction.",
  surgicalProcedure:
    "Laparoscopic Cholecystectomy performed under general anaesthesia. Gallbladder excised in toto and sent for histopathological examination. Hemostasis secured.",
  history:
    "54-year-old male presented with right upper quadrant pain of 3 days duration, associated with nausea and intermittent fever. On examination, Murphy's sign was positive. No icterus. Vitals stable on admission. Ultrasound abdomen confirmed a thick-walled gallbladder with multiple calculi.",
  investigations:
    "Hb: 13.8 g/dL | TLC: 12,400 /cmm | Platelets: 2.4 lakh | RBS: 108 mg/dL\nLFT: Total Bilirubin 0.9 mg/dL, SGOT 32, SGPT 28, ALP 96\nUSG Abdomen: Distended, thick-walled GB with multiple calculi; CBD normal calibre.\nECG: Within normal limits. Chest X-ray: Clear lung fields.",
  operativeProcedure:
    "Laparoscopic Cholecystectomy under general anaesthesia. Four-port technique used. Calot's triangle dissected, cystic artery and duct clipped and divided. Gallbladder dissected off the liver bed and retrieved. Hemostasis confirmed; ports closed.",
  treatmentGiven:
    "IV antibiotics (Ceftriaxone + Metronidazole), IV fluids, analgesics, and antiemetics administered pre- and post-operatively. Pre-anaesthetic evaluation completed and patient optimised for surgery.",
  hospitalCourse:
    "Patient underwent uneventful laparoscopic cholecystectomy. Post-operative recovery was smooth. Ambulated on POD-1, orals resumed on POD-1, drain removed on POD-2. Wound healthy, sutures intact. Afebrile throughout the post-operative period.",
  conditionAtDischarge:
    "Stable and ambulatory. Vitals within normal limits. Tolerating oral diet. Surgical wound clean, dry, and healing well.",
  medications: [
    {
      name: "Tab. Augmentin 625mg",
      route: "Oral",
      dosage: "625 mg",
      frequency: "1-0-1 (BD)",
      notes: "After food, for 5 days",
    },
    {
      name: "Tab. Pan 40mg",
      route: "Oral",
      dosage: "40 mg",
      frequency: "1-0-0 (OD)",
      notes: "Before breakfast, for 7 days",
    },
    {
      name: "Tab. Dolo 650mg",
      route: "Oral",
      dosage: "650 mg",
      frequency: "SOS",
      notes: "If fever or pain",
    },
  ],
  dischargeAdvice:
    "Take a light, low-fat diet. Maintain adequate hydration. Avoid heavy lifting and strenuous activity for 2 weeks. Keep the surgical site clean and dry.",
  reviewDate: "2026-06-11",
  followUpInstructions:
    "Review in Surgery OPD after 7 days for suture removal and wound inspection. Report immediately if there is fever, increasing abdominal pain, vomiting, or discharge from the wound site.",
  signingDoctors: [
    { name: "Dr Sanjay", regNo: "141416" },
    { name: "Dr Solomon", regNo: "123549" },
    { name: "Dr ANANDHA KRISHNAN", regNo: "154102" },
  ],
};
