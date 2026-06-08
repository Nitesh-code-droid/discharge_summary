"use client";

import { motion } from "framer-motion";
import { HeartPulse } from "lucide-react";

import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="no-print sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ scale: 0.6, rotate: -12, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 18 }}
            className="relative flex size-11 items-center justify-center rounded-xl bg-white p-1 ring-1 ring-sky-200 shadow-glow dark:ring-sky-900"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.jpg"
              alt="VELS Medical College & Hospital logo"
              width={40}
              height={40}
              className="size-full rounded-lg object-contain"
            />
            <motion.span
              aria-hidden
              animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-xl ring-2 ring-sky-400"
            />
          </motion.div>

          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <h1 className="text-base font-bold tracking-tight sm:text-lg">
                VELS Medical College &amp; Hospital
              </h1>
              <span className="hidden text-[11px] font-semibold uppercase tracking-wide text-sky-600 sm:inline">
                General Surgery Department
              </span>
              <motion.span
                animate={{ scale: [1, 1.18, 1] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                className="text-sky-500"
              >
                <HeartPulse className="size-4" />
              </motion.span>
            </div>
            <p className="text-xs font-medium text-muted-foreground sm:text-sm">
              Digital Discharge Summary Generator
            </p>
          </div>
        </div>

        <ThemeToggle />
      </div>
    </motion.header>
  );
}
