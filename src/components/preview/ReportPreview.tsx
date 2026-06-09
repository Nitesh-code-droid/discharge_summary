"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { Phone } from "lucide-react";

import { formatDate, orDash } from "@/lib/utils";
import type { DischargeData } from "@/lib/schema";

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex flex-col min-w-0">
      <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800/80">
        {label}
      </span>
      <span className="mt-0.5 text-[13px] font-semibold text-slate-800 break-words">{orDash(value)}</span>
    </div>
  );
}

function Block({
  title,
  children,
  value,
}: {
  title: string;
  children?: React.ReactNode;
  value?: string;
}) {
  const hasValue = value !== undefined ? value.trim().length > 0 : true;
  return (
    <section className="mt-5">
      <h3 className="mb-1.5 border-l-[3.5px] border-sky-600 pl-2.5 text-[11px] font-display font-bold uppercase tracking-wider text-sky-950">
        {title}
      </h3>
      <div className="whitespace-pre-line pl-3.5 text-[13px] leading-relaxed text-slate-700 break-words">
        {value !== undefined ? (
          hasValue ? (
            value
          ) : (
            <span className="report-muted italic text-[12px]">—</span>
          )
        ) : (
          children
        )}
      </div>
    </section>
  );
}

export function ReportPreview() {
  const { control } = useFormContext<DischargeData>();
  const d = useWatch({ control }) as DischargeData;

  const meds = (d.medications ?? []).filter(
    (m) => m && (m.name || m.dosage || m.frequency || m.route || m.notes)
  );

  const signingDoctors = (d.signingDoctors ?? []).slice(0, 3);
  while (signingDoctors.length < 3) {
    signingDoctors.push({ name: "", regNo: "" });
  }

  return (
    <div
      id="report-print-area"
      className="report-sheet mx-auto w-full max-w-[794px] rounded-lg p-10 text-[13px] shadow-soft border border-slate-100/50 break-words"
      style={{ minHeight: "1123px" }}
    >
      {/* Hospital Header */}
      <header className="flex items-center gap-5 border-b-[3px] border-sky-800 pb-4">
        {/* Crest Logo — framed professionally */}
        <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-2 ring-1 ring-slate-200/60 shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo_Small.jpeg"
            alt="VELS Medical College & Hospital logo"
            width={80}
            height={80}
            className="h-full w-full rounded-lg object-contain"
          />
        </div>

        {/* Hospital Details */}
        <div className="flex-1 text-center">
          <h1 className="font-display text-2xl font-black tracking-tight text-sky-900 leading-none">
            VELS MEDICAL COLLEGE &amp; HOSPITAL
          </h1>
          <p className="mt-1.5 font-display text-[13px] font-bold uppercase tracking-[0.12em] text-sky-700">
            General Surgery Department
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-slate-500">
            Manjankaranai, Uthukottai taluk, Tiruvallur district - 601102
          </p>
        </div>

        {/* Spacer to keep title centered */}
        <div className="size-20 shrink-0" aria-hidden />
      </header>

      {/* Styled Document Type Badge */}
      <div className="mt-5 text-center">
        <span className="inline-block rounded-full bg-sky-50 px-5 py-1 text-[11.5px] font-display font-extrabold uppercase tracking-[0.25em] text-sky-900 ring-1 ring-sky-100/80">
          Discharge Summary
        </span>
      </div>

      {/* Patient Details Box */}
      <div className="mt-5 grid grid-cols-4 gap-x-6 gap-y-3.5 rounded-xl border border-slate-200 bg-slate-50/40 p-4.5 shadow-[inset_0_1px_2px_rgba(0,0,0,0.015)]">
        <Field label="Patient Name" value={d.patientName} />
        <Field label="Age / Sex" value={d.age} />
        <Field label="Gender" value={d.gender} />
        <Field label="Department" value={d.department} />
        <Field label="Unit" value={d.unit} />
        <Field label="Ward" value={d.ward} />
        <Field label="Bed No." value={d.bedNumber} />
        <Field label="MR No." value={d.mrNumber} />
        <Field label="IP No." value={d.ipNumber} />
        <Field label="Date of Admission" value={formatDate(d.dateOfAdmission)} />
        <Field label="Date of Surgery" value={formatDate(d.dateOfSurgery)} />
        <Field label="Date of Discharge" value={formatDate(d.dateOfDischarge)} />
      </div>

      {/* Medical Sections */}
      <Block title="Final Diagnosis" value={d.finalDiagnosis} />
      <Block title="Surgical Procedure" value={d.surgicalProcedure} />
      <Block title="Operative Procedure (if any)" value={d.operativeProcedure} />
      <Block title="Brief History &amp; Findings" value={d.history} />
      <Block title="Investigations" value={d.investigations} />
      <Block title="Treatment Given" value={d.treatmentGiven} />
      <Block title="Hospital Course" value={d.hospitalCourse} />
      <Block title="Condition at Discharge" value={d.conditionAtDischarge} />

      {/* Medication Table */}
      <section className="mt-5">
        <h3 className="mb-2.5 border-l-[3.5px] border-sky-600 pl-2.5 text-[11px] font-display font-bold uppercase tracking-wider text-sky-950">
          Medications on Discharge
        </h3>
        <table className="w-full text-[12px] border-collapse">
          <thead>
            <tr className="border-y border-slate-200 bg-slate-50/70 text-left font-display text-[10.5px] font-bold uppercase tracking-wider text-sky-900">
              <th className="px-3 py-2 font-semibold">#</th>
              <th className="px-3 py-2 font-semibold">Medication</th>
              <th className="px-3 py-2 font-semibold">Route</th>
              <th className="px-3 py-2 font-semibold">Dosage</th>
              <th className="px-3 py-2 font-semibold">Frequency</th>
              <th className="px-3 py-2 font-semibold">Notes</th>
            </tr>
          </thead>
          <tbody>
            {meds.length > 0 ? (
              meds.map((m, i) => (
                <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/30 transition-colors">
                  <td className="px-3 py-2.5 text-slate-400 font-medium break-words">{i + 1}</td>
                  <td className="px-3 py-2.5 font-bold text-slate-800 break-words">
                    {orDash(m.name)}
                  </td>
                  <td className="px-3 py-2.5 text-slate-600 break-words">{orDash(m.route)}</td>
                  <td className="px-3 py-2.5 text-slate-600 break-words">{orDash(m.dosage)}</td>
                  <td className="px-3 py-2.5 text-slate-600 break-words">{orDash(m.frequency)}</td>
                  <td className="px-3 py-2.5 text-slate-500 font-medium break-words">{orDash(m.notes)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="border-b border-slate-100 px-3 py-4 text-center text-[12px] report-muted italic"
                >
                  No medications listed.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {/* Advice */}
      <Block title="Discharge Advice" value={d.dischargeAdvice} />
      <Block title="Follow Up" >
        <p className="text-slate-700">
          <span className="font-bold text-slate-900">Review Date: </span>
          {formatDate(d.reviewDate)}
        </p>
        <p className="mt-1.5 whitespace-pre-line text-slate-600 font-medium">{orDash(d.followUpInstructions)}</p>
      </Block>

      {/* Signatures — three authorised doctors */}
      <div className="mt-12 grid grid-cols-3 gap-6">
        {signingDoctors.map((doc, i) => (
          <div key={i} className="text-center">
            <div className="h-10 border-b border-slate-300" />
            <p className="mt-2 font-display text-[12.5px] font-bold text-slate-800">{orDash(doc.name)}</p>
            <p className="mt-0.5 text-[10px] font-medium text-slate-400 uppercase tracking-wider">
              Reg. No: {orDash(doc.regNo)}
            </p>
          </div>
        ))}
      </div>

      {/* Info notice line */}
      <div className="mt-8 border-t border-slate-100 pt-3 text-[10.5px] report-muted flex justify-between items-center italic">
        <span>This is a computer-generated discharge summary.</span>
        <span>Generated on {formatDate(new Date().toISOString())}</span>
      </div>

      {/* Emergency Footer */}
      <footer className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-[11px] font-semibold text-white shadow-sm">
        <Phone className="size-4 shrink-0 text-sky-200" />
        <span>
          Emergency / Casualty: <strong className="text-sky-100">044-2266 2222</strong> · Available 24×7 ·
          For appointments call <strong className="text-sky-100">044-2266 1111</strong>
        </span>
      </footer>
    </div>
  );
}
