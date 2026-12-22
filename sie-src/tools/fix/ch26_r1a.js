// Test-wiseness fixes for SIE chapter 26 (ch26.js and ch26_words.js). Exact unique string replacement.
const fs=require('fs'),path=require('path');
const DIR=process.env.CH26_DIR||'/home/claude/sie/ch26';
function apply(file,edits){const p=path.join(DIR,file);let s=fs.readFileSync(p,'utf8');
 for(const [a,b] of edits){const n=s.split(a).length-1;if(n!==1)throw new Error(file+': target found '+n+' times: '+a.slice(0,90));s=s.replace(a,()=>b)}
 fs.writeFileSync(p,s);console.log(file+': '+edits.length+' edits applied')}
apply('ch26.js',[
// l1c0: "biggest number wins" and silly "small" option; add an assets-vs-sales trap
['["A small family partnership","שותפות משפחתית קטנה"]','["A company with $90 million in yearly sales and $30 million in total assets","חברה עם מכירות של 90 מיליון דולר בשנה ונכסים של 30 מיליון דולר"]'],
// l1c1: key uniquely longest and echoes "investor"; absolute "Only" in a wrong option
['["Anyone who is not an institutional investor","כל מי שאינו משקיע מוסדי"]','["Anyone who is not institutional","כל מי שאינו משקיע מוסדי"]'],
['["Only investors under age 65","רק משקיעים מתחת לגיל 65"]','["Investors under age 65","משקיעים מתחת לגיל 65"]'],
// l1c2: silly distractor
['["A school club","מועדון של בית ספר"]','["A private hedge fund","קרן גידור פרטית"]'],
// l2c0: key uniquely shortest; silly "only if they own a home"
['["Yes, on the joint income test","כן, לפי מבחן ההכנסה המשותפת"]','["Yes, they pass the joint income test","כן, הם עוברים את מבחן ההכנסה המשותפת"]'],
['["Yes, but only if they own a home","כן, אבל רק אם יש להם בית"]','["No, they also need $1 million in net worth","לא, הם צריכים גם שווי נקי של מיליון דולר"]'],
// l2c1: key uniquely shortest in both languages
['["It is left out","לא מחשבים אותו"]','["It is not counted as an asset","לא מחשבים אותו כנכס"]'],
// l3c2: only the key talks about the firm's role (stem echo); fillers were silly
['["How long the rep has been licensed","כמה זמן הנציג מחזיק רישיון"],["Who the firm\'s auditor is","מי רואה החשבון של החברה"],["How many customers the firm has","כמה לקוחות יש לחברה"]','["Whether it acted as transfer agent or custodian","אם פעלה כסוכן העברות או כמשמורן"],["Whether the rep holds a Series 65","אם לנציג יש Series 65"],["Whether the issuer approved the trade","אם המנפיק אישר את העסקה"]'],
// l5c0: key was the only option with a qualifier; add a qualified option that is NOT excluded
['["A firm paid a fee to manage portfolios","חברה שמקבלת תשלום על ניהול תיקים"]','["A lawyer who also charges a separate fee for stock picks","עורך דין שגובה גם תשלום נפרד על בחירת מניות"]'],
// l5c1: Hebrew stem "חובת הנאמנות" echoed only in the key "זהירות ונאמנות"; fillers were silly
['["Speed and accuracy","מהירות ודיוק"],["Disclosure and profit","גילוי ורווח"],["Secrecy and diligence","סודיות וחריצות"]','["Loyalty and secrecy","נאמנות וסודיות"],["Skill and speed","מיומנות ומהירות"],["Fairness and disclosure","הוגנות וגילוי"]'],
// l6c1: "municipal" in stem echoed only in key
['{en:"To whom does a municipal advisor owe a fiduciary duty?",he:"כלפי מי יש ליועץ פיננסי לעירייה חובת נאמנות?",o:[["The municipal entity it advises","הגוף העירוני שהוא מייעץ לו"],["The investors who buy the bonds","המשקיעים שקונים את האג״ח"],["The underwriter of the deal","החתם של העסקה"],["The MSRB","ה-MSRB"]]',
 '{en:"A county hires a municipal advisor for its bond issue. To whom does the advisor owe a fiduciary duty?",he:"מחוז שוכר יועץ פיננסי לעירייה להנפקת האג״ח שלו. כלפי מי יש ליועץ חובת נאמנות?",o:[["The county that hired it","המחוז ששכר אותו"],["The investors who buy the county\'s bonds","המשקיעים שקונים את האג״ח של המחוז"],["The underwriter of the county\'s bonds","החתם של האג״ח של המחוז"],["The MSRB","ה-MSRB"]]'],
// l9c2: "market" echo only in key; SEC has no trading desk (silly)
['["The SEC\'s trading desk","דסק המסחר של ה-SEC"]','["Any market maker that chooses to quote it","כל עושה שוק שבוחר לצטט אותה"]'],
// l11c2: key uniquely longest in both languages
['["Cede & Co., DTC\'s nominee","Cede & Co., השם של DTC"]','["Cede & Co.","Cede & Co."]'],
// ex1: silly "only for one offering"
['["Yes, but only for one offering","כן, אבל רק להנפקה אחת"]','["No, she also needs $1 million in net worth","לא, היא צריכה גם שווי נקי של מיליון דולר"]'],
// ex5: three wrong options carried absolutes (Any / Any / Only)
['["Any accredited individual investor","כל אדם פרטי שהוא משקיע מוכר בהנפקה"],["Any retail investor","כל משקיע פרטי"],["Only the issuer\'s employees","רק העובדים של המנפיק"]','["Accredited individual investors","משקיעים פרטיים מוכרים"],["Retail investors who sign a risk letter","משקיעים פרטיים שחותמים על מכתב סיכונים"],["The issuer\'s employees and officers","העובדים ונושאי המשרה של המנפיק"]'],
// ex8: same numbers as the l3 story example (memorized answer); new numbers, no symmetric-center key
['{en:"In an agency trade, a customer buys 100 shares at $50 with a $10 commission. What is the total cost?",he:"בעסקת סוכן, לקוח קונה 100 מניות ב-50 דולר עם עמלה של 10 דולר. מה העלות הכוללת?",o:[["$5,010","5,010 דולר"],["$5,000","5,000 דולר"],["$4,990","4,990 דולר"],["$5,100","5,100 דולר"]],a:0,why:"100 × 50 = 5,000, ועוד עמלה של 10: 5,010."',
 '{en:"In an agency trade, a customer buys 200 shares at $40 with a $15 commission. What is the total cost?",he:"בעסקת סוכן, לקוח קונה 200 מניות ב-40 דולר עם עמלה של 15 דולר. מה העלות הכוללת?",o:[["$8,015","8,015 דולר"],["$8,000","8,000 דולר"],["$7,985","7,985 דולר"],["$11,000","11,000 דולר"]],a:0,why:"200 × 40 = 8,000, ועוד עמלה של 15: 8,015. העמלה היא סכום אחד לעסקה, לא לכל מניה."'],
// ex9: key uniquely longest (parenthetical)
['["The clearing (carrying) firm","הברוקר הסולק"]','["The clearing firm","הברוקר הסולק"]'],
// ex14: ADV = ADViser acronym giveaway; add a second ADV form
['["Form TA-1","Form TA-1"]','["Form ADV-W","Form ADV-W"]'],
// ex15: MA = Municipal Advisor acronym giveaway, key uniquely longest; add a second municipal option
['["A market maker","עושה שוק"]','["A municipal securities dealer","דילר של ניירות ערך עירוניים"]'],
// ex19: key uniquely longest by 20 characters
['["The underwriter\'s reasonable investigation of the issuer","בדיקה סבירה של החתם לגבי המנפיק"],["The SEC\'s approval of the price","האישור של ה-SEC למחיר"],["The investor\'s right to cancel","הזכות של המשקיע לבטל"],["The transfer agent\'s ownership check","הבדיקה של סוכן ההעברות על הבעלות"]',
 '["The underwriter\'s reasonable check of the issuer","בדיקה סבירה של החתם לגבי המנפיק"],["The SEC\'s approval of the offering price","האישור של ה-SEC למחיר ההנפקה"],["The investor\'s right to cancel","הזכות של המשקיע לבטל"],["The transfer agent\'s check of who owns the shares","הבדיקה של סוכן ההעברות על הבעלות"]'],
// ex22: story numbers (memorized); $0.55 and $0.20 not computable from the stem, so only $1.00 and $19.00 survive elimination
['{en:"POP is $20.00 and the issuer receives $19.00 per share. What is the underwriting spread?",he:"המחיר לציבור הוא 20 דולר, והמנפיק מקבל 19 דולר למניה. מה פער החיתום?",o:[["$1.00","1.00 דולר"],["$0.55","0.55 דולר"],["$0.20","0.20 דולר"],["$19.00","19.00 דולר"]],a:0,why:"20 − 19 = 1 דולר למניה."',
 '{en:"POP is $25.00 and the issuer receives $23.80 per share. The manager\'s fee is $0.20 and the selling concession is $0.70. What is the underwriting spread?",he:"המחיר לציבור הוא 25 דולר, והמנפיק מקבל 23.80 דולר למניה. דמי הניהול 0.20, ועמלת המכירה 0.70. מה פער החיתום?",o:[["$1.20","1.20 דולר"],["$0.90","0.90 דולר"],["$0.30","0.30 דולר"],["$1.90","1.90 דולר"]],a:0,why:"25 − 23.80 = 1.20 דולר למניה. דמי הניהול ועמלת המכירה הם רק חלקים מהפער."'],
// ex23: story numbers (memorized)
['{en:"A selling group member sells a share in a deal with a $1.00 spread split $0.20 / $0.25 / $0.55. How much does it keep?",he:"חבר בקבוצת המכירה מוכר מניה בעסקה עם פער של 1.00, שמתחלק ל-0.20, 0.25 ו-0.55. כמה הוא שומר?",o:[["$0.55","0.55 דולר"],["$0.80","0.80 דולר"],["$1.00","1.00 דולר"],["$0.25","0.25 דולר"]],a:0,why:"חבר בקבוצת המכירה מקבל רק את עמלת המכירה: 0.55."',
 '{en:"A selling group member sells a share in a deal with a $1.20 spread split $0.25 / $0.30 / $0.65. How much does it keep?",he:"חבר בקבוצת המכירה מוכר מניה בעסקה עם פער של 1.20, שמתחלק ל-0.25, 0.30 ו-0.65. כמה הוא שומר?",o:[["$0.65","0.65 דולר"],["$0.95","0.95 דולר"],["$1.20","1.20 דולר"],["$0.30","0.30 דולר"]],a:0,why:"חבר בקבוצת המכירה מקבל רק את עמלת המכירה, בדרך כלל החלק הגדול ביותר: 0.65."'],
// ex24: key uniquely longest in both languages by a wide margin
['["A dealer that quotes to buy and sell a security regularly","דילר שמצטט באופן קבוע מחיר לקנייה ולמכירה"],["A broker that works only for one customer","ברוקר שעובד רק בשביל לקוח אחד"]',
 '["A dealer that regularly quotes a bid and an ask","דילר שמצטט באופן קבוע Bid ו-Ask"],["A broker that works only for one customer at a time","ברוקר שעובד רק בשביל לקוח אחד בכל פעם"]'],
// ex28: key uniquely longest in both languages
['["Keeps the issuer\'s record of who owns its securities","מנהל את רשימת הבעלים של ניירות הערך של המנפיק"]','["Keeps the issuer\'s record of its owners","מנהל בשביל המנפיק את רשימת הבעלים"]'],
// ex29: "DTCC's ... depository" contains the key "DTC" as a substring
['{en:"Which entity is DTCC\'s central securities depository?",he:"איזה גוף הוא המאגר המרכזי של DTCC?"','{en:"Which entity is the central securities depository that moves ownership by book entry?",he:"איזה גוף הוא המאגר המרכזי, שמעביר בעלות על ניירות ערך ברישום ממוחשב?"'],
// ex31: key the only acronym and uniquely shortest; use acronym distractors
['["NSCC","NSCC"],["A transfer agent","סוכן העברות"],["A prime broker","ברוקר ראשי"],["A municipal advisor","יועץ פיננסי לעירייה"]','["NSCC","NSCC"],["MSRB","MSRB"],["SIPC","SIPC"],["FINRA","FINRA"]'],
['why:"NSCC, DTC, FICC ו-OCC הן מסלקות רשומות, ולכן ארגונים לרגולציה עצמית."','why:"NSCC, DTC, FICC ו-OCC הן מסלקות רשומות, ולכן ארגונים לרגולציה עצמית. FINRA ו-MSRB הם SRO אבל לא מסלקות, ו-SIPC אינו אף אחד מהשניים."']
]);
apply('ch26_words.js',[
// sorter: "stop transfer" names the Transfer agent bin
['["A stop transfer on a lost certificate.","עצירת העברה על תעודה שאבדה.",3]','["Flagging a lost certificate so no one can sell it.","סימון של תעודה שאבדה, כדי שאף אחד לא יוכל למכור אותה.",3]'],
// sorter: Form TA-1 = Transfer Agent acronym
['["Registration with the SEC on Form TA-1.","רישום ב-SEC על Form TA-1.",3]','["Recording on the issuer\'s books a gift of shares from a father to his son.","רישום בספרי המנפיק של מניות שאב נתן במתנה לבן שלו.",3]']
]);
