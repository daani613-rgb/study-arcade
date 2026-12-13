/* Chapter 13: Trade Settlement (v1). Claim IDs refer to LEDGER13.md. */
const T=(en,he,ex,c)=>[en,he,ex,c];
const Q=(en,he,o,why,c)=>({en,he,o,a:0,why,c});
module.exports={
id:"sie-ch13",
section:"3.1.3",
title:"Chapter 13: Trade Settlement",
heTitle:"פרק 13: סליקת עסקאות",
lessons:[
/* ---------------- l1 ---------------- */
{id:"l1",en:"Trade date and settlement date",he:"תאריך העסקה ותאריך הסליקה",
story:[
{he:"ביום שני בבוקר קניתם 100 מניות. המחיר נקבע, העסקה בוצעה. אבל הכסף עוד לא עבר, והמניות עוד לא שלכם ברישום.<br>• <b>תאריך העסקה</b> (<span class=en>trade date, T</span>): היום שבו הפקודה בוצעה.<br>• <b>תאריך הסליקה</b> (<span class=en>settlement date</span>): היום שבו המניות עוברות לקונה, והכסף למוכר. רק אז העסקה גמורה.",c:["A8","A9","A10"]},
{he:"כמה זמן ביניהם? מאז 28 במאי 2024, הכלל הרגיל (<span class=en>regular way</span>) הוא <b>T+1</b>: יום עסקים אחד אחרי העסקה. זה כלל 15c6-1 של ה-SEC.<br>לפני כן זה היה T+2, ועוד קודם T+3. ספרים ישנים עדיין מלמדים את המספרים הישנים.",c:["A11","A12","A14","A15","A16","A88"]},
{he:"סופרים רק <b>ימי עסקים</b>: בלי סוף שבוע ובלי חגים.<br>דוגמה 1: עסקה ביום שישי 11 בדצמבר 2026.<br>שלב 1: שבת וראשון לא נספרים.<br>שלב 2: הסליקה ביום שני, 14 בדצמבר.<br>דוגמה 2: עסקה ביום חמישי 24 בדצמבר 2026. שישי הוא חג המולד, ואחריו סוף שבוע. הסליקה ביום שני, 28 בדצמבר.",c:["A60","A61","A78","A80"]},
{he:"מקרה מיוחד: ב-Columbus Day וב-Veterans Day הבורסה <b>פתוחה</b>, אבל הבנקים <b>סגורים</b>. לכן אלה לא ימי סליקה. (לספירת התשלום של Reg T, בשיעור 7, הם כן נספרים.)<br>דוגמה: עסקה ביום שישי 9 באוקטובר 2026. יום שני 12 באוקטובר הוא Columbus Day. הסליקה ביום שלישי, 13 באוקטובר.",c:["A63","A64","A81"]}
],
terms:[
T("Trade date (T)","תאריך העסקה","היום שבו הפקודה בוצעה.",["A8"]),
T("Settlement date","תאריך הסליקה","היום שבו המניות עוברות לקונה והכסף למוכר.",["A9"]),
T("Regular way","סליקה רגילה","ברירת המחדל: T+1, יום עסקים אחד אחרי העסקה.",["A11","A16"]),
T("T+1","T+1","יום עסקים אחד אחרי תאריך העסקה; הכלל מ-28 במאי 2024.",["A11","A12"]),
T("Business day","יום עסקים","יום מסחר רגיל, בלי סופי שבוע וחגים. לסליקה צריך גם בנקים פתוחים: ב-Columbus Day וב-Veterans Day אין סליקה, אבל לספירת התשלום של Reg T הם כן ימי עסקים.",["A61","A63","A64"])
],
checks:[
Q("A customer buys stock regular way on Thursday. No holidays fall that week. When does the trade settle?","לקוח קונה מניה בסליקה רגילה ביום חמישי. אין חגים באותו שבוע. מתי העסקה נסלקת?",
[["Friday","יום שישי"],["Monday","יום שני"],["Tuesday","יום שלישי"],["Wednesday","יום רביעי"]],
"T+1: יום עסקים אחד אחרי חמישי הוא שישי.",["A11"]),
Q("Since May 28, 2024, what is the standard settlement cycle for most U.S. stock trades?","מאז 28 במאי 2024, מהו מחזור הסליקה הרגיל לרוב העסקאות במניות בארה״ב?",
[["T+1","T+1"],["T+2","T+2"],["T+3","T+3"],["T+0","T+0"]],
"מאז 28 במאי 2024 הכלל הרגיל הוא T+1. לפני כן היה T+2, ועוד קודם T+3.",["A11","A12","A14"]),
Q("A stock trade is executed Friday, October 9, 2026. Monday, October 12 is Columbus Day (markets open, banks closed). When does it settle regular way?","עסקה במניה מבוצעת ביום שישי, 9 באוקטובר 2026. יום שני, 12 באוקטובר, הוא Columbus Day (הבורסה פתוחה, הבנקים סגורים). מתי היא נסלקת בסליקה רגילה?",
[["Tuesday, October 13","יום שלישי, 13 באוקטובר"],["Monday, October 12","יום שני, 12 באוקטובר"],["Friday, October 9","יום שישי, 9 באוקטובר"],["Wednesday, October 14","יום רביעי, 14 באוקטובר"]],
"Columbus Day הוא לא יום סליקה, כי הבנקים סגורים. יום העסקים הבא לסליקה הוא יום שלישי.",["A63","A81"])
]},
/* ---------------- l2 ---------------- */
{id:"l2",en:"Settlement by product",he:"סליקה לפי סוג מוצר",
story:[
{he:"T+1 חל על רוב המוצרים:<br>• מניות ואג״ח של חברות.<br>• ETF ורוב קרנות הנאמנות.<br>• <b>אג״ח מוניציפליות</b>: לפי כללי ה-MSRB (G-12, G-15), לא לפי כלל ה-SEC, אבל גם הן T+1.<br>• <b>אג״ח של האוצר</b>: T+1 לפי נוהג השוק.<br>• <b>אופציות</b>: הפרמיה נסלקת ב-T+1, וגם מניות שנמסרות במימוש.",c:["A23","A24","A26","A30","A33","A34","A35","A36","A44"]},
{he:"ומה יוצא דופן?<br>• <b>נייר ערך מסחרי</b> (<span class=en>commercial paper</span>), חוב קצר של חברות: בדרך כלל נסלק <b>באותו יום</b> (T+0).<br>• כלל 15c6-1 לא חל על ניירות ממשלתיים, מוניציפליים ונייר ערך מסחרי. לכל אחד מהם יש נוהג או כלל משלו.",c:["A17","A38","A39"]},
{he:"עוד חריג, בהנפקות: בהנפקה בהתחייבות חיתום מלאה (<span class=en>firm commitment</span>) שהמחיר שלה נקבע <b>אחרי 4:30 אחר הצהריים</b> (שעון ניו יורק), הסליקה יכולה להיות עד T+2.<br>ובכלל, הצדדים יכולים להסכים מראש, בזמן העסקה, על מועד אחר.",c:["A16","A19"]}
],
terms:[
T("Rule 15c6-1","כלל 15c6-1","כלל ה-SEC שקובע סליקה רגילה של T+1.",["A16"]),
T("Commercial paper","נייר ערך מסחרי","חוב קצר של חברה; בדרך כלל נסלק באותו יום.",["A38","A39"]),
T("Municipal securities settlement","סליקת אג״ח מוניציפליות","T+1 לפי כללי ה-MSRB, לא לפי כלל ה-SEC.",["A30"]),
T("Treasury settlement","סליקת אג״ח האוצר","T+1 לפי נוהג השוק.",["A33","A34"]),
T("Options settlement","סליקת אופציות","הפרמיה נסלקת ב-T+1; גם מניות במימוש.",["A35","A36"])
],
checks:[
Q("Which product usually settles on the same day as the trade?","איזה מוצר בדרך כלל נסלק באותו יום שבו בוצעה העסקה?",
[["Commercial paper","נייר ערך מסחרי"],["Common stock","מניה רגילה"],["Corporate bonds","אג״ח של חברות"],["Listed options","אופציות רשומות"]],
"נייר ערך מסחרי נסלק בדרך כלל ב-T+0. מניות, אג״ח חברות ואופציות נסלקות ב-T+1.",["A39","A26","A35"]),
Q("Which rules set regular-way T+1 settlement for municipal bonds?","אילו כללים קובעים סליקה רגילה של T+1 לאג״ח מוניציפליות?",
[["MSRB rules","כללי ה-MSRB"],["SEC Rule 15c6-1","כלל 15c6-1 של ה-SEC"],["Treasury market practice","נוהג שוק האוצר"],["OCC rules","כללי ה-OCC"]],
"ניירות מוניציפליים מוחרגים מכלל 15c6-1. ה-MSRB קבע להם T+1 בכללים G-12 ו-G-15.",["A17","A30"]),
Q("A customer buys a call option on Monday. When does the premium settle?","לקוח קונה אופציית call ביום שני. מתי הפרמיה נסלקת?",
[["Tuesday","יום שלישי"],["Monday","יום שני"],["Wednesday","יום רביעי"],["Thursday","יום חמישי"]],
"פרמיה של אופציה נסלקת ב-T+1: יום שלישי.",["A35"])
]},
/* ---------------- l3 ---------------- */
{id:"l3",en:"Cash, seller's option, when-issued",he:"מזומן, ברירת מוכר, כשיונפק",
story:[
{he:"לא כל עסקה נסלקת ב-T+1. אפשר לבקש סוג אחר:<br>• <b>סליקה במזומן</b> (<span class=en>cash settlement</span>): <b>באותו יום</b> של העסקה (T+0). למשל, מי שצריך שהמניות יימסרו כבר היום.<br>דוגמה: קנייה ביום שני 14 בדצמבר 2026. במזומן: נסלק ביום שני. בסליקה רגילה: ביום שלישי.",c:["A46","A82"]},
{he:"• <b>ברירת מוכר</b> (<span class=en>seller's option</span>): המוכר מקבל זמן נוסף למסור, עד תאריך שסוכם. הוא יכול למסור מוקדם, אבל לא לפני היום השני אחרי העסקה, ובהודעה בכתב מראש.<br>• <b>כשיונפק</b> (<span class=en>when-issued</span>): מסחר בנייר שאושר אבל עוד לא הונפק. הוא לא נסלק בסליקה רגילה. תאריך הסליקה נקבע כשהנייר יוצא, ואם ההנפקה מבוטלת, העסקה מבוטלת.",c:["A51","A52","A55","A56","A57","A85"]},
{he:"איך זה קשור לדיבידנד? מקבל דיבידנד מי שרשום בתאריך הרשומה, ונרשמים רק <b>בסליקה</b>.<br>דוגמה: תאריך הרשומה יום רביעי 16 בדצמבר 2026.<br>שלב 1: קנייה ביום שלישי 15: נסלק ביום רביעי. רשומים: מקבלים.<br>שלב 2: קנייה ביום רביעי 16: נסלק ביום חמישי. מאוחר מדי.<br>לכן ב-T+1 תאריך האקס הוא תאריך הרשומה (פרק 12).",c:["A68","A69","A74","A83"]}
],
terms:[
T("Cash settlement","סליקה במזומן","סליקה באותו יום של העסקה (T+0).",["A46"]),
T("Seller's option","ברירת מוכר","המוכר מוסר עד תאריך שסוכם; מסירה מוקדמת רק בהודעה, לא לפני היום השני.",["A51","A52"]),
T("When-issued","כשיונפק","מסחר בנייר שאושר ועוד לא הונפק; נסלק כשהוא יוצא.",["A55","A56","A57"]),
T("Holder of record","מחזיק רשום","מי שרשום בספרי החברה; נקבע לפי הסליקה, לא לפי יום הקנייה.",["A68","A74"])
],
checks:[
Q("A customer must have the shares delivered today. Which settlement should he request?","לקוח צריך שהמניות יימסרו היום. איזו סליקה הוא צריך לבקש?",
[["Cash settlement","סליקה במזומן"],["Regular way","רגילה"],["Seller's option","ברירת מוכר"],["When-issued","כשיונפק"]],
"סליקה במזומן נסלקת באותו יום של העסקה.",["A46"]),
Q("A trade is made in a new security that has been authorized but not yet issued. How does it settle?","עסקה נעשית בנייר חדש שאושר אבל עוד לא הונפק. איך היא נסלקת?",
[["On a date set when the security is issued","בתאריך שנקבע כשהנייר מונפק"],["Regular way, T+1","בסליקה רגילה, T+1"],["Same day, as a cash trade","באותו יום, כעסקת מזומן"],["On the seller's chosen date","בתאריך שהמוכר בוחר"]],
"עסקת כשיונפק נסלקת כשהנייר יוצא, בתאריך שנקבע אז. אם ההנפקה מבוטלת, העסקה מבוטלת.",["A56","A57"]),
Q("Under T+1, the record date for a dividend is Friday. What is the last day to buy regular way and receive it?","ב-T+1, תאריך הרשומה לדיבידנד הוא יום שישי. מה היום האחרון לקנות בסליקה רגילה ולקבל אותו?",
[["Thursday","יום חמישי"],["Wednesday","יום רביעי"],["Tuesday","יום שלישי"],["Monday","יום שני"]],
"קנייה ביום חמישי נסלקת ביום שישי, בתאריך הרשומה. קנייה ביום שישי נסלקת ביום שני, מאוחר מדי.",["A69","A74"])
]},
/* ---------------- l4 ---------------- */
{id:"l4",en:"Physical certificates and book entry",he:"תעודות פיזיות ורישום ממוחשב",
story:[
{he:"פעם מניה הייתה דף נייר: <b>תעודה פיזית</b> (<span class=en>physical certificate</span>), רשומה על שמכם בספרי החברה. צריך לשמור עליה, ולמכור אותה דרש למסור את הנייר.<br>היום כמעט הכל <b>רישום ממוחשב</b> (<span class=en>book entry</span>): הבעלות רשומה במחשב, בלי נייר שזז.",c:["B26","B31","B16"]},
{he:"שלוש דרכים להחזיק:<br>• <b>תעודה פיזית</b>: רשום על שמכם, הנייר אצלכם.<br>• <b>שם רחוב</b> (<span class=en>street name</span>): המניות רשומות אצל החברה על שם הברוקר. אתם <b>הבעלים המוטבים</b> (<span class=en>beneficial owner</span>) ברישומי הברוקר. זו הדרך הנפוצה.<br>• <b>רישום ישיר</b> (<span class=en>direct registration, DRS</span>): רשום על שמכם בספרי החברה, אבל בלי נייר.",c:["B26","B27","B28","B29","B30"]},
{he:"מי מנהל את הרישום?<br>• <b>סוכן העברות</b> (<span class=en>transfer agent</span>): עובד בשביל החברה. רושם מי הבעלים, מבטל תעודה של מוכר ומנפיק לקונה, ומחלק דיבידנדים.<br>• <b>רשם</b> (<span class=en>registrar</span>): מוודא שלא הונפקו יותר מניות ממה שמותר.",c:["B34","B35","B37","B38"]},
{he:"ואיפה המניות של שם הרחוב? ב-<b>DTC</b> (<span class=en>Depository Trust Company</span>), המאגר המרכזי. היא מחזיקה את הניירות, ורוב המניות שאצלה רשומות על שם <b>Cede &amp; Co.</b>. כשקונים ומוכרים, DTC רק מעדכנת רישום: מורידה מחשבון אחד ומוסיפה לאחר.",c:["B7","B16","B17","B18"]}
],
terms:[
T("Physical certificate","תעודה פיזית","מסמך נייר שמראה בעלות, רשום על שם המשקיע.",["B26"]),
T("Book entry","רישום ממוחשב","בעלות שרשומה במחשב, בלי תעודה שזזה.",["B16"]),
T("Street name","שם רחוב","מניות רשומות על שם הברוקר; הלקוח הוא הבעלים המוטב.",["B27","B28","B29"]),
T("Direct registration (DRS)","רישום ישיר","רשום על שם המשקיע בספרי החברה, בלי נייר.",["B30"]),
T("Transfer agent","סוכן העברות","עובד בשביל המנפיק; רושם בעלים, מבטל ומנפיק תעודות, מחלק דיבידנדים.",["B34","B35"]),
T("Registrar","רשם","מוודא שלא מונפקות יותר מניות ממה שמותר.",["B37"])
],
checks:[
Q("A customer's shares are registered with the issuer in her broker's name, and she is shown as owner on the broker's records. How are they held?","המניות של לקוחה רשומות אצל המנפיק על שם הברוקר שלה, והיא מופיעה כבעלים ברישומי הברוקר. איך הן מוחזקות?",
[["In street name","בשם רחוב"],["As a physical certificate","כתעודה פיזית"],["Through direct registration","ברישום ישיר"],["In bearer form","כנייר למוכ״ז"]],
"בשם רחוב המניות רשומות על שם הברוקר, והלקוחה היא הבעלים המוטבת.",["B28","B29"]),
Q("Who guards against an issuer putting out more shares than it is authorized to issue?","מי מוודא שהמנפיק לא מוציא יותר מניות ממה שמותר לו?",
[["The registrar","הרשם"],["The transfer agent","סוכן ההעברות"],["The clearing firm","חברת הסליקה"],["The issuer","החברה המנפיקה"]],
"הרשם מוודא שאין הנפקה מעבר למותר. סוכן ההעברות רושם את הבעלים ומעביר בעלות.",["B37","B34"]),
Q("Most shares held at DTC are registered in which name?","רוב המניות שמוחזקות ב-DTC רשומות על איזה שם?",
[["Cede & Co.","Cede & Co."],["The investor's own name","השם של המשקיע עצמו"],["The issuing company","החברה המנפיקה"],["The transfer agent","סוכן ההעברות"]],
"DTC רושמת את רוב הניירות על שם Cede & Co., החברה שמחזיקה בשמה.",["B18"])
]},
/* ---------------- l5 ---------------- */
{id:"l5",en:"Clearing: NSCC, DTC, OCC, FICC",he:"התאמה וסליקה: NSCC, ‏DTC, ‏OCC, ‏FICC",
story:[
{he:"שני שלבים אחרי עסקה:<br>• <b>התאמה</b> (<span class=en>clearing</span>): משווים את פרטי העסקה בין שני הברוקרים ומכינים הוראות.<br>• <b>סליקה</b> (<span class=en>settlement</span>): הכסף והניירות באמת עוברים.<br>דוגמה: קניתם 100 מניות ביום שני. בערב שני הברוקרים משווים: 100 מניות, אותו מחיר? זו ההתאמה. ביום שלישי הכסף יוצא והמניות נכנסות: זו הסליקה.<br>ההתאמה באה קודם.",c:["B5","B6"]},
{he:"<b>NSCC</b> היא <b>צד נגדי מרכזי</b> (<span class=en>central counterparty</span>) לכמעט כל העסקאות בין ברוקרים: קונה מכל מוכר ומוכרת לכל קונה, ולכן מבטיחה את הסליקה.<br>היא גם מקזזת (<span class=en>CNS</span>: Continuous Net Settlement).<br>דוגמה: ברוקר קנה היום 1,000 מניות של חברה ומכר 800.<br>שלב 1: במקום שתי מסירות, מקזזים.<br>שלב 2: 1,000 − 800 = מקבל 200 מניות בלבד.",c:["B10","B12","B13","B14"]},
{he:"ועוד שלוש:<br>• <b>DTC</b>: המאגר. מחזיקה ניירות ומעבירה אותם ברישום.<br>• <b>OCC</b>: הצד הנגדי והמבטיח של כל האופציות הרשומות.<br>• <b>FICC</b>: עושה התאמה וסליקה לאג״ח ממשלתיות (למשל אג״ח האוצר).",c:["B16","B17","B21","B22","B24"]},
{he:"<b>DVP ו-RVP</b>: לקוחות מוסדיים, שהנכסים שלהם אצל בנק משמורן.<br>• <b>DVP</b> (<span class=en>delivery versus payment</span>): הקונה משלם רק כשהניירות מגיעים.<br>• <b>RVP</b> (<span class=en>receipt versus payment</span>): המוכר מוסר רק כשהכסף מגיע.<br>כך אף צד לא נותן משהו בלי לקבל.",c:["B70","B71"]}
],
terms:[
T("Clearing","התאמה","השוואת פרטי העסקה והכנת הוראות; באה לפני הסליקה.",["B6"]),
T("Central counterparty","צד נגדי מרכזי","קונה מכל מוכר ומוכר לכל קונה; מבטיח את הסליקה.",["B10"]),
T("NSCC","NSCC","הצד הנגדי המרכזי לעסקאות בין ברוקרים; מקזזת לכל ברוקר פוזיציה אחת ביום.",["B12","B13"]),
T("DTC","DTC","המאגר המרכזי; מחזיקה ניירות ומעבירה ברישום.",["B16","B17"]),
T("OCC","OCC","מנפיק, סולק ומבטיח של אופציות רשומות.",["B21","B22"]),
T("DVP / RVP","DVP / RVP","תשלום רק מול מסירה, ומסירה רק מול תשלום; לקוחות מוסדיים.",["B70","B71"])
],
checks:[
Q("Which organization acts as guarantor and central counterparty for listed options?","איזה גוף משמש מבטיח וצד נגדי מרכזי לאופציות רשומות?",
[["OCC","OCC"],["DTC","DTC"],["FICC","FICC"],["MSRB","MSRB"]],
"OCC הוא הצד הנגדי והמבטיח של אופציות רשומות. DTC היא המאגר, ו-FICC לאג״ח ממשלתיות.",["B21","B22"]),
Q("A broker buys 5,000 shares of a stock and sells 3,500 shares of the same stock on one day, all through NSCC's CNS. What does netting leave it to receive?","ברוקר קונה 5,000 מניות של חברה ומוכר 3,500 מאותה חברה ביום אחד, הכל דרך ה-CNS של NSCC. מה נשאר לו לקבל אחרי הקיזוז?",
[["1,500 shares","1,500 מניות"],["5,000 shares","5,000 מניות"],["8,500 shares","8,500 מניות"],["3,500 shares","3,500 מניות"]],
"שלב 1: הקיזוז הופך את כל העסקאות של היום לפוזיציה אחת. שלב 2: 5,000 − 3,500 = 1,500 מניות לקבל.",["B13"]),
Q("An institution pays for securities only when they are delivered to its custodian bank. What is this arrangement called?","מוסד משלם על ניירות רק כשהם נמסרים לבנק המשמורן שלו. איך נקרא ההסדר?",
[["Delivery versus payment","מסירה מול תשלום (DVP)"],["Seller's option","ברירת מוכר"],["Cash settlement","סליקה במזומן"],["Street name","שם רחוב"]],
"DVP: תשלום רק מול מסירה של הניירות. בצד של המוכר זה RVP.",["B70","B71"])
]},
/* ---------------- l6 ---------------- */
{id:"l6",en:"Good delivery and failed trades",he:"מסירה תקינה ועסקאות שנכשלו",
story:[
{he:"כשמוסרים תעודה פיזית, היא חייבת להיות <b>מסירה תקינה</b> (<span class=en>good delivery</span>):<br>• <b>חתימה</b> של הבעלים (<span class=en>assignment</span>), על התעודה או על דף נפרד שנקרא <span class=en>stock power</span>.<br>• החתימה זהה בדיוק לשם על התעודה.<br>• בחשבון משותף: <b>כל</b> הבעלים חותמים.<br>• <b>ערבות חתימה</b> (<span class=en>signature guarantee</span>).<br>• תעודה פגומה לא תקינה עד שהנאמן, הרשם, סוכן ההעברות או המנפיק מאשרים אותה.",c:["B39","B40","B41","B43","B44","B45"]},
{he:"גם הגודל חשוב: מניות נמסרות ביחידות של 100.<br>דוגמה: עסקה של 300 מניות. תקין: תעודה של 300, או שלוש תעודות של 100.<br>אג״ח רשומות נמסרות ב-1,000 דולר או בכפולות שלו.",c:["B47","B48","B52"]},
{he:"<b>DK</b> (<span class=en>don't know</span>): ברוקר שלח אישור על עסקה, והצד השני לא החזיר תשובה. הברוקר שולח הודעת DK. לצד השני יש <b>יום עסקים אחד</b> לאשר או לדחות (\"לא מכיר\"). שתיקה נחשבת כ-DK.",c:["B54","B55","B56","B57"]},
{he:"<b>כשל במסירה</b> (<span class=en>fail to deliver</span>): המוכר לא מסר בזמן. אצל הקונה זה <b>כשל בקבלה</b> (<span class=en>fail to receive</span>).<br>אז הקונה יכול לבצע <b>קנייה כפויה</b> (<span class=en>buy-in</span>): לקנות את המניות בשוק, על חשבון המוכר.<br>דוגמה: עסקה של 500 מניות ב-40 (20,000). הקנייה הכפויה ב-43.<br>שלב 1: 500 × 43 = 21,500.<br>שלב 2: 21,500 − 20,000 = 1,500. המוכר שנכשל משלם.",c:["B59","B61","B65","B100"]}
],
terms:[
T("Good delivery","מסירה תקינה","מסירה שעומדת בכל הדרישות: חתימה, ערבות, יחידות נכונות.",["B39","B44","B47"]),
T("Stock power","ייפוי כוח להעברה (stock power)","דף נפרד לחתימת העברה, במקום לחתום על התעודה.",["B40"]),
T("Signature guarantee","ערבות חתימה","אישור שהחתימה אמיתית; נדרש לכל העברה.",["B44"]),
T("DK notice","הודעת DK","\"לא מכיר את העסקה\"; לצד השני יום עסקים אחד לענות.",["B55","B56"]),
T("Fail to deliver","כשל במסירה","המוכר לא מסר את הניירות בתאריך הסליקה.",["B59"]),
T("Buy-in","קנייה כפויה","הקונה קונה בשוק במקום מסירה שנכשלה; המוכר משלם את ההפרש.",["B61","B65"])
],
checks:[
Q("A stock certificate is registered to a husband and wife as joint owners. What is needed for good delivery?","תעודת מניה רשומה על שם בעל ואישה כבעלים משותפים. מה נדרש למסירה תקינה?",
[["Both owners must sign","שני הבעלים חייבים לחתום"],["Either owner may sign alone","כל אחד מהבעלים יכול לחתום לבד"],["Only the first-named owner signs","רק הבעלים הראשון ברשימה חותם"],["No signature if the broker holds it","לא צריך חתימה אם הברוקר מחזיק אותה"]],
"תעודה על שם כמה בעלים תקינה רק אם כולם חותמים.",["B43"]),
Q("A firm receives a DK notice about a trade. How long does it have to confirm or DK the trade back?","חברה מקבלת הודעת DK על עסקה. כמה זמן יש לה לאשר או לדחות בחזרה?",
[["One business day","יום עסקים אחד"],["Two business days","שני ימי עסקים"],["Same day","באותו יום"],["Until settlement date","עד תאריך הסליקה"]],
"ב-T+1 FINRA קיצרה את הזמן ליום עסקים אחד. אם אין תשובה, זה נחשב DK.",["B56","B58"]),
Q("A seller fails to deliver 200 shares sold at $25. The buyer executes a buy-in at $27. Who pays the $400 difference?","מוכר לא מוסר 200 מניות שנמכרו ב-25. הקונה מבצע קנייה כפויה ב-27. מי משלם את ההפרש של 400 דולר?",
[["The failing seller","המוכר שנכשל"],["The buyer","הקונה"],["NSCC","NSCC"],["The transfer agent","סוכן ההעברות"]],
"קנייה כפויה היא על חשבון המוכר שלא מסר: 200 × (27 − 25) = 400.",["B65","B100"])
]},
/* ---------------- l7 ---------------- */
{id:"l7",en:"Paying for a purchase (Regulation T)",he:"תשלום על קנייה (Regulation T)",
story:[
{he:"קניתם בחשבון מזומן. עד מתי צריך לשלם? <b>Regulation T</b> קובע <b>תקופת תשלום</b> (<span class=en>payment period</span>): מחזור הסליקה ועוד שני ימי עסקים. היום: <b>T+3</b>, כלומר הסליקה (S) ועוד 2.<br>דוגמה: קנייה ביום שני 1 במרץ 2027.<br>שלב 1: סליקה ביום שלישי.<br>שלב 2: עוד שני ימי עסקים: תשלום עד יום חמישי, 4 במרץ.",c:["B79","B80","B81","C80"]},
{he:"ואם הלקוח לא שילם בזמן?<br>• הברוקר חייב <b>לבטל או למכור</b> את העסקה מהר.<br>• הברוקר יכול לבקש <b>הארכה</b> מהגוף שמפקח עליו (בדרך כלל FINRA).<br>• חוב קטן, <b>1,000 דולר או פחות</b> (<span class=en>de minimis</span>, סכום זניח), הברוקר רשאי לא לטפל בו.",c:["B83","B85","B86","B89"]},
{he:"<b>Freeriding</b>: לקנות ולמכור את אותו נייר <b>לפני ששילמתם</b> עליו, ולשלם מכספי המכירה.<br>זה אסור. העונש: <b>הקפאה ל-90 יום</b> (<span class=en>frozen account</span>). בזמן ההקפאה מותר לקנות רק אם הכסף כבר בחשבון ביום העסקה.",c:["B90","B91","B92","B93"]}
],
terms:[
T("Regulation T payment period","תקופת התשלום של Reg T","מחזור הסליקה ועוד שני ימי עסקים: היום T+3.",["B79","B80","B81"]),
T("Extension","הארכה","בקשה מהגוף המפקח לתת ללקוח עוד זמן לשלם.",["B85","B86"]),
T("Freeriding","קנייה בלי תשלום (freeriding)","קנייה ומכירה לפני תשלום, ותשלום מכספי המכירה; אסור.",["B90","B91"]),
T("Frozen account","חשבון מוקפא","90 יום שבהם קונים רק עם כסף מלא ביום העסקה.",["B92","B93"])
],
checks:[
Q("A customer buys stock in a cash account on Wednesday. No holidays fall that week or the next. By when must she pay under Regulation T?","לקוחה קונה מניה בחשבון מזומן ביום רביעי. אין חגים באותו שבוע ובשבוע הבא. עד מתי היא צריכה לשלם לפי Regulation T?",
[["Monday","יום שני"],["Friday","יום שישי"],["Thursday","יום חמישי"],["Wednesday","יום רביעי"]],
"שלב 1: T+3. שלב 2: חמישי (1), שישי (2), שני (3). התשלום עד יום שני.",["B81"]),
Q("A customer buys stock, sells it two days later, and never deposits money for the purchase. What is the result?","לקוח קונה מניה, מוכר אותה אחרי יומיים, ואף פעם לא מפקיד כסף על הקנייה. מה התוצאה?",
[["A 90-day freeze on the account","הקפאה של החשבון ל-90 יום"],["A 30-day freeze on the account","הקפאה של החשבון ל-30 יום"],["No action, since the sale paid for it","שום דבר, כי המכירה שילמה עליה"],["The account must convert to margin","החשבון חייב לעבור למרג'ין"]],
"זה freeriding. העונש: הקפאה של 90 יום, שבהם קונים רק עם כסף מלא ביום העסקה.",["B90","B91","B93"]),
Q("A customer is $600 short on a cash account purchase after the payment period. What may the broker do?","ללקוח חסרים 600 דולר על קנייה בחשבון מזומן אחרי תקופת התשלום. מה הברוקר רשאי לעשות?",
[["Disregard the shortfall as de minimis","להתעלם מהחוסר כסכום זניח"],["Freeze the account for 90 days","להקפיא את החשבון ל-90 יום"],["Charge a fee and settle later","לגבות עמלה ולסגור מאוחר יותר"],["Report it to the SEC as a violation","לדווח ל-SEC על הפרה"]],
"סכום של 1,000 דולר או פחות הברוקר רשאי לא לטפל בו.",["B89"])
]},
/* ---------------- l8 ---------------- */
{id:"l8",en:"Accrued interest and confirmations",he:"ריבית שנצברה ואישור עסקה",
story:[
{he:"אג״ח משלמת ריבית פעמיים בשנה, למי שמחזיק אותה ביום התשלום. מה עם מי שמכר באמצע?<br>הקונה משלם למוכר את המחיר <b>ועוד הריבית שנצברה</b> (<span class=en>accrued interest</span>): מהתשלום האחרון <b>עד יום הסליקה, לא כולל</b>.<br>אחר כך הקונה מקבל את כל התשלום הבא, וכל אחד קיבל את החלק שלו.",c:["C8","C10","C11","C74"]},
{he:"איך סופרים ימים?<br>• אג״ח של חברות ומוניציפליות: <b>30/360</b>. כל חודש 30 יום, שנה 360.<br>• אג״ח של האוצר: <b>ימים בפועל</b> (<span class=en>actual/actual</span>).<br>דוגמה: אג״ח של חברה, 10,000 דולר, 6%, תשלומים ב-1 בינואר וב-1 ביולי. סליקה ב-15 בספטמבר.<br>שלב 1: ימים: יולי ואוגוסט = 60, ועוד 14 בספטמבר = 74.<br>שלב 2: ריבית שנתית: 600.<br>שלב 3: 600 × 74 ÷ 360 = 123.33.",c:["C14","C15","C16","C72","C73"]},
{he:"מתי <b>אין</b> ריבית שנצברה? כשהאג״ח נסחרת <b>שטוח</b> (<span class=en>flat</span>):<br>• אג״ח <b>בחדלות פירעון</b> (<span class=en>in default</span>).<br>• אג״ח <b>קופון אפס</b>: אין ריבית שוטפת לצבור.",c:["C27","C29","C30","C31"]},
{he:"<b>אישור עסקה</b> (<span class=en>confirmation</span>): הברוקר שולח ללקוח אישור בכתב <b>עד סיום העסקה (בדרך כלל יום הסליקה), או לפני</b> (כלל 10b-10). בו: התאריך (והשעה, או שתימסר לפי בקשה), הנייר, המחיר והכמות, אם הברוקר פעל כסוכן או כצד, ובאג״ח גם התשואה. באישור על אג״ח מוניציפלית (כלל G-15) גם הריבית שנצברה ותאריך הסליקה.<br>ותקופת החזקה למס נספרת מ<b>תאריך העסקה</b>, לא מהסליקה.",c:["C35","C37","C38","C39","C46","C47","C59","C60"]}
],
terms:[
T("Accrued interest","ריבית שנצברה","ריבית מהתשלום האחרון עד יום הסליקה, לא כולל; הקונה משלם למוכר.",["C8","C10"]),
T("30/360","30/360","כל חודש 30 יום, שנה 360; לאג״ח חברות ומוניציפליות.",["C14","C15","C16"]),
T("Actual/actual","ימים בפועל","ספירת ימים אמיתית; לאג״ח האוצר.",["C16","C17"]),
T("Trading flat","נסחרת שטוח","בלי ריבית שנצברה, למשל אג״ח בחדלות פירעון.",["C30","C31"]),
T("Trade confirmation","אישור עסקה","מסמך שהברוקר שולח עד סיום העסקה או לפני.",["C35","C42"])
],
checks:[
Q("In a bond trade between coupon dates, who pays accrued interest to whom?","בעסקה באג״ח בין שני תשלומי ריבית, מי משלם ריבית שנצברה למי?",
[["The buyer pays the seller","הקונה משלם למוכר"],["The seller pays the buyer","המוכר משלם לקונה"],["The issuer pays the buyer","המנפיק משלם לקונה"],["The broker pays the seller","הברוקר משלם למוכר"]],
"הקונה משלם למוכר את הריבית מהתשלום האחרון עד הסליקה. אחר כך הקונה מקבל את כל התשלום הבא.",["C8"]),
Q("Which bonds usually use the actual/actual day count for accrued interest?","באילו אג״ח בדרך כלל סופרים ימים בפועל (actual/actual) לריבית שנצברה?",
[["U.S. Treasury notes and bonds","שטרות ואג״ח של האוצר"],["Corporate bonds","אג״ח של חברות"],["Municipal bonds","אג״ח מוניציפליות"],["Zero-coupon bonds","אג״ח קופון אפס"]],
"אג״ח האוצר: ימים בפועל. חברות ומוניציפליות: 30/360. קופון אפס: אין ריבית שנצברה.",["C16","C17","C29"]),
Q("A bond in default is sold. How is accrued interest handled?","אג״ח בחדלות פירעון נמכרת. מה עושים עם הריבית שנצברה?",
[["None is added; it trades flat","לא מוסיפים; היא נסחרת שטוח"],["The buyer pays it to the seller","הקונה משלם אותה למוכר"],["The seller pays it to the buyer","המוכר משלם אותה לקונה"],["It is paid by the trustee","הנאמן משלם אותה"]],
"אג״ח בחדלות פירעון נסחרת שטוח: בלי ריבית שנצברה.",["C30","C31"])
]}
],
exam:[
Q("What is the trade date?","מהו תאריך העסקה?",
[["The day the order is executed","היום שבו הפקודה מבוצעת"],["The day money and securities change hands","היום שבו הכסף והניירות עוברים"],["The day the confirmation is mailed","היום שבו נשלח אישור העסקה"],["The day the customer must pay","היום שבו הלקוח חייב לשלם"]],
"תאריך העסקה הוא יום הביצוע. ההעברה של הכסף והניירות קורית בסליקה.",["A8","A9"]),
Q("A customer sells stock regular way on Friday, March 5, 2027. No holidays fall in the next two weeks. When does the trade settle?","לקוח מוכר מניה בסליקה רגילה ביום שישי, 5 במרץ 2027. אין חגים בשבועיים הקרובים. מתי העסקה נסלקת?",
[["Monday, March 8","יום שני, 8 במרץ"],["Tuesday, March 9","יום שלישי, 9 במרץ"],["Wednesday, March 10","יום רביעי, 10 במרץ"],["Thursday, March 11","יום חמישי, 11 במרץ"]],
"T+1 בימי עסקים: שבת וראשון לא נספרים, אז הסליקה ביום שני.",["A61","A78"]),
Q("A trade is made Wednesday, November 25, 2026. Thursday is Thanksgiving; Friday is an early-close trading day. When does it settle regular way?","עסקה נעשית ביום רביעי, 25 בנובמבר 2026. יום חמישי הוא חג ההודיה; ביום שישי המסחר נסגר מוקדם. מתי היא נסלקת בסליקה רגילה?",
[["Friday, November 27","יום שישי, 27 בנובמבר"],["Thursday, November 26","יום חמישי, 26 בנובמבר"],["Monday, November 30","יום שני, 30 בנובמבר"],["Tuesday, December 1","יום שלישי, 1 בדצמבר"]],
"חג ההודיה לא נספר. יום שישי עם סגירה מוקדמת הוא עדיין יום עסקים, אז הסליקה ביום שישי.",["A66","A79"]),
Q("Which SEC rule sets the standard settlement cycle for most broker-dealer trades?","איזה כלל של ה-SEC קובע את מחזור הסליקה הרגיל לרוב העסקאות של ברוקרים?",
[["Rule 15c6-1","כלל 15c6-1"],["Rule 10b-10","כלל 10b-10"],["Regulation T","Regulation T"],["Rule 2121","כלל 2121"]],
"כלל 15c6-1 קובע T+1. 10b-10 עוסק באישור עסקה, Reg T באשראי ובתשלום, ו-2121 בתמחור הוגן.",["A16","C35"]),
Q("The SEC's standard settlement cycle rule excludes some securities. Which of these is excluded?","כלל מחזור הסליקה הרגיל של ה-SEC מחריג כמה סוגי ניירות. איזה מהם מוחרג?",
[["Municipal securities","ניירות ערך מוניציפליים"],["Corporate bonds","אג״ח של חברות"],["Exchange-traded funds","ETF"],["Common stock","מניות רגילות"]],
"הכלל מחריג ניירות ממשלתיים, מוניציפליים ונייר ערך מסחרי. אג״ח מוניציפליות נסלקות ב-T+1 לפי כללי ה-MSRB.",["A17","A30"]),
Q("What is the regular-way settlement for U.S. Treasury notes?","מהי הסליקה הרגילה לשטרות של האוצר האמריקאי?",
[["T+1","T+1"],["T+0","T+0"],["T+2","T+2"],["T+3","T+3"]],
"אג״ח האוצר נסלקות ב-T+1 לפי נוהג השוק.",["A33"]),
Q("A firm-commitment offering is priced at 6:00 p.m. ET. How late may it settle?","הנפקה בהתחייבות חיתום מלאה מתומחרת ב-6 בערב, שעון ניו יורק. עד מתי מותר לסלק אותה?",
[["As late as T+2","עד T+2"],["Only on T+1","רק ב-T+1"],["Only on the trade date","רק ביום העסקה"],["As late as T+5","עד T+5"]],
"הנפקה בהתחייבות מלאה שתומחרה אחרי 4:30 אחר הצהריים יכולה להיסלק עד T+2.",["A19"]),
Q("When does a cash settlement trade settle?","מתי נסלקת עסקה בסליקה במזומן?",
[["On the trade date","ביום העסקה"],["One business day after the trade","יום עסקים אחד אחרי העסקה"],["Two business days after the trade","שני ימי עסקים אחרי העסקה"],["On a date the seller picks","בתאריך שהמוכר בוחר"]],
"סליקה במזומן היא באותו יום (T+0).",["A46"]),
Q("Under a seller's option contract, what is the earliest day the seller may deliver early, with written notice?","בעסקת ברירת מוכר, מה היום המוקדם ביותר שבו המוכר יכול למסור מוקדם, בהודעה בכתב?",
[["The second business day after the trade","יום העסקים השני אחרי העסקה"],["The trade date itself","יום העסקה עצמו"],["The first business day after the trade","יום העסקים הראשון אחרי העסקה"],["Only on the option's end date","רק ביום שבו האופציה מסתיימת"]],
"מסירה מוקדמת מותרת בכל יום עסקים אחרי יום העסקים הראשון שאחרי העסקה, כלומר מהיום השני.",["A52","A85"]),
Q("Shares are held in street name. Who is the beneficial owner?","המניות מוחזקות בשם רחוב. מי הבעלים המוטב?",
[["The customer","הלקוח"],["The broker-dealer","הברוקר-דילר"],["The transfer agent","סוכן ההעברות"],["The issuer","החברה המנפיקה"]],
"בשם רחוב הברוקר רשום אצל המנפיק, אבל הלקוח הוא הבעלים המוטב ברישומי הברוקר.",["B28","B29"]),
Q("An investor wants shares registered in her own name on the issuer's books but does not want a paper certificate. Which choice fits?","משקיעה רוצה שהמניות יירשמו על שמה בספרי המנפיק, אבל לא רוצה תעודת נייר. איזו אפשרות מתאימה?",
[["Direct registration","רישום ישיר"],["Street name","שם רחוב"],["A physical certificate","תעודה פיזית"],["A when-issued trade","עסקת כשיונפק"]],
"רישום ישיר (DRS): רשום על שם המשקיעה, בלי נייר.",["B30"]),
Q("A customer exercises a call option on Tuesday. When does the stock delivered on exercise settle?","לקוח מממש אופציית call ביום שלישי. מתי נסלקות המניות שנמסרות במימוש?",
[["Wednesday, the next business day","יום רביעי, יום העסקים הבא"],["Thursday, two business days later","יום חמישי, שני ימי עסקים אחר כך"],["Friday, three business days later","יום שישי, שלושה ימי עסקים אחר כך"],["Monday, four business days later","יום שני, ארבעה ימי עסקים אחר כך"]],
"גם מניות שנמסרות במימוש אופציה נסלקות ב-T+1: יום העסקים הבא.",["A36"]),
Q("Which party cancels the seller's shares and issues new ones to the buyer?","מי מבטל את המניות של המוכר ומנפיק חדשות לקונה?",
[["The transfer agent","סוכן ההעברות"],["The registrar","הרשם"],["The clearing corporation","תאגיד הסליקה"],["The underwriter","החתם"]],
"סוכן ההעברות רושם את הבעלים, מבטל תעודות ומנפיק חדשות. הרשם בודק שאין הנפקת יתר.",["B35","B38","B37"]),
Q("What is the main role of DTC?","מה התפקיד העיקרי של DTC?",
[["Holding securities and transferring them by book entry","להחזיק ניירות ולהעביר אותם ברישום"],["Clearing and guaranteeing listed options","לסלק ולהבטיח אופציות רשומות"],["Clearing U.S. government securities","לסלק אג״ח ממשלתיות"],["Setting the settlement cycle for stocks","לקבוע את מחזור הסליקה למניות"]],
"DTC היא המאגר: מחזיקה ניירות ומעבירה אותם ברישום. אופציות: OCC. ממשלתיות: FICC. מחזור הסליקה: כלל של ה-SEC.",["B16","B17","B21","B24"]),
Q("What does it mean that NSCC acts as a central counterparty?","מה המשמעות של כך ש-NSCC פועלת כצד נגדי מרכזי?",
[["It is the buyer to every seller and seller to every buyer","היא הקונה של כל מוכר והמוכרת של כל קונה"],["It holds every customer's account directly","היא מחזיקה ישירות את החשבון של כל לקוח"],["It sets prices for every listed stock","היא קובעת מחירים לכל מניה רשומה"],["It lends cash to customers who cannot pay","היא מלווה כסף ללקוחות שלא יכולים לשלם"]],
"צד נגדי מרכזי עומד בין הצדדים ומבטיח את הסליקה.",["B10","B12","B14"]),
Q("Which comes first after a trade: clearing or settlement?","מה בא קודם אחרי עסקה: התאמה (clearing) או סליקה (settlement)?",
[["Clearing, then settlement","התאמה, ואז סליקה"],["Settlement, then clearing","סליקה, ואז התאמה"],["They always happen together","הם תמיד קורים יחד"],["Only one of them takes place","רק אחד מהם מתבצע"]],
"ההתאמה (clearing) משווה את פרטי העסקה ומכינה הוראות. הסליקה (settlement) היא ההעברה בפועל, אחריה.",["B6"]),
Q("An institutional customer is selling. Its custodian hands over the securities only as the cash comes in. From the seller's side, what is this called?","לקוח מוכר מוסדי. הבנק המשמורן שלו מוסר את הניירות רק ברגע שהכסף נכנס. איך זה נקרא מצד המוכר?",
[["Receipt versus payment","קבלה מול תשלום (RVP)"],["Delivery versus payment","מסירה מול תשלום (DVP)"],["Seller's option","ברירת מוכר"],["When-issued","כשיונפק"]],
"RVP הוא צד המוכר: מוסר רק מול תשלום. DVP הוא צד הקונה: משלם רק מול מסירה.",["B71"]),
Q("A certificate's owner signs a separate document to transfer it instead of signing the certificate. What is that document?","הבעלים של תעודה חותם על מסמך נפרד כדי להעביר אותה, במקום לחתום על התעודה. מהו המסמך?",
[["A stock power","stock power"],["A trade confirmation","אישור עסקה"],["A DK notice","הודעת DK"],["A due bill","due bill"]],
"stock power הוא דף העברה נפרד שמצורף לתעודה.",["B40"]),
Q("Which is required for a certificate to be good delivery?","מה נדרש כדי שתעודה תהיה מסירה תקינה?",
[["A signature guarantee on the assignment","ערבות חתימה על ההעברה"],["A notary stamp from the buyer","חותמת נוטריון מהקונה"],["Approval from the issuer's board","אישור מהדירקטוריון של המנפיק"],["A copy of the trade confirmation","עותק של אישור העסקה"]],
"כל העברה צריכה ערבות חתימה שסוכן ההעברות או הרשם מקבלים.",["B44"]),
Q("A firm sends a DK notice and the other firm does not respond in time. What happens?","חברה שולחת הודעת DK, והחברה השנייה לא עונה בזמן. מה קורה?",
[["The trade is treated as DK'd","העסקה נחשבת כדחויה (DK)"],["The trade is treated as confirmed","העסקה נחשבת כמאושרת"],["FINRA settles the trade itself","FINRA סולקת את העסקה בעצמה"],["The trade moves to cash settlement","העסקה עוברת לסליקה במזומן"]],
"שתיקה נחשבת כ-DK, ולחברה ששלחה את האישור אין יותר אחריות לעסקה.",["B57"]),
Q("A buyer did not receive 300 shares bought at $30. She buys them in at $32.50. How much does the failing seller owe?","קונה לא קיבלה 300 מניות שנקנו ב-30. היא מבצעת קנייה כפויה ב-32.50. כמה המוכר שנכשל חייב?",
[["$750","$750"],["$9,750","$9,750"],["$250","$250"],["$900","$900"]],
"שלב 1: 32.50 − 30 = 2.50 למניה. שלב 2: 300 × 2.50 = 750.",["B65","B100"]),
Q("Today, how long is the Regulation T payment period, counted from the trade date?","כמה זמן נמשכת היום תקופת התשלום של Regulation T, כשסופרים מתאריך העסקה?",
[["T+3","T+3"],["T+1","T+1"],["T+2","T+2"],["T+5","T+5"]],
"מחזור הסליקה (1) ועוד שני ימי עסקים = T+3, כלומר S+2. לפני T+1 זה היה T+4.",["B79","B80","B81"]),
Q("A cash account customer has not paid by the end of the payment period, and no extension is granted. What must the broker do?","לקוח בחשבון מזומן לא שילם עד סוף תקופת התשלום, ולא ניתנה הארכה. מה הברוקר חייב לעשות?",
[["Promptly cancel or liquidate the trade","לבטל או למכור את העסקה מיד"],["Wait until the next statement","לחכות עד הדוח הבא"],["Move the trade into a margin account","להעביר את העסקה לחשבון מרג'ין"],["Ask the SEC to cancel the trade","לבקש מה-SEC לבטל את העסקה"]],
"בלי תשלום מלא ובלי הארכה, הברוקר חייב לבטל או למכור את העסקה מיד.",["B83"]),
Q("Who may grant a firm's request to extend a customer's Regulation T payment period?","מי רשאי לאשר בקשה של חברה להאריך ללקוח את תקופת התשלום של Regulation T?",
[["The firm's examining authority, such as FINRA","הגוף המפקח על החברה, כמו FINRA"],["The customer's registered rep","הנציג הרשום של הלקוח"],["The issuer of the security","המנפיק של הנייר"],["The transfer agent","סוכן ההעברות"]],
"ההארכה ניתנת על ידי הגוף המפקח על החברה, לרוב FINRA, לפי בקשת החברה.",["B85","B86"]),
Q("During a 90-day account freeze, how may the customer buy securities?","בזמן הקפאה של חשבון ל-90 יום, איך הלקוח יכול לקנות ניירות?",
[["Only with full payment on the trade date","רק עם תשלום מלא ביום העסקה"],["Only on margin","רק במרג'ין"],["Not at all for 90 days","בכלל לא, במשך 90 יום"],["Only through a different broker-dealer","רק דרך ברוקר-דילר אחר"]],
"בהקפאה מותר לקנות, אבל רק עם כסף מלא ביום העסקה.",["B92"]),
Q("A $10,000 corporate bond pays 6% on January 1 and July 1. A trade settles August 31 (30/360; days counted up to but not including settlement). How much accrued interest does the buyer pay?","אג״ח של חברה, 10,000 דולר, 6%, תשלומים ב-1 בינואר וב-1 ביולי. עסקה נסלקת ב-31 באוגוסט (30/360; סופרים עד יום הסליקה, לא כולל). כמה ריבית שנצברה הקונה משלם?",
[["$100","$100"],["$300","$300"],["$103.33","$103.33"],["$50","$50"]],
"שלב 1: ימים: יולי 30, אוגוסט עד ה-31 לא כולל = 30. סך הכל 60. שלב 2: 600 × 60 ÷ 360 = 100.",["C14","C15","C20"]),
Q("Up to what day is accrued interest counted in a regular-way bond trade?","עד איזה יום סופרים ריבית שנצברה בעסקה רגילה באג״ח?",
[["Up to but not including the settlement date","עד תאריך הסליקה, לא כולל"],["Up to and including the trade date","עד תאריך העסקה, כולל"],["Up to the next coupon date","עד תשלום הריבית הבא"],["Up to and including the settlement date","עד תאריך הסליקה, כולל"]],
"הריבית נצברת מהתשלום האחרון עד יום הסליקה, לא כולל אותו.",["C10","C11"]),
Q("Which day-count method is used for accrued interest on municipal bonds?","באיזו שיטת ספירת ימים משתמשים לריבית שנצברה באג״ח מוניציפליות?",
[["30/360","30/360"],["Actual/actual","ימים בפועל"],["Actual/360","ימים בפועל/360"],["Actual/365","ימים בפועל/365"]],
"אג״ח מוניציפליות וחברות: 30/360 (כלל G-33 של ה-MSRB). אג״ח האוצר: ימים בפועל.",["C14","C16"]),
Q("Which bond trades without accrued interest?","איזו אג״ח נסחרת בלי ריבית שנצברה?",
[["A zero-coupon bond","אג״ח קופון אפס"],["A 5% corporate bond","אג״ח של חברה בקופון 5%"],["A 3% municipal bond","אג״ח מוניציפלית בקופון 3%"],["A 4% Treasury note","שטר אוצר בקופון 4%"]],
"לאג״ח קופון אפס אין תשלומי ריבית, אז אין ריבית לצבור.",["C27","C29"]),
Q("By when must a broker-dealer send a customer a written trade confirmation?","עד מתי ברוקר-דילר חייב לשלוח ללקוח אישור עסקה בכתב?",
[["At or before completion of the transaction","עד סיום העסקה או לפני"],["Within 10 business days after settlement","תוך 10 ימי עסקים אחרי הסליקה"],["Only with the monthly statement","רק עם הדוח החודשי"],["Only if the customer asks for one","רק אם הלקוח מבקש"]],
"כלל 10b-10: אישור בכתב עד סיום העסקה או לפני.",["C35","C42","C45"]),
Q("Which item appears on a municipal bond customer confirmation?","מה מופיע באישור עסקה של לקוח באג״ח מוניציפלית?",
[["The accrued interest amount","סכום הריבית שנצברה"],["The rep's commission payout rate","שיעור התגמול של הנציג"],["The issuer's credit rating history","היסטוריית דירוג האשראי של המנפיק"],["The names of other buyers","השמות של קונים אחרים"]],
"אישור לפי כלל G-15 מציג גם את תאריך העסקה, תאריך הסליקה וסכום הריבית שנצברה.",["C46","C47"]),
Q("For the tax holding period, which date of a purchase counts?","לצורך תקופת ההחזקה במס, איזה תאריך של קנייה קובע?",
[["The trade date","תאריך העסקה"],["The settlement date","תאריך הסליקה"],["The confirmation date","תאריך האישור"],["The payment date","תאריך התשלום"]],
"תקופת ההחזקה מתחילה ביום שאחרי תאריך העסקה ונגמרת בתאריך העסקה של המכירה.",["C59","C60"])
]
};
