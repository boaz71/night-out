"use client";

import { useState, useEffect, useCallback } from "react";
import { DEAL_SITES, DEAL_FILTER } from "@/data/deals";
import FilterBar from "@/components/ui/FilterBar";

interface ScrapedDeal {
  brand: string;
  title: string;
  code: string | null;
  link: string;
  image: string | null;
  hasCoupon: boolean;
  category?: string;
}

const filterColor: Record<string, string> = {
  all: "#FFB627", food: "#F97316", shop: "#38BDF8", beauty: "#E879F9",
  fitness: "#22C55E", culture: "#A855F7", travel: "#34D399",
};

// Map couponcode categories to our filter keys
const COUPON_FILTER_MAP: Record<string, string> = {
  food: "food", beauty: "beauty", sport: "fitness",
  shopping: "shop", leisure: "culture", digital: "shop", home: "shop",
};

export default function DealsTab() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"coupons" | "sites">("coupons");
  const [coupons, setCoupons] = useState<ScrapedDeal[]>([]);
  const [loadingCoupons, setLoadingCoupons] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const fetchCoupons = useCallback(async () => {
    setLoadingCoupons(true);
    try {
      const res = await fetch("/api/deals?category=all");
      const data = await res.json();
      if (data.deals?.length > 0) {
        setCoupons(data.deals);
        setLastUpdated(data.lastUpdated);
      }
    } catch {
      // Silently fail — static sites are the fallback
    } finally {
      setLoadingCoupons(false);
    }
  }, []);

  useEffect(() => {
    fetchCoupons();
  }, [fetchCoupons]);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const timeSince = (isoDate: string) => {
    const mins = Math.floor((Date.now() - new Date(isoDate).getTime()) / 60000);
    if (mins < 1) return "עכשיו";
    if (mins < 60) return `לפני ${mins} דקות`;
    const hrs = Math.floor(mins / 60);
    return `לפני ${hrs} שעות`;
  };

  // Filter coupons
  const filteredCoupons = coupons.filter((c) => {
    const catFilter = COUPON_FILTER_MAP[c.category || ""] || "all";
    if (filter !== "all" && catFilter !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return c.title.toLowerCase().includes(q) || c.brand.toLowerCase().includes(q);
    }
    return true;
  });

  // Filter static sites
  const filteredSites = DEAL_SITES.filter((s) => {
    if (filter !== "all" && s.cat !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return s.name.toLowerCase().includes(q) || s.desc.includes(q) || s.tags.some((t) => t.includes(q));
    }
    return true;
  });

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Filters */}
      <div className="px-2.5 pt-2.5 pb-2 border-b border-nightborder bg-[rgba(9,9,15,0.97)] shrink-0">
        <div className="relative mb-2">
          <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs pointer-events-none">🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="חפש קופון או מבצע..."
            className="w-full py-2 pr-8 pl-3 rounded-[10px] bg-nightbg3 text-nightlight text-sm outline-none"
            style={{ border: "1px solid rgba(255,255,255,0.05)", direction: "rtl" }}
          />
        </div>
        {/* Tab toggle: Coupons / Sites */}
        <div className="flex gap-2 mb-2">
          <button
            onClick={() => setTab("coupons")}
            className="flex-1 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all"
            style={{
              background: tab === "coupons" ? "rgba(255,182,39,0.12)" : "transparent",
              border: `1px solid ${tab === "coupons" ? "#FFB627" : "rgba(255,255,255,0.05)"}`,
              color: tab === "coupons" ? "#FFB627" : "#8888AA",
            }}
          >
            🏷️ קופונים ({coupons.length > 0 ? coupons.length : "..."})
          </button>
          <button
            onClick={() => setTab("sites")}
            className="flex-1 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all"
            style={{
              background: tab === "sites" ? "rgba(0,229,195,0.12)" : "transparent",
              border: `1px solid ${tab === "sites" ? "#00E5C3" : "rgba(255,255,255,0.05)"}`,
              color: tab === "sites" ? "#00E5C3" : "#8888AA",
            }}
          >
            🌐 אתרי מבצעים ({DEAL_SITES.length})
          </button>
        </div>
        <FilterBar options={DEAL_FILTER} selected={filter} onSelect={setFilter} colorMap={filterColor} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-2.5 py-3 pb-8">
        {/* ── COUPONS TAB ── */}
        {tab === "coupons" && (
          <>
            {/* Status bar */}
            {lastUpdated && (
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="text-[10px] text-nightdim font-mono">
                  🏷️ <span className="text-nightamber font-bold">{filteredCoupons.length}</span> קופונים פעילים
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-nightdim font-mono">עודכן {timeSince(lastUpdated)}</span>
                  <button
                    onClick={fetchCoupons}
                    disabled={loadingCoupons}
                    className="text-[9px] text-nightteal bg-transparent border-none cursor-pointer"
                  >
                    🔄
                  </button>
                </div>
              </div>
            )}

            {/* Loading */}
            {loadingCoupons && coupons.length === 0 && (
              <div className="text-center py-10">
                <div className="text-[38px] mb-3">🏷️</div>
                <div className="text-nightamber font-bold text-base mb-1.5">טוען קופונים...</div>
                <div className="text-nightdim text-sm">גורד מ-couponcode.co.il</div>
              </div>
            )}

            {/* Source banner */}
            {coupons.length > 0 && (
              <div className="rounded-xl px-3 py-2.5 mb-3 text-xs leading-relaxed flex gap-2" style={{ background: "rgba(0,229,195,0.05)", border: "1px solid rgba(0,229,195,0.12)", color: "rgba(0,229,195,0.75)" }}>
                <span className="shrink-0">✅</span>
                <span>קופונים אמיתיים מ-couponcode.co.il — עודכנו אוטומטית. לחץ על הכפתור להעתקת הקוד.</span>
              </div>
            )}

            {/* No coupons fallback */}
            {!loadingCoupons && coupons.length === 0 && (
              <div className="text-center py-8">
                <div className="text-[32px] mb-2.5">🏷️</div>
                <div className="text-nightdim text-sm mb-3">לא הצלחנו לטעון קופונים</div>
                <button onClick={fetchCoupons} className="px-5 py-2 rounded-lg text-black font-bold text-sm cursor-pointer border-none" style={{ background: "#FFB627" }}>
                  נסה שוב
                </button>
              </div>
            )}

            {/* Coupon cards */}
            {filteredCoupons.map((deal, i) => (
              <div
                key={i}
                className="bg-nightbg2 rounded-[14px] mb-2.5 overflow-hidden transition-all duration-200"
                style={{ border: `1px solid ${deal.hasCoupon ? "rgba(255,182,39,0.12)" : "rgba(255,255,255,0.05)"}` }}
              >
                <div className="px-3.5 py-3 flex items-center gap-3">
                  {/* Brand logo */}
                  {deal.image ? (
                    <img
                      src={deal.image}
                      alt={deal.brand}
                      className="w-11 h-11 rounded-xl object-contain shrink-0"
                      style={{ background: "white", padding: 2 }}
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-[20px] shrink-0" style={{ background: "rgba(255,182,39,0.1)", border: "1px solid rgba(255,182,39,0.2)" }}>
                      🏷️
                    </div>
                  )}

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-nightamber font-bold mb-0.5">{deal.brand}</div>
                    <div className="text-sm font-bold text-nightlight leading-snug">{deal.title}</div>
                  </div>

                  {/* Action button */}
                  <div className="shrink-0">
                    {deal.hasCoupon && deal.code ? (
                      <button
                        onClick={() => copyCode(deal.code!)}
                        className="px-3 py-2 rounded-lg text-[11px] font-extrabold cursor-pointer transition-all"
                        style={{
                          background: copiedCode === deal.code ? "#22C55E" : "linear-gradient(135deg,#FFB627,#e07b00)",
                          color: "#000",
                          border: "none",
                        }}
                      >
                        {copiedCode === deal.code ? "✓ הועתק!" : `📋 ${deal.code}`}
                      </button>
                    ) : deal.hasCoupon ? (
                      <button
                        onClick={() => window.open(deal.link, "_blank")}
                        className="px-3 py-2 rounded-lg text-[11px] font-bold cursor-pointer"
                        style={{ background: "rgba(255,182,39,0.12)", color: "#FFB627", border: "1px solid rgba(255,182,39,0.25)" }}
                      >
                        🔓 הצג קוד
                      </button>
                    ) : (
                      <button
                        onClick={() => window.open(deal.link, "_blank")}
                        className="px-3 py-2 rounded-lg text-[11px] font-bold cursor-pointer"
                        style={{ background: "rgba(0,229,195,0.08)", color: "#00E5C3", border: "1px solid rgba(0,229,195,0.2)" }}
                      >
                        ↗ למבצע
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {coupons.length > 0 && filteredCoupons.length === 0 && (
              <div className="text-center py-10">
                <div className="text-[32px] mb-2.5">🔍</div>
                <div className="text-nightdim text-sm">לא נמצאו קופונים בקטגוריה זו</div>
              </div>
            )}
          </>
        )}

        {/* ── SITES TAB ── */}
        {tab === "sites" && (
          <>
            <div className="rounded-xl px-3 py-2.5 mb-3.5 text-xs leading-relaxed flex gap-2" style={{ background: "rgba(0,229,195,0.05)", border: "1px solid rgba(0,229,195,0.12)", color: "rgba(0,229,195,0.75)" }}>
              <span className="shrink-0">💡</span>
              <span>לינקים ישירים לאתרי מבצעים ישראליים אמיתיים. לחץ להיכנס ולמצוא את המבצע הפעיל היום.</span>
            </div>

            <div className="text-[10px] text-nightdim font-mono mb-2.5">{filteredSites.length} אתרי מבצעים</div>

            {filteredSites.map((site, i) => (
              <div
                key={i}
                onClick={() => window.open(site.url, "_blank")}
                className="bg-nightbg2 rounded-[14px] mb-2 overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-px"
                style={{ border: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div className="h-0.5" style={{ background: `linear-gradient(to left,${site.color}80,transparent)` }} />
                <div className="px-3.5 py-3 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-[22px] shrink-0" style={{ background: `${site.color}15`, border: `1px solid ${site.color}30` }}>
                    {site.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-extrabold text-nightlight mb-1">{site.name}</div>
                    <div className="text-xs text-nightmid leading-snug mb-1.5">{site.desc}</div>
                    <div className="flex gap-1.5 flex-wrap">
                      {site.tags.map((t) => (
                        <span key={t} className="text-[9px] rounded-xl px-2 py-0.5" style={{ background: `${site.color}12`, color: site.color, border: `1px solid ${site.color}25` }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-base shrink-0 opacity-70" style={{ color: site.color }}>↗</div>
                </div>
              </div>
            ))}

            {filteredSites.length === 0 && (
              <div className="text-center py-10">
                <div className="text-[32px] mb-2.5">🔍</div>
                <div className="text-nightdim text-sm">לא נמצאו אתרי מבצעים</div>
              </div>
            )}
          </>
        )}

        <div className="text-center mt-4 text-[11px] text-nightdim leading-relaxed">
          {tab === "coupons" ? "קופונים מ-couponcode.co.il · מתעדכנים אוטומטית" : "כל הלינקים נפתחים באתר המבצע הרשמי"}<br />
          המבצעים משתנים — בדוק תמיד לפני הרכישה
        </div>
      </div>
    </div>
  );
}
