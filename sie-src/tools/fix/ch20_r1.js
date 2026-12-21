const fs=require("fs"),P="/home/claude/sie/ch20/";const C=require(P+"ch20.js"),W=require(P+"ch20_words.js");
const R=(o,k,a,b)=>{if(o[k].split(a).length!==2)throw "miss: "+a;o[k]=o[k].replace(a,b)};
const L=C.lessons,E=C.exam,st=(i,j)=>L[i].story[j],ck=(i,j)=>L[i].checks[j];
const rep=(q,was,en,he)=>{const i=q.o.findIndex(o=>o[0]===was);if(i<0)throw "opt "+was;q.o[i]=[en,he]};
/* facts 1 */
{const q=E[22];q.en="A market maker's quote is 400 shares at $12.10. An order arrives to buy 400 at $12.10, and it refuses to sell any shares at that price without first updating its quote. What has it done?";q.he="הציטוט של עושה שוק: 400 מניות ב-12.10. מגיעה פקודה לקנות 400 ב-12.10, והוא מסרב למכור אפילו מניה אחת במחיר הזה, בלי לעדכן קודם את הציטוט. מה הוא עשה?";rep(q,"Lawfully filled part of the order","Lawfully declined the order","סירב כחוק לפקודה");q.why="ציטוט מחייב מחייב לבצע לפחות יחידת מסחר רגילה (100 מניות). סירוב מוחלט בלי לעדכן את הציטוט הוא backing away."}
/* facts 2 */
R(st(5,1),"he","עכשיו הוא חייב למלא מיד את פקודת הלקוח ב-10.00 או טוב יותר.","עכשיו הוא חייב למלא מיד לפחות 500 מניות מפקודת הלקוח (הכמות שקנה לעצמו), ב-10.00 או טוב יותר.");
R(st(5,1),"he","במחיר מוגבל 10.00","בפקודה מוגבלת (<span class=en>limit order</span>) של 10.00, כלומר רק ב-10.00 או פחות");
/* facts 3 + learner 2 (l5 card 2 rewrite) */
st(4,1).he="ויש עוד שני תכסיסים סביב אופציות:<br>• <b>capping</b> (הצבת תקרה): מישהו מכר אופציות call (זכות לקנות מניה במחיר קבוע, \"מחיר המימוש\") במחיר מימוש 40, שפוקעות (נגמרות) היום. המניה ב-39.90. אם תעלה מעל 40, הוא יפסיד. אז הוא מוכר מניות בכוח כדי שתישאר מתחת ל-40, והאופציות יפקעו בלי ערך.<br>• <b>pegging</b> (קיבוע): קונים כדי שהמניה לא תרד מתחת לרמה מסוימת.<br>אבל: <b>ייצוב</b> (<span class=en>stabilizing</span>) הוא pegging מותר: בהנפקה, לפי <b>Regulation M</b> (כללי ה-SEC למסחר בזמן הנפקה), ורק כדי למנוע או להאט ירידה. מי מייצב? ה<b>סינדיקט</b> (קבוצת החתמים שמוכרת את ההנפקה). והמחיר המקסימלי: ה<b>נמוך</b> מבין מחיר ההנפקה לבין הצעת הייצוב בשוק העיקרי.<br>דוגמה: מחיר הנפקה 20.00, הצעת ייצוב בשוק העיקרי 19.80. המקסימום: 19.80. ובכל מקרה, אף פעם לא מעל 20.00.";
{const q=ck(4,2);q.en="An offering is priced at $25.00. The principal market's stabilizing bid is $24.80. What is the highest allowed stabilizing bid?";q.he="הנפקה במחיר 25.00 דולר. הצעת הייצוב בשוק העיקרי היא 24.80. מה הצעת הייצוב הגבוהה ביותר שמותרת?";q.o=[["$24.80","$24.80"],["$25.00","$25.00"],["$25.20","$25.20"],["$24.60","$24.60"]];q.why="הנמוך מבין מחיר ההנפקה (25.00) לבין הצעת הייצוב (24.80): 24.80. וייצוב אף פעם לא מעל מחיר ההנפקה."}
/* facts 4,5 */
{const s=st(3,0);s.he=s.he.replace("(<span class=en>wash sale</span>, עסקה מדומה)","(עסקה מדומה; לא לבלבל עם כלל ה-wash sale של מס הכנסה)").replace(/• <b>matched orders<\/b> \(פקודות מתואמות\): [^<]*<br>/,"• <b>matched orders</b> (פקודות מתואמות): פקודות קנייה ומכירה שתואמו מראש, באותה כמות, באותו זמן ובאותו מחיר. בדרך כלל בין שני צדדים, אבל החוק חל גם על אותו אדם.<br>");if(!s.he.includes("החוק חל גם על אותו אדם")||!s.he.includes("כלל ה-wash sale"))throw "l4c1"}
{const p=W.pairs.find(x=>x.a==="Wash trade");p.he="בלי שינוי בבעלות, או פקודות שתואמו מראש?";p.why="wash trade: אותו בעלים בשני הצדדים, בלי שינוי בבעלות. פקודות מתואמות: פקודות שתואמו מראש בכמות, בזמן ובמחיר, בדרך כלל בין שני צדדים.";const i=p.items.findIndex(x=>x[0].startsWith("One person sits"));if(i<0)throw "pw";p.items[i]=["The same beneficial owner is on both sides.","אותו בעלים (beneficial owner) נמצא בשני הצדדים.","a"]}
E[9].why="תיאום מראש של קנייה ומכירה באותה כמות, זמן ומחיר: פקודות מתואמות. wash trade: אותו בעלים בשני הצדדים, בלי שינוי בבעלות.";
/* facts 6..11 */
W.words["FINRA Rule 6140(e)"].def="Bars members from spreading information about an NMS stock that they know or should believe is false or misleading, or that would improperly influence its price.";
W.words["FINRA Rule 6140(e)"].hint="חל על מניות NMS; כלל 2020 וכלל 10b-5 חלים על כל נייר.";
R(st(1,0),"he","כלל <b>6140(e)</b> של FINRA, וכללי 2020 ו-10b-5,","כלל <b>6140(e)</b> של FINRA (במניות NMS, כלומר מניות שנסחרות בבורסות), וכללי 2020 ו-10b-5 (בכל נייר),");
{const p=W.pairs.find(x=>x.a==="Capping");const i=p.items.findIndex(x=>x[0].startsWith("A syndicate bid at or below"));if(i<0)throw "pc";p.items[i]=["A syndicate bid, no higher than the offering price, to slow a drop.","הצעה של הסינדיקט, לא מעל מחיר ההנפקה, כדי להאט ירידה.","b"]}
{const q=E[25];q.en="A customer buys stock in a cash account on Tuesday, sells it Wednesday, and uses the sale proceeds to pay for the purchase. What has happened?";q.he="לקוח קונה מניה בחשבון מזומן ביום שלישי, מוכר ביום רביעי, ומשתמש בתמורה כדי לשלם על הקנייה. מה קרה?"}
E[28].why="אין הקפאה אם התשלום המלא התקבל בתוך תקופת התשלום (והתמורה מהמכירה לא נמשכה קודם).";
const SI=W.sorter.items,sset=(t,v)=>{const i=SI.findIndex(x=>x[0].startsWith(t));if(i<0)throw "s "+t;SI[i]=v};
sset("One investor buys in his IRA",["One investor buys in one of his accounts and sells from another to make volume look busy.","משקיע אחד קונה בחשבון אחד שלו ומוכר מחשבון אחר, כדי שהמחזור ייראה ער.",1]);
sset("Knowing a big sell order is coming",["Knowing a customer's 25,000-share sell order is about to be entered, a trader sells short first.","סוחר יודע שפקודת מכירה של לקוח ב-25,000 מניות עומדת להיכנס, ומוכר בחסר קודם.",3]);
sset("A fund buys and sells to itself",["A fund's buy at Broker X is filled by the same fund's sell at Broker Y.","קנייה של קרן אצל ברוקר X מתמלאת ממכירה של אותה קרן אצל ברוקר Y.",1]);
sset("A desk buys ahead of an institution",["Hearing an insurer will sell 60,000 shares this afternoon, a desk shorts the stock this morning.","דסק שומע שחברת ביטוח תמכור 60,000 מניות אחר הצהריים, ומוכר בחסר בבוקר.",3]);
/* learner 1: weekend */
R(st(8,0),"he","מועד תשלום אחרון: יום חמישי.","מועד תשלום אחרון: יום חמישי.<br>ואם קונים ביום רביעי? סליקה ביום חמישי, ועוד שני ימי עסקים: שישי, ואחרי שבת וראשון, יום שני. בארה\"ב שישי הוא יום עסקים.");
R(st(8,0),"he","ב<b>חשבון מזומן</b>.","ב<b>חשבון מזומן</b> (חשבון בלי אשראי: משלמים מהכסף שלך).");
R(st(8,0),"he","הסליקה ב-T+1.","הסליקה ב-T+1 (T הוא יום העסקה; ביום העסקים הבא המניות והכסף עוברים).");
/* learner 2 other jargon */
R(st(0,1),"he","בחוק הבורסות,","בחוק הבורסות (<span class=en>Securities Exchange Act of 1934</span>),");
R(st(0,1),"he","גם פזיזות יכולה להספיק.","גם פזיזות (<span class=en>recklessness</span>) יכולה להספיק.");
R(st(4,0),"he","מקריאת מרג'ין.","מקריאת מרג'ין (דרישה מהברוקר להוסיף כסף לחשבון שקנה באשראי).");
R(st(7,1),"he","<br>(ברמת ה-SEC: כלל 602 של Reg NMS מחייב לבצע עד הגודל שפורסם.)","");
/* learner 3 examples first */
R(st(1,1),"he","ומה עם תשלום על פרסום?","בלוגר מקבל 5,000 דולר מחברת XYZ כדי לכתוב עליה. מותר רק אם הוא כותב: \"קיבלתי 5,000 דולר מ-XYZ\".<br>ומה עם תשלום על פרסום?");
R(st(2,1),"he","היום: קבוצות צ'אט","דוגמה: עורך עלון מחזיק 50,000 מניות, ממליץ \"קנו!\", ומוכר את שלו כשהמחיר עולה: סקאלפינג.<br>היום: קבוצות צ'אט");
{const a=st(6,0),b=st(6,1);const ex="דוגמה: נציג מבצע 60 עסקאות בשנה בחשבון של פנסיונרית שמטרתה הכנסה. כל עסקה מייצרת עמלה, והחשבון לא מתקדם. זה מסחר יתר.<br>";R(b,"he",ex,"");a.he="דוגמה: נציג מבצע 60 עסקאות בשנה בחשבון של פנסיונרית שמטרתה הכנסה. כל עסקה מייצרת עמלה, והחשבון לא מתקדם.<br>"+a.he;R(a,"he","לפי FINRA ו-Reg BI (חובת הכמות)","לפי FINRA ו-Reg BI (חובת ההתאמה הכמותית)")}
/* learner 4, 8: equations */
R(st(2,0),"he","דוגמה: מקדם קונה 1,000,000 מניות ב-0.10 = 100,000 דולר. אחרי פוסטים כוזבים הוא מוכר בממוצע ב-0.50 = 500,000 דולר. רווח: 400,000.","דוגמה: מקדם קונה 1,000,000 מניות ב-0.10:<br>1,000,000 × 0.10 = 100,000 דולר.<br>אחרי פוסטים כוזבים הוא מוכר בממוצע ב-0.50:<br>1,000,000 × 0.50 = 500,000 דולר.<br>רווח: 500,000 − 100,000 = 400,000.");
R(st(4,0),"he","שלב 1: לפני: 200,000 × 20.00 = 4,000,000.<br>שלב 2: אחרי: 200,000 × 20.40 = 4,080,000.","שלב 1: לפני:<br>200,000 × 20.00 = 4,000,000.<br>שלב 2: אחרי:<br>200,000 × 20.40 = 4,080,000.");
R(st(5,0),"he","שלב 1: 2,000 × (20.30 − 20.00) = 2,000 × 0.30 = 600 דולר.","שלב 1: 20.30 − 20.00 = 0.30 למניה.<br>שלב 2: 2,000 × 0.30 = 600 דולר.");
/* learner 5: bid/ask gloss */
R(st(3,1),"he","ביקוש 9.95, היצע 10.00.","הצעת קנייה (bid) 9.95, הצעת מכירה (ask) 10.00.");
/* learner 6: terminology מניפולציה */
const walk=o=>{if(typeof o==="string")return o.replace(/הנדסת שוק/g,"מניפולציה בשוק").replace(/הנדסת מחיר/g,"מניפולציה במחיר").replace(/ההנדסה/g,"המניפולציה").replace(/הנדסה/g,"מניפולציה");if(Array.isArray(o))return o.map(walk);if(o&&typeof o==="object"){for(const k in o)o[k]=walk(o[k]);return o}return o};
walk(C);walk(W);C.heTitle="פרק 20: מניפולציה בשוק (Market Manipulation)";
R(st(3,0),"he","<b>צביעת הלוח</b>","<b>צביעת הלוח</b> (לוח העסקאות)");
/* learner 7 */
W.words["FINRA Rule 2020"].pr="טְוֶונְטִי טְוֶונְטִי";W.words["FINRA Rule 2020"].def="Bars member firms and their associated persons from using a deceptive or fraudulent device.";
W.words["FINRA Rule 6140(e)"].pr="סִיקְסְטִי וָואן פוֹרְטִי אִי";
/* learner 12: drop history note */
R(st(8,1),"he","<br>שימו לב: פעם \"freeriding\" היה גם שם להפרה בהנפקות (\"freeriding and withholding\"). היום זה בכלל 5130, בפרק אחר.","");
fs.writeFileSync(P+"ch20.js","/* Chapter 20 (v3, JSON). Claim IDs refer to LEDGER20.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");
fs.writeFileSync(P+"ch20_words.js","module.exports="+JSON.stringify(W,null,1)+";\n");console.log("ok");
