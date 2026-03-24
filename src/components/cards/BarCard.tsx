"use client";

import { Bar } from "@/types";

interface BarCardProps {
  b: Bar;
  selected: boolean;
  onSelect: (bar: Bar) => void;
  isHH: boolean;
  isOpen: boolean;
}

const AC: Record<string, string> = {
  tlv: "#FF3D6B", pt: "#00E5C3", rg: "#FFB627", gv: "#22C55E",
  rl: "#A855F7", ks: "#F97316", rn: "#38BDF8", hz: "#E879F9",
  ko: "#FB7185", nz: "#34D399", rv: "#FBBF24",
};

export default function BarCard({ b, selected, onSelect, isHH, isOpen: barOpen }: BarCardProps) {
  const ac = AC[b.area] || "#FFB627";

  return (
    <div
      onClick={() => onSelect(b)}
      className="cursor-pointer transition-all duration-200 mb-1.5 rounded-xl overflow-hidden"
      style={{
        background: selected ? "#1A1A24" : "#111118",
        border: `1px solid ${selected ? "rgba(255,182,39,0.25)" : isHH ? "rgba(255,182,39,0.08)" : "rgba(255,255,255,0.03)"}`,
        boxShadow: selected ? "0 0 20px rgba(255,182,39,0.08)" : "none",
      }}
    >
      <div className="p-2.5 flex items-center gap-2.5">
        {/* Icon */}
        <div
          className="w-10 h-10 rounded-[10px] flex items-center justify-center text-lg shrink-0"
          style={{ background: `${ac}12`, border: `1px solid ${ac}25` }}
        >
          {b.type === "cocktail" ? "🍸" : b.type === "wine" ? "🍷" : "🍺"}
        </div>
        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-extrabold text-nightlight truncate">{b.name}</span>
            {isHH && (
              <span className="shrink-0 bg-nightamber text-black text-[8px] font-extrabold px-1.5 py-0.5 rounded-xl">
                HH
              </span>
            )}
          </div>
          <div className="text-[10px] text-nightdim mt-0.5">{b.al} · {b.tl}</div>
          <div className="text-[10px] text-nightamber mt-0.5 opacity-80">{b.deal}</div>
        </div>
        {/* Right side */}
        <div className="flex flex-col items-end gap-1 shrink-0">
          <div
            className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
            style={{ background: `${ac}12`, color: ac }}
          >
            {b.disc}%
          </div>
          <div className="flex items-center gap-0.5">
            <span className="text-nightamber text-[10px]">★</span>
            <span className="text-[10px] font-bold text-nightlight font-mono">{b.r}</span>
          </div>
          <div
            className="text-[8px] font-mono"
            style={{ color: barOpen ? "#00E5C3" : "#FF3D6B" }}
          >
            {barOpen ? "פתוח" : "סגור"}
          </div>
        </div>
      </div>
    </div>
  );
}
