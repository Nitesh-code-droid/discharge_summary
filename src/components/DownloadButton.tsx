"use client";

import * as React from "react";
import { useFormContext } from "react-hook-form";
import { motion } from "framer-motion";
import { Download, Loader2, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { generatePdf, exportToWord } from "@/lib/report-io";
import type { DischargeData } from "@/lib/schema";

export function DownloadButton() {
  const { getValues } = useFormContext<DischargeData>();
  const [loadingPdf, setLoadingPdf] = React.useState(false);
  const [loadingWord, setLoadingWord] = React.useState(false);

  async function handleDownloadPdf() {
    setLoadingPdf(true);
    try {
      await generatePdf(getValues());
    } catch (err) {
      console.error(err);
      alert("Could not generate PDF. Please try again.");
    } finally {
      setLoadingPdf(false);
    }
  }

  async function handleDownloadWord() {
    setLoadingWord(true);
    try {
      exportToWord(getValues());
    } catch (err) {
      console.error(err);
      alert("Could not generate Word document. Please try again.");
    } finally {
      setLoadingWord(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="no-print flex flex-col items-center gap-3 py-4"
    >
      <div className="flex w-full max-w-2xl flex-col gap-3 sm:flex-row justify-center px-4">
        <Button
          size="lg"
          onClick={handleDownloadPdf}
          disabled={loadingPdf || loadingWord}
          className="flex-1 text-base font-semibold shadow-sm"
        >
          {loadingPdf ? <Loader2 className="animate-spin size-5" /> : <Download className="size-5" />}
          {loadingPdf ? "Generating PDF…" : "Download PDF (A4)"}
        </Button>
        
        <Button
          size="lg"
          variant="outline"
          onClick={handleDownloadWord}
          disabled={loadingPdf || loadingWord}
          className="flex-1 text-base font-semibold border-sky-600 text-sky-700 hover:bg-sky-50 dark:border-sky-500 dark:text-sky-400 dark:hover:bg-sky-950/20 shadow-sm"
        >
          {loadingWord ? <Loader2 className="animate-spin size-5" /> : <FileText className="size-5" />}
          {loadingWord ? "Generating Word Doc…" : "Download Word Doc (.doc)"}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground text-center px-4">
        Export as a print-ready PDF or an editable Microsoft Word document for manual adjustments.
      </p>
    </motion.div>
  );
}
