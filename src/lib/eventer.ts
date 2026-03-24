// Eventer.co.il event scraper
// Uses their public /sliders/{category}/byLink.js JSON endpoints

export interface EventerEvent {
  name: string;
  date: string;      // e.g. "חמישי, 9 באפריל"
  venue: string;     // e.g. "מתחם L1, תל אביב"
  link: string;      // full URL to eventer event page
  image: string;     // event image URL
  category: string;  // which category it came from
}

interface EventerSlide {
  title: string;
  subTitle?: string;
  linkName?: string;
  url?: string;
  images?: {
    imageDefault?: string;
    imageSquare?: string;
  };
  isVisible?: boolean;
}

interface EventerSlider {
  slides: EventerSlide[];
  title: string;
  linkName: string;
}

// Categories that contain actual events (not artist pages)
const EVENT_CATEGORIES = [
  "popular",
  "tel_aviv_nightlife",
  "live_concertsss",
  "party",
];

function parseSubTitle(subTitle: string): { date: string; venue: string } {
  // Format: "חמישי, 9 באפריל | מתחם L1, תל אביב"
  const parts = subTitle.split("|").map((s) => s.trim());
  return {
    date: parts[0] || "",
    venue: parts.slice(1).join(" | ") || "",
  };
}

async function fetchCategory(category: string): Promise<EventerEvent[]> {
  try {
    const res = await fetch(`https://www.eventer.co.il/sliders/${category}/byLink.js`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; NightOutApp/1.0)",
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) return [];

    const data: EventerSlider[] = await res.json();
    const slides = data[0]?.slides || [];

    return slides
      .filter((s) => s.title && s.subTitle && s.isVisible !== false)
      .map((s) => {
        const { date, venue } = parseSubTitle(s.subTitle || "");
        const slug = s.linkName || s.url || "";
        return {
          name: s.title,
          date,
          venue,
          link: slug ? `https://www.eventer.co.il/${slug}` : "",
          image: s.images?.imageDefault || s.images?.imageSquare || "",
          category,
        };
      })
      .filter((e) => e.date && e.venue); // Only keep events with parseable date+venue
  } catch {
    return [];
  }
}

export async function fetchEventerEvents(): Promise<EventerEvent[]> {
  const results = await Promise.allSettled(
    EVENT_CATEGORIES.map((cat) => fetchCategory(cat))
  );

  const allEvents: EventerEvent[] = [];
  const seenNames = new Set<string>();

  for (const result of results) {
    if (result.status === "fulfilled") {
      for (const event of result.value) {
        // Deduplicate by name
        if (!seenNames.has(event.name)) {
          seenNames.add(event.name);
          allEvents.push(event);
        }
      }
    }
  }

  return allEvents;
}

// Filter events relevant to a specific area
export function filterEventsByArea(
  events: EventerEvent[],
  area: string
): EventerEvent[] {
  const areaKeywords: Record<string, string[]> = {
    tlv: ["תל אביב", "tel aviv", "פלורנטין", "רוטשילד", "נמל", "יפו", "jaffa"],
    center: ["רמת גן", "גבעתיים", "פתח תקווה", "בני ברק", "ramat gan"],
    sharon: ["הרצליה", "כפר סבא", "רעננה", "נתניה", "herzliya"],
    south: ["ראשון לציון", "רחובות", "באר שבע", "אשדוד", "אילת", "eilat"],
  };

  const keywords = areaKeywords[area] || [];
  if (keywords.length === 0) return events;

  const filtered = events.filter((e) => {
    const text = `${e.venue} ${e.name}`.toLowerCase();
    return keywords.some((kw) => text.includes(kw.toLowerCase()));
  });

  // If too few results for the area, return all events
  return filtered.length >= 2 ? filtered : events;
}
