"use client";

import { useState, useCallback } from "react";
import { CUISINES, REGIONS, PRICE_LEVELS } from "@/data/cuisines";
import { Restaurant, Cuisine, City } from "@/types";
import RestaurantCard from "@/components/cards/RestaurantCard";
import { InfoBanner } from "@/components/ui/LoadingState";

export default function RestaurantTab() {
  const [selectedCuisines, setSelectedCuisines] = useState<Cuisine[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<(typeof REGIONS)[number] | null>(null);
  const [selectedCities, setSelectedCities] = useState<City[]>([]);
  const [selectedPriceLevels, setSelectedPriceLevels] = useState<number[]>([1, 2, 3, 4]);
  const [extras, setExtras] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadMsg, setLoadMsg] = useState("");
  const [results, setResults] = useState<Restaurant[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 8;

  const toggleCuisine = (c: Cuisine) =>
    setSelectedCuisines((prev) => (prev.find((x) => x.label === c.label) ? prev.filter((x) => x.label !== c.label) : [...prev, c]));
  const toggleCity = (c: City) =>
    setSelectedCities((prev) => (prev.find((x) => x.label === c.label) ? prev.filter((x) => x.label !== c.label) : [...prev, c]));
  const togglePrice = (l: number) =>
    setSelectedPriceLevels((prev) => (prev.includes(l) ? prev.filter((x) => x !== l) : [...prev, l]));
  const handleRegion = (r: (typeof REGIONS)[number]) => {
    setSelectedRegion(r);
    setSelectedCities([]);
  };

  const find = useCallback(async () => {
    if (!selectedCuisines.length) { alert("בחר סוג מטבח"); return; }
    if (!selectedCities.length) { alert("בחר עיר"); return; }
    setLoading(true); setResults(null); setError(null); setPage(0);

    try {
      setLoadMsg("מחפש מסעדות...");
      const params = new URLSearchParams({
        cuisines: selectedCuisines.map((c) => c.label).join(","),
        osmTags: selectedCuisines.map((c) => c.osm).join("|"),
        cities: JSON.stringify(selectedCities.map((c) => ({ label: c.label, box: c.box }))),
        priceLevels: selectedPriceLevels.join(","),
        extras,
      });

      const res = await fetch(`/api/restaurants?${params}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      if (!data.restaurants?.length) throw new Error("No results");
      setResults(data.restaurants);
    } catch (err) {
      setError(err instanceof Error ? err.message : "שגיאה");
    } finally {
      setLoading(false);
      setLoadMsg("");
    }
  }, [selectedCuisines, selectedCities, selectedPriceLevels, extras]);

  const lbl = "text-[10px] font-bold uppercase tracking-wider text-[rgba(44,42,38,0.4)] mb-2 block";

  return (
    <div className="overflow-y-auto flex-1 px-3 py-4 pb-12" style={{ background: "#F5EFE0", direction: "rtl" }}>
      <div className="max-w-[680px] mx-auto">
        <div className="rounded-[18px] p-5 mb-4" style={{ background: "#FDFAF4", boxShadow: "0 8px 34px rgba(44,42,38,0.1)", border: "1px solid rgba(196,92,58,0.09)" }}>
          {/* Cuisine */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className={lbl}>סוג מטבח</span>
              {selectedCuisines.length > 0 && (
                <span className="text-[10px] font-bold cursor-pointer" style={{ color: "#C45C3A" }} onClick={() => setSelectedCuisines([])}>נקה ✕</span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CUISINES.map((c) => {
                const active = selectedCuisines.find((x) => x.label === c.label);
                return (
                  <button key={c.label} onClick={() => toggleCuisine(c)} className="cursor-pointer px-3 py-1.5 rounded-full text-xs transition-all duration-200" style={{
                    border: active ? "1.5px solid #C45C3A" : "1.5px solid rgba(44,42,38,0.13)",
                    background: active ? "#C45C3A" : "white", color: active ? "white" : "#2C2A26",
                  }}>
                    {c.emoji} {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Region */}
          <div className="mb-2.5">
            <span className={lbl}>אזור</span>
            <div className="flex flex-wrap gap-1.5">
              {REGIONS.map((r) => {
                const active = selectedRegion?.label === r.label;
                return (
                  <button key={r.label} onClick={() => handleRegion(r)} className="cursor-pointer px-3 py-1.5 rounded-full text-[13px] transition-all duration-200" style={{
                    border: active ? "1.5px solid #5C6E3A" : "1.5px solid rgba(44,42,38,0.13)",
                    background: active ? "#5C6E3A" : "white", color: active ? "white" : "#2C2A26",
                  }}>
                    {r.emoji} {r.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cities */}
          {selectedRegion && (
            <div className="mb-3.5 rounded-xl p-3" style={{ background: "#F5EFE0", border: "1px solid rgba(92,110,58,0.15)" }}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider mb-0" style={{ color: "rgba(92,110,58,0.7)" }}>ערים ב{selectedRegion.label}</span>
                <div className="flex gap-2">
                  <span className="text-[10px] font-bold cursor-pointer" style={{ color: "#5C6E3A" }} onClick={() => setSelectedCities([...selectedRegion.cities])}>בחר הכל</span>
                  {selectedCities.length > 0 && <span className="text-[10px] font-bold cursor-pointer" style={{ color: "#C45C3A" }} onClick={() => setSelectedCities([])}>נקה ✕</span>}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedRegion.cities.map((city) => {
                  const active = selectedCities.find((x) => x.label === city.label);
                  return (
                    <button key={city.label} onClick={() => toggleCity(city)} className="cursor-pointer px-3 py-1.5 rounded-full text-xs transition-all duration-200" style={{
                      border: active ? "1.5px solid #C45C3A" : "1.5px solid rgba(44,42,38,0.15)",
                      background: active ? "#C45C3A" : "white", color: active ? "white" : "#2C2A26",
                    }}>
                      {city.label}{active ? " ✓" : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Price */}
          <div className="mb-3.5">
            <span className={lbl}>רמת מחיר</span>
            <div className="grid grid-cols-4 gap-1.5">
              {Object.entries(PRICE_LEVELS).map(([key, pl]) => {
                const active = selectedPriceLevels.includes(Number(key));
                return (
                  <button key={key} onClick={() => togglePrice(Number(key))} className="cursor-pointer py-2 px-1 rounded-[10px] text-center transition-all duration-200" style={{
                    border: active ? `1.5px solid ${pl.color}` : "1.5px solid rgba(44,42,38,0.13)",
                    background: active ? pl.color : "white", color: active ? "white" : "#2C2A26",
                  }}>
                    <div className="text-sm font-black">{pl.symbol}</div>
                    <div className="text-[10px] font-bold mt-0.5">{pl.label}</div>
                    <div className="text-[9px] mt-0.5" style={{ opacity: active ? 0.85 : 0.5 }}>{pl.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Extras */}
          <div className="mb-3.5">
            <span className={lbl}>העדפות נוספות</span>
            <input
              className="w-full px-3 py-2.5 rounded-[10px] text-sm outline-none"
              style={{ border: "1.5px solid rgba(44,42,38,0.12)", background: "#F5EFE0", color: "#2C2A26", direction: "rtl" }}
              placeholder="כשר, רומנטי, ידידותי לילדים..."
              value={extras}
              onChange={(e) => setExtras(e.target.value)}
            />
          </div>

          <button
            onClick={find}
            disabled={loading}
            className="w-full py-3 border-none rounded-xl text-white text-base font-bold cursor-pointer"
            style={{
              background: "linear-gradient(135deg,#C45C3A,#9E3E22)",
              opacity: loading ? 0.72 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? `⏳ ${loadMsg}` : "🔍 מצא מסעדות"}
          </button>
        </div>

        {error && (
          <div className="rounded-xl p-5 text-center mb-4" style={{ background: "#fff5f3", border: "1.5px solid rgba(196,92,58,0.18)", color: "#9E3E22" }}>
            <div className="text-xl mb-1.5">😕</div>
            <div className="font-bold">שגיאה – נסה שוב</div>
            <div className="text-[11px] mt-1 opacity-70">{error}</div>
          </div>
        )}

        {results && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-base font-bold" style={{ color: "#2C2A26" }}>🍽️ מסעדות מומלצות</span>
              <span className="text-white px-2.5 py-0.5 rounded-full text-[10px] font-bold" style={{ background: "#5C6E3A" }}>{results.length}</span>
            </div>
            <InfoBanner text="שם ומיקום מ-OpenStreetMap. מחיר, דירוג ועסקיות — הערכת Claude בלבד." color="rgba(201,149,42,0.7)" />
            {results.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE).map((r, i) => (
              <RestaurantCard key={page * PAGE_SIZE + i} r={r} />
            ))}
            {results.length > PAGE_SIZE && (
              <div className="flex items-center justify-center gap-2 mt-3.5 pt-3" style={{ borderTop: "1px solid rgba(44,42,38,0.08)" }}>
                <button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0} className="px-3.5 py-1.5 rounded-lg font-bold text-[13px] cursor-pointer" style={{ border: "1.5px solid rgba(44,42,38,0.15)", background: page === 0 ? "#f0ede8" : "white", color: page === 0 ? "#ccc" : "#2C2A26" }}>
                  → הקודם
                </button>
                {Array.from({ length: Math.ceil(results.length / PAGE_SIZE) }, (_, i) => (
                  <button key={i} onClick={() => setPage(i)} className="w-7 h-7 rounded-md font-bold text-[13px] cursor-pointer" style={{ border: `1.5px solid ${page === i ? "#C45C3A" : "rgba(44,42,38,0.15)"}`, background: page === i ? "#C45C3A" : "white", color: page === i ? "white" : "#2C2A26" }}>
                    {i + 1}
                  </button>
                ))}
                <button onClick={() => setPage((p) => Math.min(Math.ceil(results.length / PAGE_SIZE) - 1, p + 1))} disabled={page >= Math.ceil(results.length / PAGE_SIZE) - 1} className="px-3.5 py-1.5 rounded-lg font-bold text-[13px] cursor-pointer" style={{ border: "1.5px solid rgba(44,42,38,0.15)", background: page >= Math.ceil(results.length / PAGE_SIZE) - 1 ? "#f0ede8" : "white", color: page >= Math.ceil(results.length / PAGE_SIZE) - 1 ? "#ccc" : "#2C2A26" }}>
                  הבא ←
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
