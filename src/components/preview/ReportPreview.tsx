"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { Phone } from "lucide-react";

import { formatDate, orDash } from "@/lib/utils";
import type { DischargeData } from "@/lib/schema";

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[9px] font-semibold uppercase tracking-wider report-muted">
        {label}
      </span>
      <span className="text-[11px] font-medium">{orDash(value)}</span>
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
    <section className="mt-3">
      <h3 className="mb-1 border-l-[3px] border-sky-600 pl-2 text-[10px] font-bold uppercase tracking-wider report-accent">
        {title}
      </h3>
      <div className="whitespace-pre-line pl-2 text-[11px] leading-relaxed">
        {value !== undefined ? (
          hasValue ? (
            value
          ) : (
            <span className="report-muted italic">—</span>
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
      className="report-sheet mx-auto w-full max-w-[794px] rounded-sm p-8 text-[11px] shadow-soft"
      style={{ minHeight: "1123px" }}
    >
      {/* Hospital Header */}
      <header className="flex items-center gap-4 border-b-2 border-sky-700 pb-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt="VELS Medical College & Hospital logo"
          width={112}
          height={112}
          className="size-28 shrink-0 object-contain"
        />
        <div className="flex-1 text-center">
          <h1 className="text-xl font-extrabold tracking-tight text-sky-800">
            VELS Medical College &amp; Hospital
          </h1>
          <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-sky-700">
            General Surgery Department
          </p>
          <p className="text-[10px] report-muted">
           Manjankaranai, Uthukottai taluk, Tiruvallur district - 601102
          </p>
          <p className="mt-0.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-sky-700">
            Discharge Summary
          </p>
        </div>
        {/* Spacer to keep the title block visually centred */}
        <div className="size-28 shrink-0" aria-hidden />
      </header>

      {/* Patient Details Table */}
      <div className="mt-3 grid grid-cols-4 gap-x-4 gap-y-2 rounded-md border border-slate-300 bg-slate-50/70 p-3">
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
      <Block title="Brief History & Findings" value={d.history} />
      <Block title="Investigations" value={d.investigations} />
      <Block title="Treatment Given" value={d.treatmentGiven} />
      <Block title="Hospital Course" value={d.hospitalCourse} />
      <Block title="Condition at Discharge" value={d.conditionAtDischarge} />

      {/* Medication Table */}
      <section className="mt-3">
        <h3 className="mb-1 border-l-[3px] border-sky-600 pl-2 text-[10px] font-bold uppercase tracking-wider report-accent">
          Medications on Discharge
        </h3>
        <table className="w-full text-[10px]">
          <thead>
            <tr className="bg-sky-700 text-left text-white">
              <th className="border border-sky-800 px-2 py-1 font-semibold">#</th>
              <th className="border border-sky-800 px-2 py-1 font-semibold">Medication</th>
              <th className="border border-sky-800 px-2 py-1 font-semibold">Route</th>
              <th className="border border-sky-800 px-2 py-1 font-semibold">Dosage</th>
              <th className="border border-sky-800 px-2 py-1 font-semibold">Frequency</th>
              <th className="border border-sky-800 px-2 py-1 font-semibold">Notes</th>
            </tr>
          </thead>
          <tbody>
            {meds.length > 0 ? (
              meds.map((m, i) => (
                <tr key={i} className={i % 2 ? "bg-slate-50" : "bg-white"}>
                  <td className="border border-slate-300 px-2 py-1">{i + 1}</td>
                  <td className="border border-slate-300 px-2 py-1 font-medium">
                    {orDash(m.name)}
                  </td>
                  <td className="border border-slate-300 px-2 py-1">{orDash(m.route)}</td>
                  <td className="border border-slate-300 px-2 py-1">{orDash(m.dosage)}</td>
                  <td className="border border-slate-300 px-2 py-1">{orDash(m.frequency)}</td>
                  <td className="border border-slate-300 px-2 py-1">{orDash(m.notes)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="border border-slate-300 px-2 py-3 text-center report-muted italic"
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
        <p>
          <span className="font-semibold">Review Date: </span>
          {formatDate(d.reviewDate)}
        </p>
        <p className="mt-1 whitespace-pre-line">{orDash(d.followUpInstructions)}</p>
      </Block>

      {/* Signatures — three authorised doctors */}
      <div className="mt-10 grid grid-cols-3 gap-4">
        {signingDoctors.map((doc, i) => (
          <div key={i} className="text-center">
            <div className="h-10 border-b border-slate-400" />
            <p className="mt-1 text-[11px] font-semibold">{orDash(doc.name)}</p>
            <p className="text-[9px] report-muted">
              Reg. No: {orDash(doc.regNo)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 text-[10px] report-muted">
        <p>This is a computer-generated discharge summary.</p>
        <p>Generated on {formatDate(new Date().toISOString())}.</p>
      </div>

      {/* Emergency Footer */}
      <footer className="mt-6 flex items-center justify-center gap-2 rounded-md bg-sky-700 px-3 py-2 text-[10px] font-medium text-white">
        <Phone className="size-3.5" />
        <span>
          Emergency / Casualty: <strong>044-2266 2222</strong> · Available 24×7 ·
          For appointments call 044-2266 1111
        </span>
      </footer>
    </div>
  );
}
