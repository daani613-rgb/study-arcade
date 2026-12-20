const fs=require("fs"),P="/home/claude/sie/ch17/";const C=require(P+"ch17.js"),V1=require("/tmp/ch17_v1.js");
const R=(o,k,a,b)=>{if(o[k].split(a).length!==2)throw "miss: "+a;o[k]=o[k].replace(a,b)};
if(C.lessons.length!==9)throw "already";
const o9=V1.lessons[8],old2=JSON.parse(JSON.stringify(o9.story[1])),old3=JSON.parse(JSON.stringify(o9.story[2]));
R(old2,"he","<b>מרצון</b>, לשתף מידע ביניהם, עם הגנה מתביעה.","<b>מרצון</b>, לשתף מידע ביניהם, עם הגנה מתביעה. כדי לקבל את ההגנה, המוסד שולח ל-FinCEN הודעה פעם בשנה.");
R(old2,"he","שיתוף מידע לפי סעיף 314:","דוגמה: המשטרה מחפשת אדם שחשוד בהלבנת הון. איך מוצאים אם יש לו חשבונות?<br>שיתוף מידע לפי סעיף 314:");
R(old3,"he","לחשבונות של מוסדות פיננסיים זרים","ל<b>חשבונות קורספונדנט</b> (<span class=en>correspondent accounts</span>), כלומר חשבון שבנק זר מחזיק אצל מוסד אמריקאי כדי לבצע דרכו עסקאות,");
old2.c=[...old2.c,"A99"];
const terms=o9.terms.filter(t=>["Section 314(a)","Section 314(b)","Shell bank"].includes(t[0]));if(terms.length!==3)throw "terms";
const q314=o9.checks[2];if(!q314.en.includes("314(a)"))throw "q";
C.lessons.push({id:"l10",en:"Information sharing and foreign banks",he:"שיתוף מידע ובנקים זרים",story:[old2,old3],terms,
 checks:[q314,
 {en:"A broker-dealer finds a match on a 314(a) request. How long does it generally have to report it?",he:"ברוקר-דילר מוצא התאמה בבקשת 314(a). כמה זמן יש לו בדרך כלל לדווח?",o:[["Two weeks","שבועיים"],["30 days","30 יום"],["Ten business days","עשרה ימי עסקים"],["Next business day","יום העסקים הבא"]],a:0,why:"ב-314(a) עונים תוך שבועיים (14 יום) מהפרסום, ורק אם יש התאמה.",c:["A95"]},
 {en:"Section 312 calls for due diligence on which accounts?",he:"סעיף 312 מחייב בדיקת נאותות לאיזה חשבונות?",o:[["Foreign correspondent and private banking","קורספונדנט זר ובנקאות פרטית"],["All accounts of U.S. citizens","כל החשבונות של אזרחי ארה״ב"],["Retirement and education accounts","חשבונות פרישה וחיסכון ללימודים"],["Margin and options accounts","חשבונות מרג'ין ואופציות"]],a:0,why:"סעיף 312: בדיקת נאותות, ולפעמים מוגברת, לחשבונות קורספונדנט של מוסדות זרים ולבנקאות פרטית של זרים.",c:["A101"]}]});
fs.writeFileSync(P+"ch17.js","/* Chapter 17 (v4, JSON). Claim IDs refer to LEDGER17.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");
console.log("lessons",require(P+"ch17.js").lessons.length);
