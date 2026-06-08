"use client";

import * as React from "react";
import { useFormContext } from "react-hook-form";
import { motion } from "framer-motion";
import { Download, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { generatePdf } from "@/lib/report-io";
import type { DischargeData } from "@/lib/schema";

export function DownloadButton() {
  const { getValues } = useFormContext<DischargeData>();
  const [loading, setLoading] = React.useState(false);

  async function handleDownload() {
    setLoading(true);
    try {
      await generatePdf(getValues());
    } catch (err) {
      console.error(err);
      alert("Could not generate PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="no-print flex flex-col items-center gap-2 py-2"
    >
      <Button
        size="lg"
        onClick={handleDownload}
        disabled={loading}
        className="w-full max-w-md text-base"
      >
        {loading ? <Loader2 className="animate-spin" /> : <Download />}
        {loading ? "Generating PDF…" : "Download Discharge Summary (PDF)"}
      </Button>
      <p className="text-xs text-muted-foreground">
        Exports the live preview above as an A4 PDF.
      </p>
    </motion.div>
  );
}
