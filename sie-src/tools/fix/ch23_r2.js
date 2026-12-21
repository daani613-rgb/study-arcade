// ch23 round 2: re-attack fixes
const fs=require("fs"),path=require("path");
const D=path.join(__dirname,"../../ch23");
const FC=path.join(D,"ch23.js"),FW=path.join(D,"ch23_words.js");
let fails=0;
let S=JSON.stringify(require(FC));
const G=(a,b)=>{if(!S.includes(a)){console.log("MISS S",a.slice(0,60));fails++;return}S=S.split(a).join(b)};
G("יועצים לרשויות","יועצים פיננסיים לעיריות");
G("SIPC היא חטיבה בתוך ה-SEC שמבטחת חשבונות","SIPC הוא גוף בתוך ה-SEC שמבטח חשבונות");
G("SIPC היא סוכנות פדרלית שכפופה ל-SEC","SIPC הוא סוכנות פדרלית שכפופה ל-SEC");
G("ורק אחרי הודעה לנשיא, ובתנאי שהנשיא לא מתנגד.","ורק אחרי הודעה לנשיא, ורק אם הנשיא מודיע שאינו מתנגד.");
G("רק אחרי הודעה לנשיא ובתנאי שהוא לא מתנגד.","רק אחרי הודעה לנשיא, ורק אם הנשיא מודיע שאינו מתנגד.");
G(" השם בא ממוכרים שמכרו \\\"חלקה בשמיים הכחולים\\\", הבטחות בלי כלום מאחוריהן.","");
G("כמו משרד האוצר.","למשל משרד האוצר.");
G("מימון תאגידי בדקה את התשקיף, ואכיפה חוקרת את השקר.","חטיבה אחת של ה-SEC (מימון תאגידי) בדקה את התשקיף, וחטיבה אחרת (אכיפה) חוקרת את השקר.");
G("מפקחת על קרנות השקעה, אנונות משתנות ויועצי","מפקחת על קרנות השקעה, אנונות משתנות (חוזה של חברת ביטוח שמשלם קצבה, והסכום תלוי בהשקעות) ויועצי");
G("<b>להרחיק</b> (bar).","<b>להרחיק</b> (<span class=en>bar</span>).");
G("הוא נרשם ב<b>מדינה</b>.","הוא נרשם ב<b>מדינה</b>. (יועץ לקרן רשומה נרשם ב-SEC בכל מקרה.)");
G("ה-SEC דירגה אותם כהשקעה בטוחה","ה-SEC דירגה אותם בדירוג השקעה");
const C=JSON.parse(S);const E=i=>C.exam[i];
function chk(i,p){if(!E(i).en.startsWith(p)){console.log("MISS exam",i,p);fails++;return false}return true}
if(chk(13,"A registration statement is filed on March 2"))Object.assign(E(13),{en:"A registration statement is filed on March 14. The SEC sets no earlier date and no amendment is filed. When does it become effective?",he:"הצהרת רישום הוגשה ב-14 במרץ, ה-SEC לא קבעה מועד מוקדם יותר, ולא הוגש תיקון. מתי היא נכנסת לתוקף?",o:[["April 3","3 באפריל"],["April 2","2 באפריל"],["April 4","4 באפריל"],["March 24","24 במרץ"]],why:"סעיף 8: ביום ה-20 אחרי ההגשה. 14 + 20 = 34. במרץ יש 31 ימים, אז 34 − 31 = 3, כלומר 3 באפריל."});
if(chk(22,"A trading suspension in one stock begins on a Wednesday"))Object.assign(E(22),{en:E(22).en.replace("Wednesday","Thursday"),he:E(22).he.replace("ביום רביעי","ביום חמישי"),o:[["Wednesday of the third week","יום רביעי של השבוע השלישי"],["Tuesday of the third week","יום שלישי של השבוע השלישי"],["Thursday of the third week","יום חמישי של השבוע השלישי"],["Friday of the second week","יום שישי של השבוע השני"]],why:"10 ימי עסקים (שני עד שישי): חמישי ושישי (1 ו-2), שני עד שישי בשבוע השני (3 עד 7), שני, שלישי ורביעי בשבוע השלישי (8 עד 10)."});
if(!E(22).he.includes("חמישי")){console.log("MISS e22 he");fails++}
if(chk(6,"The SEC has 3 commissioners from Party X")){const e=E(6);e.en="The SEC has 3 commissioners from Party Y, 1 from Party X and one vacancy. Which nominee is NOT allowed?";e.he=e.he.replace("3 נציבים ממפלגה X, 1 ממפלגה Y","3 נציבים ממפלגה Y, 1 ממפלגה X");if(!e.he.includes("3 נציבים ממפלגה Y")){console.log("MISS e6he");fails++}e.o=[["A member of Party Y","חבר במפלגה Y"],["A member of Party X","חבר במפלגה X"],e.o[2],e.o[3]];e.why="3 נציבים מ-Y, ועוד המועמד החדש מ-Y: 3 + 1 = 4. זה יותר מ-3, ולכן אסור. הנציב מ-X לא נספר.";}
if(chk(23,"The SEC wants to keep a rep out of the industry for 18 months")){const e=E(23);e.en=e.en.replace("for 18 months","for 2 years");e.he=e.he.replace("ל-18 חודשים","לשנתיים");if(!e.he.includes("לשנתיים")){console.log("MISS e23he");fails++}e.o[1]=["It may suspend the rep, since a suspension can run 36 months","אפשר להשעות אותו, כי השעיה יכולה להימשך עד 36 חודשים"];e.why=e.why.replace("18","24");}
if(chk(28,"Which law required municipal advisors"))E(28).o[0]=["The Dodd-Frank Act of 2010","חוק דוד-פרנק משנת 2010"];
if(chk(2,"A registration statement became effective")){E(2).o[1]=["The issuer may sell, and the SEC confirmed the facts are true","החברה יכולה למכור, וה-SEC אישרה שהעובדות נכונות"];E(2).o[2]=["The issuer may sell, because the SEC found it a sound investment","החברה יכולה למכור, כי ה-SEC מצאה שזו השקעה טובה"];}
if(chk(3,"Which statement may a rep lawfully")){E(3).o[0]=["\"The SEC has declared this registration effective.\"","\"ה-SEC הכריזה שהרישום נכנס לתוקף.\""];E(3).why="מותר לומר שה-SEC הכריזה שהרישום בתוקף. אסור לומר שה-SEC אישרה, בדקה את האמת או בחנה את הכדאיות (סעיף 23).";}
if(chk(19,"Under which Exchange Act section is FINRA"))E(19).o[2]=["Section 19(b), as a registered clearing agency","סעיף 19(b), כמסלקה רשומה"];
if(chk(25,"An investment adviser manages $90 million")){const e=E(25);e.en=e.en.replace(/\. Where does it register\?$/,", and it advises no registered fund. Where does it register?");e.he=e.he.replace(/\. איפה הוא נרשם\?$/,", והוא לא מייעץ לקרן רשומה. איפה הוא נרשם?");if(!e.en.includes("no registered fund")||!e.he.includes("לקרן רשומה")){console.log("MISS e25",e.en,e.he);fails++}e.why="90 מיליון זה פחות מ-100 מיליון, והמדינה רושמת ובודקת יועצים, ולכן הוא נרשם במדינה.";}
if(chk(21,"How does the SEC enforce")){E(21).o[2]=["Only by asking FINRA to bring cases on its behalf","רק בבקשה מ-FINRA להגיש תביעות בשמה"];E(21).o[3]=["Through criminal trials it runs in federal court","במשפטים פליליים שהיא מנהלת בבית משפט פדרלי"];}
if(chk(16,"Which is an exempt transaction")){E(16).o[1]=["An IPO of common stock sold to retail investors","הנפקה ראשונית של מניות ללקוחות פרטיים"];E(16).o[2]=["A public offering of new bonds through underwriters","הצעה לציבור של אג״ח חדשות דרך חתמים"];}
if(chk(14,"A registration statement has a material")){E(14).o[3]=["A FINRA expulsion","הוצאה מחברות ב-FINRA"];E(14).o[1]=["A trading suspension","השעיית מסחר במניה"];}
if(chk(24,"Which SEC power requires the President")){E(24).o[2]=["Issuing a stop order on a filing","מתן צו עצירה של ההנפקה"];E(24).o[3]=["Barring a registered rep from the industry","הרחקה של נציג רשום מהענף"];}
if(chk(17,"Under Exchange Act Section 3(a), a broker"))E(17).o[1][1]="קונה ומוכר ניירות ערך לחשבון שלו";
if(chk(8,"Which best describes the SEC"))E(8).o[1][1]="ארגון לרגולציה עצמית";
{const k=C.lessons[4].checks[0];if(k.o[1][0]!=="As soon as the registration is filed"){console.log("MISS L4.0");fails++}else k.o[1][0]="As soon as the registration statement is filed";}
fs.writeFileSync(FC,"module.exports="+JSON.stringify(C,null,1));
let w=fs.readFileSync(FW,"utf8");const W=(a,b)=>{if(!w.includes(a)){console.log("MISS w",a.slice(0,60));fails++}else w=w.split(a).join(b)};
W("\"ה-SEC עוצרת מניה שאין עליה מידע ציבורי עדכני.\"","\"ה-SEC משעה את המסחר במניה שאין עליה מידע ציבורי עדכני.\"");
W("register and deliver a prospectus before selling to the public.","register before selling to the public, and deliver a prospectus.");
W("under $100M: state<br>","under $100M: state<br>(if it registers and examines)<br>");
fs.writeFileSync(FW,w);
console.log(fails?"FAILS "+fails:"r2 ok");
