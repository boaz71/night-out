"use client";

interface EventCardEvent {
  name: string;
  venue: string;
  area: string;
  genre: string;
  time: string;
  price: string;
  desc: string;
  tip?: string;
  mapsQuery: string;
  ticketLink?: string;
  image?: string;
}

const genreColor: Record<string, string> = {
  dj: "#A855F7", "אלקטרוני": "#A855F7", live: "#FF3D6B", "מוזיקה": "#FF3D6B",
  jazz: "#00E5C3", "ג׳אז": "#00E5C3", trivia: "#FFB627",
  comedy: "#F97316", "סטנדאפ": "#F97316", pub: "#22C55E",
  "פסטיבל": "#E879F9", "יין": "#C9952A", any: "#8888AA",
};

interface EventCardProps {
  ev: EventCardEvent;
}

export default function EventCard({ ev }: EventCardProps) {
  const gc = genreColor[Object.keys(genreColor).find((k) => ev.genre?.toLowerCase().includes(k.toLowerCase())) || ""] || "#A855F7";

  return (
    <div className="bg-nightbg2 rounded-[14px] mb-2.5 overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
      {/* Color accent bar */}
      <div className="h-[3px]" style={{ background: `linear-gradient(to left,${gc},transparent)` }} />

      {/* Event image (if available from eventer) */}
      {ev.image && (
        <div className="w-full h-36 overflow-hidden">
          <img
            src={ev.image}
            alt={ev.name}
            className="w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        </div>
      )}

      <div className="px-3 pt-3 pb-3">
        <div className="flex justify-between items-start mb-1.5">
          <div className="flex-1">
            <div className="text-base font-extrabold text-nightlight leading-snug">{ev.name}</div>
            <div className="text-xs text-nightmid mt-0.5">📍 {ev.venue}{ev.area ? ` · ${ev.area}` : ""}</div>
          </div>
          <div className="flex flex-col items-end gap-1 shrink-0 mr-2">
            <span className="text-[9px] font-bold px-2 py-0.5 rounded-xl" style={{ background: `${gc}18`, color: gc, border: `1px solid ${gc}30` }}>{ev.genre}</span>
            <span className="font-mono text-[10px] text-nightamber">{ev.time}</span>
          </div>
        </div>

        <div className="text-[13px] leading-relaxed mb-2" style={{ color: "rgba(232,232,244,0.6)" }}>{ev.desc}</div>

        {ev.tip && (
          <div className="rounded-lg px-2.5 py-1.5 mb-2 text-xs text-nightamber" style={{ background: "rgba(255,182,39,0.05)", border: "1px solid rgba(255,182,39,0.1)" }}>
            💡 {ev.tip}
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-[13px] font-bold" style={{ color: ev.price === "חינם" ? "#22C55E" : "#E8E8F4" }}>
            {ev.price === "חינם" ? "✓ כניסה חופשית" : `🎟 ${ev.price}`}
          </span>
          <div className="flex gap-1.5">
            {ev.ticketLink && (
              <button onClick={() => window.open(ev.ticketLink, "_blank")} className="px-2.5 py-1.5 rounded-[7px] text-[10px] font-extrabold cursor-pointer" style={{ background: "linear-gradient(135deg,#FFB627,#e07b00)", color: "#000", border: "none" }}>🎫 כרטיסים</button>
            )}
            <button onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${ev.mapsQuery}`, "_blank")} className="px-2.5 py-1.5 rounded-[7px] bg-gradient-to-br from-nightteal to-[#00c9ab] text-black border-none text-[10px] font-extrabold cursor-pointer">🗺 מפות</button>
            <button onClick={() => window.open(`https://waze.com/ul?q=${ev.mapsQuery}`, "_blank")} className="px-2.5 py-1.5 rounded-[7px] text-[10px] font-bold cursor-pointer" style={{ background: "rgba(0,229,195,0.08)", color: "#00E5C3", border: "1px solid rgba(0,229,195,0.2)" }}>🚗 Waze</button>
          </div>
        </div>
      </div>
    </div>
  );
}
