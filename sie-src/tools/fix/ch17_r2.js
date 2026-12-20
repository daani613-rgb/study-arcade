const fs=require("fs"),P="/home/claude/sie/ch17/";const C=require(P+"ch17.js"),W=require(P+"ch17_words.js");
const R=(o,k,a,b)=>{if(o[k].split(a).length!==2)throw "miss: "+a;o[k]=o[k].replace(a,b)};
const L=C.lessons,E=C.exam,ck=(i,j)=>L[i].checks[j],set=(q,i,en,he)=>{q.o[i]=[en,he]};
const ex=(i,start)=>{if(!E[i].en.startsWith(start))throw "ex"+i+" "+E[i].en;return E[i]};
// facts
R(L[8].story[0],"he","אנשים, חברות ומדינות שאסור לעשות איתם עסקים.","אנשים, חברות וקבוצות (למשל טרוריסטים וסוחרי סמים) שאסור לעשות איתם עסקים.");
R(L[4].story[0],"he","מספר זיהוי: לאזרח או תושב ארה״ב, מספר מס (<span class=en>TIN, Taxpayer Identification Number</span>). לזר אפשר גם דרכון וארץ ההנפקה.","מספר זיהוי: לאזרח ארה״ב, מספר מס (<span class=en>TIN, Taxpayer Identification Number</span>). למי שאינו אזרח: מספר מס, או מספר דרכון וארץ ההנפקה, או מספר כרטיס תושב זר.");
R(L[4].story[0],"he","כתובת: רחוב, לא תא דואר.","כתובת: רחוב, לא תא דואר (חריג: APO/FPO למי שאין לו כתובת רחוב).");
ex(13,"Which is a non-documentary").o[0][1]="בדיקה מול לשכת דוחות אשראי צרכניים";
R(L[3].story[2],"he","בפרטים של המחליף <b>מיד</b>","בפרטים של המחליף <b>בהקדם</b>");
// attacker A
{const q=ck(2,2);set(q,1,"No; firms with under 50 employees are exempt","לא; חברות עם פחות מ-50 עובדים פטורות");set(q,2,"Only if it holds customer cash","רק אם היא מחזיקה מזומן של לקוחות");set(q,3,"No; its clearing firm's program covers it","לא; התוכנית של חברת הסליקה מכסה אותה")}
{const q=ck(7,0);set(q,1,"File a CTR, since it was paid in cash","להגיש CTR, כי שולם במזומן");set(q,2,"File a SAR within 30 days of the sale","להגיש SAR תוך 30 יום מהמכירה");set(q,3,"Report the purchase to OFAC","לדווח על הקנייה ל-OFAC")}
{const q=ck(7,1);q.o=[["Funds wired out at once, no business reason","כסף מועבר החוצה מיד, בלי סיבה עסקית"],["A retiree buying Treasury bonds for steady income","פנסיונר שקונה אג״ח של האוצר בשביל הכנסה קבועה"],["A customer asking about fees","לקוח ששואל על העמלות"],["Monthly payroll deposits by check from one employer","הפקדות משכורת חודשיות בצ'ק ממעסיק אחד"]]}
{const q=ex(12,"A non-U.S.");set(q,1,"A U.S. phone number in the client's name","מספר טלפון אמריקאי על שם הלקוח");set(q,2,"A credit card number from a U.S. bank","מספר כרטיס אשראי מבנק אמריקאי")}
{const q=ex(25,"A customer buys an $8,000");set(q,1,"A CTR must be filed within 15 calendar days","צריך להגיש CTR תוך 15 יום קלנדריים");set(q,2,"Nothing, since it is under $10,000","כלום, כי זה מתחת ל-10,000");set(q,3,"An OFAC report must be filed on the buyer","צריך לדווח ל-OFAC על הקונה")}
{const q=ex(26,"Which customer activity");q.o=[["Penny stock deposited, sold fast, cash wired out","מניות זולות מופקדות, נמכרות, והכסף יוצא"],["Rebalancing a retirement portfolio once a year","איזון תיק פנסיה פעם בשנה"],["Asking for a copy of the firm's privacy policy","בקשה לעותק של מדיניות הפרטיות של החברה"],["Adding the same fixed sum to a 529 plan each month","הפקדה של סכום קבוע לתוכנית 529 כל חודש"]]}
// attacker B
{const q=ck(0,2);set(q,1,"It involves large cash sums","מדובר בסכומי מזומן גדולים");set(q,3,"It happens outside the U.S.","הוא קורה מחוץ לארה״ב")}
set(ex(15,"Under the beneficial"),3,"The person who signs the forms","מי שחותם על הטפסים");
set(ex(22,"A customer deposits a $15,000"),0,"No; only currency counts","לא; רק מזומן נספר");
{const q=ex(24,"A customer asks a rep");set(q,1,"Possible integration","שילוב אפשרי");set(q,2,"A routine tax-planning question","שאלה רגילה על תכנון מס")}
{const q=ex(8,"Which is a required part");set(q,1,"Quarterly independent testing","בדיקה בלתי תלויה כל רבעון");set(q,2,"FINRA approval","אישור של FINRA");set(q,3,"A written program for each branch","תוכנית כתובה נפרדת לכל סניף")}
set(ex(18,"A firm learns"),1,"Gather facts for 30 days first","לאסוף עובדות 30 יום קודם");
set(ex(3,"A customer moves funds"),3,"Structuring","פיצול");
set(ex(10,"A firm's AML compliance"),0,"Give FINRA the new contact promptly","למסור ל-FINRA את פרטי המחליף בהקדם");
{const q=ex(21,"A broker-dealer must report");q.en="A broker-dealer must report currency transactions over $10,000. Which counts as currency?";q.he="ברוקר-דילר חייב לדווח על עסקאות מזומן מעל 10,000 דולר. מה נחשב מזומן?"}
set(ex(7,"A municipal"),0,"It is treated as meeting G-41 too","הוא נחשב כעומד גם ב-G-41");
// sorter
const S=W.sorter.items,si=(t)=>{const i=S.findIndex(x=>x[0].startsWith(t));if(i<0)throw "s "+t;return i};
S[si("Deposits of $9,800")]=["Cash deposits of $9,800 in bills on three days in a row.","הפקדות מזומן של 9,800 בשטרות בשלושה ימים רצופים.",0];
S[si("A long-time client")]=["A long-time client withdraws $12,000 for a wedding, paid out in currency.","לקוח ותיק מושך 12,000 לחתונה, ומקבל אותם במזומן.",1];
S[si("A new client's name")]=["A new client confirmed on the SDN list tries to transfer in shares.","לקוח חדש שאושר שהוא ברשימת ה-SDN מנסה להעביר מניות לחשבון.",2];
W.sorter.table=W.sorter.table.replace("cash buys money order or cashier's check","cash buys money order, cashier's/bank check or traveler's check");
if(!W.sorter.table.includes("traveler"))throw "table";
const r0=W.sorter.rule;W.sorter.rule=r0.replace("קנייה במזומן של מכשיר תשלום מתחת לזה? רישום.","קנייה במזומן של מכשיר תשלום, מ-3,000 עד 10,000 כולל? רישום.");if(r0===W.sorter.rule)throw "rule";
// pairs
const pr=(a)=>{const p=W.pairs.find(x=>x.a===a);if(!p)throw "pair "+a;return p},pi=(p,t,v)=>{const i=p.items.findIndex(x=>x[0].startsWith(t));if(i<0)throw "pi "+t;p.items[i]=v};
{const p=pr("Bank Secrecy Act (BSA)");pi(p,"Passed in 1970",["The older of the two laws.","הישן מבין שני החוקים.","a"]);pi(p,"Made terrorist",["Made terrorist financing a federal crime.","הפך מימון טרור לפשע פדרלי.","b"])}
pi(pr("Money laundering"),"The hidden part",["Starts with a crime that made the money.","מתחיל בפשע שבו נוצר הכסף.","a"]);
pi(pr("Section 314(a)"),"Reply only",["No match means no reply is sent.","אין התאמה, אין תשובה.","a"]);
pi(pr("Documentary verification"),"The data is matched",["The data is matched to a credit bureau file.","הנתונים מושווים לתיק בלשכת אשראי צרכני.","b"]);
pi(pr("Placement"),"Bills are turned",["Drug cash is deposited in small amounts at many banks.","מזומן מסמים מופקד בסכומים קטנים בהרבה בנקים.","a"]);
// examWords
{const w=W.examWords.find(x=>x[0]==="MSRB Rule G-41");w[1]="כלל ה-AML לדילרים באג״ח מוניציפליות"}
fs.writeFileSync(P+"ch17.js","/* Chapter 17 (v3, JSON). Claim IDs refer to LEDGER17.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");
fs.writeFileSync(P+"ch17_words.js","module.exports="+JSON.stringify(W,null,1)+";\n");console.log("ok");
