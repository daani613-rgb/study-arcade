const fs=require("fs"),P="/home/claude/sie/ch19/";const C=require(P+"ch19.js"),W=require(P+"ch19_words.js");
const L=C.lessons,E=C.exam,ck=(i,j)=>L[i].checks[j];
const rep=(q,was,en,he)=>{const i=q.o.findIndex(o=>o[0]===was);if(i<0)throw was;q.o[i]=[en,he]};
rep(ck(3,0),"A principal approves it before posting","Prior principal approval","אישור מפקח מראש");
rep(ck(3,0),"Filing with the SEC","Filing with the SEC within 10 days","הגשה ל-SEC תוך 10 ימים");
rep(ck(4,1),"His years in the business","How many years he has worked in sales","כמה שנים הוא עובד במכירות");
rep(ck(5,2),"Call only before 9 a.m.","Call only during business hours from now on","להתקשר מעכשיו רק בשעות העבודה");
rep(ck(5,2),"Stop calls; the request ends that exception","Stop calling him","להפסיק להתקשר אליו");
rep(ck(6,2),"Its suppliers' names","The names of its main suppliers","שמות הספקים העיקריים שלה");
rep(ck(9,2),"By the earliest of recommendation, order or account opening","At the earliest trigger","במועד המוקדם ביותר מבין האירועים");
ck(9,2).en="A new retail investor gets a recommendation, then places an order, then opens an account. When must Form CRS be given?";
ck(9,2).he="משקיע קמעונאי חדש מקבל המלצה, אחר כך נותן פקודה, ואחר כך פותח חשבון. מתי צריך לתת לו את טופס CRS?";
rep(ck(9,2),"Within 30 days of opening","Within 30 days of account opening","תוך 30 יום מפתיחת החשבון");
rep(ck(9,2),"Only if the investor asks","Only once the investor asks for it in writing","רק כשהמשקיע מבקש אותו בכתב");
rep(E[2],"A dentist with $2 million in savings","A dentist with $2 million","רופאת שיניים עם 2 מיליון דולר");
rep(E[7],"All material differences, such as guarantees","All material differences","את כל ההבדלים המהותיים");
rep(E[17],"No, unless FINRA approves","No, unless the cousin signs a written consent first","לא, אלא אם בן הדוד חותם קודם על הסכמה בכתב");
rep(E[22],"A loss of at least 20%","A loss of at least 20% in the account over a year","הפסד של לפחות 20% בחשבון בשנה");
rep(E[25],"Only for clients who act on it","Only for the clients who later act on it","רק ללקוחות שפועלים לפיו אחר כך");
/* new exam item 32 */
E.push({en:"A seminar handout will be given to 40 retail attendees. Who must approve it before use?",he:"דף שיחולק בסמינר ל-40 משתתפים קמעונאיים. מי חייב לאשר אותו לפני השימוש?",o:[["A registered principal","מפקח מורשה"],["FINRA's advertising staff","מחלקת הפרסום של FINRA"],["The seminar's host venue","המקום שמארח את הסמינר"],["No one; seminars are exempt","אף אחד; סמינרים פטורים"]],a:0,why:"הדף הוא תקשורת קמעונאית (יותר מ-25 קמעונאיים), ולכן מפקח מורשה מאשר לפני השימוש. הסמינר עצמו הוא הופעה פומבית.",c:["A55","A17"]});
const D={"Retail communication":"Written message to more than 25 non-institutional investors within any 30 calendar days.","Institutional communication":"Written material sent only to banks, insurers and other large or professional investors, not expected to reach individuals.","Retail investor":"Anyone who is not an institutional one, with or without an account.","Firm-specific do-not-call list":"Requests made to this broker; honored within 30 days under FINRA, for five years.","Unsolicited order":"A trade the customer starts on his own; Reg BI does not apply to it.","Regulation Best Interest (Reg BI)":"SEC rule: when recommending to a retail customer, put that person first, ahead of the firm."};
for(const k in D){if(!W.words[k])throw k;W.words[k].def=D[k]}
fs.writeFileSync(P+"ch19.js","/* Chapter 19 (v2, JSON). Claim IDs refer to LEDGER19.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");
fs.writeFileSync(P+"ch19_words.js","module.exports="+JSON.stringify(W,null,1)+";\n");console.log("ok",E.length);
