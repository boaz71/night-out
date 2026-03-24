"use client";

import { RouteStop } from "@/types";

const stopColor: Record<string, string> = { restaurant: "#C45C3A", bar_hh: "#FFB627", event: "#A855F7", bar_late: "#FF3D6B" };
const stopIcon: Record<string, string> = { restaurant: "🍽️", bar_hh: "🍹", event: "🎵", bar_late: "🌙" };
const stopLabel: Record<string, string> = { restaurant: "מסעדה", bar_hh: "Happy Hour", event: "אירוע", bar_late: "בר לילי" };

interface RouteStopCardProps {
  stop: RouteStop;
  index: number;
  isLast: boolean;
}

export default function RouteStopCard({ stop, index, isLast }: RouteStopCardProps) {
  const sc = stopColor[stop.type] || "#FFB627";
  const si = stopIcon[stop.type] || "📍";
  const sl = stopLabel[stop.type] || stop.type;

  return (
    <div className="flex gap-0 mb-0">
      {/* Timeline */}
      <div className="flex flex-col items-center w-8 shrink-0">
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-[13px] shrink-0" style={{ background: `${sc}20`, border: `2px solid ${sc}` }}>{si}</div>
        {!isLast && <div className="w-0.5 flex-1 min-h-3 my-0.5" style={{ background: `linear-gradient(to bottom,${sc}40,transparent)` }} />}
      </div>

      {/* Card */}
      <div className="flex-1 mr-2 mb-3 bg-nightbg2 rounded-[13px] overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="h-0.5" style={{ background: `linear-gradient(to left,${sc},transparent)` }} />
        <div className="px-3 pt-2.5 pb-3">
          <div className="flex justify-between items-start mb-1">
            <div>
              <div className="text-base font-extrabold text-nightlight">{stop.name}</div>
              <div className="text-[11px] text-nightmid mt-0.5">📍 {stop.area}</div>
            </div>
            <div className="flex flex-col items-end gap-1 shrink-0 mr-1.5">
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-[10px]" style={{ background: `${sc}18`, color: sc }}>{sl}</span>
              <span className="font-mono text-[10px] text-nightamber">{stop.time}</span>
            </div>
          </div>

          <div className="text-[13px] leading-relaxed mb-2" style={{ color: "rgba(232,232,244,0.65)" }}>{stop.activity}</div>

          {stop.tip && (
            <div className="rounded-[7px] px-2.5 py-1.5 mb-2 text-xs text-nightamber" style={{ background: "rgba(255,182,39,0.05)", border: "1px solid rgba(255,182,39,0.1)" }}>
              💡 {stop.tip}
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex gap-2.5">
              <span className="text-[11px] text-nightdim">⏱ {stop.duration}</span>
              {stop.price && <span className="text-[11px] text-nightdim">💰 {stop.price}</span>}
            </div>
            <div className="flex gap-1.5">
              <button onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${stop.mapsQuery}`, "_blank")} className="px-2.5 py-1 rounded-[7px] bg-gradient-to-br from-nightteal to-[#00c9ab] text-black border-none text-[9px] font-extrabold cursor-pointer">🗺 מפות</button>
              <button onClick={() => window.open(`https://waze.com/ul?q=${stop.mapsQuery}`, "_blank")} className="px-2.5 py-1 rounded-[7px] text-[9px] font-bold cursor-pointer" style={{ background: "rgba(0,229,195,0.08)", color: "#00E5C3", border: "1px solid rgba(0,229,195,0.2)" }}>🚗 Waze</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
