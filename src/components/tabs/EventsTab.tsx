"use client";

import { useState } from "react";
import EventCard from "@/components/cards/EventCard";
import FilterBar from "@/components/ui/FilterBar";
import { LoadingSpinner, ErrorState, InfoBanner } from "@/components/ui/LoadingState";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type EventData = any;

const areas = [{ k: "tlv", l: "תל אביב" }, { k: "center", l: "מרכז" }, { k: "sharon", l: "שרון" }, { k: "south", l: "דרום" }];
const genres = [
  { k: "any", l: "✨ הכל" }, { k: "dj", l: "🎧 DJ / אלקטרוני" }, { k: "live", l: "🎸 מוזיקה חיה" },
  { k: "jazz", l: "🎷 ג׳אז" }, { k: "trivia", l: "🧠 טריוויה" }, { k: "comedy", l: "😂 סטנדאפ" }, { k: "pub", l: "🍺 פאב" },
];

const genreColorMap: Record<string, string> = {
  dj: "#A855F7", live: "#FF3D6B", jazz: "#00E5C3", trivia: "#FFB627",
  comedy: "#F97316", pub: "#22C55E", any: "#8888AA",
};

const areaLabel: Record<string, string> = {
  tlv: "תל אביב", center: "מרכז (רמת גן, גבעתיים, פ.ת)",
  sharon: "שרון (הרצליה, כפר סבא, רעננה)", south: "דרום (ראשל״צ, רחובות, נס ציונה)",
};

export default function EventsTab() {
  const [area, setArea] = useState("tlv");
  const [genre, setGenre] = useState("any");
  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState<EventData[] | null>(null);
  const [source, setSource] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const tonight = new Date();
  const dayName = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"][tonight.getDay()];

  const search = async () => {
    setLoading(true); setEvents(null); setError(null); setSource(null);
    try {
      const res = await fetch(`/api/events?area=${area}&genre=${genre}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setEvents(data.events);
      setSource(data.source || null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "שגיאה");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Filters */}
      <div className="px-3 py-2.5 border-b border-nightborder bg-[rgba(9,9,15,0.97)] shrink-0">
        <div className="mb-2">
          <FilterBar options={areas} selected={area} onSelect={setArea} activeColor="#00E5C3" />
        </div>
        <FilterBar options={genres} selected={genre} onSelect={setGenre} colorMap={genreColorMap} />
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 pb-12">
        {!events && !loading && (
          <div className="text-center py-8">
            <div className="text-[42px] mb-3">🎵</div>
            <div className="text-base font-bold text-nightlight mb-1.5">מה קורה הלילה?</div>
            <div className="text-sm text-nightdim mb-5 leading-relaxed">
              Claude ימליץ על אירועים טיפוסיים ל{dayName} ב{areaLabel[area]}
            </div>
            <button onClick={search} className="px-7 py-3 border-none rounded-xl text-white font-bold text-base cursor-pointer" style={{ background: "linear-gradient(135deg,#A855F7,#7c3aed)", boxShadow: "0 4px 18px rgba(168,85,247,0.3)" }}>
              🎵 מצא אירועים הלילה
            </button>
          </div>
        )}

        {loading && <LoadingSpinner icon="🎧" title="Claude מחפש..." subtitle={`סורק אירועים טיפוסיים ל${dayName}`} color="#A855F7" />}
        {error && <ErrorState onRetry={search} message={error} color="#A855F7" />}

        {events && (
          <>
            <div className="flex items-center justify-between mb-3">
              <div className="text-[11px] text-nightdim font-mono">🗓 {dayName} · {areaLabel[area]}</div>
              <button onClick={() => setEvents(null)} className="text-[10px] text-nightdim bg-transparent px-2.5 py-1 rounded-lg cursor-pointer" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>חפש שוב</button>
            </div>
            <InfoBanner
              text={source === "eventer"
                ? "אירועים אמיתיים מ-eventer.co.il — לחץ על 'כרטיסים' לרכישה."
                : source === "bandsintown"
                ? "אירועים אמיתיים מ-Bandsintown."
                : "אירועים אלו הם המלצות טיפוסיות בלבד — מומלץ לאמת מול המקום לפני שיוצאים."}
              color={source === "eventer" ? "rgba(0,229,195,0.7)" : source === "bandsintown" ? "rgba(0,229,195,0.7)" : "rgba(168,85,247,0.7)"}
            />
            {events.map((ev, i) => <EventCard key={i} ev={ev} />)}
          </>
        )}
      </div>
    </div>
  );
}
