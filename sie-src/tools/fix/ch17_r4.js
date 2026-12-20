const fs=require("fs"),P="/home/claude/sie/ch17/";const C=require(P+"ch17.js"),W=require(P+"ch17_words.js");
const R=(o,k,a,b)=>{if(o[k].split(a).length!==2)throw "miss: "+a;o[k]=o[k].replace(a,b)};
const L=C.lessons,E=C.exam,ex=(i,s)=>{if(!E[i].en.startsWith(s))throw "ex"+i+": "+E[i].en;return E[i]},set=(q,i,en,he)=>{q.o[i]=[en,he]};
{const q=ex(3,"A customer moves funds");q.en="A customer buys and sells the same bonds in accounts at three firms, then moves the proceeds to a fourth firm. Which stage does this most suggest?";q.he="לקוח קונה ומוכר את אותן אג״ח בחשבונות בשלוש חברות, ואז מעביר את התמורה לחברה רביעית. על איזה שלב זה מרמז הכי הרבה?";q.why="העברות רבות בין חברות שמטשטשות את המקור: שכבות.";q.c=["A16","A17"]}
ex(31,"A foreign bank").o=[["It may not be opened","אסור לפתוח את החשבון"],["It may not be opened without OFAC approval","אסור לפתוח בלי אישור של OFAC"],["It may be opened with enhanced due diligence","אפשר לפתוח עם בדיקה מוגברת"],["It may be opened for six months only","אפשר לפתוח לחצי שנה בלבד"]];
{const q=ex(1,"A charity");q.en="A shop owner sends part of the store's legal profits to a group that plans bombings. What is this?";q.he="בעל חנות שולח חלק מהרווחים החוקיים של החנות לקבוצה שמתכננת פיגועים. מה זה?"}
{const q=ex(20,"A customer deposits $6,000");q.en="A customer deposits $7,200 in cash at one branch and $3,300 in cash at another on the same day. What is required?";q.he="לקוח מפקיד 7,200 במזומן בסניף אחד ו-3,300 במזומן בסניף אחר באותו יום. מה נדרש?";set(q,0,"A CTR, since cash totals $10,500","CTR, כי המזומן מצטבר ל-10,500");q.why="מצרפים מזומן של אותו לקוח באותו יום, בכל הסניפים: 7,200 + 3,300 = 10,500. יותר מ-10,000: CTR."}
{const q=ex(25,"A customer buys an $8,000");q.en="A customer buys $5,500 in traveler's checks with cash. What applies?";q.he="לקוח קונה המחאות נוסעים של 5,500 דולר במזומן. מה חל?"}
{const q=ex(2,"Cash from crime");q.en="A thief buys $3,000 in traveler's checks with stolen cash, in one purchase. Which stage is this?";q.he="גנב קונה המחאות נוסעים ב-3,000 דולר במזומן גנוב, בקנייה אחת. איזה שלב זה?";q.o=[["Placement","השמה"],["Layering","שכבות"],["Integration","שילוב"],["Structuring","פיצול"]];q.why="הכנסת מזומן למערכת, למשל המרה להמחאות נוסעים: השמה. אין כאן פיצול, כי זו קנייה אחת."}
set(ex(24,"A customer asks a rep"),2,"Possible layering","שכבות אפשריות");
{const q=ex(21,"A broker-dealer must report");set(q,0,"A bundle of euro bills","צרור שטרות אירו");q.why="מזומן הוא שטרות ומטבעות, גם במטבע זר. צ'קים והעברות לא נחשבים.";q.c=["B37"]}
set(ex(11,"Which must a broker-dealer obtain"),1,"Name, date of birth, employer and income","שם, תאריך לידה, מעסיק והכנסה");
{const q=ex(18,"A firm learns");const i=q.o.findIndex(o=>o[0]==="File a CTR within 15 days");if(i<0)throw "e19";q.o[i]=["File a SAR and wait for FinCEN to act","להגיש SAR ולחכות ש-FinCEN תפעל"]}
{const q=ex(30,"Which describes information");const i=q.o.findIndex(o=>o[0]==="Monthly reports to OFAC");if(i<0)throw "e31";q.o[i]=["Sharing among firms, only if FinCEN asks","שיתוף בין מוסדות, רק אם FinCEN מבקשת"]}
{const q=L[9].checks[2];if(!q.en.startsWith("Section 312"))throw "l10";q.o=[q.o[0],["Any account opened for a foreign shell bank","כל חשבון שנפתח לבנק פיקטיבי זר"],["Cash accounts with deposits over $10,000","חשבונות מזומן עם הפקדות מעל 10,000"],["New customer accounts under the CIP","חשבונות של לקוחות חדשים לפי ה-CIP"]]}
{const q=L[8].checks[2];const i=q.o.findIndex(o=>o[0]==="It is filed with FinCEN, like a CTR");if(i<0)throw "l9";q.o[i]=["It is part of the BSA, run by FinCEN","היא חלק מה-BSA, ו-FinCEN מנהלת אותה"]}
ex(26,"Which customer activity").o[0][1]="מניות זולות מופקדות, נמכרות מהר, והכסף מועבר החוצה";
const G={"Section 352":"חובת תוכנית AML","Section 326":"אימות זהות הלקוח","Rule 3310":"תוכנית AML בכתב (FINRA)","MSRB Rule G-41":"AML לדילרים באג״ח מוניציפליות"};
for(const k in G){const w=W.examWords.find(x=>x[0]===k);if(!w)throw k;w[1]=G[k]}
R(W.sorter,"intro","המחאת כסף או צ'ק בנקאי?","המחאת כסף, צ'ק בנקאי או המחאת נוסעים?");
R(L[4].story[0],"he","או מספר כרטיס תושב זר.","או מספר כרטיס תושב זר, או מספר של תעודה ממשלתית אחרת עם תמונה וארץ ההנפקה.");
R(L[8].story[0],"he","<span class=en>Specially Designated Nationals</span>","<span class=en>Specially Designated Nationals and Blocked Persons</span>");
fs.writeFileSync(P+"ch17.js","/* Chapter 17 (v5, JSON). Claim IDs refer to LEDGER17.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");
fs.writeFileSync(P+"ch17_words.js","module.exports="+JSON.stringify(W,null,1)+";\n");console.log("ok",require(P+"ch17.js").lessons.length);
