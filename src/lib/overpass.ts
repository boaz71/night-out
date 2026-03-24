export interface OsmCandidate {
  name: string;
  city: string;
  address: string;
  lat: number;
  lon: number;
}

export async function searchRestaurants(
  osmTags: string,
  cities: { label: string; box: [number, number, number, number] }[]
): Promise<OsmCandidate[]> {
  let allCandidates: OsmCandidate[] = [];

  for (const city of cities) {
    const [s, w, n, e] = city.box;
    const query = `[out:json][timeout:20];(node["amenity"="restaurant"]["cuisine"~"${osmTags}",i](${s},${w},${n},${e});node["amenity"="restaurant"](${s},${w},${n},${e}););out 40;`;

    try {
      const response = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: "data=" + encodeURIComponent(query),
      });
      const data = await response.json();

      const candidates: OsmCandidate[] = (data.elements || [])
        .filter((el: Record<string, unknown>) => {
          const tags = el.tags as Record<string, string> | undefined;
          return tags?.name;
        })
        .slice(0, 15)
        .map(
          (el: {
            tags: Record<string, string>;
            lat: number;
            lon: number;
          }) => ({
            name: el.tags.name,
            city: city.label,
            address: [el.tags["addr:street"], el.tags["addr:housenumber"]]
              .filter(Boolean)
              .join(" ") || "",
            lat: el.lat,
            lon: el.lon,
          })
        );

      allCandidates = [...allCandidates, ...candidates];
    } catch {
      // Skip city on network/parse error
    }
  }

  return allCandidates;
}
