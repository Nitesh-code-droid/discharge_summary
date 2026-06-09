"use client";

import * as React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  User,
  CalendarClock,
  ClipboardList,
  Activity,
  Pill,
  CalendarCheck,
  Stamp,
} from "lucide-react";

import { Header } from "@/components/Header";
import { Toolbar } from "@/components/Toolbar";
import { DownloadButton } from "@/components/DownloadButton";
import { ProgressIndicator } from "@/components/ProgressIndicator";
import { FormSection } from "@/components/FormSection";
import { PatientInfoSection } from "@/components/sections/PatientInfoSection";
import { AdmissionSection } from "@/components/sections/AdmissionSection";
import { MedicalInfoSection } from "@/components/sections/MedicalInfoSection";
import { TreatmentSection } from "@/components/sections/TreatmentSection";
import { MedicationsSection } from "@/components/sections/MedicationsSection";
import { FollowUpSection } from "@/components/sections/FollowUpSection";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { ReportPreview } from "@/components/preview/ReportPreview";
import { cn } from "@/lib/utils";
import { dischargeSchema, defaultValues, type DischargeData } from "@/lib/schema";

export default function Home() {
  const [previewMode, setPreviewMode] = React.useState(false);

  const methods = useForm<DischargeData>({
    resolver: zodResolver(dischargeSchema),
    defaultValues,
    mode: "onChange",
  });

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen bg-gradient-to-b from-sky-50/60 via-background to-background dark:from-sky-950/20">
        <Header />

        <main className="mx-auto max-w-[1600px] px-4 py-5 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-4"
          >
            <Toolbar
              previewMode={previewMode}
              onTogglePreviewMode={() => setPreviewMode((v) => !v)}
            />
          </motion.div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* ===== Left: Form ===== */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className={cn(
                "space-y-4",
                previewMode ? "hidden lg:block" : "block"
              )}
            >
              <ProgressIndicator />

              <FormSection
                step={1}
                title="Patient Information"
                description="Demographics & identifiers"
                icon={User}
              >
                <PatientInfoSection />
              </FormSection>

              <FormSection
                step={2}
                title="Admission Details"
                description="Key dates of the stay"
                icon={CalendarClock}
              >
                <AdmissionSection />
              </FormSection>

              <FormSection
                step={3}
                title="Medical Information"
                description="Diagnosis, procedure, history & investigations"
                icon={ClipboardList}
              >
                <MedicalInfoSection />
              </FormSection>

              <FormSection
                step={4}
                title="Treatment Details"
                description="Management & hospital course"
                icon={Activity}
              >
                <TreatmentSection />
              </FormSection>

              <FormSection
                step={5}
                title="Medications"
                description="Discharge prescription"
                icon={Pill}
              >
                <MedicationsSection />
              </FormSection>

              <FormSection
                step={6}
                title="Follow Up"
                description="Advice, review & signature"
                icon={CalendarCheck}
              >
                <FollowUpSection />
              </FormSection>

              <FormSection
                step={7}
                title="Authorised Signatories"
                description="Three signing doctors & registration numbers"
                icon={Stamp}
              >
                <DoctorsSection />
              </FormSection>
            </form>

            {/* ===== Right: Live Preview ===== */}
            <div
              className={cn(
                "lg:sticky lg:top-[84px] lg:h-[calc(100vh-104px)]",
                previewMode ? "block" : "hidden lg:block"
              )}
            >
              <div className="mb-2 flex items-center justify-between px-1 no-print">
                <h2 className="text-sm font-semibold text-muted-foreground">
                  Live Preview
                </h2>
                <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
                  A4 · Real-time
                </span>
              </div>
              <div className="h-full overflow-auto rounded-2xl bg-slate-100 p-3 scrollbar-thin dark:bg-slate-900/40 lg:p-5">
                <ReportPreview />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <DownloadButton />
          </div>

          <footer className="no-print mt-8 pb-6 text-center text-xs text-muted-foreground">
            VELS Medical College &amp; Hospital · Digital Discharge Summary
            Generator
          </footer>
        </main>
      </div>
    </FormProvider>
  );
}
