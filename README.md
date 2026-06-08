# VELS — Digital Discharge Summary Generator

A modern, frontend-only **Hospital Discharge Summary Report Generator** for VELS Medical
College & Hospital. Fill in a clean, sectioned form on the left and watch an A4 discharge
report build itself in real time on the right — then export it to PDF or print it.

> No authentication · No database · No backend. Everything runs in the browser.

## ✨ Features

- **Split-screen layout** — collapsible form on the left, live A4 report preview on the right.
- **Real-time preview** — the report updates as you type.
- **6 form sections** — Patient Info, Admission, Medical Info, Treatment, Medications, Follow-up.
- **Dynamic medication table** — add/remove rows with animated transitions.
- **PDF export** (`html2pdf.js`) preserving the exact A4 layout, plus native **Print**.
- **Save / Load JSON** — persist and reload a draft locally.
- **Auto-fill demo data**, **character counters**, and a **completion progress bar**.
- **Dark mode** (black + sky-blue theme) and a mobile **preview toggle**.
- Polished **Framer Motion** animations throughout (fade-in, slide-up, expand/collapse, micro-interactions).

## 🧱 Tech Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion ·
Shadcn-style UI · React Hook Form · Zod · html2pdf.js

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## 📁 Project Structure

```
src/
  app/
    layout.tsx              # Root layout + ThemeProvider + fonts
    page.tsx                # Split-screen page, form provider, sections
    globals.css             # Theme tokens (light/dark) + print/A4 styles
  components/
    Header.tsx              # Animated hospital header
    Toolbar.tsx             # PDF / Print / Demo / JSON / Clear actions
    ProgressIndicator.tsx   # Animated completion bar
    FormSection.tsx         # Collapsible animated section wrapper
    ThemeProvider.tsx
    ThemeToggle.tsx
    fields/                 # RHF-bound TextField / TextAreaField / SelectField
    sections/               # The 6 form-section bodies + medications table
    preview/ReportPreview.tsx  # The live A4 discharge sheet
    ui/                     # button, card, input, textarea, label, select
  lib/
    schema.ts               # Zod schema + defaults + demo medication shape
    demo-data.ts            # Auto-fill sample patient
    report-io.ts            # PDF generation + JSON save/load
    utils.ts                # cn(), date + placeholder helpers
  types/html2pdf.d.ts       # Module typings for html2pdf.js
```

## 🖨️ PDF / Print Notes

- **Download PDF** rasterises the `#report-print-area` node to an A4 PDF.
- **Print** uses CSS `@media print` rules that isolate the report sheet.
- The report sheet always renders in print colors (dark mode does not affect output).

---

Frontend-only demo. Hospital address and contact numbers are placeholders.
