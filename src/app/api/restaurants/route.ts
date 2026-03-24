import { NextRequest, NextResponse } from "next/server";
import { askClaude } from "@/lib/claude";
import { searchRestaurants } from "@/lib/overpass";
import { cacheGet, cacheSet } from "@/lib/redis";
import { PRICE_LEVELS } from "@/data/cuisines";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const cuisines = searchParams.get("cuisines"); // comma-separated labels
  const osmTags = searchParams.get("osmTags"); // pipe-separated OSM tags
  const cities = searchParams.get("cities"); // JSON array of {label, box}
  const priceLevels = searchParams.get("priceLevels"); // comma-separated numbers
  const extras = searchParams.get("extras") || "";

  if (!cuisines || !cities || !osmTags) {
    return NextResponse.json({ error: "Missing required params" }, { status: 400 });
  }

  const cacheKey = `restaurants:${cuisines}:${cities}:${priceLevels}:${extras}`;
  const cached = await cacheGet<{ restaurants: unknown[] }>(cacheKey);
  if (cached) {
    return NextResponse.json(cached);
  }

  try {
    const parsedCities = JSON.parse(cities);
    const candidates = await searchRestaurants(osmTags, parsedCities);

    const priceLevelNums = (priceLevels || "1,2,3,4").split(",").map(Number);
    const priceLabelStr = priceLevelNums
      .map((l) => {
        const pl = PRICE_LEVELS[l];
        return pl ? `${pl.symbol} ${pl.label}` : "";
      })
      .filter(Boolean)
      .join(", ");

    const osmList =
      candidates.length > 0
        ? "מסעדות מ-OSM:\n" +
          candidates.map((c, i) => `${i + 1}. ${c.name} | ${c.city}${c.address ? " | " + c.address : ""}`).join("\n")
        : "לא נמצאו.";

    const prompt = `אתה יועץ מסעדות ישראלי. החזר כמה שיותר מסעדות.
בקשה: ${cuisines} | ערים: ${parsedCities.map((c: { label: string }) => c.label).join(", ")} | מחיר: ${priceLabelStr}${extras ? " | " + extras : ""}
${osmList}
הוראות: השתמש ברשימה + הוסף עוד. lunchDeal: true/false/null. priceLevel: 1-4.
החזר JSON בלבד: {"restaurants":[{"name":"...","city":"...","type":"...","description":"...","priceLevel":2,"rating":4.3,"tags":[],"highlight":"...","lunchDeal":true,"lunchDetails":"...","osm_index":0}]}`;

    const text = await askClaude(prompt, 8000);
    const jsonMatch = text.match(/\{[\s\S]*/);
    if (!jsonMatch) throw new Error("No JSON in response");

    let js = jsonMatch[0];
    if (!js.trimEnd().endsWith("}")) {
      const lc = js.lastIndexOf("},");
      js = lc > 0 ? js.slice(0, lc + 1) + "]}" : js.slice(0, js.lastIndexOf("}") + 1) + "]}";
    }

    const parsed = JSON.parse(js);
    if (!parsed.restaurants?.length) throw new Error("No results");

    // Enrich with OSM data
    const enriched = parsed.restaurants.map((r: Record<string, unknown>) => {
      const osm =
        candidates.find((c) => c.name === r.name && c.city === r.city) ||
        candidates.find((c) => c.name === r.name) ||
        null;
      return { ...r, address: osm?.address || "", lat: osm?.lat || null, lon: osm?.lon || null };
    });

    const result = { restaurants: enriched };
    await cacheSet(cacheKey, result, 3600); // 1 hour
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
