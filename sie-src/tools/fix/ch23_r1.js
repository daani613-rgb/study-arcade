// ch23 round 1: adopt attacker (/tmp/a23/ch23r.js) + facts + learner fixes
const fs=require("fs"),path=require("path");
const D=path.join(__dirname,"../../ch23");
const FC=path.join(D,"ch23.js"),FW=path.join(D,"ch23_words.js"),FG=path.join(D,"f23_generators.js");
let fails=0;
const B=require("/tmp/a23/ch23r.js");
let S=JSON.stringify(B);
const G=(a,b,n)=>{const c=S.split(a).length-1;if(!c||(n&&c!==n)){console.log("MISS S",c,a.slice(0,60));fails++;return}S=S.split(a).join(b)};
const q=x=>JSON.stringify(x).slice(1,-1);
// annuity -> אנונה (chapter 4 term)
G("אנואיטי קבוע","אנונה קבועה");
G("אנואיטי משתנה</b> הוא גם נייר ערך, ולכן גם ה-SEC ו-FINRA מפקחות עליו","אנונה משתנה</b> היא גם נייר ערך, ולכן גם ה-SEC ו-FINRA מפקחות עליה");
G("אנואיטי משתנה הוא גם ביטוח","אנונה משתנה היא גם ביטוח");
G("אנואיטי משתנה כן נחשב נייר ערך","אנונה משתנה כן נחשבת נייר ערך");
G("אנואיטי משתנה","אנונה משתנה");
G("מוצרי ביטוח משתנים","אנונות משתנות");
// SRO term
G("וגופים בפיקוח עצמי כמו FINRA","וארגונים כמו FINRA");
G("גופים בפיקוח עצמי","ארגונים לרגולציה עצמית");
G("<b>FINRA</b>, גוף בפיקוח עצמי (<span class=en>SRO</span>), תחת פיקוח ה-SEC","<b>FINRA</b>, ארגון לרגולציה עצמית (<span class=en>SRO</span>): ארגון של הענף שכותב כללים לחברים שלו ואוכף אותם, תחת פיקוח ה-SEC");
G("גוף בפיקוח עצמי","ארגון לרגולציה עצמית");
// independent agency
G("<b>סוכנות פדרלית עצמאית</b> (<span class=en>independent regulatory agency</span>), כלומר היא לא חלק ממשרד ממשלתי.","<b>רשות פדרלית עצמאית</b> (<span class=en>independent regulatory agency</span>), כלומר היא לא חלק מאף משרד בממשלה, כמו משרד האוצר.");
G("סוכנות פדרלית עצמאית לפיקוח","רשות פדרלית עצמאית לפיקוח");
G("\"סוכנות עצמאית\"","\"רשות עצמאית\"");
// SIPC gender (story + why)
G("SIPC <b>אינה</b> סוכנות ממשלתית ואינה ה-SEC, אבל ה-SEC מפקחת עליה.","SIPC <b>אינו</b> סוכנות ממשלתית ואינו ה-SEC, אבל ה-SEC מפקחת עליו.");
G("SIPC אינה סוכנות ממשלתית. ה-SEC יכולה לבדוק אותה, לדרוש דוחות ולתבוע אותה.","SIPC אינו סוכנות ממשלתית. ה-SEC יכולה לבדוק אותו, לדרוש דוחות ולתבוע אותו.");
// stop order / cease and desist
G("צו עצירה","צו עצירה של ההנפקה");
G("אחרי הודעה ושימוע","אחרי הודעה והזדמנות לשימוע");
G("after notice and a hearing","after notice and an opportunity for a hearing");
G("לפתוח <b>הליך מנהלי</b> בפני שופט מנהלי, ולתת צו להפסיק את ההפרה (<span class=en>cease and desist</span>).","לפתוח <b>הליך מנהלי</b> בפני <b>שופט מנהלי</b> (שופט שעובד בתוך ה-SEC), ולתת <b>צו חדילה</b>, צו להפסיק את ההפרה (<span class=en>cease and desist</span>).");
G("למשל לבקש צו מניעה.","למשל לבקש <b>צו מניעה</b> (<span class=en>injunction</span>).");
G("\"צו הפסקה\"","\"צו חדילה\"");
// 3+1 and committee
G("שלב 1: 3 + 1 = 4 נציבים מ-X.","שלב 1: 3 נציבים מ-X כבר יושבים, ועוד הנציב החדש: 3 + 1 = 4 נציבים מ-X.");
G("ומה זה אומר על כל ועדה מלאה? לפחות <b>2</b> מתוך 5 באים מחוץ למפלגה הגדולה.","ומה זה אומר כשכל חמשת המקומות מלאים? לפחות <b>2</b> מתוך 5 באים ממפלגות אחרות, או בלי מפלגה.");
G("\"why\":\"3 + 1 = 4 נציבים מ-X. זה יותר מ-3, ולכן אסור.\"","\"why\":\"3 נציבים מ-X, ועוד המועמד החדש מ-X: 3 + 1 = 4. זה יותר מ-3, ולכן אסור. הנציב מ-Y לא נספר.\"");
// suspension story + firm revoke + President
G("• נגד נציג או ברוקר: ה-SEC יכולה לנזוף, להגביל, <b>להשעות עד 12 חודשים</b>, או <b>להרחיק</b> (bar).","• נגד נציג: ה-SEC יכולה לנזוף, להגביל, <b>להשעות עד 12 חודשים</b>, או <b>להרחיק</b> (bar). נגד חברת ברוקראז׳: גם לבטל את הרישום שלה.");
G("דוגמה: ההשעיה מתחילה ביום רביעי, בלי חגים. רביעי עד שישי: 3 ימים. השבוע הבא: עוד 5 (סך הכל 8). שני ושלישי בשבוע שאחריו: 9 ו-10. ההשעיה נגמרת לכל המאוחר ביום שלישי של השבוע השלישי.","דוגמה: ההשעיה מתחילה ביום רביעי, בלי חגים. ימי עסקים בארה״ב הם שני עד שישי. רביעי, חמישי, שישי: ימים 1 עד 3. השבוע הבא, שני עד שישי: ימים 4 עד 8. שני ושלישי בשבוע שאחריו: ימים 9 ו-10. ההשעיה נגמרת לכל המאוחר ביום שלישי של השבוע השלישי.");
G("עד <b>90 ימים קלנדריים</b>, ורק אחרי הודעה לנשיא.","עד <b>90 ימים קלנדריים</b>, ורק אחרי הודעה לנשיא, ובתנאי שהנשיא לא מתנגד.");
G("השעיה של כל המסחר, עד 90 ימים קלנדריים, רק אחרי הודעה לנשיא.","השעיה של כל המסחר, עד 90 ימים קלנדריים, רק אחרי הודעה לנשיא ובתנאי שהוא לא מתנגד.");
G("10 ימי עסקים: 3 בשבוע הראשון, 5 בשני (8), ושני ושלישי בשלישי (9 ו-10).","10 ימי עסקים (שני עד שישי): רביעי, חמישי, שישי (1 עד 3), שני עד שישי בשבוע השני (4 עד 8), שני ושלישי בשבוע השלישי (9 ו-10).");
// schedule A, state wording, blue sky, misc
G("(רשימה בנספח A)","(רשימה מפורטת בנספח לחוק, <span class=en>Schedule A</span>)");
G("של מדינה או של עירייה","של מדינה בארה״ב או של עירייה");
G("<b>חוקי המדינות</b> (blue sky): כל מדינה רושמת","<b>חוקי blue sky</b>: חוקי ניירות הערך של כל מדינה בארה״ב. השם בא ממוכרים שמכרו \\\"חלקה בשמיים הכחולים\\\", הבטחות בלי כלום מאחוריהן. כל מדינה רושמת");
G("\"חוקי המדינות (blue sky)\"","\"חוקי blue sky (חוקי המדינות בארה״ב)\"");
G("איזה משפט נציג יכול לומר כחוק על הנפקה חדשה?","איזה משפט נציג יכול לומר על הנפקה חדשה בלי לעבור על החוק?");
G("האם נייר ערך פטור פטור גם מאיסור ההונאה?","נייר ערך פטור מרישום. האם הוא פטור גם מאיסור ההונאה?");
G("חוק הבורסות משנת 1934 הקים את ה-SEC (סעיף 4).","חוק הבורסות משנת 1934 הקים את ה-SEC.");
G("מעל 110 מיליון דולר, יועץ נרשם ב-SEC.","מ-110 מיליון דולר ומעלה, יועץ נרשם ב-SEC.");
G("להירשם כאיגוד לאומי.","להירשם כ<b>איגוד ניירות ערך לאומי</b>.");
G("יועצים לעיריות","יועצים לרשויות");
G("<b>ניתוח כלכלי וסיכונים</b>:","<b>ניתוח כלכלי וסיכונים</b> (<span class=en>Economic and Risk Analysis</span>):");
G("מטה ה-SEC נמצא בוושינגטון","דוגמה: חברה מגישה תשקיף, ואחר כך מתברר ששיקרה. מימון תאגידי בדקה את התשקיף, ואכיפה חוקרת את השקר.<br>מטה ה-SEC נמצא בוושינגטון");
G("דוגמה: יועץ מנהל 90 מיליון דולר. הוא נרשם ב<b>מדינה</b> שלו.","דוגמה: יועץ מנהל נכסים בשווי 90 מיליון דולר (<span class=en>assets under management</span>, AUM). אם המדינה שלו רושמת ובודקת יועצים, הוא נרשם ב<b>מדינה</b>.");
G("צריכות <b>שטר נאמנות</b> ונאמן","צריכות <b>שטר נאמנות</b> (החוזה בין החברה לבעלי האג״ח) ונאמן");
const C=JSON.parse(S);
const E=i=>C.exam[i];
E(26).en="An adviser has $105 million under management. Its home state registers and examines advisers, and it advises no registered fund. Which is true?";
E(26).he="ליועץ יש 105 מיליון דולר בניהול. המדינה שלו רושמת ובודקת יועצים, והוא לא מייעץ לקרן רשומה. מה נכון?";
E(13).en="A registration statement is filed on March 2. The SEC sets no earlier date and no amendment is filed. When does it become effective?";
if(!/2 במרץ/.test(E(13).he)){console.log("MISS e13");fails++}else E(13).he=E(13).he.replace("וה-SEC לא קבעה מועד מוקדם יותר.","ה-SEC לא קבעה מועד מוקדם יותר, ולא הוגש תיקון.");
if(!E(13).he.includes("ולא הוגש תיקון")){console.log("MISS e13he",E(13).he);fails++}
C.lessons[7].checks[0].en="An investment adviser manages $120 million for individual clients. Where does it register?";
C.lessons[7].checks[0].he="יועץ השקעות מנהל 120 מיליון דולר ללקוחות פרטיים. איפה הוא נרשם?";
fs.writeFileSync(FC,"module.exports="+JSON.stringify(C,null,1));
// words
let w=fs.readFileSync(FW,"utf8");const W=(a,b)=>{if(!w.includes(a)){console.log("MISS w",a.slice(0,60));fails++}else w=w.split(a).join(b)};
W("created the SEC, FINRA (15A)","created the SEC<br>FINRA registers under 15A");
W("The 'truth in' new-issue law: register and deliver a prospectus before selling to the public.","The new-issue law, often called 'truth in securities': register and deliver a prospectus before selling to the public.");
W("\"An SEC ruling that suspends a filing with a material misstatement or omission.\",hint:\"צו שמשהה תשקיף.\"","\"An SEC directive, after notice and a chance for a hearing, that takes away the effect of a filing with a material misstatement or omission.\",hint:\"צו שעוצר הנפקה: משהה את הצהרת הרישום.\"");
W("An administrative SEC directive requiring someone to stop a violation.","An administrative SEC directive requiring someone to end a violation and not repeat it.");
W("An SEC halt in one security for up to 10 business days.","An SEC action freezing trading in one security for up to 10 business days.");
W("[\"A large company with 2,500 holders files periodic reports.\",\"חברה גדולה עם 2,500 בעלי מניות מגישה דוחות תקופתיים.\",1]","[\"A company with $50 million in assets and 2,500 holders of record files periodic reports.\",\"חברה עם נכסים של 50 מיליון דולר ו-2,500 בעלי מניות רשומים מגישה דוחות תקופתיים.\",1]");
W("[\"The prospectus must contain the information in Schedule A.\",\"התשקיף חייב לכלול את המידע שבנספח A.\",0]","[\"The registration statement must contain the information in Schedule A.\",\"הצהרת הרישום חייבת לכלול את המידע שבנספח A.\",0]");
W("[\"A firm sells shares privately to a few large investors.\",\"חברה מוכרת מניות באופן פרטי לכמה משקיעים גדולים.\",0]","[\"A firm sells $20 million of shares privately to a few large investors.\",\"חברה מוכרת באופן פרטי מניות ב-20 מיליון דולר לכמה משקיעים גדולים.\",0]");
W("[\"A saver opens a bank savings deposit.\",\"חוסך פותח פיקדון חיסכון בבנק.\",3]","[\"A saver puts $50,000 into a bank savings deposit.\",\"חוסך מפקיד 50,000 דולר בפיקדון חיסכון בבנק.\",3]");
W("אנואיטי קבוע מחברת ביטוח","אנונה קבועה מחברת ביטוח");
W("fixed annuities: states","fixed annuities: states");
W("[\"The SEC halts a stock with no current public information.\",","[\"The SEC suspends trading in a stock with no current public information.\",");
W("[\"A company must register before selling new shares.\",\"חברה חייבת להירשם לפני שהיא מוכרת מניות חדשות.\",\"a\"]","[\"A company must register with the SEC before selling new shares.\",\"חברה חייבת להירשם ב-SEC לפני שהיא מוכרת מניות חדשות.\",\"a\"]");
W("[\"A school district's new bond.\",\"אג״ח חדש של מחוז בתי ספר.\",\"a\"]","[\"A school district's new bond sold to the public.\",\"אג״ח חדש של מחוז בתי ספר שנמכר לציבור.\",\"a\"]");
W("[\"SEC mission\",\"המשימה של ה-SEC\",\"שלושה חלקים.\"]","[\"SEC mission\",\"המשימה של רשות ניירות הערך\",\"שלושה חלקים.\"]");
W("[\"Section 23\",\"סעיף 23\",\"לא מאשרת.\"]","[\"Section 23\",\"איסור לטעון שהרשות אישרה\",\"לא מאשרת.\"]");
W("[\"cease and desist\",\"צו הפסקה\",\"להפסיק.\"]","[\"cease and desist\",\"צו חדילה\",\"להפסיק הפרה.\"]");
W("[\"stop order\",\"צו עצירה\",","[\"stop order\",\"צו עצירה של ההנפקה\",");
W("[\"SRO\",\"גוף בפיקוח עצמי\",","[\"SRO\",\"ארגון לרגולציה עצמית\",");
W("[\"independent agency\",\"סוכנות עצמאית\",","[\"independent agency\",\"רשות עצמאית\",");
W("[\"blue-sky laws\",\"חוקי המדינות\",","[\"blue-sky laws\",\"חוקי המדינות בארה״ב\",");
W("hint:\"נספח A.\"","hint:\"registration = רישום; statement = הצהרה.\"");
fs.writeFileSync(FW,w);
// generators
let g=fs.readFileSync(FG,"utf8");const H=(a,b)=>{if(!g.includes(a)){console.log("MISS g",a.slice(0,60));fails++}else g=g.split(a).join(b)};
H("The SEC sets no earlier date. On what date does it become effective?","The SEC sets no earlier date and no amendment is filed. On what date does it become effective?");
H("ה-SEC לא קובעת מועד מוקדם יותר. באיזה תאריך","ה-SEC לא קובעת מועד מוקדם יותר, ולא מוגש תיקון. באיזה תאריך");
H("bad:(()=>{const lo=[10,14,15,19].sort(()=>Math.random()-.5),hi=[21,25,30,31].sort(()=>Math.random()-.5),L=Math.random()*4|0;return [...lo.slice(0,L),...hi.slice(0,3-L)].map(k=>en(add(k)))})()","bad:(()=>{const nm=Math.round((Date.UTC(Y,m+1,d)-f)/864e5),P=Rn([[10,11],[9,10],[nm,nm+1],[nm-1,nm]]);return [Rn([19,21]),...P].map(k=>en(add(k)))})()");
H("שלב 2: ${he(f)} ועוד 20 ימים קלנדריים = ${he(ok)}.","שלב 2: ${d+20<=dim?`${d} + 20 = ${d+20}, כלומר ${he(ok)}.`:`${d} + 20 = ${d+20}. בחודש ${MH[m].slice(1)} יש ${dim} ימים, אז ${d+20} − ${dim} = ${ok.getUTCDate()}, כלומר ${he(ok)}.`}");
H("ok=add(20);","ok=add(20),dim=new Date(Date.UTC(Y,m+1,0)).getUTCDate();");
H("why:`שלב 1: השעיה במניה אחת: עד 10 ימי עסקים. שלב 2: סופרים מ${he(s)} כיום 1, ומדלגים על שבת וראשון. שלב 3: יום העסקים ה-10 הוא ${he(ok)}.`","why:`שלב 1: השעיה במניה אחת: עד 10 ימי עסקים. בארה״ב ימי עסקים הם שני עד שישי. שלב 2: ${he(s)} הוא יום 1. מדלגים על שבת וראשון. שלב 3: ${[...Array(10)].map((_,i)=>{const x=nth(i+1);return `יום ${i+1}: ${DH[x.getUTCDay()].replace(\"יום \",\"\")} ${x.getUTCDate()}`}).join(\", \")}. שלב 4: יום העסקים ה-10 הוא ${he(ok)}.`");
H("An investment adviser manages $${A} million. Its home state","An investment adviser manages $${A} million for individual clients. Its home state");
H("יועץ השקעות מנהל ${A} מיליון דולר. המדינה שלו","יועץ השקעות מנהל ${A} מיליון דולר ללקוחות פרטיים. המדינה שלו");
H("f:\"Adviser AUM (home state registers and examines advisers):","f:\"Assets under management (AUM), when the home state registers and examines advisers:");
fs.writeFileSync(FG,g);
console.log(fails?"FAILS "+fails:"r1 ok");
