export interface BandsintownEvent {
  id: string;
  datetime: string;
  title: string;
  venue: {
    name: string;
    city: string;
    latitude: number;
    longitude: number;
  };
  lineup: string[];
  offers: { type: string; url: string; status: string }[];
}

export async function searchEvents(
  lat: number,
  lon: number,
  radius = 15
): Promise<BandsintownEvent[]> {
  const appId = process.env.BANDSINTOWN_APP_ID;
  if (!appId) return []; // graceful fallback

  try {
    const url = new URL("https://rest.bandsintown.com/v4/events/search");
    url.searchParams.set("app_id", appId);
    url.searchParams.set("location", `${lat},${lon}`);
    url.searchParams.set("radius", String(radius));

    const response = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return [];

    const data = await response.json();

    return (data as BandsintownEvent[]).map((event) => ({
      id: event.id,
      datetime: event.datetime,
      title: event.title || event.lineup?.join(", ") || "",
      venue: {
        name: event.venue?.name || "",
        city: event.venue?.city || "",
        latitude: event.venue?.latitude || 0,
        longitude: event.venue?.longitude || 0,
      },
      lineup: event.lineup || [],
      offers: event.offers || [],
    }));
  } catch {
    return [];
  }
}
