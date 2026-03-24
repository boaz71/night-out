import { NextRequest, NextResponse } from "next/server";
import { askClaude } from "@/lib/claude";
import { searchEvents } from "@/lib/bandsintown";
import { fetchEventerEvents, filterEventsByArea } from "@/lib/eventer";
import { cacheGet, cacheSet } from "@/lib/redis";

const AREA_LABELS: Record<string, string> = {
  tlv: "תל אביב",
  center: "מרכז (רמת גן, גבעתיים, פ.ת)",
  sharon: "שרון (הרצליה, כפר סבא, רעננה)",
  south: "דרום (ראשל״צ, רחובות, נס ציונה)",
};

const AREA_COORDS: Record<string, { lat: number; lon: number }> = {
  tlv: { lat: 32.0853, lon: 34.7818 },
  center: { lat: 32.0680, lon: 34.8248 },
  sharon: { lat: 32.1628, lon: 34.8444 },
  south: { lat: 31.9730, lon: 34.7925 },
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const area = searchParams.get("area") || "tlv";
  const genre = searchParams.get("genre") || "any";

  const cacheKey = `events:${area}:${genre}`;
  const cached = await cacheGet<{ events: unknown[]; source: string }>(cacheKey);
  if (cached) {
    return NextResponse.json(cached);
  }

  // ── Source 1: Eventer.co.il (real Israeli events) ──
  try {
    const allEventerEvents = await fetchEventerEvents();
    const areaEvents = filterEventsByArea(allEventerEvents, area);

    if (areaEvents.length > 0) {
      const events = areaEvents.slice(0, 10).map((ev) => {
        // Parse venue and city from the venue string (e.g. "מתחם L1, תל אביב")
        const venueParts = ev.venue.split(",").map((s) => s.trim());
        const venueName = venueParts[0] || ev.venue;
        const cityName = venueParts[venueParts.length - 1] || "";

        return {
          name: ev.name,
          venue: venueName,
          area: cityName,
          genre: guessGenre(ev.name, ev.category),
          time: ev.date, // e.g. "חמישי, 9 באפריל"
          price: "כרטיסים באתר eventer",
          desc: `${ev.name} ב${ev.venue}`,
          tip: ev.link ? "לכרטיסים: eventer.co.il" : undefined,
          mapsQuery: encodeURIComponent(`${venueName} ${cityName}`),
          ticketLink: ev.link,
          image: ev.image,
        };
      });

      const result = { events, source: "eventer" };
      await cacheSet(cacheKey, result, 1800); // 30 min
      return NextResponse.json(result);
    }
  } catch {
    // Continue to next source
  }

  // ── Source 2: Bandsintown API (if key is configured) ──
  const coords = AREA_COORDS[area] || AREA_COORDS.tlv;
  try {
    const bsEvents = await searchEvents(coords.lat, coords.lon);
    if (bsEvents.length > 0) {
      const events = bsEvents.slice(0, 8).map((ev) => ({
        name: ev.title || ev.lineup?.join(", ") || "אירוע",
        venue: ev.venue.name,
        area: ev.venue.city,
        genre: genre === "any" ? "מוזיקה חיה" : genre,
        time: new Date(ev.datetime).toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" }),
        price: ev.offers?.[0]?.url ? "כרטיסים זמינים" : "לא ידוע",
        desc: `הופעה של ${ev.lineup?.join(", ")} ב${ev.venue.name}`,
        tip: ev.offers?.[0]?.url ? "כרטיסים זמינים באתר" : undefined,
        mapsQuery: encodeURIComponent(`${ev.venue.name} ${ev.venue.city}`),
      }));
      const result = { events, source: "bandsintown" };
      await cacheSet(cacheKey, result, 1800);
      return NextResponse.json(result);
    }
  } catch {
    // Continue to Claude fallback
  }

  // ── Source 3: Claude fallback (typical events) ──
  const areaLabel = AREA_LABELS[area] || "תל אביב";
  const tonight = new Date();
  const dayName = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"][tonight.getDay()];
  const dateStr = `${tonight.getDate()}/${tonight.getMonth() + 1}/${tonight.getFullYear()}`;

  const prompt = `אתה מומחה אירועי לילה בישראל. היום ${dayName} ${dateStr}.
תפקידך: המלץ על 5 אירועי לילה טיפוסיים שמתרחשים בדרך כלל ב${dayName} ב${areaLabel}.
סגנון: ${genre === "any" ? "כל סגנון" : genre}

חשוב: אל תמציא אירועים ספציפיים — תאר סוגי אירועים שמתרחשים באופן קבוע.
כלול גם ברים מהרשימה הידועה: Bellboy, Spicehaus, Shuffle, Imperial, Foster, Mozambique, 223 Bar, Jekyll & Hyde וכו׳.

JSON בלבד:
{"events":[{
  "name":"שם האירוע / תיאור",
  "venue":"שם המקום",
  "area":"עיר",
  "genre":"סגנון",
  "time":"שעת התחלה משוערת",
  "price":"מחיר כניסה (חינם / XX₪ / לא ידוע)",
  "desc":"תיאור קצר של האירוע ומה לצפות",
  "tip":"טיפ מקומי חשוב",
  "mapsQuery":"שם+מקום+עיר"
}]}`;

  try {
    const text = await askClaude(prompt, 1200);
    const parsed = JSON.parse(text.match(/\{[\s\S]*\}/)![0]);
    const result = { events: parsed.events, source: "claude" };
    await cacheSet(cacheKey, result, 1800);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function guessGenre(name: string, category: string): string {
  const lower = (name + " " + category).toLowerCase();
  if (lower.includes("dj") || lower.includes("party") || lower.includes("club") || lower.includes("nightlife") || lower.includes("techno") || lower.includes("trance")) return "DJ / אלקטרוני";
  if (lower.includes("festival") || lower.includes("פסטיבל")) return "פסטיבל";
  if (lower.includes("standup") || lower.includes("סטנדאפ") || lower.includes("comedy")) return "סטנדאפ";
  if (lower.includes("jazz") || lower.includes("ג׳אז")) return "ג׳אז";
  if (lower.includes("concert") || lower.includes("הופע") || lower.includes("live")) return "מוזיקה חיה";
  if (lower.includes("wine") || lower.includes("יין")) return "יין";
  return "מוזיקה חיה";
}
