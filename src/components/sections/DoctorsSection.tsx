"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { DOCTORS } from "@/lib/doctors";
import type { DischargeData } from "@/lib/schema";

const SLOTS = [0, 1, 2];

export function DoctorsSection() {
  const { control, setValue } = useFormContext<DischargeData>();
  const doctors = useWatch({ control, name: "signingDoctors" }) ?? [];

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Select the three doctors signing this discharge summary. Registration
        numbers are filled in automatically.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {SLOTS.map((i) => {
          const selected = doctors[i]?.name ?? "";
          const regNo = doctors[i]?.regNo ?? "";

          return (
            <div key={i} className="space-y-1.5">
              <Label htmlFor={`doctor-${i}`}>Doctor {i + 1}</Label>
              <Select
                id={`doctor-${i}`}
                value={selected}
                onChange={(e) => {
                  const name = e.target.value;
                  const doc = DOCTORS.find((d) => d.name === name);
                  setValue(`signingDoctors.${i}.name` as const, name, {
                    shouldDirty: true,
                  });
                  setValue(`signingDoctors.${i}.regNo` as const, doc?.regNo ?? "", {
                    shouldDirty: true,
                  });
                }}
              >
                <option value="">Select doctor…</option>
                {DOCTORS.map((d) => (
                  <option key={d.regNo} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </Select>
              <p className="text-[11px] text-muted-foreground">
                Reg. No:{" "}
                <span className="font-medium text-foreground">
                  {regNo || "—"}
                </span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
