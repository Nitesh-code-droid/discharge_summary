"use client";

import * as React from "react";
import { useFormContext, useWatch } from "react-hook-form";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { DischargeData } from "@/lib/schema";

type FieldName = keyof DischargeData;

interface TextAreaFieldProps {
  name: FieldName;
  label: string;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
}

export function TextAreaField({
  name,
  label,
  placeholder,
  rows = 4,
  maxLength = 1200,
}: TextAreaFieldProps) {
  const { register, control } = useFormContext<DischargeData>();
  const value = useWatch({ control, name }) as string | undefined;
  const id = React.useId();
  const count = value?.length ?? 0;
  const nearLimit = count > maxLength * 0.9;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id}>{label}</Label>
        <span
          className={
            "text-[11px] tabular-nums " +
            (nearLimit ? "text-destructive" : "text-muted-foreground")
          }
        >
          {count}/{maxLength}
        </span>
      </div>
      <Textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        maxLength={maxLength}
        {...register(name)}
      />
    </div>
  );
}
