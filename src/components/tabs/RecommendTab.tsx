"use client";

import { useState } from "react";
import { getQuestions } from "@/data/questions";
import { BARS } from "@/data/bars";
import { Bar, Recommendation } from "@/types";

export default function RecommendTab() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [recs, setRecs] = useState<(Recommendation & Partial<Bar>)[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const questions = getQuestions(answers);
  const current = questions[step];

  const answer = (qid: string, val: string) => {
    const next = { ...answers, [qid]: val };
    setAnswers(next);
    const nextQs = getQuestions(next);
    if (step < nextQs.length - 1) {
      setStep((s) => s + 1);
    } else {
      getRecs(next);
    }
  };

  const reset = () => { setAnswers({}); setStep(0); setRecs(null); setError(null); };

  const getRecs = async (ans: Record<string, string>) => {
    setLoading(true); setRecs(null); setError(null);
    try {
      const res = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ans),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setRecs(data.recs);
    } catch (e) {
      setError(e instanceof Error ? e.message : "שגיאה");
    } finally {
      setLoading(false);
    }
  };

  const hhNow = (b: Partial<Bar>) => {
    if (!b.hs || !b.he) return false;
    const n = new Date(), h = n.getHours() + n.getMinutes() / 60, day = n.getDay();
    return day !== 6 && h >= b.hs && h < b.he;
  };

  const plSymbol = (n: number) => ["", "₪", "₪₪", "₪₪₪", "₪₪₪₪"][n] || "₪₪";
  const plColor = (n: number) => ["", "#5C6E3A", "#C9952A", "#C45C3A", "#9E3E22"][n] || "#C9952A";

  return (
    <div className="flex-1 overflow-y-auto bg-nightbg px-3.5 py-5 pb-12">
      <style>{`@keyframes popIn{from{opacity:0;transform:scale(0.93)}to{opacity:1;transform:scale(1)}} @keyframes slideUp2{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div className="max-w-[480px] mx-auto">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="text-[30px] mb-1.5">⭐</div>
          <div className="font-[family-name:var(--font-space-mono)] text-xs text-nightamber tracking-widest">המלצה אישית</div>
          <div className="text-[11px] text-nightdim mt-1">ענה על כמה שאלות · Claude ימצא לך את המושלם</div>
        </div>

        {/* Progress bar */}
        {answers.type && !loading && !recs && (
          <div className="flex gap-1 mb-5">
            {getQuestions(answers).map((_, i) => (
              <div key={i} className="flex-1 h-[3px] rounded-sm transition-all duration-300" style={{
                background: i < step ? "#FFB627" : i === step ? "rgba(255,182,39,0.4)" : "rgba(255,255,255,0.05)",
              }} />
            ))}
          </div>
        )}

        {/* Question */}
        {!loading && !recs && !error && current && (
          <div key={step + "-" + answers.type} style={{ animation: "popIn 0.28s ease" }}>
            <div className="text-base font-bold text-nightlight mb-3 text-center">{current.q}</div>
            <div className="flex flex-col gap-2">
              {current.opts.map((opt) => (
                <button
                  key={opt.v}
                  onClick={() => answer(current.id, opt.v)}
                  className="flex items-center gap-3 p-3.5 bg-nightbg2 rounded-[14px] cursor-pointer transition-all duration-150 text-right hover:border-[rgba(255,182,39,0.35)] hover:bg-nightbg3"
                  style={{ border: `1px solid rgba(255,255,255,0.05)` }}
                >
                  <div className="text-[22px] shrink-0">{opt.l.split(" ")[0]}</div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-nightlight">{opt.l.split(" ").slice(1).join(" ")}</div>
                    <div className="text-xs text-nightdim mt-0.5">{opt.e}</div>
                  </div>
                  <div className="text-nightdim text-[13px]">←</div>
                </button>
              ))}
            </div>
            {step > 0 && (
              <button onClick={() => setStep((s) => s - 1)} className="mt-2.5 bg-transparent border-none text-nightdim text-xs cursor-pointer">
                ← חזור לשאלה הקודמת
              </button>
            )}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-10" style={{ animation: "popIn 0.3s ease" }}>
            <div className="text-[40px] mb-3.5">{answers.type === "rest" ? "🍽️" : "🍸"}</div>
            <div className="text-nightamber font-bold text-base mb-1.5">Claude חושב...</div>
            <div className="text-nightdim text-sm">{answers.type === "rest" ? "מחפש מסעדות מושלמות בשבילך" : "מנתח 69 ברים לפי הפרופיל שלך"}</div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center p-8 bg-nightbg2 rounded-2xl" style={{ border: "1px solid rgba(255,61,107,0.2)" }}>
            <div className="text-[32px] mb-2">😕</div>
            <div className="text-nightlight font-bold">משהו השתבש</div>
            <button onClick={reset} className="mt-3.5 px-5 py-2 bg-nightamber border-none rounded-lg text-black font-bold cursor-pointer">נסה שוב</button>
          </div>
        )}

        {/* Results */}
        {recs && (
          <div style={{ animation: "slideUp2 0.4s ease" }}>
            <div className="text-center mb-5">
              <div className="text-[26px] mb-1.5">🎯</div>
              <div className="font-[family-name:var(--font-space-mono)] text-[11px] text-nightamber tracking-widest">
                {answers.type === "rest" ? "3 המסעדות המושלמות בשבילך" : "3 הברים המושלמים בשבילך"}
              </div>
            </div>

            {recs.map((item, i) => {
              const isBar = item.kind === "bar";
              const isHHNow = isBar && hhNow(item);
              const mapsQ = isBar ? item.wq : item.mapsQuery;
              const googleUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQ}`;
              const wazeUrl = `https://waze.com/ul?q=${mapsQ}`;

              return (
                <div key={i} className="bg-nightbg2 rounded-2xl mb-3 overflow-hidden" style={{
                  border: `1px solid ${isHHNow ? "rgba(255,182,39,0.3)" : isBar ? "rgba(255,255,255,0.05)" : "rgba(196,92,58,0.2)"}`,
                  animation: `slideUp2 ${0.25 + i * 0.1}s ease both`,
                  boxShadow: isHHNow ? "0 0 18px rgba(255,182,39,0.07)" : "none",
                }}>
                  <div className="flex items-center justify-between px-3.5 pt-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-nightamber to-[#e07b00] flex items-center justify-center text-[11px] font-black text-black">{i + 1}</div>
                      {isHHNow && <span className="bg-nightamber text-black text-[9px] font-extrabold px-2 py-0.5 rounded-xl">🍹 HH עכשיו!</span>}
                      {!isBar && <span className="text-[9px] font-bold px-2 py-0.5 rounded-xl" style={{ background: "rgba(196,92,58,0.15)", color: "#C45C3A" }}>🍽️ מסעדה</span>}
                    </div>
                    <span className="text-[9px] text-nightdim font-mono bg-nightbg3 px-2 py-0.5 rounded">
                      {isBar ? item.al : item.city}
                    </span>
                  </div>

                  <div className="px-3.5 pt-2 pb-3">
                    <div className="text-base font-black text-nightlight mb-0.5">{item.name}</div>
                    <div className="text-xs text-nightmid mb-2">
                      {isBar ? item.tl : item.type}
                      {!isBar && item.priceLevel && <span className="mr-2 font-bold" style={{ color: plColor(item.priceLevel) }}> · {plSymbol(item.priceLevel)}</span>}
                    </div>

                    {/* Reason box */}
                    <div className="rounded-[10px] px-3 py-2 mb-2.5" style={{ background: "linear-gradient(135deg,rgba(168,85,247,0.08),rgba(168,85,247,0.03))", border: "1px solid rgba(168,85,247,0.15)" }}>
                      <div className="text-[9px] font-mono mb-1 tracking-wider" style={{ color: "rgba(168,85,247,0.6)" }}>✨ למה זה מושלם לך</div>
                      <div className="text-sm text-nightlight leading-relaxed">{item.reason}</div>
                    </div>

                    {isBar && item.deal && (
                      <div className="rounded-lg px-2.5 py-1.5 mb-2.5 text-[13px] text-nightamber" style={{ background: "rgba(255,182,39,0.05)", border: "1px solid rgba(255,182,39,0.1)" }}>
                        🍹 {item.deal}
                        <span className="text-[9px] font-mono mr-2" style={{ color: "rgba(255,182,39,0.45)" }}> {item.hht}</span>
                      </div>
                    )}

                    {!isBar && item.address && <div className="text-xs text-nightdim mb-2.5">📍 {item.address}</div>}
                    {isBar && item.addr && <div className="text-xs text-nightdim mb-2.5">📍 {item.addr}</div>}

                    <div className="flex gap-1.5">
                      <button onClick={() => window.open(googleUrl, "_blank")} className="flex-1 py-2 rounded-[9px] bg-gradient-to-br from-nightteal to-[#00c9ab] text-black border-none font-extrabold text-[11px] cursor-pointer">🗺 Google Maps</button>
                      <button onClick={() => window.open(wazeUrl, "_blank")} className="flex-1 py-2 rounded-[9px] font-bold text-[11px] cursor-pointer" style={{ background: "rgba(0,229,195,0.08)", color: "#00E5C3", border: "1px solid rgba(0,229,195,0.2)" }}>🚗 Waze</button>
                      {isBar && item.ph && <button onClick={() => window.open(`tel:${item.ph}`)} className="px-3 py-2 rounded-[9px] text-[14px] cursor-pointer" style={{ background: "rgba(255,182,39,0.07)", color: "#FFB627", border: "1px solid rgba(255,182,39,0.18)" }}>📞</button>}
                    </div>
                  </div>
                </div>
              );
            })}

            {answers.type === "rest" && (
              <div className="rounded-[10px] px-3 py-2 mb-2.5 text-[11px] leading-relaxed" style={{ background: "rgba(201,149,42,0.08)", border: "1px solid rgba(201,149,42,0.2)", color: "#8a6a10" }}>
                ℹ️ המלצות המסעדות הן הערכת Claude בלבד — מומלץ לאמת פרטים מול המסעדה.
              </div>
            )}

            <button onClick={reset} className="w-full mt-1 py-3 bg-transparent rounded-xl text-nightmid text-sm cursor-pointer transition-all duration-200 hover:border-nightamber" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
              🔄 התחל מחדש — חפש שוב
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
