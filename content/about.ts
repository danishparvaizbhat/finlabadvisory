import type { StaticImageData } from "next/image";
import headshot from "@/assets/danish-parvaiz.jpg";

export const founder: {
  name: string;
  role: string;
  /** To change the photo, replace assets/danish-parvaiz.jpg (portrait, 4:5). Null shows a placeholder. */
  headshot: StaticImageData | null;
  linkedIn: string | null;
} = {
  name: "Danish Parvaiz",
  role: "Principal, FinLab Advisory",
  headshot,
  linkedIn: null, // TODO(Danish): supply your LinkedIn profile address, if you want it linked.
};

export const about = {
  title: "Finance leadership from someone who has done each of the jobs.",
  lead: "Danish Parvaiz leads FinLab Advisory, a fractional CFO and financial advisory practice in Oakville, Ontario.",
  background: {
    title: "Background",
    paragraphs: [
      "Danish has spent 20+ years working as a CFO, VP Finance, Director FP&A and Corporate Controller. Those roles spanned four continents and five sectors: financial services, insurance, manufacturing, SaaS and fintech, and telecom.",
      "Each seat teaches something different. A controller learns how numbers go wrong. An FP&A lead learns which ones predict what comes next. A CFO has to decide what to do about it. FinLab Advisory brings all three views to companies that need them, but not in three full-time hires.",
    ],
  },
  roles: {
    title: "Roles held",
    items: [
      { name: "Chief Financial Officer", focus: "Strategy, capital and the board" },
      { name: "VP Finance", focus: "Running the finance function" },
      { name: "Director FP&A", focus: "Budgets, forecasts and analysis" },
      { name: "Corporate Controller", focus: "Close, controls and reporting" },
    ],
  },
  credentials: {
    title: "Credentials",
    // TODO(Danish): confirm the body that issued your CMA and how it must be shown in Ontario.
    items: [
      { name: "CMA", detail: "Professional designation" },
      { name: "MBA", detail: "University of Kent" },
      { name: "IFRS Diploma", detail: "EY/ACCA" },
    ],
  },
  // Facts confirmed by Danish on 2026-12-27.
  technology: {
    title: "ERP and AI experience",
    body: "Danish has worked with finance systems from both sides: putting them in, and relying on them to close the books and report.",
    groups: [
      {
        name: "ERP and accounting systems",
        tools: ["SAP", "Oracle ERP", "NetSuite", "Microsoft Dynamics", "QuickBooks", "Sage"],
        work: [
          "Led and co-led ERP implementations",
          "Represented finance on ERP projects",
          "Built reporting from ERP data",
          "Ran month-end close and accounting",
        ],
      },
      {
        name: "AI tools in finance",
        tools: ["Claude", "ChatGPT", "Microsoft Copilot", "AI features built into ERP systems"],
        work: [
          "Reporting and variance commentary",
          "Accounting tasks",
          "Forecasting and financial models",
          "Leading AI adoption",
        ],
      },
    ],
  },
  // TODO(Danish): confirm that this reflects how you work.
  approach: {
    title: "Approach",
    items: [
      {
        name: "Start with the decision",
        body: "A report is only useful if someone does something with it. We ask what you need to decide, then build the numbers around that.",
      },
      {
        name: "Fix the foundation first",
        body: "A forecast built on unreliable actuals is a guess. If the close needs work, we say so before we build on top of it.",
      },
      {
        name: "Say it plainly",
        body: "You should not need a finance degree to read your own results. We explain what changed, why, and what we would do.",
      },
      {
        name: "Leave it stronger",
        body: "Models, templates and procedures should make sense to your team, so the work does not depend on us being in the room.",
      },
    ],
  },
};
