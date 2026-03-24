import { NextRequest, NextResponse } from "next/server";
import { askClaude } from "@/lib/claude";
import { BARS } from "@/data/bars";

const AREA_MAP: Record<string, string[]> = {
  tlv: ["tlv"],
  center: ["rg", "gv", "pt"],
  sharon: ["hz", "ks", "rn"],
  south: ["rl", "nz", "rv"],
};

const AREA_LABEL: Record<string, string> = {
  tlv: "תל אביב",
  center: "מרכז (רמת גן / גבעתיים)",
  sharon: "שרון (הרצליה / כ.סבא)",
  south: "דרום (ראשל״צ / רחובות)",
};

export async function POST(request: NextRequest) {
  try {
    const { area = "tlv", startTime = "19:00", people = "זוג", vibe = "any" } = await request.json();

    const relevantBars = BARS.filter((b) => (AREA_MAP[area] || ["tlv"]).includes(b.area))
      .sort((a, b) => b.r - a.r)
      .slice(0, 20)
      .map((b) => `${b.name} (${b.al}, HH:${b.hht}, deal:${b.deal})`)
      .join(" | ");

    const tonight = new Date();
    const dayName = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"][tonight.getDay()];

    const prompt = `אתה מתכנן ערבי בילוי מומחה בישראל. בנה מסלול ערב מושלם.

פרטים:
- יום: ${dayName}
- שעת התחלה: ${startTime}
- אנשים: ${people}
- אווירה: ${vibe}
- אזור: ${AREA_LABEL[area] || "תל אביב"}

ברים מומלצים באזור (השתמש בהם כשמתאים):
${relevantBars}

בנה מסלול של 3-4 עצירות. כל עצירה: מסעדה / בר HH / אירוע / בר לילי.
כלול זמני מעבר, טיפים ומה לעשות בכל מקום.

JSON בלבד:
{"title":"כותרת המסלול","tagline":"תיאור קצר של הערב","stops":[{
  "order":1,
  "type":"restaurant|bar_hh|event|bar_late",
  "name":"שם המקום",
  "area":"עיר",
  "time":"שעה משוערת",
  "duration":"משך שהייה",
  "activity":"מה עושים שם",
  "tip":"טיפ ספציפי",
  "price":"עלות משוערת לאדם",
  "mapsQuery":"שם+מקום+עיר",
  "isFromList":true
}],"totalTime":"כמה שעות הערב","budget":"תקציב כולל משוער לאדם"}`;

    const text = await askClaude(prompt, 1400);
    const parsed = JSON.parse(text.match(/\{[\s\S]*\}/)![0]);
    return NextResponse.json(parsed);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
