"use client";

import { useEffect } from "react";
import type { Workspace } from "@/types";

interface Props {
  workspace: Workspace;
  isOpen: boolean;
  onClose: () => void;
}

export default function RentModal({ workspace, isOpen, onClose }: Props) {
  const entries = Array.from(workspace.values());
  const weeklyTotal = entries.reduce((s, i) => s + i.product.price * i.quantity, 0);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md animate-fadeIn" />

      <div
        className="relative bg-white border border-gray-200 rounded-2xl max-w-md w-full shadow-2xl shadow-emerald-500/10 animate-modalIn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors z-10"
        >
          ✕
        </button>

        <div className="p-6">
          <div className="text-center mb-5">
            <div className="text-4xl mb-2">🚀</div>
            <h2 className="text-xl font-bold text-gray-900 font-heading">
              Your workspace is ready!
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Complete your rental on monis.rent
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 mb-4 max-h-52 overflow-y-auto space-y-2">
            {entries.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <span>{product.icon}</span>
                  <span className="text-gray-700 truncate">
                    {product.name}
                    {quantity > 1 && <span className="text-gray-400"> x{quantity}</span>}
                  </span>
                </div>
                <span className="text-gray-400 flex-shrink-0 ml-2">
                  {product.price === 0 ? "Free" : `$${product.price * quantity}/wk`}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between py-3 border-t border-gray-200 mb-4">
            <span className="text-sm font-semibold text-gray-700">Total per week</span>
            <span className="text-2xl font-bold text-emerald-600 font-heading">${weeklyTotal}</span>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5 mb-5 text-center">
            <p className="text-sm text-emerald-700 font-medium">
              ⚡ Next day delivery in Bali
            </p>
            <p className="text-[11px] text-emerald-600/60 mt-0.5">
              Free setup &amp; installation included
            </p>
          </div>

          <a
            href="https://my.monis.rent"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl transition-all active:scale-[0.97] shadow-lg shadow-emerald-500/25 text-sm"
          >
            Complete Rental on monis.rent &rarr;
          </a>

          <p className="text-center text-[10px] text-gray-400 mt-3">
            You&apos;ll be redirected to our rental platform
          </p>
        </div>
      </div>
    </div>
  );
}
