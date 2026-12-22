// ch26 round 1: facts reviewer + learner/design reviewer fixes (attacker fixes were applied first by ch26_r1a.js)
const fs=require("fs"),D="/home/claude/sie/ch26/";
const go=(f,R)=>{let s=fs.readFileSync(D+f,"utf8");for(const [a,b] of R){const n=s.split(a).length-1;if(n<1)throw new Error(f+" missing: "+a.slice(0,80));s=s.split(a).join(b)}fs.writeFileSync(D+f,s);console.log(f,R.length,"edits")};
go("ch26.js",[
// facts 1: paid newsletter to the public is excluded (Lowe v. SEC); replace with personal advice
['["A newsletter writer paid by each subscriber for specific stock tips","כותב עלון שמקבל תשלום מכל מנוי על המלצות למניות מסוימות"]','["A consultant paid by each client for personal advice on which stocks to buy","יועץ שכל לקוח משלם לו על ייעוץ אישי אילו מניות לקנות"]'],
// facts 3: $5,000 tier also needs no dealer business
['and carries no customer accounts. What is its minimum net capital?','carries no customer accounts, and does no dealer business. What is its minimum net capital?'],
['ולא מחזיקה חשבונות. מה ההון העצמי המינימלי שלה?','לא מחזיקה חשבונות, ולא פועלת כדילר. מה ההון הנזיל המינימלי שלה?'],
['לפחות 5,000 דולר לחברה שלא מקבלת ולא מחזיקה נכסים של לקוחות.','לפחות 5,000 דולר לחברה שלא מקבלת ולא מחזיקה נכסים של לקוחות, ולא פועלת כדילר. דילר צריך לפחות 100,000.'],
// learner C3: net capital = הון נזיל, with explanation
['למה זה חשוב? בגלל <b>הון עצמי מינימלי</b> (net capital, כלל SEC 15c3-1):','למה זה חשוב? בגלל <b>הון נזיל מינימלי</b> (<span class=en>net capital</span>): כמה כסף זמין יש לברוקר אחרי ניכויים, כרית ביטחון למקרה של הפסד. כלל SEC 15c3-1:'],
['שום כסף או נייר של לקוח: לפחות <b>5,000</b> דולר.','שום כסף או נייר של לקוח, ולא עוסקת במסחר לחשבון שלה: לפחות <b>5,000</b> דולר.'],
['מה ההון העצמי המינימלי לחברה','מה ההון הנזיל המינימלי לחברה'],
// learner 5: prime broker example
['ו<b>ברוקר ראשי</b> (<span class=en>prime broker</span>)? הוא שירות לקרנות גידור ולקוחות גדולים: הלקוח מבצע עסקאות אצל כמה ברוקרים, והברוקר הראשי <b>מחזיק את כל הנכסים</b> במקום אחד, <b>סולק ומסדיר</b> את העסקאות.','ו<b>ברוקר ראשי</b> (<span class=en>prime broker</span>)? חברה שנותנת שירות מיוחד לקרנות גידור. דוגמה: קרן קונה מניות אצל שלושה ברוקרים שונים. כל העסקאות נסלקות אצל ברוקר אחד, ש<b>מחזיק את כל הנכסים</b> במקום אחד ושולח לקרן דוח אחד.'],
// facts 4: stabilization example
['דוגמה: מחיר ההנפקה 20 דולר, והמניה יורדת לכיוון 19.50. החתם יכול להציע לקנות ב-19.75, אבל לא ב-20.25.','דוגמה: מחיר ההנפקה 20 דולר. החתם יכול להציע לקנות ב-20 או פחות, אבל לא ב-20.25.'],
// facts 5 / learner 1: loyalty = חובת אמונים
['<b>חובת זהירות</b> ו<b>חובת נאמנות</b> (loyalty)','<b>חובת זהירות</b> ו<b>חובת אמונים</b> (<span class=en>loyalty</span>)'],
['"חובת זהירות וחובת נאמנות של יועץ: טובת הלקוח לפני הטובה שלו."','"חובת זהירות וחובת אמונים של יועץ: טובת הלקוח לפני הטובה שלו."'],
['["Care and loyalty","זהירות ונאמנות"]','["Care and loyalty","זהירות ואמונים"]'],
['["Loyalty and secrecy","נאמנות וסודיות"]','["Loyalty and secrecy","אמונים וסודיות"]'],
['לפי הפרשנות של ה-SEC משנת 2019: חובת זהירות וחובת נאמנות.','לפי הפרשנות של ה-SEC משנת 2019: חובת זהירות וחובת אמונים.'],
['החובה כוללת <b>נאמנות וזהירות</b>.','החובה כוללת <b>חובת אמונים וחובת זהירות</b>.'],
// learner 3: Reg BI
['פועל לפי <b>Regulation Best Interest</b>: גם הוא חייב לפעול לטובת הלקוח, בכללים אחרים.','פועל לפי <b>Regulation Best Interest</b>: חייב לפעול לטובת הלקוח <b>ברגע ההמלצה</b>. אבל אין לו חובה מתמשכת כמו ליועץ, שמלווה את הלקוח כל הזמן.'],
['<b>נציג יועץ השקעות</b> (IAR)','<b>נציג יועץ השקעות</b> (<span class=en>investment adviser representative</span>, IAR)'],
// facts 6
['• יועצי השקעות רשומים, ועוד כמה קבוצות.','• יועצי השקעות רשומים, כשהם נותנים ייעוץ השקעות (לא ייעוץ על הנפקת אג״ח), ועוד כמה קבוצות.'],
// learner 2: mortgage step
['שלב 1: מוציאים את הבית ואת המשכנתא: 1,600,000 − 700,000 = 900,000.','שלב 1: מוציאים את הבית: 1,600,000 − 700,000 = 900,000. גם המשכנתא לא נחשבת חוב, כי היא לא גבוהה משווי הבית (400,000 פחות מ-700,000). ואם המשכנתא גדלה ב-60 הימים שלפני הקנייה, ההגדלה כן נחשבת חוב.'],
// learner polish
['ההגדרה בחוק 1933:','ההגדרה בחוק ניירות ערך משנת 1933:'],
['ה-DMMs החליפו את ה-specialists הוותיקים.','ה-DMMs החליפו את ה<b>מומחים</b> (specialists) של פעם.'],
// facts 11
['"בכללי התקשורת (2210): כל בעלי חשבון מוסדי, ועוד גופים ממשלתיים ותוכניות פנסיה מסוימות."','"בכללי התקשורת (2210): כל מי שמתאים ל-4512(c), גם בלי חשבון, ועוד גופים ממשלתיים ותוכניות פנסיה מסוימות."'],
// facts 12: best efforts wording
['כסוכן. מה שלא נמכר חוזר למנפיק.','כסוכן. מה שלא נמכר נשאר אצל המנפיק.'],
// learner C2 + attacker generator mode 1: syndicate member earnings
['חבר בקבוצת המכירה מקבל רק את עמלת המכירה, 0.55, כי הוא לא לוקח סיכון.','חבר בקבוצת המכירה מקבל רק את עמלת המכירה, 0.55, כי הוא לא לוקח סיכון.<br>וחבר בסינדיקט שמכר בעצמו? הוא מקבל דמי חיתום ועמלת מכירה: 0.25 + 0.55 = 0.80. ואם חבר בקבוצת המכירה מכר מתוך המכסה שלו, החבר בסינדיקט שומר רק את דמי החיתום, 0.25. רק החתם המוביל מקבל גם את דמי הניהול.'],
// learner 6: bid/ask rule
['• עושה השוק מציג <b>מחיר דו-צדדי</b>','• כלל לזכור: מי שמוכר מקבל את ה-Bid (הנמוך), כי עושה השוק קונה ממנו. מי שקונה משלם את ה-Ask (הגבוה). ההפרש נשאר אצל עושה השוק.<br>• עושה השוק מציג <b>מחיר דו-צדדי</b>'],
// learner 7: UIT trustee + TA-1
['• <b>נאמן של UIT</b> (קרן יחידות): קרן בלי דירקטוריון, שיש לה נאמן או משמורן.','• <b>נאמן של UIT</b> (<span class=en>unit investment trust</span>): ל-UIT אין דירקטוריון, ולכן נאמן או משמורן מחזיק את הנכסים שלה.'],
['• <b>הרשם</b> (registrar) דואג','• סוכן העברות נרשם ב-SEC על <b>Form TA-1</b>.<br>• <b>הרשם</b> (<span class=en>registrar</span>) דואג'],
// learner 4 + facts 7, 8: l11
['בשם <b>Cede &amp; Co.</b>, השם של DTC, ולא בשם המשקיע. זה חלק ממה שנקרא <b>שם הרחוב</b> (street name).','בשם <b>Cede &amp; Co.</b>, חברה שקיימת רק כדי שהמניות של DTC יירשמו על שמה (<span class=en>nominee</span>), ולא בשם המשקיע. זה חלק ממה שנקרא <b>שם רחוב</b> (<span class=en>street name</span>).'],
['לכל עסקה, ומבטיחה אותה.','לכל עסקה, ומבטיחה אותה.<br>דוגמה: ברוקר A מכר לברוקר B. ה-NSCC קונה מ-A ומוכרת ל-B. אם B לא משלם, A עדיין מקבל את הכסף.'],
['מסלקה לאג״ח ממשלתיות ולמשכנתאות.','מסלקה לאג״ח ממשלתיות ולניירות ערך מגובי משכנתאות.'],
['ו-<b>OCC</b> (שכבר הכרנו): המסלקה של האופציות, שמנפיקה ומבטיחה אותן.','ו<b>מסלקת האופציות (OCC)</b>, שכבר הכרנו: מנפיקה ומבטיחה את האופציות.'],
['1,000 − 600 = 400. ה-NSCC מעבירה לו רק 400 מניות.','1,000 − 600 = 400. הוא מקבל רק 400 מניות.'],
['שמוחזקות בשם הרחוב?','שמוחזקות בשם רחוב?'],
// learner 8 + polish exam stems
['או למי שסבירים שהוא QIB.','או למי שיש סיבה סבירה להאמין שהוא QIB.'],
['"מה מהבאים הוא מסלקה רשומה ו-SRO?"','"מה מהבאים הוא מסלקה רשומה וארגון לרגולציה עצמית (SRO)?"'],
['"לפי כלל FINRA 4512(c), אדם או גוף עם לפחות כמה נכסים מחזיק חשבון מוסדי?"','"לפי כלל FINRA 4512(c), מה סכום הנכסים המינימלי שבו לאדם או לגוף יש חשבון מוסדי?"']
]);
go("ch26_words.js",[
['$$100 million','$100 million'],['$$10 million','$10 million'],
['"Under the communications rule 2210: every 4512(c) account holder, plus','"Under the communications rule 2210: every person described in 4512(c), with or without an account, plus'],
['"Advises a city or other local government entity on','"Advises a state or local government entity (or an obligated person) on'],
['keep a fair and orderly trading floor for it;','maintain a fair and orderly trading environment in it;'],
['"Can operate with as little as $5,000 net capital if it never receives customer funds.","יכול לפעול עם הון עצמי של 5,000 דולר בלבד, אם הוא אף פעם לא מקבל כסף של לקוחות."','"Can operate with as little as $5,000 net capital if it never receives customer funds or securities.","יכול לפעול עם הון נזיל של 5,000 דולר בלבד, אם הוא אף פעם לא מקבל כסף או ניירות ערך של לקוחות."'],
['"Sends the customer\'s monthly account statement.","שולח ללקוח את דף החשבון החודשי."','"Sends the customer\'s account statements.","שולח ללקוח את דפי החשבון."'],
['אַדְוַויְזוֹר','אַדְוַויְזֶר'],['אֶפוֹרְטְס','אֶפֶרְטְס'],['פִידוּשְׁיֶרִי','פִידוּשִׁיאֶרִי']
]);
// part 2: confirmation line, split dense l10 card
go("ch26.js",[['ושימו לב: אותה חברה <b>לא</b> יכולה להיות גם סוכן וגם צד באותה עסקה. היא בוחרת אחד מהשניים.','ושימו לב: בכל עסקה האישור מציין תפקיד אחד מהשניים, סוכן או צד לעסקה.'],
['.<br>ו<b>סוכן העברות</b> (<span class=en>transfer agent</span>)?','.",c:["B80","B81","B83","B85","B86"]},\n{he:"ו<b>סוכן העברות</b> (<span class=en>transfer agent</span>)?'],
['מחזיק את הרשימה של מי הבעלים.",c:["B80","B81","B83","B85","B86","C4","C5","C8","C17","B88","C21"]}','מחזיק את הרשימה של מי הבעלים.",c:["C4","C5","C8","C12","C15","C17","B88","C21"]}']]);
