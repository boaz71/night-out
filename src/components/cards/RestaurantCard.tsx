"use client";

import { Restaurant } from "@/types";
import { PRICE_LEVELS } from "@/data/cuisines";

interface RestaurantCardProps {
  r: Restaurant;
}

export default function RestaurantCard({ r }: RestaurantCardProps) {
  const pl = PRICE_LEVELS[r.priceLevel] || PRICE_LEVELS[2];
  const lunchColor = r.lunchDeal === true ? "#5C6E3A" : "#C9952A";
  const lunchText = r.lunchDeal === true ? "✅ יש עסקית" : r.lunchDeal === false ? "❌ אין עסקית" : "❓ לא ידוע";

  return (
    <div className="relative overflow-hidden rounded-2xl p-4 mb-3" style={{ background: "#FDFAF4", border: "1px solid rgba(44,42,38,0.08)", boxShadow: "0 3px 14px rgba(44,42,38,0.08)" }}>
      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#C45C3A] to-[#C9952A]" />

      <div className="flex justify-between gap-2.5 mb-2">
        <div className="flex-1">
          <div className="text-base font-black" style={{ color: "#2C2A26" }}>{r.name}</div>
          {r.city && (
            <div className="text-[11px] font-semibold mt-0.5" style={{ color: "#5C6E3A" }}>
              📍 {r.city}{r.address ? " · " + r.address : ""}
            </div>
          )}
          <div className="text-xs font-semibold mt-0.5" style={{ color: "#C45C3A" }}>{r.type}</div>
        </div>
        <div className="flex flex-col gap-1.5 items-end shrink-0">
          <div className="text-center rounded-[10px] px-2.5 py-1.5" style={{ background: "#FAF6EE", border: "1px solid rgba(44,42,38,0.1)" }}>
            <div className="text-sm font-black" style={{ color: pl.color }}>{pl.symbol}</div>
            <div className="text-[9px] font-semibold" style={{ color: pl.color }}>{pl.label}</div>
          </div>
          <div className="text-[10px] font-bold rounded-[7px] px-2 py-0.5" style={{ color: lunchColor, background: "rgba(0,0,0,0.04)" }}>
            {lunchText}
          </div>
        </div>
      </div>

      {r.description && <p className="text-[13px] leading-relaxed mb-2" style={{ color: "#666" }}>{r.description}</p>}
      {r.highlight && (
        <div className="rounded-lg px-2.5 py-1.5 mb-2 text-xs font-semibold" style={{ background: "rgba(196,92,58,0.08)", color: "#9E3E22" }}>
          💡 {r.highlight}
        </div>
      )}

      <div className="flex gap-1.5 flex-wrap mb-2">
        {(r.tags || []).map((t) => (
          <span key={t} className="rounded-full px-2 py-0.5 text-[10px]" style={{ background: "#F5EFE0", border: "1px solid rgba(44,42,38,0.1)", color: "#777" }}>
            🏷️ {t}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-2" style={{ borderTop: "1px solid rgba(44,42,38,0.07)" }}>
        <div className="text-[11px]" style={{ color: "#C9952A" }}>
          {"★".repeat(Math.floor(r.rating))}{"☆".repeat(5 - Math.floor(r.rating))}{" "}
          <span className="font-bold text-[13px]" style={{ color: "#2C2A26" }}>{r.rating}</span>
        </div>
        <div className="flex gap-2.5">
          <button
            onClick={() => window.open("https://www.google.com/search?q=" + encodeURIComponent(r.name + " מסעדה " + (r.city || "")), "_blank")}
            className="text-xs font-semibold bg-transparent border-none cursor-pointer p-0"
            style={{ color: "#4285F4" }}
          >
            🔍 גוגל
          </button>
          <button
            onClick={() => window.open("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(r.name + " " + (r.city || "")), "_blank")}
            className="text-xs font-semibold bg-transparent border-none cursor-pointer p-0"
            style={{ color: "#C45C3A" }}
          >
            🗺️ מפות
          </button>
        </div>
      </div>
    </div>
  );
}
