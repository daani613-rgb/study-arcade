const fs=require("fs"),P="/home/claude/sie/ch16/";const C=require(P+"ch16.js");
const R=(o,k,a,b)=>{if(o[k].split(a).length!==2)throw "miss: "+a;o[k]=o[k].replace(a,b)};
const Ls=C.lessons,st=i=>Ls[i].story;
// 11
R(st(0)[0],"he","ומסמך של בית המשפט שממנה את","ומסמך שבו בית המשפט ממנה את");
C.exam[0].o[0][1]="מסמך שבו בית המשפט ממנה את מנהל העיזבון";
// 15
R(st(0)[1],"he","דוגמה: חשבון של 300,000","דוגמה: חשבון של 300,000 דולר");
R(st(1)[1],"he","דוגמה: חשבון של 300,000.","דוגמה: חשבון של 300,000 דולר.");
// 9
{let s=st(1)[1];const n=s.he.split("בן ").length-1;if(n!==3)throw "ben "+n;s.he=s.he.split("בן ").join("בוב ")}
// 10
R(st(3)[1],"he","• <b>נאמנות הדירה</b>","• <b>נאמנות הֲדִירָה</b> (שאפשר לבטל)");
R(st(3)[1],"he","• <b>נאמנות בלתי הדירה</b>","• <b>נאמנות בִּלְתִּי הֲדִירָה</b>");
// 13
R(st(5)[1],"he","מגיל 50, עוד <b>1,100</b>","מגיל 50, עוד <b>1,100</b> (<span class=en>catch-up</span>)");
// 4
R(st(6)[0],"he","ב-<b>SIMPLE IRA</b>,","ב-<b>SIMPLE IRA</b> (תוכנית פרישה של עסק קטן; נלמד בשיעור 9),");
R(st(7)[2],"he","• <b>Roth 401(k)</b>:","• <b>Roth 401(k)</b> (גרסת Roth של תוכנית הפרישה של המעסיק; נלמד בשיעור 9):");
// 12
R(st(7)[0],"he","משלם <b>שני</b> RMD","מושך <b>שני</b> RMD");
// 6: split l8 card 2
{const s=st(7)[1];const i=s.he.indexOf("<br>ואם לא משכו?");if(i<0)throw "l8";
 s.he=s.he.slice(0,i);
 st(7).splice(2,0,{he:"ואם לא משכו? <b>מס של 25%</b> על החסר. אם מתקנים בזמן, <b>10%</b>.<br>דוגמה: היה צריך 18,000, משכו 8,000.<br>שלב 1: החסר: 18,000 − 8,000 = 10,000.<br>שלב 2: 25% × 10,000 = 2,500.<br>שלב 3: אם תוקן בזמן: 10% × 10,000 = 1,000.",c:["B72","B73","B128"]});
 s.c=s.c.filter(x=>!["B72","B73","B128"].includes(x));}
// 5 + 7: split l9
const l9=Ls[8];const card3=l9.story[2];const k=card3.he.indexOf("<br>דוגמה:");if(k<0)throw "l9ex";
const l10={id:"l10",en:"Moving money: rollover vs transfer",he:"העברת כסף: גלגול או העברה ישירה",
 story:[{he:card3.he.slice(0,k),c:["B90","B91","B92","B94","B95"]},
 {he:"דוגמה: 50,000 מ-401(k) נשלחים אליכם.<br>שלב 1: מנכים 20% × 50,000 = 10,000, ומקבלים 40,000.<br>שלב 2: כדי שהכל יהיה גלגול, מפקידים 50,000 תוך 60 יום: 40,000 מהצ'ק ועוד 10,000 מכסף אחר.<br>שלב 3: אם לא מוסיפים, ה-10,000 נחשבים משיכה: מס, ואולי 10% תוספת.<br>ולכן: העברה ישירה חוסכת את כל זה.",c:["B95","B96","B125"]}],
 terms:l9.terms.filter(t=>["Rollover","Direct transfer"].includes(t[0])),
 checks:[l9.checks[1],l9.checks[2],
 {en:"A 401(k) balance moves directly to an IRA, trustee to trustee. How much tax is withheld?",he:"יתרה ב-401(k) עוברת ישירות ל-IRA, מנאמן לנאמן. כמה מס מנכים?",o:[["Nothing","כלום"],["20%","20%"],["10%","10%"],["25%","25%"]],a:0,why:"בהעברה ישירה הכסף לא עובר דרך הבעלים, ולכן לא מנכים מס. ה-20% חלים רק כשהכסף נשלח לעובד.",c:["B97","B95"]}]};
l9.story=l9.story.slice(0,2);l9.en="Employer plans";l9.he="תוכניות של המעסיק";
l9.terms=l9.terms.filter(t=>!["Rollover","Direct transfer"].includes(t[0]));
l9.checks=[l9.checks[0],
 {en:"In 2026, what is the most a 45-year-old may defer from pay into a 401(k)?",he:"ב-2026, מה הסכום המקסימלי שבן 45 יכול להפקיד מהמשכורת ל-401(k)?",o:[["$24,500","$24,500"],["$23,500","$23,500"],["$32,500","$32,500"],["$7,500","$7,500"]],a:0,why:"התקרה ב-2026 לעובד: 24,500. ההשלמה של 8,000 רק מגיל 50 (24,500 + 8,000 = 32,500). 7,500 היא תקרת IRA.",c:["B33","B34","B29"]},
 {en:"Which plan does ERISA NOT cover?",he:"על איזו תוכנית ERISA לא חל?",o:[["A state government's pension plan","תוכנית פנסיה של ממשלת מדינה"],["A private company's 401(k)","401(k) של חברה פרטית"],["A private company's pension plan","תוכנית פנסיה של חברה פרטית"],["A private firm's profit-sharing plan","תוכנית חלוקת רווחים של חברה פרטית"]],a:0,why:"ERISA חל על תוכניות של מעסיקים פרטיים. תוכניות ממשלתיות (וגם של כנסיות) לא בתחולתו.",c:["B115","B119"]}];
Ls.push(l10);
fs.writeFileSync(P+"ch16.js","/* Chapter 16 (v3, JSON). Claim IDs refer to LEDGER16.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");console.log("ok",Ls.length);
