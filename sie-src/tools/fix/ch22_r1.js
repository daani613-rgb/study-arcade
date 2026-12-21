// ch22 round 1: adopt attacker (/tmp/a22/ch22r.js) + facts + learner fixes
const fs=require("fs"),path=require("path");
const D=path.join(__dirname,"../../ch22");
const FC=path.join(D,"ch22.js"),FW=path.join(D,"ch22_words.js"),FG=path.join(D,"f22_generators.js");
fs.copyFileSync("/tmp/a22/ch22r.js",FC);
const C=require(FC);let fails=0;
const L=i=>C.lessons[i],E=i=>C.exam[i];
function rep(o,k,a,b){if(typeof o[k]!=="string"||!o[k].includes(a)){console.log("MISS",k,a.slice(0,60));fails++;return}o[k]=o[k].split(a).join(b)}
// ---- facts C1: 5130 family test
rep(L(1).story[1],"he","אם: יש <b>תמיכה כלכלית מהותית</b> ביניהם, או שבן המשפחה עובד בברוקר שמוכר את ההנפקה, או שהוא יכול להשפיע על החלוקה.","אם: יש ביניהם <b>תמיכה כלכלית מהותית</b>, או שהנציג עובד בברוקר שמוכר את ההנפקה לבן המשפחה, או שהנציג יכול להשפיע על החלוקה.");
rep(L(1).story[1],"he","דוגמה: אחותו של נציג, שעובדת כמורה ולא מקבלת ממנו כסף, היא לא אדם מוגבל. היא יכולה לקנות.","דוגמה: אחותו של נציג, שעובדת כמורה ולא מקבלת ממנו כסף, יכולה לקנות דרך ברוקר אחר, שבו הנציג לא עובד.");
let x=L(1).checks[2];x.en="A rep's adult brother is an engineer, gets no money from the rep, and lives apart. He buys through a different broker-dealer, and the rep has no say over the allocation. May the brother buy a new issue?";
x.he="האח הבוגר של נציג עובד כמהנדס, לא מקבל ממנו כסף, והם גרים בנפרד. הוא קונה דרך ברוקר-דילר אחר, ולנציג אין השפעה על החלוקה. האם האח יכול לקנות הנפקה חדשה?";
x.why="בן משפחה מוגבל רק אם יש תמיכה מהותית (יותר מ-25% מההכנסה, נלמד בשיעור הבא), או שהנציג עובד בברוקר שמוכר לו, או שהנציג יכול להשפיע על החלוקה. כאן אין אף אחד מהם.";
// M1 material support: total income
rep(L(2).story[1],"he","דוגמה: אחיו של נציג הרוויח 40,000 דולר בשנה שעברה, והנציג נתן לו 12,000.","דוגמה: ההכנסה הכוללת של אחיו של נציג בשנה שעברה הייתה 40,000 דולר, ו-12,000 מהם קיבל מהנציג.");
E(3).en="A rep's sister had total income of $50,000 last year, including $15,000 the rep gave her. Under Rule 5130, is she restricted?";
E(3).he="ההכנסה הכוללת של אחותו של נציג בשנה שעברה הייתה 50,000 דולר, כולל 15,000 שהנציג נתן לה. לפי כלל 5130, האם היא מוגבלת?";
// M2 private fund
E(2).en="A private hedge fund has $2,000,000 in assets. Restricted persons own $250,000 of it. May it buy a new issue?";
E(2).he="לקרן גידור פרטית יש 2,000,000 דולר. אנשים מוגבלים מחזיקים 250,000 מתוכם. האם היא יכולה לקנות הנפקה חדשה?";
// M3 SEC off-channel
rep(L(9).story[1],"he","דוגמה: ב-2024 ה-SEC קנסה 12 חברות ב-88 מיליון דולר, כי עובדים שלחו הודעות עבודה באפליקציות פרטיות, והחברות לא שמרו אותן.","דוגמה: ב-2024 ה-SEC האשימה 12 חברות, ו-11 מהן הסכימו לשלם יחד יותר מ-88 מיליון דולר, כי עובדים שלחו הודעות עבודה באפליקציות פרטיות, והחברות לא שמרו אותן.");
// m1 2040
rep(L(7).story[1],"he","אסור לשלם <b>עמלות</b> או תגמול אחר לאדם שצריך להיות רשום ואינו רשום.","אסור לשלם <b>עמלות</b> או תגמול אחר לאדם או לגוף שלא רשומים, כשהפעילות שלהם מחייבת רישום (למשל ברוקר-דילר לא רשום).");
// m2 2165 max on its own
L(6).checks[1].en="What is the longest a firm may hold on its own under Rule 2165, with both extensions?";
L(6).checks[1].he="מה הזמן הארוך ביותר שהברוקר יכול לעכב בעצמו לפי כלל 2165, עם שתי ההארכות?";
// m3 exam15 key
E(15).o[0]=["A 40-year-old whose impairment leaves him unable to protect his interests","בן 40 שבגלל מוגבלות לא יכול לשמור על האינטרסים שלו"];
// m4 ERISA
rep(L(2).story[1],"he","ותוכניות פנסיה של מעסיקים (ERISA).","ותוכניות פנסיה של מעסיקים (ERISA), אם לא ברוקר-דילר לבדו נותן אותן.");
// m6 seniors wording
rep(L(0).story[1],"he","<b>ניצול כלכלי של מבוגרים</b>.","<b>ניצול כלכלי של אזרחים ותיקים</b> ושל בגירים פגיעים.");
L(6).he="הגנה על לקוחות מבוגרים ופגיעים";
// m7
for(const c of [L(3).checks[2]])for(const o of c.o)o[1]=o[1].replace("אחרי מעשה","בדיעבד");
// ---- learner
rep(L(2).story[1],"he","שהתקבלה ב-<b>12 החודשים האחרונים</b>.","שהתקבלה ב-<b>12 החודשים האחרונים</b>. את ההצהרה שומרים לפחות <b>3 שנים</b> אחרי המכירה האחרונה של הנפקה חדשה לאותו חשבון.");
rep(L(6).story[1],"he","אם דיווחו לרגולטור של המדינה, לסוכנות או לבית משפט.","אם דיווחו לרגולטור של מדינה בארה״ב (state regulator), לרשות מוסמכת אחרת, או לבית משפט.");
for(const o of E(18).o)o[1]=o[1].replace("לרגולטור של המדינה, לסוכנות או לבית משפט","לרגולטור של מדינה בארה״ב, לרשות מוסמכת אחרת או לבית משפט");
rep(E(18),"why","לרגולטור של המדינה, לסוכנות או לבית משפט","לרגולטור של מדינה בארה״ב, לרשות מוסמכת אחרת או לבית משפט");
// lesson 2 split card1 exclusions to card2
{const s0=L(1).story[0],s1=L(1).story[1];const k="<br>מה <b>לא</b> נחשב הנפקה חדשה:";const i=s0.he.indexOf(k);if(i<0){console.log("MISS excl");fails++}else{const tail=s0.he.slice(i+4);s0.he=s0.he.slice(0,i);s1.he=tail+"<br>"+s1.he}}
rep(L(1).story[0],"he","לא לאנשים שיושבים קרוב לצינור","לא לאנשים שיושבים קרוב לצלחת");
rep(L(1).story[1],"he","• מי שעזר לחתם המוביל בעסקה:","• מי שעזר לחתם המוביל (underwriter: הגוף שמוביל את ההנפקה ומוכר אותה):");
// lesson 3 hedge fund + move exempt accounts to card 1
rep(L(2).story[0],"he","קרן גידור (hedge fund) מחזיקה","קרן גידור (<span class=en>hedge fund</span>: קרן השקעות פרטית למשקיעים אמידים) מחזיקה");
{const s1=L(2).story[1];const m=s1.he.match(/<br>• יש חשבונות <b>פטורים<\/b>.*?\(ERISA\), אם לא ברוקר-דילר לבדו נותן אותן\./);if(!m){console.log("MISS exempt");fails++}else{s1.he=s1.he.replace(m[0],"");L(2).story[0].he+="<br>ויש חשבונות <b>פטורים</b> לגמרי, גם אם יש בהם אנשים מוגבלים: קרנות השקעות רשומות (קרנות נאמנות), ארגוני צדקה (501(c)(3)), ותוכניות פנסיה של מעסיקים (ERISA), אם לא ברוקר-דילר לבדו נותן אותן."}}
rep(L(2).story[1],"he","<br>עוד כללים:","");
// lesson 9 card 2
L(8).story[1].he="FINRA מבקשת מנציג את המיילים שלו ללקוח מסוים. הוא לא עונה.<br>• כלל <b>FINRA 8210</b>: צוות FINRA יכול לדרוש מחברות ומנציגים מידע, מסמכים ועדות, ולבדוק ולהעתיק רישומים.<br>• אי מענה לבקשה כזו הוא עבירה בפני עצמה. מי שלא עונה בכלל: העונש הרגיל לאדם הוא <b>הרחקה</b>.<br>• כלל <b>1122</b>: אסור להגיש מידע חסר או לא נכון בטפסי רישום, כמו <b>טופס U4</b> (הטופס שבו נרשם נציג, עם ההיסטוריה שלו).";
// minors
rep(L(5).story[1],"he","ב-<b>שישה החודשים האחרונים</b>","ב<b>ששת החודשים האחרונים</b>");
rep(L(5).checks[2],"why","בשישה החודשים האחרונים","בששת החודשים האחרונים");
rep(E(13),"why","בשישה החודשים האחרונים","בששת החודשים האחרונים");
L(5).terms[2][1]="מבט לאחור של שישה חודשים";
let T=JSON.stringify(C);T=T.split("טעות אמיתית").join("טעות בתום לב");
const C2=JSON.parse(T);Object.assign(C,C2);
rep(L(6).story[0],"he","שימוש לא כשר בכסף שלו","שימוש פסול בכסף שלו");
{const s=L(6).story[1];const k="<br><b>איש קשר מהימן</b>";const i=s.he.indexOf(k);if(i<0){console.log("MISS tc");fails++}else{const tc=s.he.slice(i+4);s.he=s.he.slice(0,i).replace("איך זה עובד?<br>","איך זה עובד?<br>"+tc+"<br>")}}
rep(L(4).story[0],"he","שלב 1:","תנאי 1:");rep(L(4).story[0],"he","שלב 2:","תנאי 2:");rep(L(4).story[0],"he","שלב 3:","תנאי 3:");
for(const o of E(4).o)if(o[0]==="A registered investment company")o[1]="קרן השקעות רשומה (קרן נאמנות)";
rep(L(9).story[1],"he","וטופס BD.","וטופס BD (טופס הרישום של הברוקר).");
for(const o of L(0).checks[2].o)o[1]=o[1];
rep(L(0).checks[2],"he","אמצעים מניפולטיביים או הונאה","אמצעים מניפולטיביים או אמצעי הונאה");
fs.writeFileSync(FC,"module.exports="+JSON.stringify(C,null,1));
// ---- words
let w=fs.readFileSync(FW,"utf8");const W=(a,b)=>{if(!w.includes(a)){console.log("MISS w",a.slice(0,60));fails++}else w=w.split(a).join(b)};
W("Bars paying commissions or fees to anyone who must be registered but is not.","Bars paying commissions or fees to a person whose activities require a license he does not hold (for example, an unlicensed broker-dealer or finder).");
w=w.split("טעות אמיתית").join("טעות בתום לב");
W("ברוקר מאריך עיכוב אחרי דיווח לסוכנות של המדינה.","ברוקר מאריך עיכוב אחרי דיווח לרגולטור של מדינה בארה״ב.");
W("[\"Writing a client's initials on a form he never saw.\",\"לכתוב ראשי תיבות של לקוח על טופס שהוא לא ראה.\",\"a\"]","[\"Writing a client's initials on a form without asking him.\",\"לכתוב ראשי תיבות של לקוח על טופס בלי לשאול אותו.\",\"a\"]");
// attacker words recs
W("[\"A rep's dependent son wants to buy shares in an IPO.\",\"הבן של נציג, שהנציג מפרנס, רוצה לקנות מניות בהנפקה ראשונית.\",0]","[\"A rep's dependent son wants shares of a company going public for the first time.\",\"הבן של נציג, שהנציג מפרנס, רוצה מניות של חברה שמוכרת מניות לציבור בפעם הראשונה.\",0]");
W("[\"A rep promises to cover any loss on a stock.\",\"נציג מבטיח לכסות כל הפסד על מניה.\",1]","[\"A rep promises a 72-year-old client she cannot lose on a stock.\",\"נציג מבטיח ללקוחה בת 72 שהיא לא יכולה להפסיד על מניה.\",1]");
W("[\"A rep promises the stock cannot lose money.\",\"נציג מבטיח שהמניה לא יכולה להפסיד.\",\"b\"]","[\"The firm promises a client it will cover any loss.\",\"החברה מבטיחה ללקוח שתכסה כל הפסד.\",\"b\"]");
W("[\"The daily record of cash received and paid out.\",\"הרישום היומי של כסף שהתקבל ושולם.\",\"a\"]","[\"The record of all receipts and deliveries of securities.\",\"הרישום של כל הקבלות והמסירות של ניירות ערך.\",\"a\"]");
W("[\"The ticket for an order that was never filled.\",\"הכרטיס של הזמנה שלא בוצעה.\",\"b\"]","[\"The ticket for a day order that was never filled.\",\"הכרטיס של הזמנת יום שלא בוצעה.\",\"b\"]");
W("[\"Entering a false address in a record.\",\"לרשום כתובת לא נכונה ברישום.\",\"b\"]","[\"Changing the date next to a client's real signature.\",\"לשנות את התאריך ליד חתימה אמיתית של לקוח.\",\"b\"]");
W("Anyone who had an account assigned to the rep in the previous half year still counts as a customer for loans.","A former account holder still counts as the rep's customer under Rule 3240 for a set period after leaving.");
W("A genuine mistake in a trade that the firm itself may correct or pay for.","A trade problem caused by honest accident, which the firm itself (not the rep) may fix or pay for.");
W("A bank or similar business that makes loans in its ordinary course of business.","A bank, credit union or similar business whose ordinary trade is extending credit.");
W("An employee without a license who may only invite, ask about speaking to a rep, or offer literature.","A firm employee who may only invite people to events, ask if they want to speak to a rep, or offer literature.");
W("A pause on a disbursement or securities transaction when exploitation is suspected; up to 55 business days.","A Rule 2165 step: the firm stops a disbursement or trade while it reviews suspected exploitation; up to 55 business days.");
W("Approval on paper given before acting; account sharing needs one from the firm and one from the customer.","What a rep needs from both the firm and the customer before sharing in an account.");
W("A real friendship formed before and outside the brokerage account; a loan exception that needs firm approval.","A bond formed before and outside the brokerage account; a Rule 3240 loan exception that needs firm approval.");
fs.writeFileSync(FW,w);
// ---- generators
let g=fs.readFileSync(FG,"utf8");const G=(a,b)=>{if(!g.includes(a)){console.log("MISS g",a.slice(0,60));fails++}else g=g.split(a).join(b)};
G("A rep's brother earned ${usd(I)} last calendar year and lives apart from the rep. What is the largest amount the rep could have given him without it counting as material support under Rule 5130?","A rep's brother lives apart from the rep. His total income last calendar year, counting any money from the rep, was ${usd(I)}. What is the largest part of that income the rep could have provided without it counting as material support under Rule 5130?");
G("אחיו של נציג הרוויח ${usd(I)} בשנה הקלנדרית שעברה, והם לא גרים יחד. מה הסכום הכי גבוה שהנציג יכול היה לתת לו, בלי שזה ייחשב תמיכה מהותית לפי כלל 5130?","אחיו של נציג לא גר איתו. ההכנסה הכוללת שלו בשנה הקלנדרית שעברה, כולל כסף מהנציג, הייתה ${usd(I)}. מה החלק הכי גדול מההכנסה הזו שהנציג יכול היה לתת, בלי שזה ייחשב תמיכה מהותית לפי כלל 5130?");
G("Brother earned $40,000; more than $10,000 from the rep is material support","Brother's total income $40,000; more than $10,000 of it from the rep is material support");
G("An investment fund has ${usd(C)} in assets.","A private investment fund (a hedge fund) has ${usd(C)} in assets.");
G("לקרן השקעות יש ${usd(C)}.","לקרן השקעות פרטית (קרן גידור) יש ${usd(C)}.");
G("\"מייל ללקוח שנשלח\"","\"המייל ללקוח שנשלח\"");G("\"אישור עסקה שנשלח\"","\"אישור העסקה שנשלח\"");G("\"רישומי פתיחה של חשבון שנסגר\"","\"רישומי הפתיחה של חשבון שנסגר\"");
G("\"the 5130 eligibility records, with the last new-issue sale made\"","\"the 5130 eligibility records of an account whose last new-issue sale was made\"");
G("a customer account worth ${usd(T)} in total","a customer account into which the rep and customer have put ${usd(T)} in total");
G("בחשבון של לקוח ששווה ${usd(T)} בסך הכל","בחשבון של לקוח, שהנציג והלקוח שמו בו יחד ${usd(T)}");
G("באיזה חלק מההפסד הנציג נושא?","כמה מההפסד הנציג צריך לשאת?");
fs.writeFileSync(FG,g);
console.log(fails?"FAILS "+fails:"r1 ok");
