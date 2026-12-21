const fs=require("fs"),P="/home/claude/sie/ch20/";const C=require(P+"ch20.js"),W=require(P+"ch20_words.js");
const R=(o,k,a,b)=>{if(o[k].split(a).length!==2)throw "miss: "+a;o[k]=o[k].replace(a,b)};
const L=C.lessons,E=C.exam,st=(i,j)=>L[i].story[j],ck=(i,j)=>L[i].checks[j];
const rep=(q,was,en,he)=>{const i=q.o.findIndex(o=>o[0]===was);if(i<0)throw "opt "+was;q.o[i]=[en,he]};
L[1].terms.find(t=>t[0].includes("6140"))[2]="אוסר להפיץ על מניית NMS מידע שידוע (או שיש יסוד להאמין) שהוא כוזב או מטעה, או שישפיע שלא כדין על מחירה.";
W.words["Matched orders"].def="Prearranged buy and sell orders of substantially the same size, time and price.";
R(st(3,0),"he","באותה כמות, באותו זמן ובאותו מחיר","בערך באותה כמות, באותו זמן ובאותו מחיר");
{const t=L[3].terms.find(x=>x[0]==="Matched orders");t[2]=t[2].replace("אותה כמות","בערך אותה כמות")}
{const w=W.examWords.find(x=>x[0]==="matched orders");w[2]="תיאום מראש."}
R(st(0,0),"he","• <b>סדרת עסקאות</b> שנועדה להזיז את המחיר.","• <b>סדרת עסקאות</b> שנועדה ליצור מראה של מסחר ער.");
rep(E[13],"Pegging an offering","Pegging an offering","קיבוע מחיר של הנפקה");
rep(E[14],"Pegging","Pegging","קיבוע (pegging)");
R(st(7,1),"he","(למשל \"subject\", לפי בקשה)","(למשל \"subject\", כלומר בכפוף לאישור)");
ck(1,1).o[1][1]="אם לברוקר אין מניות של החברה";
rep(E[19],"It is legal for institutional firms","It applies only to bond trades","הוא חל רק על אג\"ח");
E[19].o[0]=["It bypasses an order already held","הוא עוקף פקודה שהברוקר מחזיק"];
{const p=W.pairs.find(x=>x.a==="Capping");const i=p.items.findIndex(x=>x[0].startsWith("Done to hurt"));if(i<0)throw "p9";p.items[i]=["Done so written calls expire worthless.","נעשה כדי שה-call שנכתבו יפקעו בלי ערך.","a"]}
E[22].why+=" (ולפי כלל 602 של ה-SEC, במניות NMS, עד הגודל המצוטט.)";
R(st(5,1),"he","לפחות 500 מניות מפקודת הלקוח (הכמות שקנה לעצמו)","את 500 המניות מפקודת הלקוח (הכמות שקנה לעצמו)");
R(st(4,1),"he","הוא יפסיד","האופציות ימומשו נגדו");
ck(0,2).o=[["Intent to deceive or defraud","כוונה להטעות או להונות"],["Simple negligence","רשלנות פשוטה"],["Intent to make a profit","כוונה להרוויח"],["No mental state; a price move is enough","אין צורך; מספיקה תזוזת מחיר"]];
E[27].o=[["$6,000 in the account on trade date","6,000 דולר בחשבון ביום העסקה"],["$6,000 paid by T+3, as usual","6,000 דולר עד T+3, כרגיל"],["$600 in the account on trade date","600 דולר בחשבון ביום העסקה"],["$3,000 on trade date, the rest by T+3","3,000 דולר ביום העסקה, והשאר עד T+3"]];
ck(5,0).o[0]=["Yes; options trades count too","כן; גם עסקאות באופציות נחשבות"];
E[2].o[0]=["Their prices are easy to move","קל יחסית להזיז את המחירים שלהן"];
E[5].o[0]=["The payment received and its amount","את התשלום שקיבל ואת הסכום"];
E[6].o[0]=["Promoters sell near the peak","המקדמים מוכרים את שלהם בשיא"];
E[8].o[0][0]="Not disclosing that he was paid";
E[20].o[0]=["It favors the rep's commissions","הוא מעדיף את העמלות של הנציג"];
E[29].o[0]=["Promptly cancel or liquidate it","לבטל או לחסל אותה בהקדם"];
E[30].o[0][1]="לא התכוונו לבצע אותה בכלל";
E[4].o[1][1]="לא; נחשבות רק שמועות שמעלות את המחיר של מניה";
E[24].o[0]=["No; it was not offered as firm","לא; הוא סומן מראש כלא מחייב"];rep(E[24],"Yes; all quotes must be honored","Yes; all quotes must be honored","כן; כל ציטוט שפורסם חייב להתכבד");
rep(ck(8,0),"Buying a stock with borrowed money","Buying a stock with money the firm lent you","קנייה של מניה בכסף שהברוקר הלווה לך");
ck(7,1).o[0]=["The quote was updated first","הציטוט עודכן קודם"];
R(st(8,0),"he","(T הוא יום העסקה;","(יום העסקה נקרא T;");
fs.writeFileSync(P+"ch20.js","/* Chapter 20 (v4, JSON). Claim IDs refer to LEDGER20.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");
fs.writeFileSync(P+"ch20_words.js","module.exports="+JSON.stringify(W,null,1)+";\n");console.log("ok");
