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
      <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-3 sm:px-6">
        {/* Logo — left column */}
        <motion.div
          initial={{ scale: 0.6, rotate: -12, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 18 }}
          className="flex h-12 w-12 sm:h-20 sm:w-auto sm:max-w-[260px] items-center justify-center rounded-lg sm:rounded-xl bg-white p-1 sm:px-2 sm:py-1 ring-1 ring-sky-200 dark:ring-sky-900"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo_Small.jpeg"
            alt="VELS Medical College & Hospital logo"
            width={64}
            height={64}
            className="block sm:hidden h-full w-auto rounded-md object-contain"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="VELS Medical College & Hospital logo"
            width={480}
            height={64}
            className="hidden sm:block h-full w-auto rounded-lg object-contain"
          />
        </motion.div>

        {/* Centre text — middle column, always exactly centred */}
        <div className="flex flex-col items-center justify-center text-center leading-tight">
          <div className="flex items-center justify-center gap-1.5">
            <h1 className="text-base font-bold tracking-tight sm:text-lg">
              VELS Medical College &amp; Hospital
            </h1>
            <motion.span
              animate={{ scale: [1, 1.18, 1] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="text-sky-500"
            >
              <HeartPulse className="size-4" />
            </motion.span>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-sky-600 sm:text-xs">
            General Surgery Department
          </p>
          <p className="hidden text-xs font-medium text-muted-foreground sm:block">
            Digital Discharge Summary Generator
          </p>
        </div>

        {/* Theme toggle — right column, pushed to the end */}
        <div className="flex justify-end">
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}
