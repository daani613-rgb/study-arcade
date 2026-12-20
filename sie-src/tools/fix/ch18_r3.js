const fs=require("fs"),P="/home/claude/sie/ch18/";const C=require(P+"ch18.js");
const L=C.lessons,E=C.exam,ck=(i,j)=>L[i].checks[j];
const rep=(q,was,en,he)=>{const i=q.o.findIndex(o=>o[0]===was);if(i<0)throw was;q.o[i]=[en,he]};
rep(E[5],"In each customer's account file at the branch","Sent to FINRA within 30 days","נשלח ל-FINRA תוך 30 יום");
rep(E[5],"At the firm's compliance vendor","At the firm's main office only","רק במשרד הראשי של הברוקר");
{const q=E[17];if(!q.en.startsWith("A firm's second emergency"))throw "e17";q.en="A firm with 40 employees names a second emergency contact who is not a registered principal. Who must that person be?";q.he="ברוקר עם 40 עובדים ממנה איש קשר שני לחירום שאינו מפקח מורשה. מי הוא צריך להיות?";rep(q,"A compliance clerk at the main office","An outside attorney who knows the firm","עורך דין חיצוני שמכיר את הברוקר");q.why+=" עורך דין חיצוני מותר רק בברוקר עם אדם אחד."}
{const q=E[25];if(!q.en.startsWith("Which is a red flag"))throw "e25";q.o=[["Mail keeps bouncing, yet trades continue","דואר חוזר שוב ושוב, והמסחר בחשבון נמשך"],["A long-time customer who trades daily","לקוח ותיק שסוחר כל יום"],["A wire to the customer's usual bank account","העברה לחשבון הבנק הקבוע של הלקוח"],["A customer who asks for paper statements","לקוח שמבקש דוחות בנייר"]];q.why="דואר שחוזר בזמן שהחשבון ממשיך לפעול הוא נורה אדומה לגניבת זהות: אולי מישהו אחר מפעיל את החשבון.";q.c=["B74","B77"]}
{const q=E[31];rep(q,"SIPC replaces the need for any special reserve account","SIPC pays first; custody rules are the backstop","SIPC משלמת קודם; כללי המשמורת הם רשת הביטחון");rep(q,"Custody rules apply only to cash","Custody rules cover securities but not cash","כללי המשמורת חלים על ניירות ולא על מזומן")}
{const q=ck(4,1);rep(q,"Its employer's prior written consent to the account","The employer's prior written consent","הסכמה מראש ובכתב של המעסיק");rep(q,"A $25,000 minimum deposit","FINRA's approval of the new account","אישור של FINRA לחשבון החדש")}
rep(ck(5,1),"Over 6 months needs a reason like safety","Allowed, if the firm checks in monthly","מותר, אם הברוקר בודק כל חודש");
rep(E[30],"The customer's written authorization to lend","The customer's written authorization","הרשאה בכתב של הלקוח");
rep(E[19],"Pension plans","Institutional investors such as banks","משקיעים מוסדיים כמו בנקים");
{const q=ck(9,1);q.he=q.he.replace("חייב 50,000","חייב $50,000").replace("ב-100,000","ב-$100,000");if(!q.he.includes("$50,000"))throw "l10c1 "+q.he}
{const s=L[7].story[0];const a="(<span class=en>NPI</span>, nonpublic personal information)";if(!s.he.includes(a))throw "npi";s.he=s.he.replace(a,"(<span class=en>NPI</span>: <span class=en>nonpublic personal information</span>)")}
fs.writeFileSync(P+"ch18.js","/* Chapter 18 (v5, JSON). Claim IDs refer to LEDGER18.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");console.log("ok");
