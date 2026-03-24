import { NextRequest, NextResponse } from "next/server";
import { askClaude } from "@/lib/claude";
import { BARS } from "@/data/bars";

export async function POST(request: NextRequest) {
  try {
    const answers = await request.json();
    const vibeMap: Record<string, string> = {
      romantic: "רומנטי לדייט",
      friends: "יציאה עם חברים",
      chill: "ריליקס שקט",
      unique: "ייחודי ומפתיע",
    };

    if (answers.type === "bar") {
      let candidates = [...BARS];
      if (answers.drink !== "any") candidates = candidates.filter((b) => b.type === answers.drink);
      if (answers.disc === "max") candidates = candidates.filter((b) => b.disc >= 50);
      else if (answers.disc === "good") candidates = candidates.filter((b) => b.disc >= 25);
      if (answers.area === "tlv") candidates = candidates.filter((b) => b.area === "tlv");
      else if (answers.area === "center") candidates = candidates.filter((b) => ["pt", "rg", "gv"].includes(b.area));
      else if (answers.area === "sharon") candidates = candidates.filter((b) => ["ks", "rn", "hz"].includes(b.area));
      else if (answers.area === "south") candidates = candidates.filter((b) => ["rl", "nz", "rv", "ko"].includes(b.area));
      if (!candidates.length) candidates = [...BARS];

      const barList = candidates
        .map((b) => `id:${b.id} | ${b.name} | ${b.al} | ${b.tl} | deal:${b.deal} | disc:${b.disc}% | rating:${b.r} | desc:${b.desc}`)
        .join("\n");

      const prompt = `אתה מומחה בילוי ישראלי. בחר בדיוק 3 ברים מהרשימה שהכי מתאימים.
העדפות: משקה=${answers.drink === "any" ? "הכל" : answers.drink} | אווירה=${vibeMap[answers.vibe]} | הנחה=${answers.disc}
${barList}
בחר 3 הכי מדויקים. כתוב משפט אישי קצר (15 מילים) למה זה מושלם.
JSON בלבד: {"recs":[{"id":1,"reason":"..."}]}`;

      const text = await askClaude(prompt, 600);
      const parsed = JSON.parse(text.match(/\{[\s\S]*\}/)![0]);
      const enriched = parsed.recs
        .map((r: { id: number; reason: string }) => ({
          kind: "bar",
          ...BARS.find((b) => b.id === r.id),
          reason: r.reason,
        }))
        .filter((b: { name?: string }) => b.name);

      return NextResponse.json({ recs: enriched });
    } else {
      const areaMap: Record<string, string> = {
        tlv: "תל אביב",
        center: "מרכז (רמת גן, גבעתיים, פתח תקווה)",
        sharon: "שרון (הרצליה, כפר סבא, רעננה)",
        south: "דרום (ראשל״צ, רחובות, נס ציונה)",
      };
      const priceMap: Record<string, string> = {
        low: "זול עד 60₪ לאדם",
        mid: "בינוני 60–120₪ לאדם",
        any: "כל רמת מחיר",
      };

      const prompt = `אתה מומחה מסעדות ישראלי. המלץ בדיוק 3 מסעדות אמיתיות וקיימות.
העדפות: מטבח=${answers.cuisine === "any" ? "הכל" : answers.cuisine} | אווירה=${vibeMap[answers.vibe]} | אזור=${areaMap[answers.area]} | מחיר=${priceMap[answers.price]}
הוראות: מסעדות אמיתיות וידועות בלבד. לכל אחת כתוב משפט אישי קצר (15 מילים) למה זה מושלם.
JSON בלבד: {"recs":[{"name":"שם המסעדה","city":"עיר","address":"כתובת","type":"סוג מטבח","priceLevel":2,"reason":"למה זה מושלם לך","mapsQuery":"שם+מסעדה+עיר"}]}`;

      const text = await askClaude(prompt, 800);
      const parsed = JSON.parse(text.match(/\{[\s\S]*\}/)![0]);
      return NextResponse.json({ recs: parsed.recs.map((r: Record<string, unknown>) => ({ kind: "rest", ...r })) });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
