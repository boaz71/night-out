import * as cheerio from "cheerio";

export interface ScrapedDeal {
  brand: string;
  title: string;
  code: string | null;
  link: string;
  image: string | null;
  hasCoupon: boolean;
  category?: string;
}

// Category URL map matching couponcode.co.il structure
const CATEGORY_URLS: Record<string, string> = {
  all: "https://couponcode.co.il/coupons/",
  food: "https://couponcode.co.il/category/food/",
  beauty: "https://couponcode.co.il/category/care-and-beauty/",
  sport: "https://couponcode.co.il/category/sport/",
  shopping: "https://couponcode.co.il/category/general-shopping/",
  leisure: "https://couponcode.co.il/category/leisure/",
  digital: "https://couponcode.co.il/category/digital/",
  home: "https://couponcode.co.il/category/home/",
};

export async function scrapeCoupons(
  category: string = "all"
): Promise<ScrapedDeal[]> {
  const url = CATEGORY_URLS[category] || CATEGORY_URLS.all;

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml",
        "Accept-Language": "he-IL,he;q=0.9,en;q=0.8",
      },
      next: { revalidate: 3600 }, // Cache for 1 hour in Next.js
    });

    if (!response.ok) return [];

    const html = await response.text();
    const $ = cheerio.load(html);
    const deals: ScrapedDeal[] = [];

    // Real selectors from couponcode.co.il (verified March 2026)
    // Each coupon is an <article class="col_item offer_grid">
    // Expired ones have class "rh-expired-class"
    $("article.col_item.offer_grid:not(.rh-expired-class)").each((_, el) => {
      const $el = $(el);

      // Title is in the <a class="re_track_btn" title="...">
      const $link = $el.find("a.re_track_btn").first();
      const title = $link.attr("title")?.trim() || "";
      const link = $link.attr("href") || "";

      // Brand is in the img alt attribute
      const brand = $el.find("img").first().attr("alt")?.trim() || "";
      const image = $el.find("img").first().attr("src") || null;

      // Has a coupon code if element has class rehub_offer_coupon or masked_coupon
      const hasCoupon =
        $el.find(".rehub_offer_coupon, .masked_coupon").length > 0;

      // Try to get the visible coupon code text
      const code =
        $el.find(".not_masked_coupon .coupon_text").text().trim() || null;

      if (title) {
        deals.push({
          brand,
          title,
          code,
          link,
          image,
          hasCoupon,
          category,
        });
      }
    });

    return deals;
  } catch {
    return [];
  }
}

export async function scrapeAllCategories(): Promise<ScrapedDeal[]> {
  const categories = Object.keys(CATEGORY_URLS).filter((k) => k !== "all");
  const results = await Promise.allSettled(
    categories.map((cat) => scrapeCoupons(cat))
  );
  return results
    .filter(
      (r): r is PromiseFulfilledResult<ScrapedDeal[]> =>
        r.status === "fulfilled"
    )
    .flatMap((r) => r.value);
}
