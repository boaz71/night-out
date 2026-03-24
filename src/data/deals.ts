import type { DealSite } from "@/types";

export const DEAL_SITES: DealSite[] = [
  {
    cat: "all", name: "couponcode.co.il", desc: "אתר קופונים ישראלי מקיף — מאות קופונים לחנויות ישראליות ובינלאומיות",
    url: "https://couponcode.co.il/coupons/", color: "#FFB627", icon: "🏷️", tags: ["קופונים","הנחות","כל קטגוריה"]
  },
  {
    cat: "all", name: "Zap מבצעים", desc: "השוואת מחירים + מבצעים על מוצרי חשמל, אלקטרוניקה וקניות",
    url: "https://www.zap.co.il/", color: "#F97316", icon: "⚡", tags: ["אלקטרוניקה","מחשבים","מבצעים"]
  },
  {
    cat: "food", name: "Wolt מבצעים", desc: "קופונים ומשלוח חינם במסעדות ואוכל — משתנה לפי עיר",
    url: "https://wolt.com/he/isr", color: "#00C2E0", icon: "🍕", tags: ["משלוחים","מסעדות","אוכל"]
  },
  {
    cat: "food", name: "10bis מבצעים", desc: "הנחות על הזמנות מסעדות — תמיד יש קופון פעיל",
    url: "https://www.10bis.co.il/next/restaurants", color: "#E8411A", icon: "🥡", tags: ["אוכל","משרד","מסעדות"]
  },
  {
    cat: "shop", name: "KSP מבצעים", desc: "מבצעי היום של KSP — אלקטרוניקה וגאדג'טים",
    url: "https://ksp.co.il/web/cat/sale", color: "#38BDF8", icon: "💻", tags: ["אלקטרוניקה","מחשבים","סלולר"]
  },
  {
    cat: "shop", name: "Bug מבצעים", desc: "מבצעים שוטפים של Bug על מחשבים ואלקטרוניקה",
    url: "https://www.bug.co.il/promotions", color: "#6366F1", icon: "🖥️", tags: ["מחשבים","גיימינג"]
  },
  {
    cat: "shop", name: "ASOS Sale", desc: "מבצעי סיילס על אופנה — לרוב 20-70% הנחה",
    url: "https://www.asos.com/sale/", color: "#000000", icon: "👗", tags: ["אופנה","בגדים","סיילס"]
  },
  {
    cat: "culture", name: "Cinema City", desc: "מחירי כרטיסים והנחות — כרטיסי ג׳וני ב-39₪",
    url: "https://www.cinema-city.co.il/", color: "#A855F7", icon: "🎬", tags: ["קולנוע","בידור"]
  },
  {
    cat: "culture", name: "Spotify ניסיון", desc: "3 חודשי פרימיום בחינם / מחיר מוזל — בדוק עכשיו",
    url: "https://www.spotify.com/il/premium/", color: "#1DB954", icon: "🎵", tags: ["מוזיקה","סטרימינג"]
  },
  {
    cat: "beauty", name: "Super-Pharm מבצעים", desc: "מבצעי השבוע של סופר-פארם — קוסמטיקה, טיפוח ופארמה",
    url: "https://www.super-pharm.co.il/promotions", color: "#E879F9", icon: "💄", tags: ["יופי","טיפוח","פארמה"]
  },
  {
    cat: "beauty", name: "iHerb קופונים", desc: "קופוני iHerb — תמיד יש הנחה 10-25% על תוספים וטיפוח",
    url: "https://il.iherb.com/promotions", color: "#84CC16", icon: "🌿", tags: ["ויטמינים","טיפוח","בריאות"]
  },
  {
    cat: "fitness", name: "Decathlon מבצעים", desc: "מבצעים על ציוד ספורט — לרוב 20-40% הנחה",
    url: "https://www.decathlon.co.il/promotions", color: "#22C55E", icon: "🏋️", tags: ["ספורט","כושר","ציוד"]
  },
  {
    cat: "fitness", name: "ClassPass ישראל", desc: "גישה לאלפי סטודיואים — חודש ניסיון במחיר מוזל",
    url: "https://classpass.com/il", color: "#FF6B6B", icon: "🧘", tags: ["יוגה","פילאטיס","כושר"]
  },
  {
    cat: "travel", name: "Booking מבצעים", desc: "הנחות על מלונות — לסנן לפי Early Bird ו-Last Minute",
    url: "https://www.booking.com/deals.he.html", color: "#003580", icon: "🏨", tags: ["מלונות","נסיעות"]
  },
  {
    cat: "travel", name: "אל על מבצעים", desc: "מבצעי טיסות של אל על — להירשם לניוזלטר לדילים",
    url: "https://www.elal.com/he/promotions/", color: "#1E3A8A", icon: "✈️", tags: ["טיסות","נסיעות"]
  },
];

export const DEAL_FILTER = [
  { k: "all",     l: "✨ הכל" },
  { k: "food",    l: "🍕 אוכל" },
  { k: "shop",    l: "🛍️ קניות" },
  { k: "beauty",  l: "💆 יופי" },
  { k: "fitness", l: "🏋️ כושר" },
  { k: "culture", l: "🎬 בידור" },
  { k: "travel",  l: "✈️ נסיעות" },
];
