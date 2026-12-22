// ch25 round 1: adopt attacker (/tmp/a25/ch25r.js + proposed generators) + facts + learner fixes
const fs=require("fs"),path=require("path");
const D=path.join(__dirname,"../../ch25");
const FC=path.join(D,"ch25.js"),FW=path.join(D,"ch25_words.js"),FG=path.join(D,"f25_generators.js");
let fails=0;
const C=JSON.parse(JSON.stringify(require("/tmp/a25/ch25r.js")));
const L=i=>C.lessons[i],E=i=>C.exam[i];
function rep(o,k,a,b){if(typeof o[k]!=="string"||!o[k].includes(a)){console.log("MISS",k,a.slice(0,60));fails++;return}o[k]=o[k].split(a).join(b)}
// ---- l1 story
L(0).story[0]={he:"לקוח קונה <b>שטר אוצר</b> (<span class=en>T-bill</span>), נייר ערך קצר של ממשלת ארה״ב, כמו מק״מ אצלנו. מי מנפיק אותו? <b>משרד האוצר</b>.<br>באנגלית: <span class=en>Department of the Treasury</span>.<br>משרד האוצר הוא <b>משרד ממשלתי</b>. בין התפקידים שלו:<br>• לנהל את הכספים של הממשל הפדרלי ואת <b>החוב הציבורי</b>.<br>• <b>לגבות מסים</b>.<br>• <b>ללוות</b> כסף בשביל הממשלה, על ידי מכירת ניירות ערך למשקיעים.<br>לכל ניירות הערך האלה יש את <b>הגיבוי המלא של ממשלת ארה״ב</b> (<span class=en>full faith and credit</span>): הממשלה מתחייבת לשלם.",c:L(0).story[0].c};
rep(L(0).story[1],"he","• <b>IRS</b>, רשות המסים.<br>","• <b>IRS</b>, רשות המסים.<br>• <span class=en>Bureau of the Fiscal Service</span>: מוכר את ניירות הערך של הממשלה במכרזים.<br>");
L(0).terms[2][1]="הגיבוי המלא של ממשלת ארה״ב";
// ---- l2
rep(L(1).story[0],"he","למשל מספר ביטוח לאומי","למשל מספר Social Security");
rep(L(1).story[1],"he","<b>ניכוי גיבוי</b> (<span class=en>backup withholding</span>)","<b>ניכוי גיבוי</b> (<span class=en>backup withholding</span>), כלומר ניכוי במקור של 24%,");
rep(L(1).story[1],"he",", כלומר ניכוי במקור של 24%,: לעכב <b>24%</b>",": לעכב <b>24%</b>");
// ---- l3 CTR/SAR terms
rep(L(2).story[0],"he","<b>דוח על עסקה במזומן</b>","<b>דוח עסקת מזומן</b>");
rep(L(2).story[0],"he","מזומנים של אותו אדם באותו יום עסקים <b>מחברים</b>","מזומן של אותו אדם באותו יום עסקים <b>סוכמים יחד</b>");
rep(L(2).story[1],"he","<b>דוח על פעילות חשודה</b>","<b>דוח פעילות חשודה</b>");
L(2).terms[0][1]="דוח עסקת מזומן";L(2).terms[1][1]="דוח פעילות חשודה";
if(L(2).checks[0].why.includes("מזומנים של אותו יום מחברים"))L(2).checks[0].why=L(2).checks[0].why.replace("מזומנים של אותו יום מחברים","מזומן של אותו יום סוכמים יחד");
// ---- l4 split
const l4c=L(3).story[0].c,l4d=L(3).story[1].c;
L(3).story=[
{he:"בחדשות: \"הפד העלה את הריבית\". מי זה?<br>ה<b>פדרל ריזרב</b> (<span class=en>Federal Reserve</span>, \"הפד\") הוא <b>הבנק המרכזי</b> של ארה״ב, כמו בנק ישראל אצלנו. הוא הוקם ב<b>חוק הפדרל ריזרב משנת 1913</b>.<br>המבנה:<br>• <b>מועצת הנגידים</b> (<span class=en>Board of Governors</span>) בוושינגטון: <b>7</b> נגידים, כל אחד ל-<b>14 שנה</b>. נשיא ארה״ב ממנה אותם, והסנאט מאשר. הקדנציות מדורגות, כך שלא כולם מתחלפים יחד.<br>• <b>12 בנקים פדרליים אזוריים</b>, כמו הפד של ניו יורק.",c:["A55","A56","A57"]},
{he:"מי מחליט על הריבית? ועדת השוק הפתוח, <b>FOMC</b>. היא קובעת את ה<b>מדיניות המוניטרית</b>: כמה עולה הלוואה במשק (הריבית), וכמה כסף יש בו.<br>יש בה <b>12</b> חברים עם זכות הצבעה:<br>• 7 הנגידים.<br>• נשיא הפד של ניו יורק, תמיד.<br>• 4 מתוך 11 הנשיאים האחרים, בתורות של שנה.<br>7 + 1 + 4 = 12.",c:["A59","A60","A99"]},
{he:"מה המטרה של הפד? <b>מנדט כפול</b> שקבע הקונגרס: <b>תעסוקה מרבית</b> ו<b>מחירים יציבים</b> (אינפלציה נמוכה).<br>הכלים שלו:<br>• <b>פעולות בשוק הפתוח</b> (<span class=en>open market operations</span>): הפד קונה אג״ח ממשלתיות ומכניס כסף למשק, או מוכר ומוציא כסף.<br>• <b>חלון הניכיון</b> (<span class=en>discount window</span>): בנק שחסר לו כסף לווה מהפד לזמן קצר, ונותן בטחונות.<br>• <b>דרישות רזרבה</b>: כמה מהפיקדונות בנק חייב להחזיק בצד.<br>• <b>ריבית על יתרות רזרבה</b>: הריבית שהפד משלם לבנקים על כסף שהם מחזיקים אצלו.<br>והפד גם <b>מפקח על בנקים</b>: על <b>חברות אחזקה בנקאיות</b> (חברות שמחזיקות בנק), ועל <b>בנקים של מדינה שחברים בפד</b> (בנקים עם רישיון ממדינה, שהצטרפו לפד).",c:l4d}];
// ---- l5
rep(L(4).story[0],"he","סעיף <b>7</b> בחוק הבורסות מסמיך","סעיף <b>7</b> בחוק הבורסות משנת 1934 (<span class=en>Securities Exchange Act</span>) מסמיך");
rep(L(4).story[1],"he","ובמכירה בחסר (short)? Reg T דורש <b>150%</b> משווי המניה.<br>דוגמה: מוכרים בחסר מניות ב-10,000 דולר. 10,000 × 150% = 15,000. תמורת המכירה (10,000) נספרת, אז מפקידים עוד 5,000.","ובמכירה בחסר (<span class=en>short sale</span>), כלומר מוכרים מניות ששאלו מהברוקר? Reg T דורש <b>150%</b> משווי המניה.<br>דוגמה: מוכרים בחסר מניות ב-10,000 דולר. שלב 1: 10,000 × 150% = 15,000 צריכים להיות בחשבון. שלב 2: תמורת המכירה, 10,000, כבר בחשבון. שלב 3: 15,000 − 10,000 = 5,000 מפקידים מהכיס, כלומר 50%.");
// ---- l6
rep(L(5).story[0],"he","ה<b>רגולטור של המדינה</b> (<span class=en>state securities administrator</span>):","ה<b>רגולטור של המדינה</b> נקרא באנגלית <span class=en>state securities administrator</span>. מה הוא עושה?");
rep(L(5).story[1],"he","יועץ שמנהל <b>פחות מ-100 מיליון דולר</b> מקבל רישיון מ<b>המדינה</b>. גדול יותר נרשם ב-SEC (כמו שלמדנו בפרק 23).","יועץ שמנהל <b>פחות מ-100 מיליון דולר</b> נרשם בדרך כלל אצל <b>המדינה</b>. גדול יותר נרשם בדרך כלל ב-SEC (כמו שלמדנו בפרק 23).");
rep(L(5).story[1],"he","גם הוא צריך <b>רישיון בכל מדינה</b> שבה הוא עושה עסקים. ה-SEC מאשרת את זה.","גם הוא צריך <b>רישיון בכל מדינה</b> שבה הוא עושה עסקים. לכל מדינה יש דרישות משלה.");
// ---- l7
rep(L(6).story[0],"he","מי זה <b>NASAA</b> (<span class=en>North American Securities Administrators Association</span>)?","מי זה <b>NASAA</b>?<br>השם המלא: <span class=en>North American Securities Administrators Association</span>.");
rep(L(6).story[0],"he","המחוזות","הפרובינציות");
rep(L(6).story[0],"he","אלא הוועדה לחוקים אחידים.","אלא <b>הוועדה לחוקים אחידים</b> (<span class=en>Uniform Law Commission</span>).");
// ---- l8 SIPC split into 3
const s8=L(7).story;
L(7).story=[
{he:"ברוקר קורס, וחסרים בו כסף ומניות של לקוחות. מה קורה? כאן נכנס <b>SIPC</b>.<br>השם המלא: <span class=en>Securities Investor Protection Corporation</span>.<br>• הוקם ב<b>חוק SIPA משנת 1970</b>, אחרי שמאות ברוקרים קרסו בשנים 1968 עד 1970.<br>• <b>רוב</b> הברוקר-דילרים שרשומים ב-SEC חייבים להיות חברים בו.<br>• הוא מחזיר ללקוחות את מה ש<b>חסר</b> בחשבון.<br>ומה SIPC <b>לא</b>?<br>• הוא <b>לא</b> סוכנות ממשלתית. לפי החוק, הוא <b>תאגיד חברים ללא כוונת רווח</b>.<br>• הוא <b>לא רגולטור</b>: אין לו סמכות לחקור או לפקח על החברים. תלונה על ברוקר מגישים ל-FINRA או ל-SEC.<br>מי מממן? <b>החברים</b>, בתשלומים לקרן SIPC. אם צריך, ה-SEC יכולה להלוות לו כסף ממשרד האוצר (עד 2.5 מיליארד דולר). ומי מפקח? <b>ה-SEC</b>.",c:s8[0].c},
{he:"כמה SIPC מגן? עד <b>500,000 דולר ללקוח</b>, ומתוכם עד <b>250,000 במזומן</b>.<br>דוגמה: בחשבון אישי אחד יש 600,000 דולר במניות ו-100,000 במזומן, ושום דבר לא נמצא. שלב 1: 600,000 + 100,000 = 700,000 חסרים. שלב 2: הגבול הוא 500,000, אז SIPC מכסה 500,000. שלב 3: 700,000 − 500,000 = 200,000 נשארים תביעה רגילה בפירוק של הברוקר.<br>ואם יש לו גם חשבון <b>משותף</b> עם אשתו? זה <b>מעמד נפרד</b> (<span class=en>separate capacity</span>), עם עוד עד 500,000. חשבון אישי, חשבון משותף ו-IRA הם מעמדות נפרדים.<br>(את גבול המזומן בודקים כל חמש שנים. בבדיקה האחרונה הוא נשאר 250,000 מ-1 בינואר 2027.)",c:["B36","B43","B106","B39","B48","B108"]},
{he:"מה SIPC <b>לא</b> מכסה?<br>• <b>ירידה בשווי</b> של מניות.<br>• <b>ייעוץ גרוע</b>, או מניות חסרות ערך שמכרו ללקוח.<br>• חוזים עתידיים על סחורות, מט״ח, ו<b>אנונות קבועות</b> (מוצרי קצבה).<br>SIPC מגן על ה<b>משמורת</b> (<span class=en>custody</span>): הוא מחזיר את מה שהיה בחשבון ביום שבו מתחיל הפירוק, לא את השווי שהלקוח הפסיד.",c:["B54","B55","B56","B35","B34"]}];
// ---- l9 FDIC split
const s9=L(8).story;
L(8).story=[
{he:"לקוחה שמה 300,000 דולר בחשבון חיסכון בבנק אחד, על שמה בלבד. הבנק קורס. כמה מבוטח?<br>ה-<b>FDIC</b> הוא <b>סוכנות פדרלית עצמאית</b> שמבטחת <b>פיקדונות</b> בבנקים. הוא הוקם ב-<b>1933</b> (חוק הבנקאות, Glass-Steagall).<br>השם המלא: <span class=en>Federal Deposit Insurance Corporation</span>.<br>הכלל: עד <b>250,000 דולר</b> למפקיד, לכל בנק, לכל <b>קטגוריית בעלות</b> (<span class=en>ownership category</span>), כמו אישי, משותף או חשבון פרישה. הסכום קבוע מאז חוק דוד-פרנק (2010).<br>שלב 1: חשבון אישי אחד בבנק אחד הוא קטגוריה אחת. שלב 2: מבוטחים 250,000. שלב 3: 300,000 − 250,000 = 50,000 לא מבוטחים.",c:["B74","B75","B78","B80","B89","B110"]},
{he:"מה מבוטח ב-FDIC? רק <b>פיקדונות</b>:<br>• חשבון עו״ש וחשבון חיסכון.<br>• <b>פיקדון לזמן קצוב</b> (<span class=en>CD</span>).<br>• <b>חשבון פיקדון כספי</b>: <span class=en>money market deposit account</span>.<br>מה <b>לא</b> מבוטח, גם אם קנו אותו בבנק? מניות, אג״ח, <b>קרנות נאמנות</b> (כולל <b>קרן כספית</b>), אנונות, ביטוח חיים, קריפטו, ותכולת כספת.<br>שימו לב: חשבון פיקדון כספי מבוטח, וקרן כספית לא. ההבדל הוא המילה <span class=en>deposit</span>.",c:["B83","B84","B85","B87"]},
{he:s9[1].he.replace("הקרן שלו מגובה באמונה ובאשראי המלאים של ארה״ב, ומומנת מדמי ביטוח של הבנקים.","לקרן שלו יש את הגיבוי המלא של ממשלת ארה״ב, והיא ממומנת מדמי ביטוח של הבנקים.").replace("מגובות באמונה ובאשראי של הממשלה","יש להן הגיבוי המלא של הממשלה"),c:s9[1].c}];
if(!L(8).story[2].he.includes("הגיבוי המלא של ממשלת ארה״ב")||!L(8).story[2].he.includes("יש להן הגיבוי המלא")){console.log("MISS l9 card");fails++}
// ---- exam/checks facts
Object.assign(E(16),{en:"A customer sells short $10,000 of stock. Reg T requires 150%, and the $10,000 of sale proceeds count toward it. How much must the customer deposit?",he:"לקוח מוכר בחסר מניות ב-10,000 דולר. Reg T דורש 150%, ותמורת המכירה (10,000) נספרת. כמה הלקוח צריך להפקיד?",o:[["$5,000","5,000 דולר"],["$15,000","15,000 דולר"],["$10,000","10,000 דולר"],["$7,500","7,500 דולר"]],why:"10,000 × 150% = 15,000. התמורה (10,000) נספרת, אז מפקידים 15,000 − 10,000 = 5,000, כלומר 50%."});
{const i=E(24).o.findIndex(o=>/private note/i.test(o[0]));if(i<0){console.log("MISS e24 private note",JSON.stringify(E(24).o));fails++}else E(24).o[i]=["Stock of an unlisted local company offered to the public","מניה של חברה מקומית שלא נסחרת בבורסה, בהצעה לציבור"];}
if(!E(20).why.includes("כמעט 20 שנה")){console.log("MISS e20why");fails++}else E(20).why="קנזס חוקקה את חוק ניירות הערך הראשון ב-1911, 23 שנה לפני שה-SEC הוקמה ב-1934.";
{const k=E(8);if(!/^\$10,500/.test(k.o[0][0])){console.log("MISS e9",k.o[0][0]);fails++}else k.o[0]=["$10,500 deposited by one customer in two parts on one day","10,500 דולר שלקוח אחד הפקיד בשני חלקים ביום אחד"];}
// CD and full faith in options
let S=JSON.stringify(C);
const G=(a,b,req)=>{if(!S.includes(a)){if(req){console.log("MISS S",a.slice(0,60));fails++}return}S=S.split(a).join(b)};
G("פיקדון (CD) בבנק","פיקדון לזמן קצוב (CD) בבנק");
G("באמונה ובאשראי המלאים","בגיבוי המלא");G("באמונה ובאשראי","בגיבוי המלא");
G("האמונה והאשראי המלאים של ארה״ב","הגיבוי המלא של ממשלת ארה״ב");
G("אמונה ואשראי מלאים","הגיבוי המלא של ממשלת ארה״ב");
G("מרג׳ין","מרג'ין");
const C2=JSON.parse(S);
fs.writeFileSync(FC,"module.exports="+JSON.stringify(C2,null,1));
// ---- words
let w=fs.readFileSync(FW,"utf8");const W=(a,b)=>{if(!w.includes(a)){console.log("MISS w",a.slice(0,60));fails++}else w=w.split(a).join(b)};
W("Fed rule on credit by broker-dealers: 50% initial margin on stock, 150% on short sales.","Fed rule on credit by broker-dealers: 50% initial margin on stock; on a short sale 150% (the proceeds plus a 50% deposit).");
W("[\"A bank lends money secured by a stock portfolio.\",\"בנק מלווה כסף נגד תיק מניות.\",\"b\"]","[\"A bank lends money to buy stock, secured by that stock.\",\"בנק מלווה כסף לקניית מניות, נגד המניות.\",\"b\"]");
W("\"Under NSMIA, a stock or fund share that states cannot require to register, such as a listed stock.\"","\"Under NSMIA, an investment that states cannot require to register, such as a listed stock or a registered fund's shares.\"");
W("[\"full faith and credit\",\"אמונה ואשראי מלאים\",\"ממשלה.\"]","[\"full faith and credit\",\"גיבוי מלא של הממשלה\",\"ממשלה.\"]");
W("[\"CTR\",\"דוח מזומן\",","[\"CTR\",\"דוח עסקת מזומן\",");
W("[\"SAR\",\"דוח חשד\",","[\"SAR\",\"דוח פעילות חשודה\",");
W("hint:\"מעמד נפרד.\"","hint:\"אישי, משותף, IRA: לכל אחד עד 500,000.\"");
W("hint:\"משמורת.\"","hint:\"מחזיר את מה שהיה, לא את מה שהפסדת.\"");
W("hint:\"קטגוריית בעלות.\"","hint:\"אישי, משותף, פרישה: לכל אחד 250,000.\"");
W("[\"Buying government securities to steer interest rates.\",\"קנייה של ניירות ערך ממשלתיים כדי לכוון את הריבית.\",1]","[\"Buying Treasury bills in the open market to steer interest rates.\",\"קנייה של T-bills בשוק הפתוח כדי לכוון את הריבית.\",1]");
W("[\"Supervising a bank holding company.\",\"פיקוח על חברת אחזקה בנקאית.\",1]","[\"Supervising a state member bank.\",\"פיקוח על בנק של מדינה שחבר בפד.\",1]");
W("[\"Trades that look like an attempt to hide money.\",\"עסקאות שנראות כמו ניסיון להסתיר כסף.\",\"b\"]","[\"Three $3,000 cash deposits on three days, made to stay under the limit.\",\"שלוש הפקדות מזומן של 3,000 דולר בשלושה ימים, כדי להישאר מתחת לסף.\",\"b\"]");
W("[\"A non-broker lender finances a stock purchase.\",\"מלווה שאינו ברוקר מממן קניית מניות.\",\"b\"]","[\"An insurance company lends money to buy listed stock.\",\"חברת ביטוח מלווה כסף לקניית מניות רשומות.\",\"b\"]");
W("\"Its fund is backed by the full faith and credit of the U.S.\",\"הקרן שלו מגובה באמונה ובאשראי של ארה״ב.\"","\"Its fund is backed by the full faith and credit of the U.S.\",\"לקרן שלו יש את הגיבוי המלא של ארה״ב.\"");
w=w.split("מרג׳ין").join("מרג'ין").split("באמונה ובאשראי של ארה״ב").join("בגיבוי המלא של ארה״ב");
fs.writeFileSync(FW,w);
// ---- generators: proposed + facts
let g=fs.readFileSync("/tmp/a25/f25_generators_proposed.js","utf8");const H=(a,b)=>{if(!g.includes(a)){console.log("MISS g",a.slice(0,60));fails++}else g=g.split(a).join(b)};
H("sh=Math.random()<.3,ok=sh?V*1.5:V*0.5;","sh=Math.random()<.3,ok=V*0.5;");
H("const M=sh?[.5,.75,1,1.1,1.2,1.25,1.3,1.4,1.6,1.75,1.8,2,2.5,3]:","const M=sh?[.2,.25,.3,.35,.4,.45,.55,.6,.65,.7,.75,1,1.5]:");
H("`A customer sells short $${nm(V)} of stock in a margin account. What is the total Reg T requirement?`","`A customer sells short $${nm(V)} of stock. Reg T requires 150% and the sale proceeds count. How much must he deposit?`");
H("`לקוח מוכר בחסר מניות ב-${nm(V)} דולר בחשבון מרג׳ין. מה הדרישה הכוללת לפי Reg T?`","`לקוח מוכר בחסר מניות ב-${nm(V)} דולר. Reg T דורש 150%, ותמורת המכירה נספרת. כמה הוא צריך להפקיד?`");
H("`שלב 1: במכירה בחסר Reg T דורש 150%. שלב 2: ${nm(V)} × 150% = ${usd(ok)}. שלב 3: תמורת המכירה (${usd(V)}) נספרת, אז מפקידים עוד ${usd(V*0.5)}.`","`שלב 1: במכירה בחסר Reg T דורש 150%: ${nm(V)} × 150% = ${usd(V*1.5)}. שלב 2: תמורת המכירה (${usd(V)}) כבר בחשבון. שלב 3: ${nm(V*1.5)} − ${nm(V)} = ${usd(ok)} מפקידים, כלומר 50%.`");
H("Reg T initial margin: purchase × 50%; short sale requirement: market value × 150%","Reg T initial margin: purchase × 50%; short sale: 150% requirement, the proceeds count, so the deposit is 50%");
g=g.split("מרג׳ין").join("מרג'ין");
if(g.includes("How much of Dana's money is insured?`"))g=g.replace("How much of Dana's money is insured?`","Assume equal shares. How much of Dana's money is insured?`");else{console.log("MISS fdic en");fails++}
if(g.includes("כמה מהכסף של דנה מבוטח?`"))g=g.replace("כמה מהכסף של דנה מבוטח?`","הנחה: חלקים שווים. כמה מהכסף של דנה מבוטח?`");else{console.log("MISS fdic he");fails++}
fs.writeFileSync(FG,g);
console.log(fails?"FAILS "+fails:"r1 ok");
