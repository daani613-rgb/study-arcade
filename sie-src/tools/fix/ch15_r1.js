// Round-1 fixes for chapter 15: test-wiseness patches (attacker patch chain) + facts + learner edits.
const fs=require("fs");
delete require.cache[require.resolve("/home/claude/sie/ch15/ch15.js")];
const D=require("/tmp/att15/patch3.js");
const ex=n=>D.exam[n-1], L=id=>D.lessons.find(x=>x.id===id);
function rep(obj,key,a,b){if(!obj[key].includes(a))throw new Error("missing: "+a.slice(0,60));obj[key]=obj[key].replace(a,b)}
function st(id,i,a,b){rep(L(id).story[i],"he",a,b)}
// exam E10/E11 Hebrew + why
ex(10).he="הקנייה הראשונה של לקוחה בחשבון מרג'ין חדש: 60 מניות ב-25. כמה היא צריכה להפקיד?";ex(10).why="שלב 1: עלות: 60 × 25 = 1,500. שלב 2: מינימום 2,000, אבל לא יותר ממחיר הקנייה: 1,500.";
ex(11).he="לקוח מוכר בחסר 600 מניות ב-35 בחשבון מרג'ין. לפי Regulation T, כמה צריך להיות בחשבון בסך הכל?";ex(11).why="שלב 1: שווי: 600 × 35 = 21,000. שלב 2: 150% × 21,000 = 31,500: המכירה ועוד הפקדה של 10,500.";
// polish numeric
ex(9).o=[["$6,000","$6,000"],["$2,000","$2,000"],["$3,000","$3,000"],["$3,600","$3,600"]];
ex(31).o=ex(31).o.map(x=>x[0]==="$70,000"?["$15,000","$15,000"]:x);
ex(18).o=ex(18).o.map(x=>x[0]==="March 9"?["March 12","12 במרץ"]:x);
ex(29).o=ex(29).o.map(x=>x[0]==="Up to $2,000"?["Up to $15,000","עד 15,000 דולר"]:x);
// hypothecation distractor untaught
ex(6).o=ex(6).o.map(x=>/trusted contact/i.test(x[0])?["The options agreement","הסכם האופציות"]:x);
// options approver wording in exam key
if(/principal/i.test(ex(17).o[0][0]))ex(17).o[0]=["A principal, in writing","מנהל סניף או Registered Options Principal, בכתב"];
// lesson-check polish from attacker
const C=(id,i,o)=>{L(id).checks[i].o=o};
L("l2").checks[1].o[2]=["His future salary from his employer","המשכורת העתידית שלו מהמעסיק"];L("l2").checks[1].o[3]=["The broker's own capital and reserves","ההון והרזרבות של הברוקר"];
L("l2").checks[2].o[1]=["A Form 1099-B tax statement","טופס מס 1099-B"];L("l2").checks[2].o[3]=["A margin interest rate schedule","טבלת שיעורי ריבית מרג'ין"];
L("l2").checks[2].en=L("l2").checks[2].en.replace("before opening","at or before opening");
L("l4").checks[1].o[1]=["Nothing until the next monthly statement","שום דבר עד הדוח החודשי הבא"];L("l4").checks[1].o[2]=["Only charge a late fee on the account","רק לגבות עמלת איחור מהחשבון"];
L("l5").checks[2].o[1]=["Writing covered calls on owned stock","כתיבת call מכוסה על מניה שבבעלותך"];
L("l7").checks[0].o[2]=["A fee-based advisory account","חשבון ייעוצי בדמי ניהול"];
L("l7").checks[1].o[0]=["One fee for management, trading and admin","דמי ניהול אחד שמכסים ניהול, מסחר ותפעול"];L("l7").checks[1].o[1]=["A commission charged separately on each trade","עמלה שנגבית בנפרד על כל עסקה"];L("l7").checks[1].o[2]=["A margin account set up for options trading","חשבון מרג'ין שהוקם למסחר באופציות"];
// ---- facts + learner story edits
st("l2",2,"לפני הפתיחה, הלקוח מקבל","לפני הפתיחה או בזמנה, הלקוח מקבל");
st("l3",1,"","");
st("l4",0,"דוגמה: 200 מניות, חוב 5,000. המחיר יורד ל-30.","דוגמה: 200 מניות, חוב 5,000 (מהדוגמה בשיעור 3: נקנו 200 מניות ב-50). המחיר יורד ל-30.");
{const s=L("l4").story[1];const i=s.he.indexOf("באיזה מחיר מתחילה הקריאה?");if(i<0)throw"l4s1";s.he=s.he.slice(0,i)+"באיזה מחיר מתחילה הקריאה?<br>שלב 1: כשההון הוא 25% מהשווי, החוב הוא 75% מהשווי.<br>שלב 2: לכן השווי = החוב חלקי 0.75: <span dir=ltr>5,000 ÷ 0.75 = 6,666.67</span>.<br>שלב 3: מחלקים במספר המניות: <span dir=ltr>6,666.67 ÷ 200 = 33.33</span> למניה.";}
st("l4",2,"בדרך כלל <b>30%</b> (במניה של 5 דולר ומעלה, לפחות 5 דולר למניה).","במניה של 5 דולר ומעלה: <b>30%</b> מהשווי או 5 דולר למניה, הגבוה מביניהם.");
st("l4",2,"<br>שלב 1: שווי: 50,000. שלב 2: הון: 60,000 − 50,000 = 10,000.","<br>בשורט ההון מחושב אחרת: הכסף בחשבון פחות שווי המניות שצריך להחזיר.<br>שלב 1: שווי: 50,000. שלב 2: הון: 60,000 − 50,000 = 10,000.");
st("l4",2,"הוחלף ב-2026 בכללי מרג'ין תוך-יומי.","הוחלף ב-2026 בכללי מרג'ין תוך-יומי. (בכלל הישן: 4 עסקאות יומיות או יותר ב-5 ימי עסקים.)");
st("l5",0,"שלב 2: הלקוח מקבל את <b>מסמך הגילוי על אופציות</b> (<span class=en>options disclosure document, ODD</span>) <b>עד האישור או לפניו</b>.","שלב 2: הלקוח מקבל את <b>מסמך הגילוי על אופציות</b> (<span class=en>ODD</span>), לכל המאוחר ביום האישור.");
st("l5",0,"שלב 3: <b>מנהל</b> מאשר את החשבון בכתב (מנהל סניף או <span class=en>Registered Options Principal</span>).","שלב 3: <b>מנהל</b> מאשר את החשבון בכתב: מנהל סניף, Registered Options Principal, או Limited Principal-General Securities Sales Supervisor.");
st("l5",1,"ברמה הגבוהה: כתיבה עירומה.","ברמה הגבוהה: כתיבה עירומה (<span class=en>uncovered</span>).");
st("l6",1,"• אסור לסחור יותר מדי, בגודל או בתדירות.","• אסור לסחור יותר מדי, בגודל או בתדירות (<span class=en>churning</span>).");
st("l6",1,"ההרשאה הזאת נגמרת בסוף אותו יום עסקים.","ההרשאה נגמרת בסוף אותו יום עסקים, אלא אם הלקוח חתם על הוראה אחרת בכתב.");
st("l7",1,"שלב 2: בעמלות: נניח 50 לעסקה × 2 = 100.","שלב 2: בעמלות: נניח 50 לעסקה, ו-2 עסקאות: <span dir=ltr>2 × 50 = 100</span>.");
st("l7",1,"להעביר לקוח כזה לחשבון בדמי ניהול נקרא בתעשייה <b>reverse churning</b>.","<b>churning</b> הוא מסחר מופרז כדי לגבות עמלות. <b>ההיפוך שלו</b> (<span class=en>reverse churning</span>): להעביר לקוח שכמעט לא סוחר לחשבון בדמי ניהול שעולה לו יותר.");
st("l7",2,"או כל גוף עם נכסים של לפחות <b>50 מיליון דולר</b>.","או כל אדם או גוף עם נכסים של לפחות <b>50 מיליון דולר</b>.");
st("l8",1,"מגורים לסטודנט במשרה חלקית לפחות.","מגורים, לסטודנט שלומד לפחות בחצי היקף (<span class=en>half-time</span>).");
st("l8",1,"שלב 2: 5,000 נשארים לא מוכרים.","שלב 2: את 5,000 הנותרים משלמים מכסף אחר.");
st("l8",1,"אם החשבון פתוח יותר מ-15 שנה.","אם החשבון פתוח יותר מ-15 שנה, ובכל שנה עד תקרת ההפקדה ל-Roth.");
// terms
const term=(id,en,f)=>{const t=L(id).terms.find(x=>x[0]===en);if(!t)throw"term "+en;f(t)};
term("l7","Reverse churning",t=>{t[1]="דמי ניהול ללקוח שלא סוחר (reverse churning)"});
term("l7","Institutional account",t=>{t[2]="בנק, מבטח, קרן רשומה, יועץ רשום, או כל אדם או גוף עם נכסים של 50 מיליון ומעלה."});
term("l6","Time and price discretion",t=>{t[2]="לא נחשב שיקול דעת; נגמר בסוף יום העסקים, אלא אם הלקוח חתם אחרת."});
term("l5","Options disclosure document (ODD)",t=>{t[2]="\"Characteristics and Risks of Standardized Options\"; ניתן לכל המאוחר ביום אישור החשבון."});
term("l5","Options account approval",t=>{t[2]="בכתב, על ידי מנהל סניף, Registered Options Principal או Limited Principal-General Securities Sales Supervisor."});
term("l3","FINRA $2,000 minimum",t=>{t[1]="מינימום 2,000 דולר של FINRA"});
L("l3").he=L("l3").he.replace("ומינימום 2,000","ומינימום 2,000 דולר");
L("l7").checks[2].why=L("l7").checks[2].why.replace("כל גוף","כל אדם או גוף");
// equity exam option set (E13) clean labels
let src="/* Chapter 15: Account Types and Characteristics (v2, after round-1 review). Claim IDs refer to LEDGER15.md. */\nmodule.exports="+JSON.stringify(D,null,1)+";\n";
fs.writeFileSync("/home/claude/sie/ch15/ch15.js",src);
// words
let w=fs.readFileSync("/home/claude/sie/ch15/ch15_words.js","utf8");
const W=(a,b)=>{if(w.split(a).length!==2)throw"w:"+a.slice(0,50);w=w.replace(a,b)};
W('["Payment for each purchase is due by T+3.","התשלום על כל קנייה עד T+3.",0]','["Every purchase is paid in full; nothing is borrowed.","כל קנייה משולמת במלואה; לא לווים כלום.",0]');
W('["The customer pays the full $8,000 for the purchase.","הלקוח משלם את כל 8,000 הדולר על הקנייה.",0]','["The broker lends nothing.","הברוקר לא מלווה כלום.",0]');
W('def:"The risk booklet for standardized listed derivatives; given at or before approval."','def:"The risk booklet for standardized listed contracts; given at or before approval."');
W('def:"What the customer owes the broker in a leveraged account."','def:"What the customer owes the broker in a borrowing account."');
W('def:"In writing by a branch manager or a qualified principal (ROP)."','def:"In writing by a branch manager, ROP or Limited Principal-General Securities Sales Supervisor."');
W('def:"Risk document given before opening: you can lose more than you deposit."','def:"Risk document given at or before opening: you can lose more than you deposit."');
W('def:"A bank, insurer, registered fund, registered adviser, or any entity with $50 million or more in total assets."','def:"A bank, insurer, registered fund, registered adviser, or any person or entity with $50 million or more in total assets."');
W('def:"Only when and at what level; not full authority; ends at the close of that business day."','def:"Only when and at what level; not full authority; ends at the close of that business day unless the client signs otherwise."');
W("into the student's own retirement account (IRA).\"","into the student's own Roth IRA, within the yearly Roth limit.\"");
W('["The money must be used by age 30.","צריך להשתמש בכסף עד גיל 30.","b"]','["The balance must generally be paid out by age 30.","היתרה צריכה בדרך כלל להימשך עד גיל 30.","b"]');
W('["Reverse churning","reverse churning","יותר מדי דמי ניהול."]','["Reverse churning","reverse churning","דמי ניהול ללקוח שלא סוחר."]');
W('["pattern day trader","מסחר יומי","הוחלף ב-2026."]','["pattern day trader","כלל המסחר היומי","הוחלף ב-2026."]');
fs.writeFileSync("/home/claude/sie/ch15/ch15_words.js",w);
console.log("ok");
