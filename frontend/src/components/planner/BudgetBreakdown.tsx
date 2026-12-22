"use client";

import { RotateCcw, Wallet } from "lucide-react";
import { Input } from "@/components/ui/input";
import { formatInr } from "@/data/planner";
import type { BudgetLineItem, BudgetLineKey } from "@/types/trip-planner";

interface BudgetBreakdownProps {
  items: BudgetLineItem[];
  travellers: number;
  budgetCategoryLabel: string;
  onUpdateAmount: (key: BudgetLineKey, amountGroup: number) => void;
  onResetBudget: () => void;
}

export function BudgetBreakdown({
  items,
  travellers,
  budgetCategoryLabel,
  onUpdateAmount,
  onResetBudget,
}: BudgetBreakdownProps) {
  const totalGroup = items.reduce((sum, item) => sum + item.amountGroup, 0);
  const perPerson = Math.round(totalGroup / Math.max(1, travellers));

  return (
    <section
      aria-labelledby="budget-heading"
      className="rounded-2xl border border-ucg-mist bg-card p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-ucg-mist pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ucg-teal/75">
            Illustrative Cost Planner
          </p>
          <h2
            id="budget-heading"
            className="mt-1.5 flex items-center gap-2 font-heading text-2xl font-bold text-ucg-teal"
          >
            <Wallet className="size-5" aria-hidden="true" />
            Budget breakdown ({budgetCategoryLabel})
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-ucg-charcoal/75">
            All figures are illustrative sample estimates (not live hotel or
            transport fares). Edit any category below to fit your plans.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetBudget}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full border border-ucg-mist bg-ucg-ivory px-3.5 py-1.5 text-xs font-semibold text-ucg-teal hover:bg-ucg-mist transition-colors"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reset estimates
        </button>
      </div>

      {/* Summary Totals */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-ucg-teal/20 bg-ucg-teal text-ucg-ivory p-4">
          <p className="text-xs uppercase tracking-wider text-ucg-champagne">
            Total Estimated Budget ({travellers}{" "}
            {travellers === 1 ? "traveller" : "travellers"})
          </p>
          <p className="mt-1.5 font-heading text-2xl font-bold">
            {formatInr(totalGroup)}
          </p>
        </div>

        <div className="rounded-xl border border-ucg-mist bg-ucg-ivory/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/65">
            Estimated Per Person
          </p>
          <p className="mt-1.5 font-heading text-2xl font-bold text-ucg-teal">
            {formatInr(perPerson)}
          </p>
        </div>

        <div className="rounded-xl border border-ucg-mist bg-ucg-ivory/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ucg-charcoal/65">
            Selected Comfort Tier
          </p>
          <p className="mt-1.5 font-heading text-lg font-bold text-ucg-teal">
            {budgetCategoryLabel}
          </p>
        </div>
      </div>

      {/* Editable Breakdown Rows */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.key}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-ucg-mist bg-ucg-ivory/65 p-4"
          >
            <div>
              <label
                htmlFor={`budget-edit-${item.key}`}
                className="font-heading text-sm font-bold text-ucg-teal"
              >
                {item.label}
              </label>
              <p className="text-xs text-ucg-charcoal/70">{item.note}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-semibold text-ucg-charcoal/70">
                INR
              </span>
              <Input
                id={`budget-edit-${item.key}`}
                type="number"
                min={0}
                step={100}
                value={item.amountGroup}
                onChange={(e) =>
                  onUpdateAmount(
                    item.key,
                    Math.max(0, Number(e.target.value) || 0)
                  )
                }
                className="h-10 w-32 rounded-xl border-[#DCE1D8] bg-[#FBF9F4] text-right text-sm font-semibold text-ucg-teal"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
