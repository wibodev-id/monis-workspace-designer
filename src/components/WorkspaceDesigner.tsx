"use client";

import { useState, useMemo, useCallback } from "react";
import type { Product, Workspace } from "@/types";
import ProductSelector from "./ProductSelector";
import WorkspacePreview from "./WorkspacePreview";
import SummaryPanel from "./SummaryPanel";
import RentModal from "./RentModal";
import PhotoModal from "./PhotoModal";

export default function WorkspaceDesigner() {
  const [workspace, setWorkspace] = useState<Workspace>(new Map());
  const [showRentModal, setShowRentModal] = useState(false);
  const [photoProduct, setPhotoProduct] = useState<Product | null>(null);
  const [mobileView, setMobileView] = useState<"build" | "preview" | "summary">("build");

  const totalMonitors = useMemo(() => {
    return Array.from(workspace.values())
      .filter((i) => i.product.category === "monitor")
      .reduce((s, i) => s + i.quantity, 0);
  }, [workspace]);

  const totalPrice = useMemo(() => {
    return Array.from(workspace.values()).reduce(
      (s, i) => s + i.product.price * i.quantity, 0
    );
  }, [workspace]);

  const itemCount = workspace.size;

  const handleSelect = useCallback((product: Product) => {
    setWorkspace((prev) => {
      const next = new Map(prev);

      if (product.mode === "radio") {
        Array.from(next.entries()).forEach(([id, item]) => {
          if (item.product.category === product.category) {
            next.delete(id);
          }
        });
        next.set(product.id, { product, quantity: 1 });
      } else if (product.mode === "additive") {
        const currentTotal = Array.from(next.values())
          .filter((i) => i.product.category === "monitor")
          .reduce((s, i) => s + i.quantity, 0);
        if (currentTotal >= 3) return prev;

        const existing = next.get(product.id);
        if (existing) {
          next.set(product.id, { product, quantity: existing.quantity + 1 });
        } else {
          next.set(product.id, { product, quantity: 1 });
        }
      } else {
        if (next.has(product.id)) {
          next.delete(product.id);
        } else {
          next.set(product.id, { product, quantity: 1 });
        }
      }

      return next;
    });
  }, []);

  const handleRemove = useCallback((productId: string) => {
    setWorkspace((prev) => {
      const next = new Map(prev);
      const existing = next.get(productId);
      if (existing) {
        if (existing.product.mode === "additive" && existing.quantity > 1) {
          next.set(productId, { ...existing, quantity: existing.quantity - 1 });
        } else {
          next.delete(productId);
        }
      }
      return next;
    });
  }, []);

  return (
    <div className="flex flex-col h-screen bg-[#fafbfc] text-gray-900 overflow-hidden glare-main">
      {/* Header */}
      <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-gray-200 flex-shrink-0 bg-white/80 backdrop-blur-xl z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-500/20">
            <span className="text-white font-black text-sm">M</span>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight font-heading text-gray-900">
              monis<span className="text-emerald-500">.rent</span>
            </h1>
            <p className="text-[10px] text-gray-400 -mt-0.5 hidden sm:block tracking-wide">
              Workspace Designer — Bali, Indonesia
            </p>
          </div>
        </div>

        {/* Mobile view toggle */}
        <div className="flex lg:hidden bg-gray-100 rounded-lg p-0.5 border border-gray-200">
          {(["build", "preview", "summary"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setMobileView(v)}
              className={`px-3 py-1 text-[11px] font-medium rounded-md transition-all ${
                mobileView === v
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-gray-400"
              }`}
            >
              {v === "build" ? "Build" : v === "preview" ? "Preview" : "Summary"}
            </button>
          ))}
        </div>

        {/* Desktop total */}
        <div className="hidden lg:flex items-center gap-3">
          {totalPrice > 0 && (
            <span className="text-sm font-semibold text-emerald-600 font-heading">
              ${totalPrice}/wk
            </span>
          )}
        </div>
      </header>

      {/* Main 3-column layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT — Product Selector */}
        <div className={`lg:w-[30%] lg:min-w-[320px] flex-shrink-0 border-r border-gray-200 overflow-hidden bg-white/60 backdrop-blur-sm ${
          mobileView === "build" ? "flex flex-col w-full" : "hidden lg:flex lg:flex-col"
        }`}>
          <ProductSelector
            workspace={workspace}
            onSelect={handleSelect}
            onRemove={handleRemove}
            totalMonitors={totalMonitors}
            onViewDetail={(p) => setPhotoProduct(p)}
          />
        </div>

        {/* CENTER — Workspace Preview */}
        <div className={`lg:flex-1 overflow-hidden ${
          mobileView === "preview" ? "flex flex-col w-full" : "hidden lg:flex lg:flex-col"
        }`}>
          <WorkspacePreview workspace={workspace} onRemove={handleRemove} onSelect={handleSelect} />
        </div>

        {/* RIGHT — Summary Panel */}
        <div className={`lg:w-[25%] lg:min-w-[260px] flex-shrink-0 border-l border-gray-200 overflow-hidden ${
          mobileView === "summary" ? "flex flex-col w-full" : "hidden lg:flex lg:flex-col"
        }`}>
          <SummaryPanel
            workspace={workspace}
            onRentNow={() => setShowRentModal(true)}
          />
        </div>
      </div>

      {/* Mobile bottom bar */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-white/80 backdrop-blur-sm flex-shrink-0">
        <div>
          <span className="text-gray-400 text-xs">
            {itemCount === 0 ? "No items" : `${itemCount} item${itemCount !== 1 ? "s" : ""}`}
          </span>
          <p className="text-lg font-bold text-emerald-600 font-heading">${totalPrice}/wk</p>
        </div>
        <button
          onClick={() => totalPrice > 0 && setShowRentModal(true)}
          disabled={totalPrice === 0}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
            totalPrice > 0
              ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/25 active:scale-95"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          Rent Now
        </button>
      </div>

      {/* Modals */}
      <RentModal
        workspace={workspace}
        isOpen={showRentModal}
        onClose={() => setShowRentModal(false)}
      />
      <PhotoModal
        product={photoProduct}
        onClose={() => setPhotoProduct(null)}
      />
    </div>
  );
}
