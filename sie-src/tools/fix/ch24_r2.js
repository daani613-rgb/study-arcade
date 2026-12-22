// ch24 round 2: re-attack fixes
const fs=require("fs"),path=require("path");
const D=path.join(__dirname,"../../ch24");
const FC=path.join(D,"ch24.js"),FW=path.join(D,"ch24_words.js"),FG=path.join(D,"f24_generators.js");
let fails=0;
let S=JSON.stringify(require(FC));
const G=(a,b)=>{if(!S.includes(a)){console.log("MISS S",a.slice(0,60));fails++;return}S=S.split(a).join(b)};
// M1 long names
G("<b>ארגון לרגולציה עצמית</b> (<span class=en>self-regulatory organization</span>, SRO) הוא גוף","<b>ארגון לרגולציה עצמית</b>, ובקיצור <b>SRO</b>.<br>השם המלא: <span class=en>self-regulatory organization</span><br>זה גוף");
G("בהסכם שירותי פיקוח (<span class=en>regulatory services agreement</span>). אבל","בהסכם שירותי פיקוח.<br>השם המלא: <span class=en>regulatory services agreement</span><br>אבל");
G("<b>OCC</b> (<span class=en>Options Clearing Corporation</span>), גם הוא מ-<b>1973</b>.","<b>OCC</b>, מסלקת האופציות, גם הוא מ-<b>1973</b>.<br>השם המלא: <span class=en>Options Clearing Corporation</span>");
G("<b>מפקחי הבנקים</b>: המפקח על המטבע (<span class=en>Comptroller of the Currency</span>), הפדרל ריזרב (הבנק המרכזי של ארה״ב) וה-FDIC. שימו לב: גם למפקח על המטבע קוראים OCC, אבל זה לא מסלקת האופציות.","<b>מפקחי הבנקים</b>, כלומר המפקח על המטבע, הפדרל ריזרב (הבנק המרכזי של ארה״ב) וה-FDIC.<br>השם המלא של המפקח על המטבע: <span class=en>Comptroller of the Currency</span><br>שימו לב: גם אותו מקצרים OCC, אבל זה לא מסלקת האופציות.");
G("איש מקצוע במימון עירוני (<span class=en>municipal finance professional</span>) תורם","איש מקצוע במימון עירוני תורם");
G("<b>שנתיים</b>.<br>למה? כדי שעיריות","<b>שנתיים</b>.<br>השם המלא: <span class=en>municipal finance professional</span><br>למה? כדי שעיריות");
// M2 Cboe
G("<span class=en>Chicago Board Options Exchange</span> מ-2017 השם הרשמי הוא Cboe Exchange, Inc.<br>","<span class=en>Chicago Board Options Exchange</span><br>מ-2017 השם הרשמי הוא <bdi dir=\\\"ltr\\\">Cboe Exchange, Inc.</bdi><br>");
// M3
G("לעזור לחברות החברות להרוויח באופן יציב","לעזור לחברים בארגון להרוויח באופן יציב");
G("לחייב את החברים ב-FINRA להתפטר מה-SRO","לחייב את החברים בו להתפטר מה-SRO");
// minors
G("[\"They are filed with the SEC, which can also amend them\",\"מגישים אותם ל-SEC, והיא גם יכולה","[\"Each one must be filed with the SEC under 19(b)\",\"כל שינוי חייב להיות מוגש ל-SEC לפי 19(b)\"],[\"__DEL__\",\"");
G("סעיף 19(b): מגישים ל-SEC. סעיף 19(c): ה-SEC יכולה גם לשנות את הכללים בעצמה.","סעיף 19(b): כל שינוי מוגש ל-SEC.");
G("(להוסיף, למחוק, לבטל).","(להוסיף, למחוק, לבטל), חוץ מכללים של מסלקות.");
G("היום FINRA היא האיגוד הרשום היחיד לכל סוגי העסקים.","היום FINRA היא האיגוד הרשום היחיד שמפקח על כל סוגי העסקים בניירות ערך (ה-NFA רשום רק לחוזים עתידיים על מניות).");
G("הוא מפוקח על ידי <b>CFTC</b>, לא על ידי ה-SEC.","הרגולטור הראשי שלו הוא <b>CFTC</b>, לא ה-SEC.");
G("\"Who oversees the NFA?\",\"he\":\"מי מפקח על ה-NFA?\"","\"Who is the NFA's primary regulator?\",\"he\":\"מי הרגולטור הראשי של ה-NFA?\"");
G("<b>לא יכול לעשות עסקים</b> עם העירייה הזו","<b>לא יכול לעשות עסקי אג״ח עירוני</b> עם העירייה הזו");
G("אם התרומה לא נכנסת לחריג,","אם התרומה לא נכנסת לחריג (עליו בכרטיס הבא),");
G("תרומה שלא נכנסת לחריג חוסמת עסקים עם העירייה שנתיים","תרומה שלא נכנסת לחריג חוסמת עסקי אג״ח עירוני עם העירייה שנתיים");
G("החברה שלו מנועה מעסקים עם העירייה שנתיים","החברה שלו מנועה מעסקי אג״ח עם העירייה שנתיים");
G("כן; הוא לא חברה שסוחרת רק בבורסה","כן; הוא לא סוחר רק בבורסה שהוא חבר בה");
G("כן, אם הברוקר שלו הוא ברוקר שחבר ב-FINRA","כן, אם הברוקר שלו חבר ב-FINRA");
G("מדינות, עיריות ובתי ספר","מדינות, עיריות ומחוזות חינוך");
G("איזה כללים חלים","אילו כללים חלים");
G("<b>עורכת ביקורות</b> אצל החברים ב-FINRA.","<b>עורכת ביקורות</b> אצל החברים שלה.");
G("היא עורכת ביקורות אצל החברים ב-FINRA","היא עורכת ביקורות אצל החברים שלה");
G("\"בורסות כ-SRO: Cboe\"","\"Cboe: בורסה שהיא SRO\"");
const C=JSON.parse(S);
// drop the old duplicated option created by the X3 marker, keep 4 options
for(const it of [...C.lessons.flatMap(l=>l.checks),...C.exam]){const i=it.o.findIndex(o=>o[0]==="__DEL__");if(i>=0)it.o.splice(i,1)}
// l9c0 stem
const l9=C.lessons[8].checks[0];
if(!l9.en.startsWith("A dealer's employee at a FINRA member firm")){console.log("MISS l9c0");fails++}else{l9.en=l9.en.replace("A dealer's employee at a FINRA member firm","An employee of a FINRA member firm");l9.he=l9.he.replace("עובד של דילר בברוקר שחבר ב-FINRA","עובד בברוקר שחבר ב-FINRA");if(!l9.he.startsWith("עובד בברוקר")){console.log("MISS l9c0 he",l9.he);fails++}}
for(const it of [...C.lessons.flatMap(l=>l.checks),...C.exam])if(it.o.length!==4){console.log("BAD optcount",it.en);fails++}
fs.writeFileSync(FC,"module.exports="+JSON.stringify(C,null,1));
// words
let w=fs.readFileSync(FW,"utf8");const W=(a,b)=>{if(!w.includes(a)){console.log("MISS w",a.slice(0,60));fails++}else w=w.split(a).join(b)};
W("[\"Examines broker-dealers for compliance with MSRB rules.\",\"ביקורות אצל ברוקר-דילרים על עמידה בכללי ה-MSRB.\",0]","[\"Examines its member firms that deal in municipal bonds.\",\"ביקורות אצל החברים שלו שעוסקים באג״ח עירוני.\",0]");
W("נזיפה, או הוצאה?","נזיפה, או סילוק?");
W("הוצאה מוציאה חברה מ-FINRA. לאדם, העונש המקביל הוא הרחקה.","סילוק מוציא חברה מ-FINRA. לאדם, העונש המקביל הוא הרחקה לצמיתות.");
W("hint:\"FINRA, Cboe, OCC.\"","hint:\"FINRA, Cboe, מסלקת האופציות (OCC).\"");
W("[\"OCC\",\"המנפיק והמבטיח של האופציות\",","[\"OCC (Options Clearing Corp.)\",\"המנפיק והמבטיח של האופציות\",");
W("כתיבת כללים בלי צוות מבקרים.","כתיבת כללים בלי צוות ביקורת.");

fs.writeFileSync(FW,w);
let g=fs.readFileSync(FG,"utf8");
if(!g.includes("who cannot vote for the official gives a city treasurer candidate")){console.log("MISS g");fails++}else g=g.split("who cannot vote for the official gives a city treasurer candidate").join("who cannot vote in the race gives a city treasurer candidate");
fs.writeFileSync(FG,g);
console.log(fails?"FAILS "+fails:"r2 ok");
