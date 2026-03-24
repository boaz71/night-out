import type { Cuisine, Region, PriceLevel } from "@/types";

export const CUISINES: Cuisine[] = [
  { emoji: "🍝", label: "איטלקי", osm: "italian" },
  { emoji: "🍣", label: "יפני", osm: "japanese" },
  { emoji: "🫒", label: "ים תיכוני", osm: "mediterranean" },
  { emoji: "🥢", label: "אסייתי", osm: "asian" },
  { emoji: "🍔", label: "בורגרים", osm: "burger" },
  { emoji: "🍕", label: "פיצה", osm: "pizza" },
  { emoji: "🌮", label: "מקסיקני", osm: "mexican" },
  { emoji: "🥙", label: "ישראלי", osm: "israeli" },
  { emoji: "🥩", label: "סטייק", osm: "steak_house" },
  { emoji: "🥐", label: "צרפתי", osm: "french" },
  { emoji: "🍜", label: "תאילנדי", osm: "thai" },
  { emoji: "🥗", label: "טבעוני", osm: "vegan" },
];

export const REGIONS: Region[] = [
  { label: "מרכז", emoji: "🏙️", cities: [
    { label: "תל אביב", box: [32.03,34.74,32.12,34.82] },
    { label: "רמת גן", box: [32.06,34.80,32.10,34.84] },
    { label: "גבעתיים", box: [32.06,34.80,32.09,34.83] },
    { label: "פתח תקווה", box: [32.07,34.86,32.11,34.91] },
    { label: "חולון", box: [32.00,34.76,32.03,34.80] },
    { label: "בת ים", box: [31.99,34.74,32.02,34.78] },
  ]},
  { label: "שפלה", emoji: "🌿", cities: [
    { label: "ראשון לציון", box: [31.97,34.78,32.02,34.83] },
    { label: "רחובות", box: [31.88,34.80,31.92,34.84] },
    { label: "נס ציונה", box: [31.92,34.79,31.96,34.82] },
  ]},
  { label: "שרון", emoji: "🌊", cities: [
    { label: "הרצליה", box: [32.16,34.83,32.20,34.87] },
    { label: "רעננה", box: [32.18,34.86,32.22,34.90] },
    { label: "כפר סבא", box: [32.17,34.90,32.21,34.94] },
    { label: "נתניה", box: [32.30,34.84,32.36,34.90] },
  ]},
  { label: "ירושלים", emoji: "🕌", cities: [
    { label: "ירושלים", box: [31.74,35.18,31.83,35.26] },
  ]},
  { label: "צפון", emoji: "⛰️", cities: [
    { label: "חיפה", box: [32.78,34.96,32.84,35.03] },
    { label: "עכו", box: [32.92,35.07,32.96,35.11] },
    { label: "טבריה", box: [32.78,35.53,32.82,35.57] },
  ]},
  { label: "דרום", emoji: "🏜️", cities: [
    { label: "באר שבע", box: [31.22,34.77,31.28,34.83] },
    { label: "אשדוד", box: [31.79,34.63,31.84,34.68] },
    { label: "אילת", box: [29.54,34.94,29.57,34.97] },
  ]},
];

export const PRICE_LEVELS: Record<number, PriceLevel> = {
  1: { label: "זול", symbol: "₪", color: "#5C6E3A", desc: "עד 60₪" },
  2: { label: "בינוני", symbol: "₪₪", color: "#C9952A", desc: "60–120₪" },
  3: { label: "יקר", symbol: "₪₪₪", color: "#C45C3A", desc: "120–200₪" },
  4: { label: "יוקרתי", symbol: "₪₪₪₪", color: "#9E3E22", desc: "200+₪" },
};
