"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Product } from "@/types";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function PhotoModal({ product, onClose }: Props) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (product) {
      document.body.style.overflow = "hidden";
      setImgError(false);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [product]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md animate-fadeIn" />

      <div
        className="relative bg-white border border-gray-200 rounded-2xl max-w-lg w-full shadow-2xl shadow-emerald-500/10 animate-modalIn overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors z-10 backdrop-blur-sm shadow-sm border border-gray-200"
        >
          ✕
        </button>

        {/* Hero image */}
        <div className="relative w-full h-56 sm:h-72 bg-gray-100">
          {!imgError ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              onError={() => setImgError(true)}
              unoptimized
              sizes="512px"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-gray-400">
              <span className="text-7xl">{product.icon}</span>
              <p className="text-sm">Photo available on monis.rent</p>
            </div>
          )}
          {/* Category badge on image */}
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-2.5 py-1 shadow-sm border border-gray-200/50">
            <span className="text-[11px] font-medium text-gray-600 capitalize">{product.category}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Name + price */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h3 className="text-xl font-bold text-gray-900 font-heading leading-tight">
                {product.name}
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                {product.mode === "radio" ? "Pick one" : product.mode === "additive" ? "Add up to 3" : "Toggle on/off"}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-3xl font-bold text-emerald-600 font-heading leading-none">
                {product.price === 0 ? "Free" : `$${product.price}`}
              </p>
              {product.price > 0 && (
                <p className="text-xs text-gray-400 mt-0.5">per week</p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mb-4">
            <p className="text-sm text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Specs */}
          {product.specs && product.specs.length > 0 && (
            <div className="mb-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Specifications</h4>
              <div className="grid grid-cols-2 gap-2">
                {product.specs.map((spec, i) => (
                  <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                    <span className="text-xs text-gray-600">{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Monthly price calculation */}
          {product.price > 0 && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-emerald-700 font-medium">Monthly price</p>
                  <p className="text-[10px] text-emerald-600/60">20% discount applied</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-emerald-700 font-heading">
                    ${Math.round(product.price * 4 * 0.8)}/mo
                  </p>
                  <p className="text-[10px] text-emerald-600/50 line-through">
                    ${product.price * 4}/mo
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* CTA */}
          <a
            href="https://my.monis.rent"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition-all active:scale-[0.97] shadow-lg shadow-emerald-500/20"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
            View on monis.rent
          </a>
        </div>
      </div>
    </div>
  );
}
