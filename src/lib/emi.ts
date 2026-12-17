/**
 * Pure INR EMI calculation + Indian Rupee formatting.
 */
export type EmiBreakdown = {
  loanAmount: number;
  monthlyEmi: number;
  totalInterest: number;
  totalPayable: number;
};

export function calculateEmi(
  price: number,
  downPaymentPercent: number,
  annualRatePercent: number,
  tenureYears: number,
): EmiBreakdown {
  const safePrice = Math.max(0, price);
  const downPayment = (safePrice * Math.min(90, Math.max(0, downPaymentPercent))) / 100;
  const principal = Math.max(0, Math.round(safePrice - downPayment));
  const months = Math.max(1, Math.round(tenureYears * 12));
  const monthlyRate = Math.max(0, annualRatePercent) / 12 / 100;

  if (principal === 0) {
    return { loanAmount: 0, monthlyEmi: 0, totalInterest: 0, totalPayable: 0 };
  }

  if (monthlyRate === 0) {
    const monthlyEmi = Math.round(principal / months);
    return {
      loanAmount: principal,
      monthlyEmi,
      totalInterest: 0,
      totalPayable: principal,
    };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyEmi = Math.round((principal * monthlyRate * factor) / (factor - 1));
  const totalPayable = monthlyEmi * months;
  const totalInterest = Math.max(0, totalPayable - principal);

  return {
    loanAmount: principal,
    monthlyEmi,
    totalInterest,
    totalPayable,
  };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}
