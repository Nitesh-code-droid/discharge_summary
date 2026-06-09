"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Trash2, Pill } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { emptyMedication, type DischargeData } from "@/lib/schema";

const ROUTES = ["Oral", "IV", "IM", "SC", "Topical", "Inhalation", "Rectal"];
const FREQUENCIES = [
  "1-1-1",
  "1-0-1",
  "0-1-1",
  "1-0-0",
  "0-0-1",
  "0-1-0",
  "1-1-0",
  "1-1-1-1",
  "SOS",
  "PRN",
  "STAT",
  "Alternate days",
  "Once weekly",
];

export function MedicationsSection() {
  const { control, register } = useFormContext<DischargeData>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "medications",
  });

  return (
    <div className="space-y-3">
      {/* Column headers (desktop) */}
      <div className="hidden grid-cols-[1.4fr_0.8fr_0.8fr_0.9fr_1.2fr_auto] gap-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground md:grid">
        <span>Medication</span>
        <span>Route</span>
        <span>Dosage</span>
        <span>Frequency</span>
        <span>Notes</span>
        <span className="w-9" />
      </div>

      <ul className="space-y-3">
        <AnimatePresence initial={false}>
          {fields.map((field, index) => (
            <motion.li
              key={field.id}
              layout
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -24, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-2 rounded-xl border border-border bg-background/60 p-3 md:grid-cols-[1.4fr_0.8fr_0.8fr_0.9fr_1.2fr_auto] md:items-center md:border-transparent md:bg-transparent md:p-0"
            >
              <Input
                aria-label={`Medication ${index + 1} name`}
                placeholder="e.g. Tab. Augmentin 625mg"
                {...register(`medications.${index}.name` as const)}
              />
              <Select
                aria-label={`Medication ${index + 1} route`}
                {...register(`medications.${index}.route` as const)}
                defaultValue=""
              >
                <option value="">—</option>
                {ROUTES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </Select>
              <Input
                aria-label={`Medication ${index + 1} dosage`}
                placeholder="625 mg"
                {...register(`medications.${index}.dosage` as const)}
              />
              <Select
                aria-label={`Medication ${index + 1} frequency`}
                {...register(`medications.${index}.frequency` as const)}
                defaultValue=""
              >
                <option value="">—</option>
                {FREQUENCIES.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </Select>
              <Input
                aria-label={`Medication ${index + 1} notes`}
                placeholder="After food, 5 days"
                {...register(`medications.${index}.notes` as const)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Remove medication ${index + 1}`}
                onClick={() => remove(index)}
                disabled={fields.length === 1}
                className="justify-self-end text-muted-foreground hover:text-destructive"
              >
                <Trash2 />
              </Button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {fields.length === 0 && (
        <div className="flex flex-col items-center gap-1 rounded-xl border border-dashed py-8 text-center">
          <Pill className="size-6 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No medications added yet.</p>
        </div>
      )}

      <Button
        type="button"
        variant="outline"
        onClick={() => append({ ...emptyMedication })}
        className="w-full border-dashed"
      >
        <Plus /> Add Medication
      </Button>
    </div>
  );
}
