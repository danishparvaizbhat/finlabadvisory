/**
 * A deliberately simple 13-week cash model for the home page explorer.
 * The company is made up. All amounts are in dollars.
 */
export const WEEKS = 13;

export const exampleCompany = {
  openingCash: 120_000,
  weeklySales: 50_000,
  /** Customers pay this many weeks after the sale. */
  paymentWeeks: 4,
  /** Materials and other direct costs, paid in the week of the sale. */
  directCostRate: 0.5,
  weeklyOverhead: 7_500,
  /** Paid every second week. */
  payroll: 32_000,
  /** Full cost of one new hire for each payroll. */
  hirePayroll: 3_400,
} as const;

export type Scenario = {
  /** Extra weeks customers take to pay for new sales. */
  delayWeeks: number;
  /** Change in weekly sales from week 1, in percent. */
  salesChange: number;
  hires: number;
};

export const currentPlan: Scenario = { delayWeeks: 0, salesChange: 0, hires: 0 };

/** Cash at the end of each week, starting with today's balance at index 0. */
export function projectCash({ delayWeeks, salesChange, hires }: Scenario): number[] {
  const company = exampleCompany;
  const newSales = company.weeklySales * (1 + salesChange / 100);
  let cash: number = company.openingCash;
  const balances = [cash];

  for (let week = 1; week <= WEEKS; week++) {
    // Sales made before today are still paid on the usual terms.
    const fromOldSales = week <= company.paymentWeeks ? company.weeklySales : 0;
    const fromNewSales = week > company.paymentWeeks + delayWeeks ? newSales : 0;
    const payroll = week % 2 === 0 ? company.payroll + hires * company.hirePayroll : 0;
    const paid = newSales * company.directCostRate + company.weeklyOverhead + payroll;
    cash = Math.round(cash + fromOldSales + fromNewSales - paid);
    balances.push(cash);
  }
  return balances;
}

export function lowestPoint(balances: readonly number[]) {
  const amount = Math.min(...balances);
  return { amount, week: balances.indexOf(amount) };
}

export const formatDollars = (amount: number) =>
  `${amount < 0 ? "−" : ""}$${Math.abs(Math.round(amount)).toString().replace(/\B(?=(\d{3})+$)/g, ",")}`;
