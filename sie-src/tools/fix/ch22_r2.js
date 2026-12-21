// ch22 round 2: re-attack fixes
const fs=require("fs"),path=require("path");
const D=path.join(__dirname,"../../ch22");
const FC=path.join(D,"ch22.js"),FW=path.join(D,"ch22_words.js"),FG=path.join(D,"f22_generators.js");
const C=require(FC);let fails=0;
const L=i=>C.lessons[i],E=i=>C.exam[i];
function rep(o,k,a,b){if(typeof o[k]!=="string"||!o[k].includes(a)){console.log("MISS",k,a.slice(0,60));fails++;return}o[k]=o[k].split(a).join(b)}
function setAll(it,expect,opts){if(!it.o[0][0].startsWith(expect)){console.log("MISS key",expect);fails++;return}it.o=opts}
// M1 control
rep(L(1).story[1],"he","או שהנציג יכול להשפיע על החלוקה.","או שהנציג יכול לשלוט בחלוקה של ההנפקה.");
rep(L(1).story[1],"he","יכולה לקנות דרך ברוקר אחר, שבו הנציג לא עובד.","יכולה לקנות דרך ברוקר אחר, שבו הנציג לא עובד ולא שולט בחלוקה.");
rep(L(1).story[1],"he","תמיכה כלכלית מהותית","תמיכה מהותית");
rep(L(1).checks[2],"why","או שהנציג יכול להשפיע על החלוקה.","או שהנציג יכול לשלוט בחלוקה.");
// M3 lengths
setAll(E(15),"A 40-year-old",[["A 40-year-old whose impairment keeps him from protecting his interests","בן 40 שבגלל מוגבלות לא יכול לשמור על האינטרסים שלו"],["A healthy 58-year-old who just retired and draws a pension","בן 58 בריא שפרש עכשיו ומקבל פנסיה"],["A healthy 63-year-old with a large account and no impairment","בן 63 בריא, בלי שום מוגבלות, עם חשבון גדול"],["A 17-year-old whose impairment keeps him from protecting his interests","בן 17 שבגלל מוגבלות לא יכול לשמור על האינטרסים שלו"]]);
E(18).o[0][1]="דיווח לרגולטור של מדינה בארה״ב, לרשות או לבית משפט";E(18).o[1][1]="הסכמה בכתב של הלקוח להארכת העיכוב";E(18).o[2][1]="אישור בכתב של איש הקשר המהימן של הלקוח";
rep(E(18),"why","לרגולטור של מדינה בארה״ב, לרשות מוסמכת אחרת או לבית משפט","לרגולטור של מדינה בארה״ב, לרשות או לבית משפט");
setAll(E(12),"Began before",[["Began before and outside the business relationship","התחיל לפני הקשר העסקי, ומחוצה לו"],["Has lasted at least five years before the loan","נמשך לפחות חמש שנים לפני ההלוואה"],["Was formed through the customer's own account","נוצר דרך החשבון של הלקוח עצמו"],["Is approved in writing by the customer's family","מאושר בכתב על ידי המשפחה של הלקוח"]]);
setAll(E(11),"A bank loan",[E(11).o[0],["A loan from a close friend he has known for years","הלוואה מחבר קרוב שהוא מכיר שנים רבות"],["A loan from another registered rep at his firm","הלוואה מנציג רשום אחר באותה חברה"],["A loan from a business partner outside the firm","הלוואה משותף עסקי מחוץ לברוקר"]]);
setAll(E(14),"Prior written notice",[["Prior written notice to the firm and its written approval","הודעה מראש בכתב לחברה, ואישור שלה בכתב"],["Written notice to FINRA within 10 days of the loan","הודעה בכתב ל-FINRA תוך 10 ימים מההלוואה"],["Nothing, since loans between reps at one firm are exempt","כלום, כי הלוואה בין נציגים באותה חברה פטורה"],["A written notice to the firm after the loan is repaid","הודעה בכתב לחברה אחרי שההלוואה הוחזרה"]]);
setAll(L(7).checks[2],"A retired rep",[["A retired rep with a contract signed before retiring","נציג שפרש, לפי חוזה מלפני הפרישה"],["A friend who sends the rep new client referrals","חבר ששולח לנציג לקוחות חדשים באופן קבוע"],["A rep whose license lapsed but who still serves clients","נציג שהרישיון שלו פקע אבל ממשיך לתת שירות"],["An unregistered assistant who takes orders","עוזר לא רשום שמקבל הזמנות מלקוחות"]]);
setAll(L(0).checks[0],"Rule 2020",[L(0).checks[0].o[0],["Rule 1122, false filings on registration forms","כלל 1122, הגשות כוזבות בטפסי רישום"],["Rule 2150, improper use of customer funds","כלל 2150, שימוש לא נכון בכספי לקוחות"],["Rule 4511, books and records requirements","כלל 4511, חובת ספרים ורישומים"]]);
E(3).o[3]=["Yes, but only if she lives with the rep","כן, אבל רק אם היא גרה עם הנציג"];
// minors
E(0).o[2]=["A nurse with a large brokerage account","אחות עם חשבון גדול בברוקר"];E(0).o[1][1]="כספרית בסניף בנק";
L(6).checks[2].o[1]=["No account opens until he names one","החשבון לא נפתח עד שהוא נותן שם"];
rep(L(2).story[0],"he","אם לא ברוקר-דילר לבדו נותן אותן","אם התוכנית לא הוקמה על ידי ברוקר-דילר לבדו");
rep(L(2).story[0],"he","קרנות השקעות רשומות (קרנות נאמנות)","קרנות השקעות רשומות (כמו קרנות נאמנות)");
Object.assign(E(26),{en:"A trade is made on September 8, 2026. Until when must its order memorandum be kept?",he:"עסקה בוצעה ב-8 בספטמבר 2026. עד מתי צריך לשמור את כרטיס ההזמנה שלה?",o:[["September 8, 2029","8 בספטמבר 2029"],["September 8, 2032","8 בספטמבר 2032"],["September 8, 2028","8 בספטמבר 2028"],["September 8, 2027","8 בספטמבר 2027"]],why:"כרטיס הזמנה הוא רישום של 3 שנים: 2026 + 3 = 2029."});
Object.assign(E(17),{en:"Which is true when a firm suspects exploitation of a senior?",he:"מה נכון כשברוקר חושד בניצול של מבוגר?",o:[["A hold is permitted, not required","עיכוב מותר, לא חובה"],["A hold is required once the belief is reasonable","עיכוב חובה כשיש חשד סביר"],["A hold is required above $10,000","עיכוב חובה מעל 10,000 דולר"],["Only the trusted contact may order a hold","רק איש הקשר המהימן יכול להורות על עיכוב"]]});
L(5).checks[0].o[1]=["Nothing; a friendship from before is enough","כלום; חברות מלפני כן מספיקה"];
Object.assign(L(6).checks[1],{en:"What is the longest Rule 2165 hold, unless a regulator or court extends it?",he:"מה הזמן הארוך ביותר לעיכוב לפי כלל 2165, אם רגולטור או בית משפט לא האריכו אותו?"});
rep(L(0).story[0],"he","ו-FINRA משתמשת בו כמעט בכל תיק משמעתי","ו-FINRA מצרפת אותו להרבה תיקים משמעתיים");
rep(L(5).story[0],"he","<b>קשר עסקי</b> אמיתי מחוץ לברוקר.","<b>קשר עסקי</b> אמיתי, מחוץ לקשר בין הנציג ללקוח.");
fs.writeFileSync(FC,"module.exports="+JSON.stringify(C,null,1));
let w=fs.readFileSync(FW,"utf8");const W=(a,b)=>{if(!w.includes(a)){console.log("MISS w",a.slice(0,60));fails++}else w=w.split(a).join(b)};
W("A firm extends a hold after reporting to a state agency.","A firm extends a hold after reporting to a state regulator.");
W("its BD-employee investors","its broker-dealer employee investors");
fs.writeFileSync(FW,w);
let g=fs.readFileSync(FG,"utf8");const G=(a,b)=>{if(!g.includes(a)){console.log("MISS g",a.slice(0,60));fails++}else g=g.split(a).join(b)};
G("Rn([24000,32000,40000,48000,60000,80000])","Rn([60000,100000,140000,180000,220000,260000])");
G("Rn([1000000,2000000,3000000,4000000,5000000,8000000,10000000])","Rn([1500000,2500000,3500000,4500000,6500000,7500000])");
G("עד לפחות איזו שנה","עד איזו שנה לפחות");
G("$5,000,000 fund → restricted persons may hold up to $500,000","$4,500,000 fund → restricted persons may hold up to $450,000");
fs.writeFileSync(FG,g);
console.log(fails?"FAILS "+fails:"r2 ok");
