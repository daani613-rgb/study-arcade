const fs=require("fs"),P="/home/claude/sie/ch19/";const C=require(P+"ch19.js"),W=require(P+"ch19_words.js");
const R=(o,k,a,b)=>{if(o[k].split(a).length!==2)throw "miss: "+a;o[k]=o[k].replace(a,b)};
const L=C.lessons,E=C.exam,st=(i,j)=>L[i].story[j],ck=(i,j)=>L[i].checks[j];
const rep=(q,was,en,he)=>{const i=q.o.findIndex(o=>o[0]===was);if(i<0)throw "opt "+was;q.o[i]=[en,he]};
const term=(i,name)=>{const t=L[i].terms.find(x=>x[0]===name);if(!t)throw "term "+name;return t};
/* facts 1,2: residence */
rep(E[13],"A call to a prospect's office line","A call to a prospect's home cell phone","שיחה לטלפון הנייד של לקוח פוטנציאלי בביתו");
E[13].o[0]=["A call to a customer with an established business relationship","שיחה ללקוח שיש איתו קשר עסקי קיים"];
E[13].why="החריגים לשעות: קשר עסקי קיים, הזמנה או הסכמה מראש, או שיחה לברוקר או דילר. הכלל חל גם על טלפון נייד.";
R(st(4,0),"he","• <b>שעות</b>: רק בין","• <b>שעות</b>: שיחה לבית של אדם רק בין");
term(4,"Calling hours")[2]="שיחה לבית: 8 בבוקר עד 9 בערב, לפי השעה אצל מקבל השיחה.";
W.words["Calling hours"].def="Calls to a residence: 8 a.m. to 9 p.m., local time where the person called is.";
E[12].en=E[12].en.replace("a prospect in New York","a prospect at home in New York");E[12].he=E[12].he.replace("ללקוח פוטנציאלי בניו יורק","ללקוח פוטנציאלי בביתו בניו יורק");if(!E[12].he.includes("בביתו"))throw "e12";
/* facts 3 + learner 4/5: turnover, l8 card 2 rewrite */
{const s=st(7,1);s.he="דוגמה: ההון הממוצע בחשבון 100,000 דולר. בשנה נקנו ניירות ב-600,000 דולר, והעמלות היו 15,000 דולר.<br>• <b>מחזור</b>: סך הקניות חלקי ההון הממוצע: 600,000 ÷ 100,000 = 6. לפי הפסיקה, 3 עד 6 עלול להצביע על מסחר מוגזם; מעל 6 נחשב חזקה.<br>• <b>עלות להון</b>: עמלות חלקי ההון הממוצע: 15,000 ÷ 100,000 = 15%. החשבון צריך להרוויח 15% רק כדי לכסות עמלות. מעל 12% הוא סימן חזק.<br>שני הסימנים מצביעים על <b>מסחר מוגזם</b> (<span class=en>churning</span>). אין מבחן אחד, ואלה קווים מפסיקה, לא מספרים בחוק.";s.c=["B23","B26","B27","B28","B29","B96","B97"]}
{const s=st(7,2);s.he="עוד שני דברים:<br>• מאז 2020 לא צריך להוכיח שהנציג <b>שלט</b> בחשבון.<br>• חריג: <b>לקוח מוסדי</b> (למשל בנק, חברת ביטוח, יועץ רשום, או גוף עם נכסים של לפחות 50 מיליון דולר). אם הברוקר מאמין באופן סביר שהוא יכול להעריך סיכונים לבד, <b>וגם</b> הלקוח אישר זאת, רק חובת ההתאמה ללקוח לא חלה.<br>ומה קרה ב-2020? <b>Regulation Best Interest</b> של ה-SEC נכנסה לתוקף להמלצות ל<b>לקוחות קמעונאיים</b>. מאז, כלל 2111 לא חל במקום שבו Reg BI חלה. אז 2111 נשאר בעיקר ל<b>גופים ולמוסדות</b>.<br>שימו לב: ל-Reg BI אין חריג של עושר. גם אדם עם 60 מיליון דולר, שמשקיע לצורך אישי, מוגן.";s.c=["B24","B33","B36","B37","B38","B59","B94"]}
E[21].why="מחזור = סך הקניות ÷ ההון הממוצע: 1,200,000 ÷ 200,000 = 6. לפי הפסיקה, 3 עד 6 עלול להצביע על מסחר מוגזם; מעל 6 נחשב חזקה.";
E[21].he=E[21].he.replace("קניות של 1,200,000","קניות של 1,200,000 דולר").replace("הון ממוצע של 200,000","הון ממוצע של 200,000 דולר");
{const q=ck(7,2);q.en="A $70 million company, which the firm reasonably believes can evaluate risk on its own, tells the firm it is exercising independent judgment. What changes under Rule 2111?";q.he="חברה עם 70 מיליון דולר, שהברוקר מאמין באופן סביר שיכולה להעריך סיכונים לבד, מודיעה לו שהיא מפעילה שיקול דעת עצמאי. מה משתנה לפי כלל 2111?";
 q.o=q.o.map(o=>[o[0],o[1].replace("חובת ההתאמה ללקוח נופלת","רק חובת ההתאמה ללקוח לא חלה").replace("כל שלוש החובות נופלות","כל שלוש החובות לא חלות").replace("חובת הבסיס הסביר נופלת","רק חובת הבסיס הסביר לא חלה")]);q.why="חריג מוסדי: הברוקר מאמין שהלקוח יכול להעריך לבד, והלקוח אישר. אז רק חובת ההתאמה ללקוח לא חלה."}
/* facts 5,6,7,8,9,11,12 */
R(st(0,1),"he","אבל אם הברוקר יודע שהוא <b>יועבר</b> הלאה לעובדים","אבל אם יש לברוקר סיבה להניח שהוא <b>יועבר</b> הלאה לעמיתים (העובדים בתוכנית)");
R(st(0,1),"he","מסמך שנשלח רק לנאמנים של קרן פנסיה הוא מוסדי","מסמך שנשלח רק לנאמנים של קרן פנסיה עם לפחות 100 עמיתים הוא מוסדי");
R(st(0,1),"he","קרן רשומה","קרן השקעות רשומה");
W.words["Institutional communication"].def="Written material sent only to institutional investors (banks, insurers, large or professional investors), with no reason to believe it will reach retail ones.";
const SI=W.sorter.items,sset=(t,v)=>{const i=SI.findIndex(x=>x[0].startsWith(t));if(i<0)throw "s "+t;SI[i]=v};
sset("Slides mailed only to pension",["Slides for managers of pension plans with 100+ participants, not for passing on.","שקפים למנהלי קרנות פנסיה עם 100 עמיתים ומעלה, לא להעברה הלאה.",2]);
sset("The same email to 25 individual",["The same email to 25 retail investors this month.","אותו מייל ל-25 משקיעים קמעונאיים החודש.",0]);
sset("The same letter to 26 individual",["The same letter to 26 retail investors in two weeks.","אותו מכתב ל-26 משקיעים קמעונאיים בשבועיים.",1]);
/* attacker sorter */
sset("A text to 3 clients",["A text sent only to 3 retail clients.","הודעת טקסט שנשלחה רק ל-3 לקוחות קמעונאיים.",0]);
sset("A note to other broker-dealers only",["A research memo for insurance company clients.","מזכר מחקר ללקוחות שהם חברות ביטוח.",2]);
sset("A rep answers questions on a TV panel",["An unscripted webinar where viewers question a rep.","וובינר בלי תסריט שבו הצופים שואלים נציג.",3]);
R(st(9,1),"he","ועוד: ברוקר שאינו רשום כיועץ, שקורא לעצמו \"advisor\", חשוד בהטעיה.","ועוד: ברוקר שאינו רשום כיועץ (או נציג שאינו קשור ליועץ) שקורא לעצמו \"advisor\": ה-SEC מניחה שהוא מפר את חובת הגילוי. ושימו לב: Reg BI אינה חובת נאמנות (<span class=en>fiduciary</span>) כמו של יועץ השקעות.");
/* facts 12 */
term(5,"Firm-specific do-not-call list")[2]="בקשה של לקוח; מכבדים תוך 30 יום לפי FINRA; לפי ה-FCC, ל-5 שנים.";
/* learner 2: testimonial -> עדות */
R(st(2,1),"he","<b>המלצה של לקוח</b>","<b>עדות של לקוח</b>");
term(2,"Testimonial")[1]="עדות של לקוח (testimonial)";
{const q=ck(2,1);q.he="לקוח קיבל 200 דולר על עדות לטובת הייעוץ של הברוקר. מה המודעה חייבת לכתוב?";q.o[0][1]="שהלקוח קיבל תמורה על העדות";q.why="עדות שעליה שולמו יותר מ-100 דולר: כותבים שהיא בתשלום, וגם שאולי אינה מייצגת ושאין ערובה."}
W.words["Testimonial"].def="A customer's or other person's statement praising the firm; must say it may not be representative, no guarantee, and paid if over $100.";
for(const w of W.examWords){if(w[0]==="testimonial"){w[1]="עדות של לקוח";w[2]="בתשלום מעל 100."}}
/* learner 3: split l10 card 1 */
{const old=st(9,0);if(!old.he.includes("ארבע חובות"))throw "l10c1";
 const a={he:"דוגמה: לנציג יש שתי קרנות דומות. קרן A משלמת לו עמלה גבוהה. קרן B משלמת לו פחות, ועולה ללקוח פחות.<br>לפי <b>Regulation Best Interest</b> (<span class=en>Reg BI</span>) של ה-SEC, מ-30 ביוני 2020, כשממליצים ל<b>לקוח קמעונאי</b> (<span class=en>retail customer</span>), כלומר אדם פרטי לצורך אישי, משפחתי או ביתי, פועלים <b>לטובתו</b>. אסור לבחור ב-A רק בגלל העמלה.<br>למה? כי העמלה יוצרת לנציג אינטרס שעלול להתנגש בטובת הלקוח.",c:["B56","B57","B76"]};
 const b={he:"ארבע חובות:<br>• <b>גילוי</b> (<span class=en>disclosure</span>): בכתב, לפני ההמלצה או בזמנה: באיזה תפקיד הנציג פועל, עמלות, ניגודי עניינים.<br>• <b>זהירות</b> (<span class=en>care</span>): כמו שלוש חובות ההתאמה, וגם עלות נלקחת בחשבון. לא חובה הזולה ביותר.<br>• <b>ניגוד עניינים</b> (<span class=en>conflict of interest</span>): לזהות ולטפל. בכרטיס הבא.<br>• <b>ציות</b> (<span class=en>compliance</span>): נהלים בכתב.<br>גילוי לבד לא מספיק.",c:["B60","B61","B62","B66","B75"]};
 L[9].story.splice(0,1,a,b)}
/* learner 6,7,8 */
R(st(5,0),"he"," (כלל של ה-FCC מ-2025 דורש 10 ימי עסקים.)","");
R(st(5,0),"he","של ה-FTC:","של ה-FTC (רשות הסחר הפדרלית בארה\"ב):");
R(st(4,1),"he","• יש <b>קשר עסקי קיים</b> עם האדם.","• יש <b>קשר עסקי קיים</b> (<span class=en>established business relationship</span>) עם האדם: למשל לקוח שסחר לאחרונה. ההגדרה המדויקת בשיעור הבא.");
R(st(4,0),"he","ב-23:30 שעון ניו יורק. אצל הלקוח השעה 20:30: מותר.","ב-11:30 בלילה שעון ניו יורק. אצל הלקוח השעה 8:30 בערב: מותר.");
/* learner 11,12,14,17 */
term(6,"Risk tolerance")[2]="כמה ירידה בשווי ההשקעות הלקוח מוכן לשאת.";
W.words["Risk tolerance"].hint="tolerance = סבולת.";
W.words["Churning"].hint="churn = לחבץ (כמו חמאה): לערבל שוב ושוב.";
R(st(2,0),"he","ומ-1 בפברואר 2027 יש חריג צר חדש, בתנאים, ולא לקהל רחב.","(מ-1 בפברואר 2027 נוסף חריג צר למשקיעים מתוחכמים בלבד, לא לקהל רחב. למבחן: תחזית אסורה, חוץ מהחריגים שלמעלה.)");
E[15].why="לפי כלל 3230 נשמר רישום, ולפי כללי ה-FCC בקשה לרשימה של הברוקר מכובדת 5 שנים.";
/* attacker pairs, examWords */
const pr=a=>{const p=W.pairs.find(x=>x.a===a);if(!p)throw "pair "+a;return p},pi=(p,t,v)=>{const i=p.items.findIndex(x=>x[0].startsWith(t));if(i<0)throw "pi "+t;p.items[i]=v};
pi(pr("Adoption and entanglement"),"Supervised, but not approved",["A rep's reply in a live Q&A thread.","תשובה של נציג בשרשור שאלות חי.","b"]);
pi(pr("Firm-specific do-not-call list"),"Run by the FTC",["A prospect signed up on a government website.","לקוח פוטנציאלי נרשם באתר ממשלתי.","b"]);
pi(pr("Know your customer (KYC)"),"Lists age, goals",["The rep asks when she will need the money.","הנציג שואל מתי היא תצטרך את הכסף.","b"]);
{const i=W.pairs.findIndex(x=>x.a==="Sales contest");if(i<0)throw "sc";W.pairs[i]={a:"Sales contest",b:"Care obligation",he:"לבטל, או לבדוק התאמה?",why:"תחרות, מכסה או בונוס על נייר מסוים בזמן מוגבל: לבטל. חובת זהירות: בסיס סביר, התאמה ללקוח וכמות.",items:[
["A one-month contest on one fund.","תחרות של חודש על קרן אחת.","a"],
["Studying a new product's risks before selling it.","לימוד הסיכונים של מוצר חדש לפני שמוכרים אותו.","b"],
["A quarterly quota on one stock.","מכסה רבעונית על מניה אחת.","a"],
["Checking that a year of trades was not too many.","בדיקה ששנה של עסקאות לא הייתה יותר מדי.","b"]]}}
for(const w of W.examWords){if(w[0]==="Reg BI")w[1]="תקנת טובת הלקוח";if(w[0]==="filing")w[1]="הגשה"}
fs.writeFileSync(P+"ch19.js","/* Chapter 19 (v3, JSON). Claim IDs refer to LEDGER19.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");
fs.writeFileSync(P+"ch19_words.js","module.exports="+JSON.stringify(W,null,1)+";\n");console.log("ok",L[9].story.length);
