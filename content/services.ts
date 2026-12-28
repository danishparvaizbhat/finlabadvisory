export type ServiceId =
  | "fractional-cfo"
  | "fpa"
  | "board-reporting"
  | "controller"
  | "audit-readiness"
  | "cash-flow"
  | "ai-finance";

export type Service = {
  id: ServiceId;
  name: string;
  /** One line for the home page and the top of the service section. */
  outcome: string;
  suits: string;
  included: readonly string[];
  deliverables: readonly string[];
};

export const services: readonly Service[] = [
  {
    id: "fractional-cfo",
    name: "Fractional CFO",
    outcome: "A senior finance lead at the table when the big decisions are made.",
    suits:
      "Companies whose decisions have outgrown their bookkeeping, but that don’t need or can’t yet justify a full-time CFO.",
    included: [
      "Financial strategy and planning with the owner or CEO",
      "Regular review of results, risks and priorities",
      "Support with lender, investor and board conversations",
      "Direction for your existing finance staff and outside accountants",
    ],
    deliverables: [
      "Finance priorities and action plan",
      "Monthly management review",
      "Decision papers for major spending, hiring or pricing choices",
    ],
  },
  {
    id: "fpa",
    name: "FP&A, budgeting and forecasting",
    outcome: "A budget people use, and a forecast that keeps up with the business.",
    suits:
      "Leadership teams that build a budget once a year, then stop trusting it a few months in.",
    included: [
      "A driver-based budget built with the people who own the numbers",
      "Rolling forecasts and scenario planning",
      "Budget-to-actual analysis that explains why, not only what",
      "Review of pricing, margin and unit economics",
    ],
    deliverables: [
      "Annual operating budget",
      "Rolling forecast model",
      "Scenario comparison",
      "Monthly variance commentary",
    ],
  },
  {
    id: "board-reporting",
    name: "Board and investor reporting",
    outcome: "Reporting that answers the board’s questions before they are asked.",
    suits:
      "PE-backed companies, and founders who report to a board, investors or lenders on a set schedule.",
    included: [
      "Agreement on the measures that matter and how each is defined",
      "Board and investor packages with clear commentary",
      "Lender and covenant reporting support",
      "Preparation for board meetings and investor questions",
    ],
    deliverables: [
      "Board-ready reporting package",
      "KPI definitions and dashboard",
      "Investor or lender update",
    ],
  },
  {
    id: "controller",
    name: "Controller oversight and month-end close",
    outcome: "A faster close, and numbers you don’t have to second-guess.",
    suits:
      "Companies where month-end drags on, results change after they are reported, or one person holds all the knowledge.",
    included: [
      "Review of the current close, from cut-off to reporting",
      "A close calendar with clear owners and deadlines",
      "Balance sheet reconciliations and review",
      "Practical controls and coaching for the finance team",
    ],
    deliverables: [
      "Close calendar and checklist",
      "Reconciliation and review templates",
      "Review of monthly management financial statements",
      "Documented finance procedures",
    ],
  },
  {
    id: "audit-readiness",
    name: "Audit readiness and IFRS support",
    outcome: "Fewer surprises when the auditors arrive.",
    suits:
      "Companies facing a first audit, a change in reporting framework, or a list of issues from the last one.",
    included: [
      "A readiness review ahead of your external audit",
      "Support with accounting positions in complex areas",
      "IFRS technical support and disclosure preparation",
      "Coordination with your external auditors",
    ],
    deliverables: [
      "Readiness gap list and plan",
      "Audit file and supporting schedules",
      "Support with accounting position papers",
      "Support with financial statement notes",
    ],
  },
  {
    id: "cash-flow",
    name: "Cash flow and working capital",
    outcome: "Know what is coming in, what is going out, and when it gets tight.",
    suits:
      "Growing or seasonal businesses that look profitable on paper but still feel short of cash.",
    included: [
      "Short-term cash forecasting",
      "Review of receivables, payables and inventory",
      "Cash planning for growth, debt and capital spending",
      "Early-warning measures for tight periods",
    ],
    deliverables: [
      "13-week cash flow forecast",
      "Working capital action plan",
      "Cash report template and regular review",
    ],
  },
  {
    id: "ai-finance",
    name: "AI in finance and ERP",
    outcome: "Less manual work in accounting and reporting, with people still in control.",
    suits:
      "Companies whose finance team spends its time re-keying, matching and formatting, or that own an ERP but still run reporting from spreadsheets.",
    included: [
      "Finance transformation: a review of where AI helps, where it doesn’t, and what to fix first",
      "Integration: planning and overseeing how AI tools connect with your ERP, bank, payroll and other finance data, working with your IT team or vendor",
      "ERP reporting: management reports, variance analysis and first-draft commentary",
      "ERP accounting: transaction coding, reconciliations and exception checks",
      "Review steps, access rules and training for the finance team",
    ],
    deliverables: [
      "AI readiness review and roadmap",
      "Integration and data plan",
      "Pilot plan for one finance process",
      "ERP reporting pack",
      "AI use and review policy for finance",
    ],
  },
];

export const serviceBoundary =
  "FinLab Advisory does not provide audit opinions, tax filing or investment advice. We work alongside the auditors, tax advisors and other professionals you already use.";
