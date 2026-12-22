// ch26 round 2 fixes. Exact unique string replacement; throws if a target is not found exactly once.
// Usage: node /tmp/a26/ch26r2.js            (edits /home/claude/sie/ch26)
//        CH26_DIR=/some/copy node /tmp/a26/ch26r2.js
const fs=require('fs'),path=require('path');
const DIR=process.env.CH26_DIR||'/home/claude/sie/ch26';
const out={};
function apply(file,edits){const p=path.join(DIR,file);let s=fs.readFileSync(p,'utf8');
 for(const [a,b] of edits){const n=s.split(a).length-1;if(n!==1)throw new Error(file+': target found '+n+' times: '+a.slice(0,100));s=s.replace(a,()=>b)}
 out[p]=s;console.log(file+': '+edits.length+' edits ready')}
apply('ch26.js',[
// C1 x10: round 1 dropped the comma, stem is no longer a sentence
['A firm never receives or holds customer funds or securities carries no customer accounts, and does no dealer business.',
 'A firm never receives or holds customer funds or securities, carries no customer accounts, and does no dealer business.'],
// P x10: stem is all negatives and the key was the lowest number; add a lower trap
['["$250,000","250,000 דולר"],["$50,000","50,000 דולר"],["$100,000","100,000 דולר"]]',
 '["No minimum applies","אין דרישת מינימום"],["$50,000","50,000 דולר"],["$100,000","100,000 דולר"]]'],
['דילר צריך לפחות 100,000."','דילר צריך לפחות 100,000. גם לחברה הכי קטנה יש מינימום."'],
// C2 x23: its stem gave "$1.20 spread", which is the key of x22
['{en:"A selling group member sells a share in a deal with a $1.20 spread split $0.25 / $0.30 / $0.65. How much does it keep?",he:"חבר בקבוצת המכירה מוכר מניה בעסקה עם פער של 1.20, שמתחלק ל-0.25, 0.30 ו-0.65. כמה הוא שומר?",o:[["$0.65","0.65 דולר"],["$0.95","0.95 דולר"],["$1.20","1.20 דולר"],["$0.30","0.30 דולר"]]',
 '{en:"A selling group member sells a share in a deal with a $1.10 spread split $0.15 / $0.30 / $0.65. How much does it keep?",he:"חבר בקבוצת המכירה מוכר מניה בעסקה עם פער של 1.10, שמתחלק ל-0.15, 0.30 ו-0.65. כמה הוא שומר?",o:[["$0.65","0.65 דולר"],["$0.95","0.95 דולר"],["$1.10","1.10 דולר"],["$0.30","0.30 דולר"]]'],
// C3 x25: "A market maker quotes ... bid and ... ask" answered x24 (key: "A dealer that regularly quotes a bid and an ask")
['{en:"A market maker quotes $25.00 bid and $25.10 ask. What is the spread?",he:"עושה שוק מצטט Bid 25.00 ו-Ask 25.10. מה הפער?"',
 '{en:"A stock is quoted $25.00 bid and $25.10 ask. What is the spread?",he:"מניה מצוטטת Bid 25.00 ו-Ask 25.10. מה הפער?"'],
// P l8 story: "המכסה שלו" could be read as the selling group member's allotment
['מכר מתוך המכסה שלו, החבר בסינדיקט שומר רק את דמי החיתום',
 'מכר מניות מתוך המכסה של החבר בסינדיקט, החבר בסינדיקט שומר עליהן רק את דמי החיתום'],
// P l11 story: "המניות של DTC" reads as DTC's own shares
['חברה שקיימת רק כדי שהמניות של DTC יירשמו על שמה','חברה שקיימת רק כדי שהמניות שמופקדות ב-DTC יירשמו על שמה'],
// P l11c2 why: "השם שלה" has no clear referent
['רשומות בשם Cede & Co., השם שלה."','רשומות בשם Cede & Co., החברה ש-DTC רושמת על שמה את המניות (nominee)."'],
// P l5c0: Hebrew "יועץ" in a wrong option of "who is not an יועץ השקעות"
['"יועץ שכל לקוח משלם לו על ייעוץ אישי אילו מניות לקנות"','"איש מקצוע שכל לקוח משלם לו על ייעוץ אישי אילו מניות לקנות"']
]);
apply('ch26_words.js',[
// P: loyalty is now חובת אמונים everywhere else
['hint:"זהירות ונאמנות."','hint:"זהירות ואמונים."']
]);
apply('f26_generators.js',[
// C4 f26spread mode 2: stem stated the issuer's per-share amount, so the key was shares x a stem number (88% for that strategy).
// Modes 0/1 now state the total spread; mode 2 states neither, so the student must sum the parts and subtract.
['. The issuer receives $${r(P-S).toFixed(2)} a share. The spread is split:','. The spread${mode<2?` of $${S.toFixed(2)} a share`:""} is split:'],
['דולר. המנפיק מקבל ${r(P-S).toFixed(2)} דולר למניה. הפער מתחלק כך:','דולר. הפער${mode<2?` של ${S.toFixed(2)} דולר למניה`:""} מתחלק כך:'],
['why:`שלב 1: המנפיק מקבל את המחיר לציבור פחות הפער: ${P.toFixed(2)} − ${S.toFixed(2)} = ${r(P-S).toFixed(2)}. שלב 2: ${nm(N)} × ${r(P-S).toFixed(2)} = ${usd(ok)}.`',
 'why:`שלב 1: הפער: ${m.toFixed(2)} + ${u.toFixed(2)} + ${c.toFixed(2)} = ${S.toFixed(2)}. שלב 2: המנפיק מקבל את המחיר לציבור פחות הפער: ${P.toFixed(2)} − ${S.toFixed(2)} = ${r(P-S).toFixed(2)}. שלב 3: ${nm(N)} × ${r(P-S).toFixed(2)} = ${usd(ok)}.`'],
// P f26mm modes 0/1: key sat in the middle two ranks ~74%. Put the last trade on the far side of the quote
// (seller: below the bid; buyer: above the ask) and let the forced trap be today's low or high at random.
// Every wrong option is still one of the same stem-computable values.
['const B=Rn([12.43,','const mode=Rn([0,0,1,1,2,2]),B=Rn([12.43,'],
['L=r(Rn([B-.03,B-.02,B+.01,B+.02,A+.01,A+.02,A+.03]))','L=r(mode===0?Rn([B-.02,B-.05,B-.08]):mode===1?Rn([A+.02,A+.05,A+.08]):Rn([B-.03,B-.02,B+.01,B+.02,A+.01,A+.02,A+.03]))'],
['Q=Rn([300,700,900,1300,1700,2300]),mode=Rn([0,0,1,1,2,2]);','Q=Rn([300,700,900,1300,1700,2300]);'],
['must:Math.random()<.5?nb(ok,[Q*Lo]):[]','must:Math.random()<.5?nb(ok,[Rn([Q*Lo,Q*Hi])]):[]'],
['must:Math.random()<.5?nb(ok,[Q*Hi]):[]','must:Math.random()<.5?nb(ok,[Rn([Q*Lo,Q*Hi])]):[]']
]);
for(const [p,s] of Object.entries(out))fs.writeFileSync(p,s);
console.log('written: '+Object.keys(out).length+' files');
