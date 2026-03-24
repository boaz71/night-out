"use client";

import { useState } from "react";
import { Route } from "@/types";
import RouteStopCard from "@/components/cards/RouteStopCard";
import FilterBar from "@/components/ui/FilterBar";
import { LoadingSpinner, ErrorState, InfoBanner } from "@/components/ui/LoadingState";

const areas = [{ k: "tlv", l: "📍 תל אביב" }, { k: "center", l: "🌆 מרכז" }, { k: "sharon", l: "🌊 שרון" }, { k: "south", l: "🌿 דרום" }];
const vibes = [{ k: "any", l: "✨ כללי" }, { k: "romantic", l: "💑 רומנטי" }, { k: "friends", l: "👥 חבורה" }, { k: "foodie", l: "🍽️ פוד" }, { k: "culture", l: "🎭 תרבות" }];

const areaLabel: Record<string, string> = {
  tlv: "תל אביב", center: "מרכז (רמת גן / גבעתיים)",
  sharon: "שרון (הרצליה / כ.סבא)", south: "דרום (ראשל״צ / רחובות)",
};

export default function RouteTab() {
  const [area, setArea] = useState("tlv");
  const [startTime, setStartTime] = useState("19:00");
  const [people, setPeople] = useState("זוג");
  const [vibe, setVibe] = useState("any");
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState<Route | null>(null);
  const [error, setError] = useState<string | null>(null);

  const build = async () => {
    setLoading(true); setRoute(null); setError(null);
    try {
      const res = await fetch("/api/route-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ area, startTime, people, vibe }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setRoute(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "שגיאה");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Config */}
      <div className="px-3 pt-2.5 pb-2 border-b border-nightborder bg-[rgba(9,9,15,0.97)] shrink-0">
        <div className="mb-1.5">
          <FilterBar options={areas} selected={area} onSelect={setArea} activeColor="#00E5C3" />
        </div>
        <div className="flex gap-1.5 items-center flex-wrap">
          <div className="flex-1 overflow-x-auto scrollbar-none">
            <FilterBar options={vibes} selected={vibe} onSelect={setVibe} activeColor="#FFB627" />
          </div>
          <div className="flex gap-1.5 shrink-0">
            <select value={people} onChange={(e) => setPeople(e.target.value)} className="px-2 py-1 rounded-lg text-[10px] cursor-pointer bg-nightbg3 text-nightlight" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
              {["סולו", "זוג", "3 חברים", "4+ אנשים"].map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
            <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="px-2 py-1 rounded-lg font-mono text-[11px] text-nightamber cursor-pointer bg-nightbg3 w-20" style={{ border: "1px solid rgba(255,255,255,0.05)" }} />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3.5 pb-12">
        {!route && !loading && (
          <div className="text-center py-7">
            <div className="text-[40px] mb-3">🗺️</div>
            <div className="text-base font-bold text-nightlight mb-1.5">תכנן לי ערב</div>
            <div className="text-sm text-nightdim mb-1.5">{people} · {vibe === "any" ? "כל אווירה" : vibe} · {areaLabel[area]}</div>
            <div className="text-xs text-nightdim mb-5">מתחיל ב-{startTime}</div>
            <button onClick={build} className="px-7 py-3 border-none rounded-xl text-black font-extrabold text-base cursor-pointer" style={{ background: "linear-gradient(135deg,#00E5C3,#00a896)", boxShadow: "0 4px 18px rgba(0,229,195,0.25)" }}>
              🗺️ בנה לי מסלול
            </button>
          </div>
        )}

        {loading && <LoadingSpinner icon="🗺️" title="Claude מתכנן..." subtitle={`בונה מסלול מושלם ל${people}`} color="#00E5C3" />}
        {error && <ErrorState onRetry={build} message={error} color="#00E5C3" />}

        {route && (
          <div>
            {/* Route header */}
            <div className="rounded-[14px] px-4 py-3.5 mb-3.5" style={{ background: "linear-gradient(135deg,rgba(0,229,195,0.08),rgba(0,229,195,0.02))", border: "1px solid rgba(0,229,195,0.15)" }}>
              <div className="text-lg font-black text-nightlight mb-1">{route.title}</div>
              <div className="text-sm text-nightteal mb-2">{route.tagline}</div>
              <div className="flex gap-3.5 flex-wrap">
                <span className="text-xs text-nightdim">⏱ {route.totalTime}</span>
                <span className="text-xs text-nightdim">💰 {route.budget} לאדם</span>
                <span className="text-xs text-nightdim">👥 {people}</span>
                <span className="text-xs text-nightdim">🕐 {startTime}</span>
              </div>
            </div>

            <InfoBanner text="המסלול הוא הצעה בלבד — מומלץ לאמת שעות ולהזמין מראש כשנדרש." color="rgba(168,85,247,0.7)" />

            {(route.stops || []).map((stop, i) => (
              <RouteStopCard key={i} stop={stop} index={i} isLast={i === route.stops.length - 1} />
            ))}

            <button onClick={() => setRoute(null)} className="w-full mt-1 py-3 bg-transparent rounded-xl text-nightmid text-sm cursor-pointer" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
              🔄 בנה מסלול אחר
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
