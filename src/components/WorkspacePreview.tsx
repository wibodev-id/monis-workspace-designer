"use client";

import { useState } from "react";
import type { Product, Workspace } from "@/types";

interface Props {
  workspace: Workspace;
  onRemove: (productId: string) => void;
  onSelect: (product: Product) => void;
}

function RemoveBtn({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[8px] flex items-center justify-center opacity-0 group-hover/item:opacity-100 transition-all hover:scale-110 shadow-md z-10"
    >
      ✕
    </button>
  );
}

export default function WorkspacePreview({ workspace, onRemove, onSelect }: Props) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    // only clear if leaving the preview area entirely
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    try {
      const product: Product = JSON.parse(e.dataTransfer.getData("application/json"));
      onSelect(product);
    } catch {
      // ignore invalid drag data
    }
  };
  const desk = Array.from(workspace.values()).find((i) => i.product.category === "desk");
  const chair = Array.from(workspace.values()).find((i) => i.product.category === "chair");
  const monitors = Array.from(workspace.values()).filter((i) => i.product.category === "monitor");
  const totalMon = monitors.reduce((s, m) => s + m.quantity, 0);
  const keyboard = Array.from(workspace.values()).find((i) => i.product.category === "keyboard");
  const mouse = Array.from(workspace.values()).find((i) => i.product.category === "mouse");
  const computer = Array.from(workspace.values()).find((i) => i.product.category === "computer");
  const hasLightBar = workspace.has("acc-light");
  const hasWebcam = workspace.has("acc-webcam");
  const hasPlant = workspace.has("acc-plant");
  const hasCoffee = workspace.has("acc-coffee");
  const hasMic = workspace.has("acc-mic");
  const hasLaptopStand = workspace.has("acc-stand");

  const isEmpty = workspace.size === 0;
  const isElecDesk = desk?.product.id === "desk-elec";

  return (
    <div
      className={`relative flex flex-col items-center justify-center h-full w-full overflow-hidden select-none glare-preview transition-all duration-200 ${isDragOver ? "ring-2 ring-inset ring-emerald-400" : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Subtle green ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-emerald-400/[0.04] blur-3xl" />
      </div>

      {/* Drag-over overlay */}
      {isDragOver && (
        <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
          <div className="bg-emerald-50/90 border-2 border-dashed border-emerald-400 rounded-2xl px-10 py-5 shadow-lg backdrop-blur-sm animate-fadeIn">
            <p className="text-emerald-600 font-bold text-base text-center">Drop to add to workspace</p>
            <p className="text-emerald-400 text-xs text-center mt-1">Release to place item</p>
          </div>
        </div>
      )}

      {isEmpty ? (
        <div className="text-center z-10 animate-pulse">
          <div className="text-5xl mb-4 opacity-30">🖥️</div>
          <p className="text-gray-400 text-lg font-heading">Start building your workspace</p>
          <p className="text-gray-300 text-sm mt-1">Select a desk &amp; chair to begin &rarr;</p>
        </div>
      ) : (
        /* ── FLAT front-facing desk scene ── */
        <div className="relative z-10 animate-fadeScaleIn animate-float">
          {/* ── DESK ── */}
          <div className="relative">
            {/* Desk surface — front view, horizontal */}
            <div
              className={`relative rounded-2xl border-2 transition-all duration-500 ${
                desk
                  ? isElecDesk
                    ? "bg-gradient-to-b from-[#d4b896] to-[#c4a882] border-[#b89b72]"
                    : "bg-gradient-to-b from-[#c9a06c] to-[#b8904e] border-[#a07d42]"
                  : "bg-gradient-to-b from-gray-200 to-gray-250 border-gray-300 border-dashed"
              }`}
              style={{ width: 440, height: 220 }}
            >
              {/* Wood grain */}
              {desk && (
                <div
                  className="absolute inset-0 rounded-2xl opacity-[0.08]"
                  style={{
                    background: "repeating-linear-gradient(95deg, transparent, transparent 18px, rgba(0,0,0,0.08) 18px, rgba(0,0,0,0.08) 19px)",
                  }}
                />
              )}

              {/* ── MONITORS — top area ── */}
              <div className="absolute top-4 left-0 right-0 flex items-end justify-center gap-3 px-6">
                {monitors.flatMap((m) =>
                  Array.from({ length: m.quantity }, (_, idx) => {
                    const is34 = m.product.id.includes("34");
                    const is5k = m.product.id.includes("5k");
                    const screenW = is34 ? 140 : is5k ? 110 : m.product.id.includes("27") ? 100 : 80;
                    const screenH = is34 ? 80 : 64;
                    return (
                      <div key={`${m.product.id}-${idx}`} className="animate-itemIn group/item relative flex flex-col items-center">
                        {/* Light bar */}
                        {hasLightBar && idx === 0 && (
                          <div className="w-16 h-1.5 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-300 rounded-full mb-1 shadow-lg shadow-amber-300/30 animate-itemIn" />
                        )}
                        {/* Webcam */}
                        {hasWebcam && idx === 0 && (
                          <div className="w-4 h-4 rounded-full bg-gray-800 border-2 border-gray-600 mb-1 flex items-center justify-center animate-itemIn shadow-md">
                            <div className="w-2 h-2 rounded-full bg-blue-400/50" />
                          </div>
                        )}
                        {/* Screen bezel */}
                        <div
                          className="bg-gray-900 rounded-lg border-2 border-gray-700 relative overflow-hidden shadow-xl"
                          style={{ width: screenW, height: screenH }}
                        >
                          {/* Screen */}
                          <div className="absolute inset-[3px] rounded bg-gradient-to-br from-[#1a1f2e] via-[#151a26] to-[#111722]">
                            {/* Screen glare */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent" />
                            <div className="absolute top-1 right-2 w-1 h-1 rounded-full bg-green-400/70" />
                            <span className="absolute bottom-1 left-2 text-[7px] text-white/15 font-mono">
                              {m.product.name.match(/\d+[""]/)?.[0] || ""}
                            </span>
                          </div>
                        </div>
                        {/* Stand neck */}
                        <div className="w-3 h-4 bg-gray-700 shadow-sm" />
                        {/* Stand base */}
                        <div className="w-10 h-1.5 bg-gray-700 rounded-sm shadow-sm" />
                        <RemoveBtn onClick={() => onRemove(m.product.id)} />
                      </div>
                    );
                  })
                )}

                {totalMon === 0 && (
                  <div className="flex flex-col items-center opacity-40">
                    <div className="w-24 h-16 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center bg-white/30">
                      <span className="text-xs text-gray-400">+ Monitor</span>
                    </div>
                    <div className="w-2 h-3 bg-gray-300 mt-0" />
                    <div className="w-8 h-1 bg-gray-300 rounded" />
                  </div>
                )}
              </div>

              {/* ── COMPUTER on desk (left) ── */}
              {computer && (
                <div className="absolute bottom-5 left-5 animate-itemIn group/item">
                  <div className="w-12 h-12 bg-white border-2 border-gray-300 rounded-xl flex items-center justify-center shadow-md">
                    <span className="text-lg">{computer.product.icon}</span>
                  </div>
                  <p className="text-[7px] text-gray-500 text-center mt-0.5 w-14 truncate">{computer.product.name}</p>
                  <RemoveBtn onClick={() => onRemove(computer.product.id)} />
                </div>
              )}

              {/* ── LAPTOP STAND ── */}
              {hasLaptopStand && (
                <div className="absolute bottom-6 left-20 animate-itemIn group/item">
                  <div className="w-14 h-4 bg-gradient-to-r from-gray-300 to-gray-200 rounded border border-gray-400 shadow-sm" />
                  <div className="w-8 h-2 bg-gray-400 rounded-b mx-auto" />
                  <RemoveBtn onClick={() => onRemove("acc-stand")} />
                </div>
              )}

              {/* ── KEYBOARD + MOUSE (bottom center) ── */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-end gap-4">
                {keyboard && (
                  <div className="animate-itemIn group/item relative">
                    <div className="w-28 h-8 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center shadow-md">
                      <div className="flex gap-[2px]">
                        {Array.from({ length: 10 }).map((_, i) => (
                          <div key={i} className="w-2 h-2 rounded-[2px] bg-gray-200" />
                        ))}
                      </div>
                    </div>
                    <RemoveBtn onClick={() => onRemove(keyboard.product.id)} />
                  </div>
                )}
                {mouse && (
                  <div className="animate-itemIn group/item relative">
                    <div className="w-7 h-10 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center shadow-md">
                      <div className="w-1.5 h-2.5 rounded-full bg-gray-200 mt-0.5" />
                    </div>
                    <RemoveBtn onClick={() => onRemove(mouse.product.id)} />
                  </div>
                )}
              </div>

              {/* ── MIC (right) ── */}
              {hasMic && (
                <div className="absolute bottom-4 right-5 animate-itemIn group/item">
                  <div className="flex flex-col items-center">
                    <div className="w-6 h-8 bg-gray-800 rounded-t-full border-2 border-gray-600 shadow-md" />
                    <div className="w-1.5 h-5 bg-gray-500" />
                    <div className="w-8 h-2 bg-gray-600 rounded shadow-sm" />
                  </div>
                  <RemoveBtn onClick={() => onRemove("acc-mic")} />
                </div>
              )}

              {/* ── PLANT (top right corner) ── */}
              {hasPlant && (
                <div className="absolute top-3 right-5 animate-itemIn group/item">
                  <div className="flex flex-col items-center">
                    <span className="text-2xl" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.15))" }}>🌿</span>
                    <div className="w-6 h-4 bg-amber-700/60 rounded-b-lg -mt-1 border border-amber-600/40" />
                  </div>
                  <RemoveBtn onClick={() => onRemove("acc-plant")} />
                </div>
              )}

              {/* Desk label */}
              {desk && (
                <div className="absolute bottom-1.5 right-3 text-[8px] text-black/20 font-mono">
                  {desk.product.name}
                </div>
              )}
              {desk && <RemoveBtn onClick={() => onRemove(desk.product.id)} />}
            </div>

            {/* Desk front panel / legs */}
            <div className="flex justify-between mx-6">
              <div className={`w-3 h-8 rounded-b-sm shadow-sm ${desk ? "bg-gray-600" : "bg-gray-300"}`} />
              <div className={`w-3 h-8 rounded-b-sm shadow-sm ${desk ? "bg-gray-600" : "bg-gray-300"}`} />
            </div>
          </div>

          {/* ── CHAIR below desk ── */}
          {chair && (
            <div className="flex justify-center mt-4 animate-itemIn group/item relative w-fit mx-auto">
              <div className="flex flex-col items-center">
                {/* Chair back */}
                <div
                  className={`w-20 h-16 rounded-t-2xl border-2 flex items-center justify-center shadow-lg ${
                    chair.product.id === "chair-exec"
                      ? "bg-gradient-to-b from-gray-800 to-gray-900 border-gray-700"
                      : "bg-gradient-to-b from-gray-700 to-gray-800 border-gray-600"
                  }`}
                >
                  <span className="text-2xl">{chair.product.icon}</span>
                </div>
                {/* Seat */}
                <div className="w-22 h-3 bg-gray-800 border-x-2 border-b-2 border-gray-700 rounded-b" />
                {/* Pole */}
                <div className="w-2 h-4 bg-gray-500" />
                {/* Base */}
                <div className="w-14 h-2 bg-gray-600 rounded-full shadow-sm" />
                <p className="text-[8px] text-gray-400 mt-1">{chair.product.name}</p>
              </div>
              <RemoveBtn onClick={() => onRemove(chair.product.id)} />
            </div>
          )}

          {/* ── COFFEE MACHINE (right side) ── */}
          {hasCoffee && (
            <div className="absolute -right-16 top-4 animate-itemIn group/item">
              <div className="flex flex-col items-center">
                <span className="text-3xl drop-shadow-md">☕</span>
                <div className="w-10 h-2 bg-gray-200 border border-gray-300 rounded mt-0.5 shadow-sm" />
                <p className="text-[7px] text-gray-400 mt-0.5">Coffee</p>
              </div>
              <RemoveBtn onClick={() => onRemove("acc-coffee")} />
            </div>
          )}
        </div>
      )}

      {/* Scene hint */}
      {!isEmpty && (
        <p className="absolute bottom-4 text-[10px] text-gray-300 font-mono z-10">
          front view &bull; drag or click cards to add &bull; hover to remove
        </p>
      )}
    </div>
  );
}
