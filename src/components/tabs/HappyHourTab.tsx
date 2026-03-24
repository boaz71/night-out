"use client";

import { useState, useEffect } from "react";
import { BARS } from "@/data/bars";
import { isHH, isOpen } from "@/lib/utils";
import { Bar } from "@/types";
import BarCard from "@/components/cards/BarCard";
import BarDetail from "@/components/cards/BarDetail";
import FilterBar from "@/components/ui/FilterBar";

const cities = [
  { k: "all", l: "✦ הכל" }, { k: "tlv", l: "תל אביב" }, { k: "pt", l: "פ.תקווה" },
  { k: "rg", l: "רמת גן" }, { k: "gv", l: "גבעתיים" }, { k: "rl", l: "ראשל״צ" },
  { k: "ks", l: "כפר סבא" }, { k: "rn", l: "רעננה" }, { k: "hz", l: "הרצליה" },
  { k: "ko", l: "קרית אונו" }, { k: "nz", l: "נס ציונה" }, { k: "rv", l: "רחובות" },
];

const types = [
  { k: "all", l: "הכל" }, { k: "cocktail", l: "🍸 קוקטיילים" }, { k: "wine", l: "🍷 יין" },
  { k: "pub", l: "🍺 פאב" }, { k: "hhnow", l: "🔥 HH עכשיו" }, { k: "d50", l: "💥 50%+" },
];

export default function HappyHourTab() {
  const [cityF, setCityF] = useState("all");
  const [typeF, setTypeF] = useState("all");
  const [selected, setSelected] = useState<Bar | null>(null);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const h = now.getHours();
  const m = now.getMinutes();
  const clock = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

  const filtered = BARS.filter((b) => {
    if (cityF !== "all" && b.area !== cityF) return false;
    if (typeF === "hhnow" && !isHH(b)) return false;
    if (typeF === "open" && !isOpen(b)) return false;
    if (typeF === "d50" && b.disc < 50) return false;
    if ((typeF === "cocktail" || typeF === "wine" || typeF === "pub") && b.type !== typeF) return false;
    return true;
  });

  const hhNow = BARS.filter(isHH).length;
  const openNow = BARS.filter(isOpen).length;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Stats bar */}
      <div className="px-3.5 py-2 border-b border-nightborder flex justify-between items-center shrink-0 bg-[rgba(9,9,15,0.97)]">
        <div
          className="font-mono text-[13px] text-nightteal px-2.5 py-1 rounded-full"
          style={{ background: "rgba(0,229,195,0.06)", border: "1px solid rgba(0,229,195,0.15)" }}
        >
          ⏰ {clock}
        </div>
        <div className="flex gap-4">
          {[
            [BARS.length, "מקומות"],
            [openNow, "פתוח"],
            [hhNow, "HH עכשיו"],
          ].map(([v, l]) => (
            <div key={l as string} className="text-center">
              <div className="font-mono text-[13px] font-bold text-nightamber">{v}</div>
              <div className="text-[8px] text-nightdim">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="border-b border-nightborder bg-[rgba(9,9,15,0.95)] shrink-0">
        <div className="px-3 py-1.5">
          <FilterBar options={cities} selected={cityF} onSelect={setCityF} activeColor="#FFB627" />
        </div>
        <div className="px-3 py-1 pb-1.5 border-t border-nightborder2">
          <FilterBar options={types} selected={typeF} onSelect={setTypeF} activeColor="#FFB627" />
        </div>
      </div>

      {/* Count */}
      <div className="px-3.5 py-1.5 text-[10px] text-nightdim font-mono shrink-0">
        נמצאו: <span className="text-nightamber font-bold">{filtered.length}</span> מקומות
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-2 pb-10 pt-1.5">
        {filtered.length === 0 && (
          <div className="text-center py-10 text-nightdim">
            <div className="text-[32px]">🍸</div>
            <div className="mt-2.5">לא נמצאו מקומות</div>
          </div>
        )}
        {filtered.map((b) => (
          <BarCard
            key={b.id}
            b={b}
            selected={selected?.id === b.id}
            onSelect={setSelected}
            isHH={isHH(b)}
            isOpen={isOpen(b)}
          />
        ))}
      </div>

      {selected && <BarDetail b={selected} onClose={() => setSelected(null)} isHH={isHH(selected)} />}
    </div>
  );
}
