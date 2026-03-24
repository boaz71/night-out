"use client";

import { Bar } from "@/types";

interface BarDetailProps {
  b: Bar;
  onClose: () => void;
  isHH: boolean;
}

export default function BarDetail({ b, onClose, isHH }: BarDetailProps) {
  return (
    <div
      className="fixed inset-0 z-[300] flex items-end justify-center"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] overflow-hidden"
        style={{
          background: "#111118",
          border: "1px solid rgba(255,182,39,0.2)",
          borderRadius: "18px 18px 0 0",
          boxShadow: "0 -12px 50px rgba(0,0,0,0.9)",
        }}
      >
        {/* Header gradient */}
        <div className="h-[110px] bg-gradient-to-br from-nightbg3 to-nightbg4 relative flex items-center justify-center">
          <div className="text-5xl">{b.type === "cocktail" ? "🍸" : b.type === "wine" ? "🍷" : "🍺"}</div>
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(17,17,24,1)] to-transparent" style={{ background: "linear-gradient(to top, rgba(17,17,24,1) 0%, transparent 60%)" }} />
          <button
            onClick={onClose}
            className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs cursor-pointer border-none"
            style={{ background: "rgba(0,0,0,0.5)" }}
          >
            ✕
          </button>
          <div className="absolute bottom-2.5 right-3.5 left-3.5">
            <div className="text-[17px] font-black text-white">{b.name}</div>
            <div className="text-[10px]" style={{ color: "rgba(255,255,255,0.55)" }}>{b.tl}</div>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 pt-3.5 pb-5">
          <div className="text-[11px] text-nightmid mb-2.5">📍 {b.addr}</div>

          {/* HH Deal box */}
          <div
            className="rounded-[10px] p-2.5 mb-3"
            style={{
              background: "linear-gradient(135deg,rgba(255,182,39,0.07),rgba(255,140,0,0.03))",
              border: "1px solid rgba(255,182,39,0.15)",
            }}
          >
            <div className="text-[9px] text-nightdim tracking-[1.5px] mb-1">🍹 HAPPY HOUR</div>
            <div className="text-[13px] font-bold" style={{ color: isHH ? "#FFB627" : "#E8E8F4" }}>
              {b.deal}
            </div>
            <div className="text-[9px] font-mono mt-1" style={{ color: "rgba(255,182,39,0.55)" }}>
              {b.hht}
            </div>
          </div>

          <div className="text-[11.5px] leading-relaxed mb-3" style={{ color: "rgba(232,232,244,0.55)" }}>
            {b.desc}
          </div>

          {/* Hours grid */}
          <div className="grid grid-cols-2 gap-0.5 mb-3">
            {b.hours.map(([d, t], i) => (
              <div key={i} className="flex justify-between px-2 py-1 rounded-[5px] text-[10px]" style={{ background: "rgba(255,255,255,0.02)" }}>
                <span className="text-nightdim">{d}</span>
                <span className="text-nightlight font-mono text-[9px]">{t}</span>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${b.wq}`, "_blank")}
              className="flex-1 py-2.5 rounded-[10px] border-none font-extrabold text-xs text-black cursor-pointer bg-gradient-to-br from-nightteal to-[#00c9ab]"
            >
              🗺 Google Maps
            </button>
            <button
              onClick={() => window.open(`https://waze.com/ul?q=${b.wq}`, "_blank")}
              className="flex-1 py-2.5 rounded-[10px] font-bold text-xs cursor-pointer"
              style={{
                background: "rgba(0,229,195,0.08)",
                color: "#00E5C3",
                border: "1px solid rgba(0,229,195,0.2)",
              }}
            >
              🚗 Waze
            </button>
            {b.ph && (
              <button
                onClick={() => window.open(`tel:${b.ph}`, "_blank")}
                className="px-3 py-2.5 rounded-[10px] text-[15px] cursor-pointer"
                style={{
                  background: "rgba(255,182,39,0.07)",
                  color: "#FFB627",
                  border: "1px solid rgba(255,182,39,0.18)",
                }}
              >
                📞
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
