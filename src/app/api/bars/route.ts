import { NextRequest, NextResponse } from "next/server";
import { BARS } from "@/data/bars";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const area = searchParams.get("area");
  const type = searchParams.get("type");
  const hhNow = searchParams.get("hh_now");

  let filtered = [...BARS];

  if (area && area !== "all") {
    filtered = filtered.filter((b) => b.area === area);
  }

  if (type && type !== "all") {
    if (type === "hhnow") {
      const now = new Date();
      const h = now.getHours() + now.getMinutes() / 60;
      const day = now.getDay();
      filtered = filtered.filter((b) => day !== 6 && h >= b.hs && h < b.he);
    } else if (type === "open") {
      const now = new Date();
      const day = now.getDay();
      const dayNames = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳", "ו׳", "ש׳"];
      const todayName = dayNames[day];
      const h = now.getHours();
      const m = now.getMinutes();
      const nowStr = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
      filtered = filtered.filter((b) => {
        const todayHours = b.hours.find(([d]) => d === todayName || d.includes(todayName));
        if (!todayHours || todayHours[1] === "סגור") return false;
        const [open, close] = todayHours[1].split("–");
        if (!open || !close) return false;
        return nowStr >= open || nowStr <= close;
      });
    } else if (type === "d50") {
      filtered = filtered.filter((b) => b.disc >= 50);
    } else {
      filtered = filtered.filter((b) => b.type === type);
    }
  }

  if (hhNow === "true") {
    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    const day = now.getDay();
    filtered = filtered.filter((b) => day !== 6 && h >= b.hs && h < b.he);
  }

  return NextResponse.json({ bars: filtered, total: filtered.length });
}
