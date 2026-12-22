// ch27 pre-review: lengthen one wrong option so the key is not the unique longest (8 items)
const fs=require("fs"),p="/home/claude/sie/ch27/ch27.js";let s=fs.readFileSync(p,"utf8");
const R=[
['["The issuer sells new shares to raise capital","המנפיק מוכר מניות חדשות כדי לגייס כסף"]','["The issuer sells brand new shares to the public to raise capital","המנפיק מוכר לציבור מניות חדשות לגמרי כדי לגייס כסף"]'],
['["Stocks sold only in an IPO","מניות שנמכרות רק ב-IPO"]','["Stocks sold only in an IPO, before any trading","מניות שנמכרות רק ב-IPO, לפני כל מסחר בבורסה"]'],
['["Investors trade existing shares with each other","משקיעים סוחרים זה עם זה במניות קיימות"]','["Investors trade existing shares with each other every day","משקיעים סוחרים זה עם זה במניות קיימות בכל יום מסחר"]'],
['["Underwrites new issues for companies","חותמת על הנפקות חדשות של חברות"]','["Underwrites new stock and bond issues for listed companies","חותמת על הנפקות חדשות של מניות ואג״ח של חברות רשומות"]'],
['["Two dealers set every price together","שני דילרים קובעים כל מחיר ביחד"]','["Two dealers set every price together, one on each side","שני דילרים קובעים כל מחיר ביחד, אחד בכל צד של העסקה"]'],
['["It is a self-regulatory organization like FINRA","היא ארגון לרגולציה עצמית כמו FINRA"]','["It is a self-regulatory organization, just like FINRA and the MSRB","היא ארגון לרגולציה עצמית, בדיוק כמו FINRA וה-MSRB"]'],
['["New stocks sold by the issuer to the public","מניות חדשות שהמנפיק מוכר לציבור"]','["New stocks sold by the issuer to the public in an offering","מניות חדשות שהמנפיק מוכר לציבור בהנפקה ראשונית"]'],
['["\\"Nasdaq is a registered exchange\\"","\\"Nasdaq היא בורסה רשומה\\""]','["\\"Nasdaq is a registered national securities exchange today\\"","\\"Nasdaq היא היום בורסה לאומית רשומה ב-SEC, בלי רצפה\\""]']];
for(const [a,b] of R){if(s.split(a).length!==2)throw "not unique "+a;s=s.replace(a,()=>b)}fs.writeFileSync(p,s);console.log("ok",R.length)
