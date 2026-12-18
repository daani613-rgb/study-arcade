const fs=require("fs");const P="/home/claude/sie/ch15/ch15.js";
delete require.cache[P];const D=require(P);
const ex=n=>D.exam[n-1],L=id=>D.lessons.find(x=>x.id===id);
function rep(o,k,a,b){if(!o[k].includes(a))throw new Error("missing "+a.slice(0,50));o[k]=o[k].replace(a,b)}
ex(17).o[0]=["A firm principal, in writing","מנהל מוסמך בחברה (principal), בכתב"];ex(17).o[1]=["A registered rep, acting alone","נציג רשום, לבד"];
ex(10).en=ex(10).en.replace("60 shares at $25","70 shares at $25");ex(10).he=ex(10).he.replace("60 מניות ב-25","70 מניות ב-25");
if(!ex(10).en.includes("70 shares"))throw"e10";
ex(10).o=[["$1,750","$1,750"],["$875","$875"],["$2,000","$2,000"],["$437.50","$437.50"]];ex(10).why="שלב 1: עלות: 70 × 25 = 1,750. שלב 2: מינימום 2,000, אבל לא יותר ממחיר הקנייה: 1,750.";
rep(L("l8").story[1],"he","מגורים, לסטודנט שלומד לפחות בחצי היקף (<span class=en>half-time</span>).","וגם מגורים (מגורים רק לסטודנט שלומד לפחות בחצי היקף, <span class=en>half-time</span>).");
ex(25).o[0]=["Yes, account choices are covered too","כן, גם המלצה על סוג חשבון מכוסה"];
rep(L("l4").story[2],"he","שלב 2: הון: 60,000 − 50,000 = 10,000.","שלב 2: הון: <span dir=ltr style=\"white-space:nowrap\">60,000 − 50,000 = 10,000</span>.");
rep(L("l4").story[2],"he","שלב 3: נדרש: 30% × 50,000 = 15,000.","שלב 3: נדרש: <span dir=ltr style=\"white-space:nowrap\">30% × 50,000 = 15,000</span>.");
rep(L("l5").story[0],"he","מנהל סניף, Registered Options Principal, או Limited Principal-General Securities Sales Supervisor.","מנהל סניף, <span class=en>Registered Options Principal</span>, או <span class=en>Limited Principal-General Securities Sales Supervisor</span>.");
rep(L("l5").story[0],"he","לכל המאוחר ביום האישור.","עד האישור או לפניו.");
const t=L("l5").terms.find(x=>x[0]==="Options disclosure document (ODD)");t[2]=t[2].replace("ניתן לכל המאוחר ביום אישור החשבון","ניתן עד אישור החשבון או לפניו");
rep(L("l2").checks[2],"he","לפני פתיחת חשבון מרג'ין","לפני פתיחת חשבון מרג'ין או בזמנה");
fs.writeFileSync(P,"/* Chapter 15: Account Types and Characteristics (v3, after round-2 review). Claim IDs refer to LEDGER15.md. */\nmodule.exports="+JSON.stringify(D,null,1)+";\n");
let w=fs.readFileSync("/home/claude/sie/ch15/ch15_words.js","utf8");
const a='["The broker lends nothing.","הברוקר לא מלווה כלום.",0]';if(w.split(a).length!==2)throw"w";w=w.replace(a,'["A $5,000 purchase needs $5,000 from the customer.","קנייה של 5,000 דורשת 5,000 מהלקוח.",0]');fs.writeFileSync("/home/claude/sie/ch15/ch15_words.js",w);
for(const p of ["/home/claude/sie/ch15/f15_generators.js","/home/claude/sie/engine_site.html"]){let s=fs.readFileSync(p,"utf8");const o="`זה פחות מ-2,000, אבל לא מפקידים יותר מהמחיר המלא: הקטן מבין 2,000 לבין ${usd(c)}, כלומר ${usd(ok)}.`";if(s.split(o).length!==2)throw"g "+p;s=s.replace(o,"`זה פחות מ-2,000, אבל לא מפקידים יותר מהעלות המלאה: מפקידים ${usd(ok)}.`");fs.writeFileSync(p,s)}
console.log("ok");
