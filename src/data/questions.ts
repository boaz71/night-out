import type { Question } from "@/types";

export const Q_TYPE: Question   = { id:"type",  q:"מה אתה מחפש הערב?",        opts:[{v:"bar",l:"🍸 בר / פאב",e:"Happy Hour, קוקטיילים, יין"},{v:"rest",l:"🍽️ מסעדה",e:"ארוחה מלאה עם אוכל טוב"}] };
export const Q_DRINK: Question  = { id:"drink", q:"מה אתה מעדיף לשתות?",      opts:[{v:"cocktail",l:"🍸 קוקטיילים",e:"קריאייטיב ומיוחד"},{v:"wine",l:"🍷 יין",e:"אינטימי ורגוע"},{v:"pub",l:"🍺 בירה",e:"כיפי ושכונתי"},{v:"any",l:"✨ הכל",e:"פתוח לכל"}] };
export const Q_CUISINE: Question= { id:"cuisine",q:"איזה סוג אוכל?",           opts:[{v:"mediterranean",l:"🫒 ים תיכוני",e:"טרי ומקומי"},{v:"italian",l:"🍝 איטלקי",e:"פסטה ופיצה"},{v:"asian",l:"🥢 אסייתי",e:"יפני, תאילנדי ועוד"},{v:"any",l:"✨ הכל",e:"הפתעה אותי"}] };
export const Q_VIBE: Question   = { id:"vibe",  q:"מה האווירה שאתה מחפש?",    opts:[{v:"romantic",l:"💑 רומנטי",e:"לדייט או לזוג"},{v:"friends",l:"👥 חברים",e:"רועש ואנרגטי"},{v:"chill",l:"😌 ריליקס",e:"שקט ונינוח"},{v:"unique",l:"🌟 ייחודי",e:"משהו שלא ראיתי"}] };
export const Q_AREA: Question   = { id:"area",  q:"באיזה אזור?",               opts:[{v:"tlv",l:"📍 תל אביב",e:"מרכז העיר"},{v:"center",l:"🌆 מרכז",e:"רמת גן, גבעתיים, פ.ת"},{v:"sharon",l:"🌊 שרון",e:"הרצליה, כפר סבא, רעננה"},{v:"south",l:"🌿 דרום",e:"ראשל״צ, רחובות, נס ציונה"}] };
export const Q_DISC: Question   = { id:"disc",  q:"כמה חשובה לך ההנחה?",      opts:[{v:"max",l:"💥 כמה שיותר",e:"50%+ Happy Hour"},{v:"good",l:"💰 הנחה טובה",e:"25% ומעלה"},{v:"any",l:"🤷 לא חשוב",e:"העיקר המקום טוב"}] };
export const Q_PRICE: Question  = { id:"price", q:"מה רמת המחיר שמתאימה?",    opts:[{v:"low",l:"₪ זול",e:"עד 60₪ לאדם"},{v:"mid",l:"₪₪ בינוני",e:"60–120₪ לאדם"},{v:"any",l:"✨ לא משנה",e:"העיקר טעים"}] };

export function getQuestions(answers: Record<string, string>): Question[] {
  if (!answers.type) return [Q_TYPE];
  if (answers.type === "bar")  return [Q_TYPE, Q_DRINK, Q_VIBE, Q_AREA, Q_DISC];
  if (answers.type === "rest") return [Q_TYPE, Q_CUISINE, Q_VIBE, Q_AREA, Q_PRICE];
  return [Q_TYPE];
}
