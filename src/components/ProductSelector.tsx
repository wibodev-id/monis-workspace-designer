"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { products, categoryTabs } from "@/data/products";
import type { CategoryId, Product, Workspace } from "@/types";

interface Props {
  workspace: Workspace;
  onSelect: (product: Product) => void;
  onRemove: (productId: string) => void;
  totalMonitors: number;
  onViewDetail: (product: Product) => void;
}

/* ── Scroll arrow button ── */
function ScrollArrow({ direction, onClick }: { direction: "left" | "right"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 w-7 h-7 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-400 hover:text-emerald-600 hover:border-emerald-300 transition-all hover:shadow-md active:scale-90"
    >
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        {direction === "left" ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        )}
      </svg>
    </button>
  );
}

/* ── Product image with fallback ── */
function ProductImage({ product }: { product: Product }) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className="w-full h-full bg-gray-100 flex items-center justify-center">
        <span className="text-3xl">{product.icon}</span>
      </div>
    );
  }
  return (
    <Image
      src={product.image}
      alt={product.name}
      fill
      className="object-cover"
      onError={() => setError(true)}
      unoptimized
      sizes="160px"
    />
  );
}

export default function ProductSelector({ workspace, onSelect, onRemove, totalMonitors, onViewDetail }: Props) {
  const [activeTab, setActiveTab] = useState<CategoryId>("desk");
  const tabsRef = useRef<HTMLDivElement>(null);

  const filtered = products.filter((p) => p.category === activeTab);
  const isSelected = (id: string) => workspace.has(id);
  const getQty = (id: string) => workspace.get(id)?.quantity ?? 0;

  const scrollTabs = useCallback((dir: "left" | "right") => {
    if (!tabsRef.current) return;
    const amount = 120;
    tabsRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600 font-heading">
          Build Your Setup
        </h2>
      </div>

      {/* Tabs with scroll arrows */}
      <div className="flex items-center gap-1 px-2 py-2">
        <ScrollArrow direction="left" onClick={() => scrollTabs("left")} />
        <div ref={tabsRef} className="flex gap-1 overflow-x-auto scrollbar-hide flex-1 px-1">
          {categoryTabs.map((tab) => {
            const hasSelection = products
              .filter((p) => p.category === tab.id)
              .some((p) => workspace.has(p.id));
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm"
                    : "text-gray-400 hover:text-gray-600 hover:bg-gray-50 border border-transparent"
                }`}
              >
                <span className="text-sm">{tab.icon}</span>
                <span>{tab.label}</span>
                {hasSelection && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 absolute -top-0.5 -right-0.5" />
                )}
              </button>
            );
          })}
        </div>
        <ScrollArrow direction="right" onClick={() => scrollTabs("right")} />
      </div>

      {/* Product list */}
      <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-3">
        {filtered.map((product) => {
          const selected = isSelected(product.id);
          const qty = getQty(product.id);
          const isMonitor = product.category === "monitor";
          const monitorsFull = isMonitor && totalMonitors >= 3 && !selected;

          return (
            <div
              key={product.id}
              draggable={!monitorsFull}
              onDragStart={(e) => {
                if (monitorsFull) return;
                e.dataTransfer.setData("application/json", JSON.stringify(product));
                e.dataTransfer.effectAllowed = "copy";
              }}
              onClick={() => {
                if (monitorsFull) return;
                if (selected && product.mode === "toggle") onRemove(product.id);
                else if (selected && product.mode === "radio") onRemove(product.id);
                else onSelect(product);
              }}
              className={`group relative rounded-xl border overflow-hidden transition-all duration-200 ${
                selected
                  ? "border-emerald-300 bg-emerald-50/80 shadow-md shadow-emerald-500/10 cursor-pointer"
                  : monitorsFull
                  ? "border-gray-200 bg-gray-50 opacity-40 cursor-not-allowed"
                  : "border-gray-200 bg-white hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-500/5 cursor-pointer"
              }`}
            >
              {/* Product image inline */}
              <div className="relative w-full h-32 bg-gray-100 overflow-hidden">
                <ProductImage product={product} />
                {/* Price badge on image */}
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 shadow-sm border border-gray-200/50">
                  <span className={`text-sm font-bold ${selected ? "text-emerald-600" : "text-gray-700"}`}>
                    {product.price === 0 ? "Free" : `$${product.price}`}
                    {product.price > 0 && <span className="text-[10px] font-normal text-gray-400">/wk</span>}
                  </span>
                </div>
                {/* Selected badge */}
                {selected && product.mode !== "additive" && (
                  <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shadow-md">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                {/* Monitor count badge */}
                {selected && product.mode === "additive" && (
                  <div className="absolute top-2 left-2 bg-emerald-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-md">
                    {qty}
                  </div>
                )}
              </div>

              {/* Product info */}
              <div className="p-3">
                {/* Product name + description */}
                <div>
                  <p className="text-sm font-semibold text-gray-800 leading-tight">
                    {product.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Action row: View (kiri) | Add (kanan) */}
                <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-gray-100">
                  <button
                    onClick={(e) => { e.stopPropagation(); onViewDetail(product); }}
                    className="flex items-center gap-1 text-[11px] text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.64 0 8.577 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.64 0-8.577-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    View
                  </button>
                  {!selected && !monitorsFull ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelect(product);
                      }}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-semibold transition-colors shadow-sm"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                      Add
                    </button>
                  ) : (
                    <span className="text-[10px] text-gray-400">
                      {product.mode === "radio" ? "Pick one" : product.mode === "additive" ? `Up to ${product.maxQty}` : "Toggle"}
                    </span>
                  )}
                </div>

                {/* Additive controls for monitors */}
                {selected && product.mode === "additive" && (
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-emerald-200/60">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); onRemove(product.id); }}
                        className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-red-50 text-gray-400 hover:text-red-500 flex items-center justify-center text-sm font-bold transition-colors"
                      >
                        −
                      </button>
                      <span className="text-gray-700 text-sm font-bold w-5 text-center">{qty}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (totalMonitors < 3) onSelect(product);
                        }}
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold transition-colors ${
                          totalMonitors < 3
                            ? "bg-gray-100 hover:bg-emerald-50 text-gray-400 hover:text-emerald-600"
                            : "bg-gray-50 text-gray-300 cursor-not-allowed"
                        }`}
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xs text-emerald-600/70 font-medium">
                      ${product.price * qty}/wk
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {activeTab === "monitor" && totalMonitors > 0 && (
          <p className="text-center text-[11px] text-gray-400 pt-1">
            {totalMonitors}/3 monitor slots used
          </p>
        )}
      </div>
    </div>
  );
}
