// ch21 round 2: re-attack fixes
const fs=require("fs"),path=require("path");
const D=path.join(__dirname,"../../ch21");
const FC=path.join(D,"ch21.js"),FW=path.join(D,"ch21_words.js"),FG=path.join(D,"f21_generators.js");
const C=require(FC);let fails=0;
const L=i=>C.lessons[i],E=i=>C.exam[i];
function setO(it,idx,en,he,expect){if(expect&&!it.o[0][0].startsWith(expect)){console.log("MISS key",expect);fails++;return}it.o[idx]=[en,he]}
function rep(obj,key,a,b){if(!obj[key].includes(a)){console.log("MISS",key,a.slice(0,50));fails++;return}obj[key]=obj[key].split(a).join(b)}
// M1 E20
let x=E(20);setO(x,0,"That it hired the trader and paid his salary","שהוא העסיק את הסוחר ושילם לו משכורת","That it employed");
setO(x,1,"That it knew he would likely trade and did nothing","שהוא ידע שהעובד עלול לסחור, ולא עשה כלום");
setO(x,2,"That it recklessly ignored clear signs he would trade","שהוא התעלם בפזיזות מסימנים ברורים שהעובד יסחר");
setO(x,3,"That it recklessly let required policies lapse, enabling it","שבפזיזות הוא לא אכף את הנהלים הנדרשים, וזה אפשר את ההפרה");
// M2
x=L(6).checks[1];setO(x,0,"If it knew trading was likely and failed to prevent it","אם ידע שהעובד עלול לסחור, ולא פעל כדי למנוע","If it knew");
rep(L(6).story[1],"he","ידע או התעלם בפזיזות</b> ולא פעל","ידע או התעלם בפזיזות</b> מכך שהעובד עלול לסחור, ולא פעל כדי למנוע את זה");
rep(L(6).story[1],"he","וזה תרם להפרה","וזה תרם באופן משמעותי להפרה או אפשר אותה");
// M4 lengths
x=L(0).checks[1];setO(x,0,"When he has no inside information and reports it","כשאין לו מידע פנים, והוא מדווח ל-SEC","Only when he");
setO(x,1,"When the trade is under $10,000 and is reported","כשהעסקה מתחת ל-10,000 דולר ומדווחת");setO(x,2,"Only after the company's fiscal year has ended","רק אחרי שנגמרה שנת הכספים של החברה");setO(x,3,"When the CEO approves the trade in advance","כשהמנכ\"ל מאשר את העסקה מראש");
x=L(1).checks[1];setO(x,1,"Whether it would move the stock price by 5% or more","האם הוא יזיז את מחיר המניה ב-5% או יותר","Whether a reasonable");setO(x,2,"Whether the CEO or the board calls it material","האם המנכ\"ל או הדירקטוריון קוראים לו מהותי");setO(x,3,"Whether the law requires it to appear in a 10-K","האם החוק מחייב להציג אותו בדוח השנתי (10-K)");
x=L(2).checks[0];setO(x,1,"A retail investor who owns 100 of its shares","משקיע פרטי שמחזיק 100 מניות שלה","An outside lawyer");setO(x,2,"A reporter who covers the company's industry","עיתונאי שמסקר את הענף של החברה");setO(x,3,"A customer who regularly buys its products","לקוח שקונה את המוצרים שלה באופן קבוע");
x=L(5).checks[0];setO(x,0,"Before he learns the inside information","לפני שנודע לו מידע הפנים","Only before");setO(x,1,"Within 30 days after he learns the information","תוך 30 יום אחרי שנודע לו המידע");setO(x,2,"On the day the information is announced","ביום שבו המידע מתפרסם");setO(x,3,"At any time, as long as it is filed with the SEC","בכל זמן, אם התוכנית מוגשת ל-SEC");
x=L(8).checks[2];setO(x,1,"A list of foreign stocks the firm may not trade","רשימת מניות זרות שאסור לברוקר לסחור בהן","An information barrier");setO(x,2,"A daily limit on a trader's trading volume","הגבלה יומית על מחזור המסחר של סוחר");setO(x,3,"A rule limiting accounts for foreign customers","כלל שמגביל חשבונות של לקוחות זרים");
x=E(0);setO(x,1,"Trading in company stock by its own officers or directors","מסחר במניות החברה של נושאי המשרה או הדירקטורים שלה","Trading on material");setO(x,2,"Trading on rumors about the company read online","מסחר לפי שמועות על החברה שנקראו ברשת");setO(x,3,"Buying a stock in the week before it reports earnings","קנייה של מניה בשבוע שלפני הדוחות שלה");
x=E(4);setO(x,1,"When a few top analysts have been told it","כשסיפרו אותו לכמה אנליסטים בכירים","When it has been broadly");setO(x,2,"When the board of directors approves it","כשהדירקטוריון מאשר אותו");setO(x,3,"When it appears in a memo to all employees","כשהוא מופיע בתזכיר לכל העובדים");
x=E(23);setO(x,1,"10% to 30% of the $800,000 collected","10% עד 30% מ-800,000 הדולר שנגבו","None;");setO(x,2,"A flat award of $100,000 from the SEC","פרס קבוע של 100,000 דולר מה-SEC");setO(x,3,"Up to 10%, since sanctions are small","עד 10%, כי הסנקציות קטנות");
// minors
x=E(11);setO(x,0,"Yes; distance from the source is no defense","כן; המרחק מהמקור לא מגן עליו","Yes; knowing");x.o[2][1]="לא; הוא לא פגש את איש הפנים ולא שילם לו";
x=E(27);setO(x,1,"Report the client's name to FINRA that day","לדווח על שם הלקוח ל-FINRA באותו יום","Put it on");setO(x,2,"Do nothing until the deal is made public","לא לעשות כלום עד שהעסקה תפורסם");
rep(E(27),"he","הבנקאים של ברוקר לומדים על מיזוג","לבנקאים של ברוקר נודע על מיזוג");
rep(L(5).story[1],"he","נושאת משרה מאמצת תוכנית ב-1 ביוני.","נושאת משרה מאמצת תוכנית ב-1 ביוני 2027.");
rep(L(5).story[1],"he","המאוחר מביניהם: 30 באוגוסט.","המאוחר מביניהם: 30 באוגוסט, ורק אז מותרת העסקה הראשונה.");
rep(L(6).checks[2],"why","וגם תביעה פלילית בנפרד","ובנפרד, משרד המשפטים יכול להגיש תביעה פלילית");
rep(L(2).story[1],"he","לבעלי משרה","לנושאי משרה");
rep(L(3).story[0],"he","כי קיבל ממנו","כי קיבל מכך");
setO(E(15),0,"It was adopted when the person had no inside information","היא אומצה כשלא היה לאדם מידע פנים","It was adopted");
E(14).o[0][1]="שמיעת שיחה של זרים במסעדה";
rep(E(13),"he","אישה לומדת על מיזוג צפוי מאחיה","אישה שומעת מאחיה על מיזוג צפוי");
L(7).checks[2].o[1][1]="כל בעל מניות של החברה, בלי קשר למועד הקנייה";
rep(L(4).checks[0],"en","overheard from his wife","heard from his wife");
L(1).checks[0].o[3][1]=L(1).checks[0].o[3][1].replace(" בעיתונות","");
fs.writeFileSync(FC,"module.exports="+JSON.stringify(C,null,1));
// words
let w=fs.readFileSync(FW,"utf8");const W=(a,b)=>{if(!w.includes(a)){console.log("MISS w",a);fails++}else w=w.split(a).join(b)};
W("\"A bank employee who trades on a client's secret merger plan.\"","\"A bank employee who buys the target in a client's secret merger plan.\"");
W("עובדת בנק שסוחרת לפי תוכנית מיזוג סודית של לקוח.","עובדת בנק שקונה מניות של החברה שלקוח של הבנק מתכנן לרכוש בסוד.");
W("\"An engineer who knows of the failed drug trial.\"","\"A company engineer who knows of the failed drug trial.\"");
fs.writeFileSync(FW,w);
// generator M3
let g=fs.readFileSync(FG,"utf8");const a="return {en:`A broker-dealer employee";
if(!g.includes(a)){console.log("MISS g");fails++}else{
 g=g.replace(/(ממסחר במידע פנים\. הברוקר ידע[^`]*`,ok:usd\(ok\),rank:1,)/,"$1must:3*P<CAP?[usd(CAP+3*P)]:[usd(CAP)],");
 if(!g.includes("must:3*P<CAP")){console.log("MISS must");fails++}}
fs.writeFileSync(FG,g);
console.log(fails?"FAILS "+fails:"r2 ok");
