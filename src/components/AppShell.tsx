"use client";

import { useState } from "react";
import HappyHourTab from "./tabs/HappyHourTab";
import RestaurantTab from "./tabs/RestaurantTab";
import RecommendTab from "./tabs/RecommendTab";
import EventsTab from "./tabs/EventsTab";
import RouteTab from "./tabs/RouteTab";
import DealsTab from "./tabs/DealsTab";

const TABS = [
  { k: "hh", icon: "🍹", title: "HAPPY HOUR", sub: "ברים ופאבים", label: "🍹 HH", short: "ברים" },
  { k: "rest", icon: "🍽️", title: "RESTAURANT", sub: "מחפש מסעדות", label: "🍽️ מסעדות", short: "מסעדות" },
  { k: "rec", icon: "⭐", title: "PERSONAL", sub: "המלצה אישית", label: "⭐ בשבילי", short: "בשבילי" },
  { k: "ev", icon: "🎵", title: "EVENTS", sub: "אירועי הלילה", label: "🎵 אירועים", short: "אירועים" },
  { k: "route", icon: "🗺️", title: "ROUTE", sub: "מסלול בילוי", label: "🗺️ מסלול", short: "מסלול" },
  { k: "deals", icon: "🏷️", title: "DEALS", sub: "קופונים ומבצעים", label: "🏷️ מבצעים", short: "מבצעים" },
];

export default function AppShell() {
  const [tab, setTab] = useState("hh");
  const cur = TABS.find((t) => t.k === tab)!;

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-[50px] flex items-center justify-between px-3.5 border-b border-nightborder bg-[rgba(9,9,15,0.97)] backdrop-blur-[20px] shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-[30px] h-[30px] bg-gradient-to-br from-nightamber to-[#e07b00] rounded-[7px] flex items-center justify-center text-[15px] shadow-[0_0_10px_rgba(255,182,39,0.3)]">
            {cur.icon}
          </div>
          <div>
            <div className="font-[family-name:var(--font-space-mono)] text-[11px] text-nightamber tracking-[3px]">
              {cur.title}
            </div>
            <div className="text-[9px] text-nightdim tracking-[1px] mt-px">
              {cur.sub}
            </div>
          </div>
        </div>
        <div className="text-[9px] text-nightdim font-[family-name:var(--font-space-mono)] opacity-50">
          Claude AI
        </div>
      </header>

      {/* Tab Bar */}
      <div className="flex border-b border-nightborder bg-nightbg2 shrink-0 overflow-x-auto scrollbar-none">
        {TABS.map((t) => (
          <button
            key={t.k}
            onClick={() => setTab(t.k)}
            className="flex-none px-3.5 py-2 bg-transparent border-none cursor-pointer transition-all duration-200 whitespace-nowrap"
            style={{
              borderBottom: `2px solid ${tab === t.k ? "#FFB627" : "transparent"}`,
              color: tab === t.k ? "#FFB627" : "#8888AA",
            }}
          >
            <div className="text-[11px] font-bold">{t.label}</div>
            <div className="text-[8px] opacity-55 mt-px">{t.short}</div>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden flex flex-col min-h-0">
        {tab === "hh" && <HappyHourTab />}
        {tab === "rest" && <RestaurantTab />}
        {tab === "rec" && <RecommendTab />}
        {tab === "ev" && <EventsTab />}
        {tab === "route" && <RouteTab />}
        {tab === "deals" && <DealsTab />}
      </div>
    </div>
  );
}
