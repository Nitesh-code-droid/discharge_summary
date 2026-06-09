"use client";

import { TextField } from "@/components/fields/TextField";
import { TextAreaField } from "@/components/fields/TextAreaField";

export function FollowUpSection() {
  return (
    <div className="space-y-4">
      <TextAreaField
        name="dischargeAdvice"
        label="Discharge Advice"
        rows={3}
        placeholder="Diet, activity, wound care advice…"
        maxLength={2000}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField name="reviewDate" label="Review Date" type="date" />
      </div>
      <TextAreaField
        name="followUpInstructions"
        label="Follow Up Instructions"
        rows={4}
        placeholder="When and where to review, warning signs to report…"
        maxLength={2500}
      />
    </div>
  );
}
