import { serviceBoundary } from "./services";

export const hero = {
  title: "Senior finance leadership, without the full-time hire.",
  body: "FinLab Advisory gives owners, founders and CEOs an experienced finance lead: clearer cash visibility, a faster close, and reporting your board can act on.",
  secondary: { label: "See our services", href: "/services" },
};

export const problems = {
  title: "You have accounting. You still don’t have answers.",
  body: "Most companies call for a CFO when one of these starts to slow them down.",
  items: [
    {
      problem: "Cash is a surprise, good or bad.",
      outcome: "A forward view of cash, so you can plan hiring, inventory and debt with confidence.",
    },
    {
      problem: "Month-end takes so long the numbers are history.",
      outcome: "A shorter, calmer close, with results while you can still act on them.",
    },
    {
      problem: "Big decisions rest on a gut feeling and a spreadsheet.",
      outcome: "Scenarios that show what each choice does to margin, cash and risk.",
    },
    {
      problem: "Board and lender reports are a scramble.",
      outcome: "One consistent package, with commentary that explains what changed and why.",
    },
  ],
};

export const cashExplorer = {
  title: "See a cash problem before it arrives",
  body: "Move the sliders and watch 13 weeks of cash respond. A forecast built on your own numbers lets you test a decision before you make it.",
  sliders: {
    delay: "Customers pay later by",
    sales: "Weekly sales change by",
    hires: "New hires",
  },
  /** Where the sliders sit when the page opens. */
  start: { delayWeeks: 2, salesChange: 10, hires: 1 },
  reset: "Reset to the current plan",
  note: "This is a simplified example of a made-up company, not advice. Nothing you change here is saved or sent.",
  messages: {
    short: (week: number) =>
      `Cash runs out in week ${week}. Seen today, that leaves time to collect sooner, delay a cost or arrange financing.`,
    growth: "Higher sales use cash first. The costs come now, and customers pay weeks later.",
    tight: "Cash stays positive, but there is little room for a surprise.",
    steady: "Cash stays comfortable in this scenario. Try a late payment or a few new hires.",
  },
};

export const servicesIntro = {
  title: "How we help",
  body: "Start with the gap that costs you most. Add or reduce support as the business changes.",
};

export const aiInFinance = {
  title: "AI in finance, put to work carefully",
  body: "AI tools can take on much of the repetitive work in accounting and reporting. We help you choose where to use them, plan how they connect to the systems you already run, and keep the numbers reliable.",
  areas: [
    {
      name: "Transformation",
      body: "Find the finance work worth changing first, redesign the process, and bring your team along with it.",
    },
    {
      name: "Integration",
      body: "Plan and oversee how AI tools connect with your ERP, bank, payroll and other finance data, working with your IT team or vendor.",
    },
    {
      name: "ERP reporting and accounting",
      body: "Use AI with your ERP data to code transactions, match accounts, flag exceptions and draft report commentary.",
    },
  ],
  control: "AI drafts, matches and flags. A person reviews and approves.",
  link: { label: "See what is included", href: "/services#ai-finance" },
};

export const process = {
  title: "How it works",
  steps: [
    {
      name: "Talk",
      body: "A first consultation about your business, what is not working, and whether we are the right fit.",
    },
    {
      name: "Diagnose",
      body: "A fixed-scope review of your reporting, close, cash and forecasts to find what matters most.",
    },
    {
      name: "Plan",
      body: "An agreed scope with priorities, owners and dates. You know what you will get and when.",
    },
    {
      name: "Run",
      body: "A steady rhythm of closing, reporting and review, adjusted as your needs change.",
    },
  ],
};

export const industries = {
  title: "Industries we know",
  body: "Experience in sectors with very different margins, regulation and cash cycles.",
  items: ["Financial services", "Insurance", "Manufacturing", "SaaS and fintech", "Telecom"],
};

export const founderIntro = {
  title: "Led by Danish Parvaiz",
  body: "Danish has spent 20+ years in CFO, VP Finance, Director FP&A and Corporate Controller roles on four continents. That range matters: the person helping you set strategy also knows how the close, the forecast and the audit file get done.",
  link: { label: "More about Danish", href: "/about" },
};

export type Faq = { question: string; answer: string };

export const faqs: readonly Faq[] = [
  {
    question: "What is a fractional CFO?",
    answer:
      "A senior finance leader who works with your company part-time. You get CFO-level judgment on cash, planning, reporting and financing decisions without the cost of a full-time executive.",
  },
  {
    question: "How is this different from my accountant or bookkeeper?",
    answer:
      "Your bookkeeper and accountant keep the records right and handle year-end and tax. A fractional CFO works alongside them and uses those numbers to look ahead: what is changing, what to do about it, and what it means for cash.",
  },
  {
    question: "Who do you work with?",
    answer:
      "Owners, founders, CEOs and PE-backed companies that need senior finance leadership but not a full-time hire. Our industry experience covers financial services, insurance, manufacturing, SaaS and fintech, and telecom.",
  },
  {
    question: "Can AI replace my finance team?",
    answer:
      "No. AI tools are useful for repetitive work such as coding, matching and first drafts, but they make mistakes. People still need to review the output, make the judgment calls and answer for the numbers.",
  },
  {
    question: "Do you work on site or remotely?",
    answer:
      "Mainly remotely, with on-site visits by arrangement. The practice is based in Oakville, Ontario, and serves companies in Canada and the USA, and remote clients elsewhere.",
  },
  {
    question: "Do you provide audits, tax filing or investment advice?",
    answer: `No. ${serviceBoundary}`,
  },
  {
    question: "What does it cost?",
    answer:
      "It depends on the scope and how much time you need. The first consultation is the place to work that out, based on what your company needs.",
  },
];

export const finalCta = {
  title: "Bring the question that keeps coming back.",
  body: "Cash, close, forecast or board. Tell us what you need to see more clearly, and we will talk through where to start.",
};
