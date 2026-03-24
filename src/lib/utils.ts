import type { Bar } from "@/types";

export const COLORS = {
  amber: "#FFB627",
  pink: "#FF3D6B",
  teal: "#00E5C3",
  purple: "#A855F7",
  green: "#22C55E",
  bg: "#09090F",
  bg2: "#111118",
  bg3: "#1A1A24",
  bg4: "#222230",
  border: "rgba(255,182,39,0.1)",
  border2: "rgba(255,255,255,0.05)",
  dim: "#4A4A66",
  mid: "#8888AA",
  light: "#E8E8F4",
};

export const AREA_COLORS: Record<string, string> = {
  tlv: "#FF3D6B",
  pt: "#00E5C3",
  rg: "#FFB627",
  gv: "#22C55E",
  rl: "#A855F7",
  ks: "#F97316",
  rn: "#38BDF8",
  hz: "#E879F9",
  ko: "#FB7185",
  nz: "#34D399",
  rv: "#FBBF24",
};

/** Check if a bar currently has an active happy hour */
export function isHH(b: Bar): boolean {
  const n = new Date();
  const h = n.getHours() + n.getMinutes() / 60;
  const day = n.getDay();
  // Saturday (day 6) — no happy hour
  if (day === 6) return false;
  return h >= b.hs && h < b.he;
}

/** Check if a bar is currently open based on its hours schedule */
export function isOpen(b: Bar): boolean {
  const n = new Date();
  const h = n.getHours() + n.getMinutes() / 60;
  const dayNames = ["\u05D0\u05F3", "\u05D1\u05F3", "\u05D2\u05F3", "\u05D3\u05F3", "\u05D4\u05F3", "\u05D5\u05F3", "\u05E9\u05F3"];
  const dn = dayNames[n.getDay()];

  for (const [d, t] of b.hours) {
    if (d.includes(dn) || d === "\u05D1\u05DB\u05DC \u05D9\u05D5\u05DD") {
      const parts = t.split("\u2013");
      if (parts.length < 2 || parts[0] === "\u05E1\u05D2\u05D5\u05E8") continue;

      const toH = (x: string): number => {
        const [hh, mm] = x.split(":").map(Number);
        return hh + mm / 60;
      };

      const sh = toH(parts[0]);
      const eh = toH(parts[1]);

      // Handle overnight hours (e.g., 22:00–03:00)
      if (eh < sh ? h >= sh || h < eh : h >= sh && h < eh) return true;
    }
  }
  return false;
}
