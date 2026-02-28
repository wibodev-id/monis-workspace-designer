"use client";

import { useState } from "react";
import type { Workspace } from "@/types";

interface Props {
  workspace: Workspace;
  onRentNow: () => void;
}

export default function SummaryPanel({ workspace, onRentNow }: Props) {
  const [billing, setBilling] = useState<"weekly" | "monthly">("weekly");

  const entries = Array.from(workspace.values());
  const weeklyTotal = entries.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const monthlyTotal = Math.round(weeklyTotal * 4 * 0.8);
  const displayTotal = billing === "weekly" ? weeklyTotal : monthlyTotal;
  const isEmpty = entries.length === 0;

  return (
    <div className="flex flex-col h-full glare-panel">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-gray-200">
        <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600 font-heading">
          Your Setup
        </h2>
      </div>

      {/* Billing toggle */}
      <div className="px-4 pt-3">
        <div className="flex bg-gray-100 rounded-lg p-0.5 border border-gray-200">
          <button
            onClick={() => setBilling("weekly")}
            className={`flex-1 text-xs font-medium py-1.5 rounded-md transition-all ${
              billing === "weekly"
                ? "bg-white text-emerald-700 shadow-sm"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setBilling("monthly")}
            className={`flex-1 text-xs font-medium py-1.5 rounded-md transition-all ${
              billing === "monthly"
                ? "bg-white text-emerald-700 shadow-sm"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Monthly <span className="text-[10px] text-emerald-500">-20%</span>
          </button>
        </div>
      </div>

      {/* Item list */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
        {isEmpty ? (
          <p className="text-center text-gray-400 text-sm py-8">
            Nothing selected yet
          </p>
        ) : (
          entries.map(({ product, quantity }) => {
            const price = billing === "weekly"
              ? product.price * quantity
              : Math.round(product.price * quantity * 4 * 0.8);
            return (
              <div
                key={product.id}
                className="flex items-center justify-between py-1.5"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-sm">{product.icon}</span>
                  <span className="text-sm text-gray-600 truncate">
                    {product.name}
                    {quantity > 1 && (
                      <span className="text-gray-400 ml-1">x{quantity}</span>
                    )}
                  </span>
                </div>
                <span className="text-sm text-gray-400 flex-shrink-0 ml-2">
                  {price === 0 ? "Free" : `$${price}`}
                </span>
              </div>
            );
          })
        )}
      </div>

      {/* Total + CTA */}
      <div className="px-4 pb-4 pt-2 border-t border-gray-200 space-y-3">
        {weeklyTotal > 30 && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5 text-center">
            <span className="text-xs text-emerald-700 font-medium">
              Great value setup! 🎉
            </span>
          </div>
        )}

        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">Total</p>
            <p className="text-xs text-gray-500">
              {billing === "monthly" ? "per month" : "per week"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-emerald-600 font-heading leading-none">
              ${displayTotal}
            </p>
            {billing === "monthly" && (
              <p className="text-[10px] text-gray-400 line-through mt-0.5">
                ${weeklyTotal * 4}/mo
              </p>
            )}
          </div>
        </div>

        <button
          onClick={onRentNow}
          disabled={isEmpty}
          className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
            isEmpty
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-600/30 active:scale-[0.97]"
          }`}
        >
          Rent Your Setup!
        </button>

        <p className="text-center text-[10px] text-gray-400">
          Next day delivery in Bali ⚡
        </p>
      </div>
    </div>
  );
}
