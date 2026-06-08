"use client";

import * as React from "react";
import { useFormContext } from "react-hook-form";

import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import type { DischargeData } from "@/lib/schema";

type FieldName = keyof DischargeData;

interface SelectFieldProps {
  name: FieldName;
  label: string;
  options: string[];
  placeholder?: string;
}

export function SelectField({
  name,
  label,
  options,
  placeholder = "Select…",
}: SelectFieldProps) {
  const { register } = useFormContext<DischargeData>();
  const id = React.useId();

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Select id={id} {...register(name)} defaultValue="">
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </Select>
    </div>
  );
}
