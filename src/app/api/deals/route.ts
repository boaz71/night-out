import { NextRequest, NextResponse } from "next/server";
import { scrapeCoupons, scrapeAllCategories } from "@/lib/scraper";
import { cacheGet, cacheSet } from "@/lib/redis";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "all";

  const cacheKey = `deals:${category}`;
  const cached = await cacheGet<{ deals: unknown[]; lastUpdated: string }>(cacheKey);
  if (cached) {
    return NextResponse.json(cached);
  }

  try {
    const deals =
      category === "all"
        ? await scrapeAllCategories()
        : await scrapeCoupons(category);

    const result = {
      deals,
      lastUpdated: new Date().toISOString(),
      count: deals.length,
    };

    if (deals.length > 0) {
      await cacheSet(cacheKey, result, 3600); // 1 hour
    }

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({
      deals: [],
      lastUpdated: null,
      count: 0,
      error: error instanceof Error ? error.message : "Scraping failed",
    });
  }
}
