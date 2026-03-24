export interface Bar {
  id: number;
  name: string;
  area: string;
  al: string;       // area label in Hebrew
  addr: string;
  lat: number;
  lng: number;
  r: number;        // rating
  rc: number;       // review count
  type: "cocktail" | "wine" | "pub";
  tl: string;       // type label in Hebrew
  deal: string;
  hht: string;      // happy hour time description
  hs: number;       // happy hour start (decimal hours)
  he: number;       // happy hour end (decimal hours)
  hours: [string, string][];
  ph: string | null;
  wq: string;       // waze/maps query
  disc: number;     // discount percentage
  desc: string;
}

export interface Restaurant {
  name: string;
  city: string;
  address?: string;
  type: string;
  description?: string;
  priceLevel: number;
  rating: number;
  tags: string[];
  highlight?: string;
  lunchDeal: boolean | null;
  lunchDetails?: string;
  lat?: number | null;
  lon?: number | null;
}

export interface EventItem {
  name: string;
  venue: string;
  area: string;
  genre: string;
  time: string;
  price: string;
  desc: string;
  tip?: string;
  mapsQuery: string;
}

export interface RouteStop {
  order: number;
  type: "restaurant" | "bar_hh" | "event" | "bar_late";
  name: string;
  area: string;
  time: string;
  duration: string;
  activity: string;
  tip?: string;
  price?: string;
  mapsQuery: string;
  isFromList?: boolean;
}

export interface Route {
  title: string;
  tagline: string;
  stops: RouteStop[];
  totalTime: string;
  budget: string;
}

export interface DealSite {
  cat: string;
  name: string;
  desc: string;
  url: string;
  color: string;
  icon: string;
  tags: string[];
}

export interface Cuisine {
  label: string;
  emoji: string;
  osm: string;
}

export interface Region {
  label: string;
  emoji: string;
  cities: City[];
}

export interface City {
  label: string;
  box: [number, number, number, number]; // south, west, north, east
}

export interface PriceLevel {
  symbol: string;
  label: string;
  desc: string;
  color: string;
}

export interface QuestionOption {
  v: string;
  l: string;
  e: string;
}

export interface Question {
  id: string;
  q: string;
  opts: QuestionOption[];
}

export interface Recommendation {
  kind: "bar" | "rest";
  reason: string;
  // Bar fields (when kind === "bar")
  id?: number;
  name?: string;
  // Restaurant fields (when kind === "rest")
  city?: string;
  address?: string;
  type?: string;
  priceLevel?: number;
  mapsQuery?: string;
}
