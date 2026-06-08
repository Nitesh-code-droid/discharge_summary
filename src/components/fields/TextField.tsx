"use client";

import * as React from "react";
import { useFormContext, useWatch } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { DischargeData } from "@/lib/schema";

type FieldName = keyof DischargeData;

interface TextFieldProps {
  name: FieldName;
  label: string;
  placeholder?: string;
  type?: string;
  maxLength?: number;
}

export function TextField({
  name,
  label,
  placeholder,
  type = "text",
  maxLength,
}: TextFieldProps) {
  const { register, control } = useFormContext<DischargeData>();
  const value = useWatch({ control, name }) as string | undefined;
  const id = React.useId();

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id}>{label}</Label>
        {maxLength ? (
          <span className="text-[11px] tabular-nums text-muted-foreground">
            {(value?.length ?? 0)}/{maxLength}
          </span>
        ) : null}
      </div>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        maxLength={maxLength}
        {...register(name)}
      />
    </div>
  );
}
