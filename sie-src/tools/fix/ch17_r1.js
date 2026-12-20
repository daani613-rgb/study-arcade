const fs=require("fs"),P="/home/claude/sie/ch17/";const C=require(P+"ch17.js"),W=require(P+"ch17_words.js");
const R=(o,k,a,b)=>{if(o[k].split(a).length!==2)throw "miss: "+a;o[k]=o[k].replace(a,b)};
const L=C.lessons,st=(i,j)=>L[i].story[j];
// 2: money order wording, everywhere
const fixMO=s=>s.replace(/להוראות תשלום/g,"להמחאות כסף").replace(/הוראות תשלום/g,"המחאות כסף").replace(/הוראת תשלום/g,"המחאת כסף");
const walk=o=>{if(typeof o==="string")return fixMO(o);if(Array.isArray(o))return o.map(walk);if(o&&typeof o==="object"){for(const k in o)o[k]=walk(o[k]);return o}return o};
walk(C);walk(W);
R(st(1,0),"he","או קונה המחאות כסף (<span class=en>money orders</span>).","או קונה <b>המחאות כסף</b> (<span class=en>money orders</span>): צ'ק ששולם מראש במזומן, שקונים בדואר או בחנות.");
R(st(7,0),"he","צ'קים בנקאיים","צ'קים בנקאיים (<span class=en>cashier's checks</span>: צ'ק שהבנק עצמו מוציא ומבטיח)");
R(st(7,0),"he","רושמים מי קנה, מתי וכמה.","רושמים מי קנה, מתי וכמה. כמה קניות באותו יום מחברים יחד.");
// 3
R(st(1,2),"he","מהונאת ניירות ערך.","מהונאת ניירות ערך.<br>דוגמה לשכבות בברוקר: <b>העברות פנימיות</b> (<span class=en>journal entries</span>) בין חשבונות לא קשורים, בלי סיבה עסקית.");
// 4: other cards
R(st(3,0),"he","מה חייב להיות בתוכנית AML לפי כלל 3310?","דוגמה: ברוקר קטן, 3 עובדים. גם הוא צריך תוכנית בכתב, כי בלי תוכנית אף אחד לא יודע מה לעשות כשמשהו נראה חשוד.<br>מה חייב להיות בתוכנית AML לפי כלל 3310?");
R(st(2,0),"he","אליה שולחים את הדיווחים.","אליה שולחים את הדיווחים.<br>דוגמה: לקוח מפקיד 12,000 דולר במזומן, והברוקר מדווח ל-FinCEN. למה? כי עקבות נייר מקשים על עבריינים להסתיר כסף.");
R(st(5,2),"he","לא על ה-SAR, ולא על כך שהוא קיים.","לא על ה-SAR, ולא על כך שהוא קיים. למה? לקוח שיודע שדיווחו עליו יעביר את הכסף מיד וייעלם.");
// 5
R(st(7,1),"he","<b>נורות אדומות</b> (<span class=en>red flags</span>), כלומר סימנים שצריך לבדוק:","דוגמה: לקוח עם משכורת של 4,000 בחודש מקבל 50,000 ומעביר אותם מיד לחו״ל. זו נורה אדומה.<br><b>נורות אדומות</b> (<span class=en>red flags</span>), כלומר סימנים שצריך לבדוק:");
// 6
R(st(0,0),"he","במילים של FinCEN:","במילים של FinCEN (הגוף האמריקאי שמקבל את הדיווחים):");
R(st(1,1),"he","כדי שהבנק לא ידווח.","כדי שהבנק לא ידווח (בנק מדווח על מזומן של יותר מ-10,000 ביום; נלמד בשיעור 7).");
R(st(5,0),"he","; בעבר SAR-SF","");
R(st(2,2),"he","<b>כלל G-41</b> של MSRB:","<b>כלל G-41</b> של MSRB (הגוף שקובע כללים לאג״ח מוניציפליות):");
R(st(4,0),"he","מספר מס (TIN)","מספר מס (<span class=en>TIN, Taxpayer Identification Number</span>)");
// 7
R(st(1,1),"he","שימו לב: בתוכנית הבחינה כתוב \"structuring, layering, placement\" כדוגמאות לשלבים. אם הם מופיעים יחד בשאלה, זה הרקע.","שימו לב: במבחן structuring יכול להופיע ליד placement ו-layering. זכרו: הוא חלק משלב ההשמה.");
// 8
R(st(4,1),"he","שלב 1: פרטי הזיהוי:","• פרטי הזיהוי:");R(st(4,1),"he","שלב 2: רשומות האימות:","• רשומות האימות:");
// 9
R(st(5,1),"he","הדוח עד 5 במאי. בלי חשוד ידוע: עד 4 ביוני.","כשהחשוד ידוע: עד 5 במאי. בלי חשוד ידוע: עד 4 ביוני.");
{const t=L[8].terms.find(x=>x[0]==="OFAC");t[2]="יחידה במשרד האוצר שאוכפת סנקציות ומפרסמת את רשימת ה-SDN."}
{const q=C.exam.find(x=>x.en==="OFAC is part of which agency?");q.why="OFAC היא יחידה במשרד האוצר שאוכפת סנקציות."}
// 4: split l9
const l9=L[8];
const c1={he:"לקוח חדש פותח חשבון. הברוקר בודק את השם ברשימה של OFAC ומוצא התאמה. מה עושים?<br><b>OFAC</b> היא יחידה ב<b>משרד האוצר</b> שאוכפת סנקציות.<br>השם המלא: <span class=en>Office of Foreign Assets Control</span>.<br>היא מפרסמת את <b>רשימת ה-SDN</b>: אנשים, חברות ומדינות שאסור לעשות איתם עסקים.<br>השם המלא: <span class=en>Specially Designated Nationals</span>.",c:["A84","A86"]};
const c2={he:"אז מה עושים כשיש התאמה?<br>• בודקים כל לקוח מול הרשימה, בפתיחת החשבון ובאופן שוטף.<br>• <b>מקפיאים</b> (<span class=en>block</span>) את הנכס, או <b>דוחים</b> את העסקה. הקפאה היא לא החרמה: הבעלות נשארת אצל הלקוח, אבל שום דבר לא זז.<br>• מדווחים ל-OFAC תוך <b>10 ימי עסקים</b>.<br>שימו לב: OFAC היא לא חלק מה-BSA, אבל עושים את זה יחד עם ה-AML.",c:["A85","A87","A88","A89","A90"]};
const old2=l9.story[1],old3=l9.story[2];
R(old2,"he","<b>מרצון</b>, לשתף מידע ביניהם, עם הגנה מתביעה.","<b>מרצון</b>, לשתף מידע ביניהם, עם הגנה מתביעה. כדי לקבל את ההגנה, המוסד שולח ל-FinCEN הודעה פעם בשנה.");
R(old2,"he","שיתוף מידע לפי סעיף 314:","דוגמה: המשטרה מחפשת אדם בשם \"ג'ון X\" שחשוד בהלבנת הון. איך מוצאים אם יש לו חשבונות?<br>שיתוף מידע לפי סעיף 314:");
R(old3,"he","לחשבונות של מוסדות פיננסיים זרים","ל<b>חשבונות קורספונדנט</b> (<span class=en>correspondent accounts</span>), כלומר חשבון שבנק זר מחזיק אצל מוסד אמריקאי כדי לבצע דרכו עסקאות,");
old2.c=[...old2.c,"A99"];
const T9=l9.terms,pick=n=>T9.filter(t=>n.includes(t[0]));
const l10={id:"l10",en:"Information sharing and foreign banks",he:"שיתוף מידע ובנקים זרים",story:[old2,old3],terms:pick(["Section 314(a)","Section 314(b)","Shell bank"]),
 checks:[l9.checks[2],
 {en:"A broker-dealer finds a match on a 314(a) request. How long does it generally have to report it?",he:"ברוקר-דילר מוצא התאמה בבקשת 314(a). כמה זמן יש לו בדרך כלל לדווח?",o:[["Two weeks","שבועיים"],["30 days","30 יום"],["Ten business days","עשרה ימי עסקים"],["Next business day","יום העסקים הבא"]],a:0,why:"ב-314(a) עונים תוך שבועיים (14 יום) מהפרסום, ורק אם יש התאמה.",c:["A95"]},
 {en:"Section 312 calls for due diligence on which accounts?",he:"סעיף 312 מחייב בדיקת נאותות לאיזה חשבונות?",o:[["Foreign correspondent and private banking","קורספונדנט זר ובנקאות פרטית"],["All accounts of U.S. citizens","כל החשבונות של אזרחי ארה״ב"],["Retirement and education accounts","חשבונות פרישה וחיסכון ללימודים"],["Margin and options accounts","חשבונות מרג'ין ואופציות"]],a:0,why:"סעיף 312: בדיקת נאותות, ולפעמים מוגברת, לחשבונות קורספונדנט של מוסדות זרים ולבנקאות פרטית של זרים.",c:["A101"]}]};
l9.story=[c1,c2];l9.en="OFAC and the SDN list";l9.he="OFAC ורשימת ה-SDN";l9.terms=pick(["OFAC","SDN List","Blocking"]);
l9.checks=[l9.checks[0],l9.checks[1],
 {en:"Which is TRUE of OFAC screening at a broker-dealer?",he:"מה נכון לגבי בדיקת OFAC אצל ברוקר-דילר?",o:[["It is not part of the BSA but is done with AML","היא לא חלק מה-BSA, אבל נעשית יחד עם ה-AML"],["It is done once, when the account opens","היא נעשית פעם אחת, בפתיחת החשבון"],["It is needed only for wires above $3,000","היא נדרשת רק בהעברות מעל 3,000"],["It is filed with FinCEN, like a CTR","מגישים אותה ל-FinCEN, כמו CTR"]],a:0,why:"OFAC היא לא חלק מה-BSA, אבל בודקים יחד עם ה-AML, בפתיחת חשבון ובאופן שוטף.",c:["A85","A90"]}];
L.push(l10);
// 13 sorter item
{const i=W.sorter.items.findIndex(x=>x[0]==="Exactly $10,000 in bills buys a bank check.");if(i<0)throw "s13";W.sorter.items[i]=["Exactly $10,000 in bills buys a cashier's check.","בדיוק 10,000 בשטרות קונים צ'ק בנקאי.",3]}
fs.writeFileSync(P+"ch17.js","/* Chapter 17 (v2, JSON). Claim IDs refer to LEDGER17.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");
fs.writeFileSync(P+"ch17_words.js","module.exports="+JSON.stringify(W,null,1)+";\n");console.log("ok",L.length);
