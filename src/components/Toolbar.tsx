"use client";

import * as React from "react";
import { useFormContext } from "react-hook-form";
import { motion } from "framer-motion";
import { Printer, Eraser, FileJson, Upload, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { defaultValues, type DischargeData } from "@/lib/schema";
import { saveAsJson, loadFromJson } from "@/lib/report-io";

interface ToolbarProps {
  onTogglePreviewMode?: () => void;
  previewMode?: boolean;
}

export function Toolbar({ onTogglePreviewMode, previewMode }: ToolbarProps) {
  const { reset, getValues } = useFormContext<DischargeData>();
  const fileRef = React.useRef<HTMLInputElement>(null);

  function handleClear() {
    if (confirm("Clear the entire form? This cannot be undone.")) {
      reset(defaultValues);
    }
  }

  async function handleLoad(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await loadFromJson(file);
      reset({ ...defaultValues, ...data });
    } catch {
      alert("Invalid JSON file.");
    } finally {
      e.target.value = "";
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="no-print flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card/80 p-2 shadow-soft backdrop-blur"
    >
      <Button variant="secondary" onClick={() => window.print()} className="flex-1 sm:flex-none">
        <Printer /> Print
      </Button>
      <Button variant="outline" onClick={() => saveAsJson(getValues())} className="flex-1 sm:flex-none">
        <FileJson /> Save JSON
      </Button>
      <Button variant="outline" onClick={() => fileRef.current?.click()} className="flex-1 sm:flex-none">
        <Upload /> Load JSON
      </Button>
      {onTogglePreviewMode && (
        <Button
          variant="outline"
          onClick={onTogglePreviewMode}
          className="flex-1 sm:flex-none lg:hidden"
        >
          <Eye /> {previewMode ? "Edit" : "Preview"}
        </Button>
      )}
      <Button
        variant="ghost"
        onClick={handleClear}
        className="flex-1 text-muted-foreground hover:text-destructive sm:flex-none"
      >
        <Eraser /> Clear
      </Button>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        onChange={handleLoad}
        className="hidden"
      />
    </motion.div>
  );
}
