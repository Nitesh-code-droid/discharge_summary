"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import type { DischargeData } from "@/lib/schema";

const TRACKED_FIELDS: (keyof DischargeData)[] = [
  "patientName",
  "age",
  "gender",
  "department",
  "ward",
  "mrNumber",
  "ipNumber",
  "dateOfAdmission",
  "dateOfDischarge",
  "finalDiagnosis",
  "history",
  "investigations",
  "treatmentGiven",
  "hospitalCourse",
  "conditionAtDischarge",
  "dischargeAdvice",
  "followUpInstructions",
  "doctorName",
];

export function ProgressIndicator() {
  const { control } = useFormContext<DischargeData>();
  const data = useWatch({ control }) as DischargeData;

  const filled = TRACKED_FIELDS.filter((f) => {
    const v = data[f];
    return typeof v === "string" && v.trim().length > 0;
  }).length;

  const meds = (data.medications ?? []).filter((m) => m?.name?.trim());
  const total = TRACKED_FIELDS.length + 1;
  const completed = filled + (meds.length > 0 ? 1 : 0);
  const percent = Math.round((completed / total) * 100);
  const done = percent === 100;

  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {done && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-sky-500"
            >
              <CheckCircle2 className="size-4" />
            </motion.span>
          )}
          <span className="text-sm font-medium">
            {done ? "Report complete" : "Completion progress"}
          </span>
        </div>
        <motion.span
          key={percent}
          initial={{ scale: 1.2, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-sm font-bold tabular-nums text-sky-600 dark:text-sky-400"
        >
          {percent}%
        </motion.span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-600"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  );
}
