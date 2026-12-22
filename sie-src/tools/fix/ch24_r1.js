// ch24 round 1: adopt attacker (/tmp/a24/ch24r.js, f24_generators_proposed.js) + facts + learner fixes
const fs=require("fs"),path=require("path");
const D=path.join(__dirname,"../../ch24");
const FC=path.join(D,"ch24.js"),FW=path.join(D,"ch24_words.js"),FG=path.join(D,"f24_generators.js");
let fails=0;
let S=JSON.stringify(require("/tmp/a24/ch24r.js"));
const G=(a,b)=>{if(!S.includes(a)){console.log("MISS S",a.slice(0,60));fails++;return}S=S.split(a).join(b)};
// OCC ambiguity
G("[\"The OCC\",\"ה-OCC\"]","[\"The Options Clearing Corporation\",\"מסלקת האופציות (OCC)\"]");
// member firm wording
G("חברה חברה <b>חייבת</b> להשתתף","ברוקר שחבר ב-FINRA <b>חייב</b> להשתתף");
G("נציג בחברה חברה עושה","נציג בברוקר שחבר ב-FINRA עושה");
G("<b>חברות חברות</b> ועל <b>אנשים מקורבים</b> אליהן","<b>החברים בה</b> ועל <b>האנשים המקורבים</b> אליהם");
G("[\"Member firm\",\"חברה חברה\",","[\"Member firm\",\"חבר FINRA\",");
if(S.includes("חברה חברה ב-FINRA"))S=S.split("חברה חברה ב-FINRA").join("ברוקר שחבר ב-FINRA");
if(S.includes("בחברה חברה"))S=S.split("בחברה חברה").join("בברוקר שחבר ב-FINRA");
if(S.includes("חברה חברה"))S=S.split("חברה חברה").join("חבר FINRA");
G("החברות החברות","החברים ב-FINRA");
// Fed and Comptroller
G("<b>מפקחי הבנקים</b> (מבקר המטבע, הבנק הפדרלי וה-FDIC).","<b>מפקחי הבנקים</b>: המפקח על המטבע (<span class=en>Comptroller of the Currency</span>), הפדרל ריזרב (הבנק המרכזי של ארה״ב) וה-FDIC. שימו לב: גם למפקח על המטבע קוראים OCC, אבל זה לא מסלקת האופציות.");
G("מבקר המטבע","המפקח על המטבע");
G("הבנק הפדרלי","הפדרל ריזרב");
// expulsion, bar, AWC
G("<b>הוצאה</b> של חברה מ-FINRA","<b>סילוק</b> של חברה מ-FINRA");
G("ו<b>הרחקה</b> של אדם","ו<b>הרחקה לצמיתות</b> של אדם");
G("[\"Expulsion\",\"הוצאה מ-FINRA\",\"עונש שמוציא חברה מהחברות ב-FINRA; לאדם קוראים לזה הרחקה (bar).\"","[\"Expulsion\",\"סילוק מ-FINRA\",\"עונש שמוציא חברה מ-FINRA, כך שהיא כבר לא חברה בה. לאדם קוראים לזה הרחקה לצמיתות (bar).\"");
G("נזיפה, קנס, השעיה, הוצאה והרחקה","נזיפה, קנס, השעיה, סילוק והרחקה");
G("ב<b>הסדר</b> (<span class=en>AWC</span>: Letter of Acceptance, Waiver and Consent), או","ב<b>הסדר אכיפה</b> (<span class=en>AWC</span>): מכתב שבו הנציג מקבל את הממצאים ואת העונש, ומוותר על שימוע. או");
G("[\"AWC\",\"הסדר (AWC)\"","[\"AWC\",\"הסדר אכיפה (AWC)\"");
// censure
G("\"עונש של FINRA: גינוי רשמי בכתב, הקל ביותר בכלל 8310.\"","\"גינוי רשמי בכתב; נחשב בדרך כלל לעונש הקל ביותר בכלל 8310.\"");
// G-37 wording
G("אם התרומה אסורה,","אם התרומה לא נכנסת לחריג,");
G("תרומה אסורה חוסמת","תרומה שלא נכנסת לחריג חוסמת");
G("\"A municipal finance professional makes a banned contribution to a mayor. What happens?\"","\"A municipal finance professional who cannot vote for the mayor gives the mayor's campaign $300. What happens?\"");
G("איש מקצוע במימון עירוני תורם תרומה אסורה לראש עיר. מה קורה?","איש מקצוע במימון עירוני, שלא יכול להצביע לראש העיר, נותן לקמפיין שלו 300 דולר. מה קורה?");
G("רשאי לתת עד <b>250 דולר</b> לבחירות, <b>בסך הכל</b>.","רשאי לתת עד <b>250 דולר</b> לכל מועמד, לכל בחירות, <b>בסך הכל</b>.");
// misc facts
G("היום יש רק אחד כזה: FINRA.","היום FINRA היא האיגוד הרשום היחיד לכל סוגי העסקים.");
G("\"גוף שמסדיר ומבטיח את העסקאות אחרי שבוצעו, כמו OCC; מסלקה רשומה היא SRO.\"","\"גוף שסולק ומסדיר עסקאות; מסלקה שהיא צד נגדי מרכזי, כמו OCC, גם מבטיחה אותן. מסלקה רשומה היא SRO.\"");
G("לא FINRA. רק ה-SEC (אזרחי) ומשרד המשפטים (פלילי).","לא FINRA. ה-SEC (אזרחי), משרד המשפטים (פלילי), וגם רשויות של המדינה.");
G("\"en\":\"Who oversees the SROs?\",\"he\":\"מי מפקח על ה-SROs?\"","\"en\":\"Who oversees securities SROs such as FINRA and Cboe?\",\"he\":\"מי מפקח על SROs של ניירות ערך, כמו FINRA ו-Cboe?\"");
G("\"בורסות, איגודים רשומים, מסלקות\"","\"בורסות, איגודים רשומים, מסלקות רשומות\"");
G("את רישומי הרישום של נציגים","את נתוני הרישום של נציגים");
// learner wording
G("• ובכלל הזה, FINRA חייבת","• וכחלק מזה, FINRA חייבת");
G("תיק פלילי מגיש משרד המשפטים.","את התיק הפלילי מגיש משרד המשפטים.");
G("• וה-<b>MSRB</b> נחשב SRO רק לחלק מהסעיפים בחוק.","• גם ה-<b>MSRB</b> הוא SRO, אבל רק לחלק מהסעיפים בחוק (נלמד עליו בשיעור 7).");
G("ברוב המקרים: <b>FINRA</b> (<span class=en>Financial Industry Regulatory Authority</span>).","ברוב המקרים: <b>FINRA</b>.<br>השם המלא: <span class=en>Financial Industry Regulatory Authority</span>");
G("• <b>יישוב סכסוכים</b> (<span class=en>Dispute Resolution Services</span>):<br>","• <b>יישוב סכסוכים</b>: <span class=en>Dispute Resolution Services</span><br>");
G("<b>Cboe</b> (<span class=en>Chicago Board Options Exchange</span>) נפתחה","<b>Cboe</b> נפתחה");
G("ה<b>בורסה הראשונה בעולם לאופציות רשומות</b>.","ה<b>בורסה הראשונה בעולם לאופציות רשומות</b>.<br>השם המלא: <span class=en>Chicago Board Options Exchange</span>");
G("ה-<b>MSRB</b> (<span class=en>Municipal Securities Rulemaking Board</span>).","ה-<b>MSRB</b>.<br>השם המלא: <span class=en>Municipal Securities Rulemaking Board</span>");
const C=JSON.parse(S);
fs.writeFileSync(FC,"module.exports="+JSON.stringify(C,null,1));
// words
let w=fs.readFileSync(FW,"utf8");const W=(a,b)=>{if(!w.includes(a)){console.log("MISS w",a.slice(0,60));fails++}else w=w.split(a).join(b)};
W("hint:\"חברה חברה.\"","hint:\"חבר FINRA, כמו חבר בורסה.\"");
W("\"A formal written reprimand; the lightest sanction in FINRA Rule 8310.\"","\"A formal written reprimand; generally treated as the mildest Rule 8310 sanction.\"");
W("\"A body that settles and guarantees trades after they are made, such as the OCC.\"","\"A body that clears and settles trades; a central counterparty like the OCC also guarantees them.\"");
W("\"A dealer employee in city-bond work; may give up to $250 per election only to candidates he can vote for.\"","\"A dealer employee in city-bond work; gifts up to $250 per election to each official he can vote for do not trigger the two-year ban.\"");
W("\"The Comptroller of the Currency, the Fed or the FDIC; they enforce MSRB rules at deposit-taking dealers.\"","\"The Comptroller of the Currency (also abbreviated OCC), the Fed or the FDIC; they enforce MSRB rules at deposit-taking dealers.\"");
W("[\"FINRA\",\"FINRA\",\"2007.\"]","[\"FINRA\",\"הרגולטור העצמי של הברוקרים\",\"2007.\"]");
W("[\"SRO\",\"ארגון לרגולציה עצמית\",","[\"SRO\",\"ארגון לרגולציה עצמית (המונח הכללי)\",");
W("[\"OCC\",\"מסלקת האופציות\",","[\"OCC\",\"המנפיק והמבטיח של האופציות\",");
W("[\"censure\",\"נזיפה\",\"הקל ביותר.\"]","[\"censure\",\"נזיפה\",\"גינוי רשמי.\"]");
W("[\"expulsion\",\"הוצאה מ-FINRA\",","[\"expulsion\",\"סילוק מ-FINRA\",");
W("[\"AWC\",\"הסדר\",","[\"AWC\",\"הסדר אכיפה\",");
W("[\"member firm\",\"חברה חברה\",","[\"member firm\",\"חבר FINRA\",");
// sorter items: noun phrases (no verb gender), facts fixes
const items=`items:[
["Administers the SIE exam to new candidates.","ניהול מבחן ה-SIE למועמדים חדשים.",0],
["Runs the forum where customers arbitrate claims against firms.","ניהול הבוררות של לקוחות נגד חברות.",0],
["Examines broker-dealers for compliance with MSRB rules.","ביקורות אצל ברוקר-דילרים על עמידה בכללי ה-MSRB.",0],
["Publishes over-the-counter bond trade prices through TRACE.","פרסום מחירי עסקאות באג״ח מחוץ לבורסה דרך TRACE.",0],
["Wrote the rule on political gifts by municipal dealers.","כתיבת הכלל על תרומות פוליטיות של דילרים באג״ח עירוני.",1],
["Runs a free website of municipal bond documents.","הפעלה של אתר חינמי עם מסמכי אג״ח עירוני.",1],
["By statute, its board's public members must outnumber the municipal dealers and advisors on it.","לפי החוק, נציגי הציבור בדירקטוריון חייבים להיות יותר מנציגי הדילרים והיועצים לעיריות.",1],
["Writes rules for municipal advisors; others examine them.","כתיבת כללים ליועצים לעיריות, בלי ביקורות אצלם.",1],
["Disciplines its Trading Permit Holders for trading violations.","ענישה של בעלי היתרי המסחר על הפרות מסחר.",2],
["Opened in 1973 as the first listed options market.","השוק הראשון לאופציות רשומות, שנפתח ב-1973.",2],
["Watches trading on its own market for manipulation.","מעקב אחרי המסחר בשוק שבניהול הגוף, כדי לגלות מניפולציה.",2],
["Hires FINRA to do some regulation but stays responsible.","העסקה של FINRA בחלק מהפיקוח, בלי להעביר את האחריות.",2],
["Approves the rule changes that SROs file with it.","אישור של שינויי הכללים שה-SROs מגישים.",3],
["Oversees the futures industry's self-regulator.","פיקוח על הגוף לרגולציה עצמית של ענף החוזים העתידיים.",3],
["Enforces MSRB rules at a federally chartered bank's dealer unit.","אכיפת כללי ה-MSRB ביחידת הדילרים של בנק עם רישיון פדרלי (national bank).",3],
["Brings criminal charges for insider trading.","הגשת כתבי אישום פליליים על מסחר במידע פנים.",3]
]},`;
const i0=w.indexOf("items:[\n[\"Administers"),i1=w.indexOf("]},\npairs:");
if(i0<0||i1<0){console.log("MISS sorter");fails++}else w=w.slice(0,i0)+items+w.slice(i1+3);
W("[\"Fines a broker-dealer for breaking a municipal rule.\",\"קונסת ברוקר-דילר על הפרת כלל באג״ח עירוני.\",\"a\"],[\"Examines member firms on a regular cycle.\",\"עורכת ביקורות קבועות אצל החברות החברות.\",\"a\"],[\"Writes the municipal fair dealing standard.\",\"כותב את כלל ההגינות באג״ח עירוני.\",\"b\"],[\"Writes rules but has no examiners.\",\"כותב כללים, אבל אין לו מבקרים.\",\"b\"]","[\"Fines a broker-dealer for breaking a municipal rule.\",\"הטלת קנס על ברוקר-דילר שהפר כלל באג״ח עירוני.\",\"a\"],[\"Writes and enforces rules for its member broker-dealers.\",\"כתיבה ואכיפה של כללים לברוקר-דילרים החברים.\",\"a\"],[\"Writes the municipal fair dealing standard.\",\"כתיבת כלל ההגינות באג״ח עירוני.\",\"b\"],[\"Writes rules but has no examiners.\",\"כתיבת כללים בלי צוות מבקרים.\",\"b\"]");
W("[\"The lightest sanction on the Rule 8310 list.\",\"העונש הקל ביותר ברשימה של כלל 8310.\",\"a\"]","[\"Listed first in Rule 8310; the firm stays a FINRA member.\",\"מופיע ראשון בכלל 8310; הברוקר נשאר חבר ב-FINRA.\",\"a\"]");
W("[\"A banker gives $500 to a mayor's campaign.\",\"בנקאי נותן 500 דולר לקמפיין של ראש עיר.\",\"b\"]","[\"A municipal finance professional gives $500 to a mayor's campaign.\",\"איש מקצוע במימון עירוני נותן 500 דולר לקמפיין של ראש עיר.\",\"b\"]");
W("חברה חברה חייבת להשתתף אם לקוח מגיש.","חבר FINRA חייב להשתתף אם לקוח מגיש.");
fs.writeFileSync(FW,w);
// generators: adopt proposed + fixes
let g=fs.readFileSync("/tmp/a24/f24_generators_proposed.js","utf8");const H=(a,b)=>{if(!g.includes(a)){console.log("MISS g",a.slice(0,60));fails++}else g=g.split(a).join(b)};
H("What is the most more he can give her","What is the most he can still give her");
H("m=Math.random()*12|0,d=1+(Math.random()*28|0),f=new Date(Date.UTC(Y,m,d)),add=","HD=[\"2027-01-01\",\"2027-01-18\",\"2027-02-15\",\"2027-05-31\",\"2027-06-18\",\"2027-07-05\",\"2027-09-06\",\"2027-10-11\",\"2027-11-11\",\"2027-11-25\",\"2027-12-24\",\"2027-12-31\",\"2028-01-17\"],[m,d]=(()=>{let m,d,o;do{m=Math.random()*12|0;d=1+(Math.random()*28|0);o=new Date(Date.UTC(Y,m,d+30))}while(o.getUTCDay()===0||o.getUTCDay()===6||HD.includes(o.toISOString().slice(0,10)));return [m,d]})(),f=new Date(Date.UTC(Y,m,d)),add=");
H("en=x=>`${ME[x.getUTCMonth()]} ${x.getUTCDate()}`,he=x=>`${x.getUTCDate()} ${MH[x.getUTCMonth()]}`,ok=add(30)","en=x=>`${ME[x.getUTCMonth()]} ${x.getUTCDate()}, ${x.getUTCFullYear()}`,he=x=>`${x.getUTCDate()} ${MH[x.getUTCMonth()]} ${x.getUTCFullYear()}`,ok=add(30)");
H("on ${en(f)}, ${Y}. What is the last day","on ${en(f)}. What is the last day");
H("ב-${he(f)} ${Y}. מה היום האחרון","ב-${he(f)}. מה היום האחרון");
H("${d+30-dim>new Date(Date.UTC(Y,m+2,0)).getUTCDate()?\"\":\"\"}","");
H("may give up to $250 in total per election","may give up to $250 in total per election to each official");
fs.writeFileSync(FG,g);
console.log(fails?"FAILS "+fails:"r1 ok");
