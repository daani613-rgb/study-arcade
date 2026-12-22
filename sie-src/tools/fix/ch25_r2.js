// ch25 round 2: re-attack fixes
const fs=require("fs"),path=require("path");
const D=path.join(__dirname,"../../ch25");
const FC=path.join(D,"ch25.js"),FW=path.join(D,"ch25_words.js"),FG=path.join(D,"f25_generators.js");
let fails=0;
const C=require(FC);const L=i=>C.lessons[i],E=i=>C.exam[i];
function rep(o,k,a,b){if(typeof o[k]!=="string"||!o[k].includes(a)){console.log("MISS",k,a.slice(0,60));fails++;return}o[k]=o[k].split(a).join(b)}
const O=(it,en,pair)=>{const i=it.o.findIndex(o=>o[0]===en);if(i<0){console.log("MISS opt",en);fails++;return}it.o[i]=pair};
// M1
rep(L(0).story[0],"he","נייר ערך קצר של ממשלת ארה״ב, כמו מק״מ אצלנו. מי מנפיק אותו? <b>משרד האוצר</b>.","נייר ערך קצר של ממשלת ארה״ב. מי מנפיק אותו? <b>משרד האוצר</b>, לא הפד. (שימו לב: אצלנו את המק״מ מנפיק בנק ישראל. בארה״ב את השטר מנפיק משרד האוצר.)");
// M2 + M3 (l8)
rep(L(7).story[1],"he","חשבון אישי, חשבון משותף ו-IRA הם מעמדות נפרדים.","חשבון אישי, חשבון משותף ו-IRA הם מעמדות נפרדים.<br>אבל שני חשבונות על <b>אותו שם</b> (למשל חשבון מזומן וחשבון מרג'ין) הם <b>אותו מעמד</b>: מחברים אותם, ויחד עד 500,000.");
L(7).story[1].c.push("B49","B109");
rep(L(7).story[1],"he","200,000 נשארים תביעה רגילה בפירוק של הברוקר.","200,000 לא מכוסים על ידי SIPC.");
rep(L(7).story[1],"he","(את גבול המזומן בודקים כל חמש שנים. בבדיקה האחרונה הוא נשאר 250,000 מ-1 בינואר 2027.)","(את גבול המזומן בודקים כל חמש שנים. בבדיקה האחרונה הוחלט: 250,000 גם בחמש השנים שמתחילות ב-1 בינואר 2027.)");
const fund="<br>מי מממן? <b>החברים</b>, בתשלומים לקרן SIPC. אם צריך, ה-SEC יכולה להלוות לו כסף ממשרד האוצר (עד 2.5 מיליארד דולר). ומי מפקח? <b>ה-SEC</b>.";
rep(L(7).story[0],"he",fund,"");
L(7).story[2].he+=fund;
for(const id of ["B29","B31","B32","B69","B70","B71"]){if(!L(7).story[2].c.includes(id))L(7).story[2].c.push(id)}
// M3 (l4)
{const s=L(3).story[2].he,k="<br>והפד גם <b>מפקח על בנקים</b>";const i=s.indexOf(k);if(i<0){console.log("MISS l4 sup");fails++}else{L(3).story[0].he+=s.slice(i);L(3).story[2].he=s.slice(0,i);L(3).story[0].c.push("A74")}}
rep(L(3).story[2],"he","• <b>דרישות רזרבה</b>: כמה מהפיקדונות בנק חייב להחזיק בצד.","• <b>דרישות רזרבה</b>: כמה מהפיקדונות בנק חייב להחזיק בצד (מאז מרץ 2020 הדרישה היא 0%).");
// M4
O(E(24),"Stock of a small local company",["Unlisted stock offered nationwide","מניה שלא נסחרת בבורסה, בהצעה בכל ארה״ב"]);
O(E(24),"Stock of an unlisted local company offered to the public",["Stock of an unlisted local company","מניה של חברה מקומית שלא נסחרת בבורסה"]);
// M5
rep(E(26),"why","קרן SIPC ממומנת מתשלומים של החברים. בגיבוי, ה-SEC יכולה להלוות לו בכסף ממשרד האוצר.","קרן SIPC ממומנת מתשלומים של החברים. אם הקרן לא מספיקה, ה-SEC יכולה להלוות לו כסף שהיא לווה ממשרד האוצר (עד 2.5 מיליארד דולר).");
// minors: grammar
rep(L(2).story[0],"he","מזומן של אותו אדם באותו יום עסקים <b>סוכמים יחד</b>","את כל המזומן של אותו אדם באותו יום עסקים <b>מחברים יחד</b>");
if(L(2).checks[0].why.includes("מזומן של אותו יום סוכמים יחד"))L(2).checks[0].why=L(2).checks[0].why.replace("מזומן של אותו יום סוכמים יחד","את המזומן של אותו יום מחברים יחד");
L(8).checks[2].why="ה-FDIC הוא סוכנות פדרלית, ולקרן שלו יש את הגיבוי המלא של ממשלת ארה״ב. SIPC הוא תאגיד לא ממשלתי.";
rep(E(31),"why","ומגובה בגיבוי המלא של ארה״ב","ויש לה הגיבוי המלא של ממשלת ארה״ב");
L(0).terms[2][2]="הממשלה מתחייבת לשלם את החוב שלה; גם הקרן של ה-FDIC מגובה כך.";
// option lengths
O(E(8),"$10,500 deposited by one customer in two parts on one day",["$10,500 in two cash deposits on one day","10,500 דולר בשתי הפקדות מזומן ביום אחד"]);
O(E(17),"The SEC and an SRO such as FINRA",["The SEC and FINRA","ה-SEC ו-FINRA"]);
O(E(19),"Licensing broker-dealers and agents",["Licensing securities agents","מתן רישיון לסוכני ניירות ערך"]);
O(E(28),"Securities missing from a failed member firm",["Securities missing at a failed broker","ניירות ערך שחסרים בברוקר שקרס"]);
O(E(28),"A drop in a stock's price",["A drop in a stock's market price","ירידה במחיר השוק של מניה"]);
O(E(28),"A rep's bad recommendation",["Losses from a rep's bad recommendation","הפסד מהמלצה גרועה של נציג"]);
O(E(28),"A loss on commodity futures",["A loss on commodity futures contracts","הפסד על חוזים עתידיים על סחורות"]);
O(L(7).checks[2],"It is a Treasury bureau",["It is a federal bureau of the U.S. Treasury","זו יחידה פדרלית של משרד האוצר"]);
O(L(7).checks[2],"It examines broker-dealers",["It examines its member broker-dealers","הוא בודק את הברוקר-דילרים החברים בו"]);
O(L(7).checks[2],"It insures bank deposits",["It insures deposits at member banks","הוא מבטח פיקדונות בבנקים חברים"]);
O(L(2).checks[0],"Nothing, each is under $10,000",["Nothing, since each deposit is under $10,000","כלום, כי כל הפקדה מתחת ל-10,000"]);
O(L(3).checks[1],"Fair and orderly markets",["Fair, orderly and efficient markets","שווקים הוגנים, מסודרים ויעילים"]);
O(L(3).checks[1],"Insuring bank deposits",["Insuring deposits at failed banks","ביטוח פיקדונות בבנקים שקרסו"]);
O(E(14),"Broker-dealers and their registered reps",["Broker-dealers and their reps","ברוקר-דילרים והנציגים שלהם"]);
O(E(14),"Investment advisers and mutual funds",["Investment advisers","יועצי השקעות"]);
O(L(8).checks[1],"A money market mutual fund",["A money market mutual fund","יחידות בקרן כספית שנקנו בבנק"]);
O(E(22),"FINRA, author of the Uniform Practice Code",["FINRA, author of the Uniform Practice Code","FINRA, שכתבה את קוד הנוהג האחיד"]);
O(E(0),"The Financial Industry Regulatory Authority",["The Financial Industry Regulatory Authority","FINRA, גוף הפיקוח העצמי של התעשייה"]);
O(E(1),"The Comptroller of the Currency",["The Comptroller of the Currency","המפקח על המטבע (OCC)"]);
O(E(3),"Insures brokerage accounts",["Insures brokerage accounts","מבטחת חשבונות אצל ברוקרים"]);
O(E(7),"The FDIC",["OFAC","OFAC"]);
rep(L(0).story[1],"he","שמפקח על בנקים לאומיים","שמפקח על בנקים עם רישיון פדרלי (national banks)");
let S=JSON.stringify(C);
S=S.split("ועדת ניירות הערך האמריקאית (SEC)").join("רשות ניירות הערך האמריקאית (SEC)");
// period after full English names (l7,l8,l9 card0)
S=S.split("</span>.<br>").join("</span><br>");
fs.writeFileSync(FC,"module.exports="+JSON.stringify(JSON.parse(S),null,1));
// words
let w=fs.readFileSync(FW,"utf8");const W=(a,b)=>{if(!w.includes(a)){console.log("MISS w",a.slice(0,60));fails++}else w=w.split(a).join(b)};
W("[\"full faith and credit\",\"גיבוי מלא של הממשלה\",\"ממשלה.\"]","[\"full faith and credit\",\"הממשלה מתחייבת לשלם\",\"ממשלה.\"]");
W("[\"FOMC\",\"ועדת המדיניות\",","[\"FOMC\",\"ועדת השוק הפתוח\",");
W("שטרות ל-13 שבועות","שטרי אוצר ל-13 שבועות");
W("לקרן שלו יש את הגיבוי המלא של ארה״ב.","לקרן שלו יש את הגיבוי המלא של ממשלת ארה״ב.");
fs.writeFileSync(FW,w);
let g=fs.readFileSync(FG,"utf8");
if(g.includes("וחשבון משותף עם בעלה עם ${nm(J)} דולר"))g=g.split("וחשבון משותף עם בעלה עם ${nm(J)} דולר").join("וחשבון משותף עם בעלה, ובו ${nm(J)} דולר");else{console.log("MISS g fdic");fails++}
fs.writeFileSync(FG,g);
console.log(fails?"FAILS "+fails:"r2 ok");
