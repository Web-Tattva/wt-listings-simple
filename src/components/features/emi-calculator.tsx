"use client";

import { useMemo, useState } from "react";

import { calculateEmi, formatInr } from "@/lib/emi";
import type { UiStrings } from "@/lib/schema";

type EmiCalculatorProps = {
  price: number;
  copy: UiStrings["emi"];
  defaultRate?: number;
  defaultTenureYears?: number;
  maxTenureYears?: number;
};

export function EmiCalculator({
  price,
  copy,
  defaultRate = 9.25,
  defaultTenureYears = 5,
  maxTenureYears = 7,
}: EmiCalculatorProps) {
  const [downPercent, setDownPercent] = useState(20);
  const [rate, setRate] = useState(defaultRate);
  const [tenure, setTenure] = useState(defaultTenureYears);

  const emi = useMemo(
    () => calculateEmi(price, downPercent, rate, tenure),
    [price, downPercent, rate, tenure],
  );

  return (
    <div className="rounded-lg border bg-card p-5 shadow-sm">
      <h2 className="font-heading text-lg font-semibold">{copy.heading}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{copy.subtitle}</p>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{copy.priceLabel}</span>
            <span className="font-semibold">{formatInr(price)}</span>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-sm">
              <label htmlFor="emi-down" className="text-muted-foreground">
                {copy.downPaymentLabel}
              </label>
              <span className="font-medium">
                {downPercent}% ({formatInr((price * downPercent) / 100)})
              </span>
            </div>
            <input
              id="emi-down"
              type="range"
              min={10}
              max={70}
              step={5}
              value={downPercent}
              onChange={(e) => setDownPercent(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-sm">
              <label htmlFor="emi-rate" className="text-muted-foreground">
                {copy.rateLabel}
              </label>
              <span className="font-medium">{rate.toFixed(2)}%</span>
            </div>
            <input
              id="emi-rate"
              type="range"
              min={7}
              max={16}
              step={0.25}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-sm">
              <label htmlFor="emi-tenure" className="text-muted-foreground">
                {copy.tenureLabel}
              </label>
              <span className="font-medium">
                {tenure} {copy.yearsUnit}
              </span>
            </div>
            <input
              id="emi-tenure"
              type="range"
              min={1}
              max={maxTenureYears}
              step={1}
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg border bg-surface p-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {copy.monthlyEmiLabel}
            </p>
            <p className="mt-1 font-heading text-3xl font-bold text-primary">
              {formatInr(emi.monthlyEmi)}
            </p>
          </div>

          <dl className="mt-4 space-y-2 border-t pt-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">{copy.loanAmountLabel}</dt>
              <dd className="font-medium">{formatInr(emi.loanAmount)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">{copy.totalInterestLabel}</dt>
              <dd className="font-medium">{formatInr(emi.totalInterest)}</dd>
            </div>
          </dl>

          <p className="mt-3 text-xs text-muted-foreground">{copy.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
