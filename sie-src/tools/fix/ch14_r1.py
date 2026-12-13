P="/home/claude/sie/ch14/"
s=open(P+"ch14.js").read(); w=open(P+"ch14_words.js").read()
def R(t,a,b,n=1):
    assert t.count(a)==n,(a[:90],t.count(a)); return t.replace(a,b)
def blk(t,start,new):
    assert t.count(start)==1,start
    i=t.index(start); j=t.index("\nQ(",i+3); return t[:i]+new+t[j:]
# ---- mini-tender Hebrew
s=R(s,"לפחות מ-<b>5%</b> מהמניות. כמעט בלי הגנות, ולעיתים קרובות <b>מתחת</b> למחיר השוק.","<b>פחות מ-5%</b> מהמניות. כמעט בלי הגנות, ולפעמים <b>מתחת</b> למחיר השוק.")
s=R(s,'"הצעה ללפחות מ-5% מהמניות; מעט הגנות, לעיתים מתחת למחיר השוק."','"הצעה לקנות פחות מ-5% מהמניות; מעט הגנות, לפעמים מתחת למחיר השוק."')
s=R(s,'"הצעה ללפחות מ-5% מהמניות היא מיני הצעת רכש. לעיתים קרובות המחיר בה נמוך ממחיר השוק."','"הצעה לקנות פחות מ-5% מהמניות היא מיני הצעת רכש. לפעמים המחיר בה נמוך ממחיר השוק."')
w=R(w,'["For less than 5% of the shares.","לפחות מ-5% מהמניות.","b"]','["For less than 5% of the shares.","פחות מ-5% מהמניות.","b"]')
w=R(w,"מיני: לפחות מ-5%, מעט הגנות, לעיתים מתחת לשוק.","מיני: פחות מ-5%, מעט הגנות, לפעמים מתחת לשוק.")
w=R(w,'["Often priced below the market.","לעיתים קרובות במחיר מתחת לשוק.","b"]','["Sometimes priced below the market.","לפעמים במחיר מתחת לשוק.","b"]')
w=R(w,'def:"A bid for less than 5% of the stock; few protections and often below market."','def:"A bid for less than 5% of the stock; few protections and sometimes below market."')
# ---- l5 check Memorial Day
s=blk(s,'Q("A company plans a 2-for-1 split with a record date of Wednesday, May 13','''Q("A company plans a 2-for-1 split with a record date of Wednesday, June 3, 2026 and a payable date of Friday, June 12, 2026. No holidays fall nearby. When is the ex-date?","חברה מתכננת פיצול 2 ל-1, רשומה ביום רביעי 3 ביוני 2026, תשלום ביום שישי 12 ביוני 2026. אין חגים בסביבה. מתי תאריך האקס?",
[["Monday, June 15","יום שני, 15 ביוני"],["Wednesday, June 3","יום רביעי, 3 ביוני"],["Friday, June 12","יום שישי, 12 ביוני"],["Tuesday, June 2","יום שלישי, 2 ביוני"]],
"2 ל-1 היא חלוקה של 100%, יותר מ-25%. לכן האקס הוא יום העסקים שאחרי התשלום: יום שני.",["A28","A29"]),''')
# ---- exchange offer registration
w=R(w,'["The securities offered must be registered.","ניירות הערך המוצעים חייבים להיות רשומים.","b"]','["The bidder pays with shares of its own stock.","המציע משלם במניות שלו.","b"]')
w=R(w,"הצעת החלפה: משלמים בניירות ערך שחייבים להיות רשומים.","הצעת החלפה: משלמים בניירות ערך.")
s=R(s,'"הצעה שמשלמת בניירות ערך במקום במזומן היא הצעת החלפה, והיא כפופה לכללי הצעות רכש."','"הצעה שמשלמת בניירות ערך במקום במזומן היא הצעת החלפה."')
# ---- rights formula (bidi)
s=R(s,"• <b>עם זכויות</b> (<span class=en>cum-rights</span>, המניה עדיין כוללת את הזכות): (מחיר שוק − מחיר מימוש) ÷ (זכויות למניה + 1).","• <b>עם זכויות</b> (<span class=en>cum-rights</span>, המניה עדיין כוללת את הזכות): ההפרש בין מחיר השוק למחיר המימוש, חלקי מספר הזכויות למניה ועוד אחת.")
s=R(s,"• <b>בלי זכויות</b> (<span class=en>ex-rights</span>): (מחיר שוק − מחיר מימוש) ÷ זכויות למניה.","• <b>בלי זכויות</b> (<span class=en>ex-rights</span>): אותו הפרש, חלקי מספר הזכויות למניה.")
s=R(s,"למה +1? כי במחיר עם זכויות עוד יושב הערך של זכות אחת.","למה ועוד אחת? כי במחיר עם זכויות עוד יושב הערך של זכות אחת: המניה עם הזכות (50) = מניה בלי זכות (48) + זכות אחת (2).")
s=R(s,'"עם: (שוק − מימוש) ÷ (זכויות + 1). בלי: (שוק − מימוש) ÷ זכויות."','"עם: ההפרש חלקי (זכויות ועוד אחת). בלי: ההפרש חלקי זכויות."')
w=R(w,'def:"With: (market − subscription) ÷ (N + 1). Without: (market − subscription) ÷ N."','def:"With: the gap between market and subscription, divided by N plus one. Without: the same gap divided by N."')
# ---- street name registration l9
s=R(s,"ואם המניות בשם רחוב? רשום אצל החברה הברוקר, לא אתם.","ואם המניות בשם רחוב? אצל החברה רשומה Cede &amp; Co. של DTC, ואצל DTC רשום הברוקר. אתם רשומים רק אצל הברוקר.")
# ---- 5330 why
s=R(s,"• מותאמות: פקודות <b>קנייה</b> מוגבלות ופקודות <b>סטופ למכירה</b> (מתחת למחיר).<br>• לא מותאמות: מכירה מוגבלת וסטופ לקנייה.<br>דוגמה: קנייה מוגבלת של 100 מניות ב-60, פיצול 3 ל-2.<br>שלב 1:",
 "• מותאמות: פקודות <b>קנייה</b> מוגבלות ופקודות <b>סטופ למכירה</b>. שתיהן נמצאות מתחת למחיר השוק.<br>• לא מותאמות: מכירה מוגבלת וסטופ לקנייה (מעל המחיר).<br>למה? ביום האקס המחיר יורד מעצמו. פקודה שמתחת למחיר הייתה מתבצעת רק בגלל הירידה הזאת, לא בגלל שוק אמיתי.<br>דוגמה: קנייה מוגבלת של 100 מניות ב-60, פיצול 3 ל-2 (כלומר פי 1.5, כי 3 ÷ 2).<br>שלב 1:")
s=R(s,"בפועל, ברוקרים רבים פשוט מבטלים פקודות GTC בכל פעולה תאגידית.","בפועל, חלק מהברוקרים מבטלים פקודות GTC בפעולות תאגידיות.")
# ---- polish lessons
s=R(s,"בחלוקה של <b>25% או יותר</b> (רוב הפיצולים) זה אחרת:","בחלוקה של <b>25% או יותר</b> (כלומר, לפחות מניה חדשה אחת על כל 4; רוב הפיצולים) זה אחרת:")
s=R(s,"שלב 2: תאריך האקס: יום העסקים שאחרי 20 במרץ = יום שני, 23 במרץ.","שלב 2: תאריך האקס: יום העסקים שאחרי 20 במרץ = יום שני, 23 במרץ.<br>למה? המחיר יורד הרבה. אם האקס היה לפני שהמניות החדשות הגיעו, קונה היה משלם מחיר נמוך בלי לקבל אותן.")
s=R(s,"דוגמה של ה-IRS: 100 מניות, בסיס 1,500. אחרי 2 ל-1: 200 מניות, 7.50 למניה.","דוגמה של ה-IRS: 100 מניות, בסיס 1,500. פיצול 2 ל-1.<br>שלב 1: הבסיס הכולל (מה ששילמתם בסך הכל) נשאר 1,500.<br>שלב 2: 1,500 ÷ 200 = 7.50 למניה.")
s=R(s,"לכן המוכר מקבל <b>שטר חוב</b> (<span class=en>due bill</span>): התחייבות למסור לקונה את המניות החדשות.","לכן יש <b>שטר חוב</b> (<span class=en>due bill</span>): התחייבות של המוכר למסור לקונה את המניות החדשות.<br>דוגמה: רשומה 10 במרץ, אקס 23 במרץ. מכרתם 100 מניות ב-16 במרץ. ב-20 במרץ מגיעות אליכם 100 מניות חדשות, ואתם חייבים להעביר אותן לקונה.")
s=R(s,"• ההצעה חייבת להיות פתוחה לפחות <b>20 ימי עסקים</b>.","דוגמה: המניה ב-38, והמציע מציע 45 למניה על 30% מהמניות.<br>• ההצעה חייבת להיות פתוחה לפחות <b>20 ימי עסקים</b> (כלל 14e-1).")
s=R(s,"• אסור להגיש יותר מניות ממה שבאמת יש לכם נטו (<span class=en>short tendering</span>, כלל 14e-4).","• בהצעה <b>חלקית</b> (<span class=en>partial tender offer</span>), שקונה רק חלק מהמניות, מקצצים לכל מגיש באותו יחס. ובכל זאת, אסור להגיש יותר מניות ממה שבאמת יש לכם נטו (<span class=en>short tendering</span>, כלל 14e-4).")
s=R(s,"• ברכישה במזומן: האופציה הופכת לזכות לסכום מזומן קבוע.","• ברכישה במזומן: האופציה הופכת לזכות לסכום מזומן קבוע. דוגמה: קונים את החברה ב-50 במזומן. call במימוש 40 שווה עכשיו 10 למניה, ולא יותר.")
s=R(s,"• בעסקת מניות: מה שנמסר במימוש הופך לתמורה של המיזוג.","• בעסקת מניות: מה שנמסר במימוש (<span class=en>deliverable</span>) הופך לתמורה של המיזוג.")
s=R(s,"• חי <b>שנים</b>, לא שבועות.","• חי <b>שנים</b>, לא שבועות.<br>• בגלל הממתיק, המנפיק יכול לשלם ריבית נמוכה יותר על האג״ח.")
s=R(s,"• פיצול 2 ל-1: call אחד במימוש 50 הופך ל-<b>2 חוזים</b> במימוש 25,","• פיצול 2 ל-1: call אחד במחיר מימוש (<span class=en>strike price</span>) 50 הופך ל-<b>2 חוזים</b> במימוש 25,")
s=R(s,"בהצבעה <b>מצטברת</b> (<span class=en>cumulative</span>) אפשר לשים את כל הקולות על מועמד אחד.","בהצבעה <b>מצטברת</b> (<span class=en>cumulative</span>) אפשר לשים את כל הקולות על מועמד אחד.<br>דוגמה: 100 מניות, 3 מועמדים. רגילה: עד 100 לכל אחד. מצטברת: 300, ואפשר את כולם לאחד.")
s=R(s,"וגם <b>מדד הדאו</b>, שמשוקלל לפי מחיר, מתקן את המחלק שלו כדי שהפיצול לא יזיז את המדד.","וגם <b>מדד הדאו</b>, שמשוקלל לפי מחיר, מתקן את המחלק שלו כדי שהפיצול לא יזיז את המדד. למשל: 3 מניות ב-10, 20, 30, מחלק 3: המדד 20. אחרי פיצול 2 ל-1 של ה-30 (עכשיו 15), מחלק חדש 2.25: ‏45 ÷ 2.25 = 20.")
s=R(s,'"בחירת דירקטורים איננה עניין שגרתי מאז 2010, ולכן ברוקר לא מצביע בה בלי הוראות."','"בחירת דירקטורים איננה עניין שגרתי, ולכן ברוקר לא מצביע בה בלי הוראות."')
s=R(s,'[["A spin-off","פיצול חברה (spin-off)"],["A reverse split","איחוד מניות"],["A tender offer","הצעת רכש"],["A buyback","רכישה עצמית"]]','[["A spin-off","פיצול חברה (spin-off)"],["A forward stock split","פיצול מניות"],["A tender offer","הצעת רכש"],["A buyback","רכישה עצמית"]]')
s=R(s,'[["It rises from $2.00 to about $2.22","עולה מ-2.00 לבערך 2.22"]','[["It rises from $2.00 to $2.22","עולה מ-2.00 ל-2.22"]')
# ---- exam test-wiseness
s=R(s,'[["An exchange offer","הצעת החלפה"],["A margin call","קריאת מרג\'ין"],["A DK notice","הודעת DK"],["A buy-in","קנייה כפויה"]]','[["A tender offer","הצעת רכש"],["A margin call","קריאת מרג\'ין"],["A DK notice from a broker","הודעת DK של ברוקר"],["A buy-in","קנייה כפויה"]]')
s=R(s,'[["Mandatory with choice","חובה עם בחירה"],["Voluntary","רשות"],["Mandatory with no choice","חובה בלי בחירה"],["Not a corporate action","לא פעולה תאגידית"]]','[["Mandatory with choice","חובה עם בחירה"],["Voluntary","רשות"],["Mandatory","חובה"],["Not a corporate action","לא פעולה תאגידית"]]')
s=R(s,'[["$18","$18"],["$0.50","$0.50"],["$3","$3"],["$6","$6"]]','[["$18","$18"],["$0.50","$0.50"],["$3","$3"],["$21","$21"]]')
s=R(s,'["A market order filled today","פקודת שוק שבוצעה היום"]','["A buy stop limit order","פקודת סטופ לימיט לקנייה"]')
s=R(s,'[["Do not lower the price for a cash dividend","לא להוריד את המחיר בגלל דיבידנד במזומן"],["Do not raise the share count for a split","לא להגדיל את הכמות בגלל פיצול"]','[["Do not reduce the price for a dividend","לא להוריד את המחיר בגלל דיבידנד"],["Do not raise the share count for a split","לא להגדיל את מספר המניות בפיצול"]')
s=R(s,'[["1 call on 150 shares at $30","call אחד על 150 מניות במימוש 30"],["2 calls on 100 shares at $22.50","2 אופציות call על 100 מניות במימוש 22.50"],["1 call on 100 shares at $30","call אחד על 100 מניות במימוש 30"],["1 call on 150 shares at $45","call אחד על 150 מניות במימוש 45"]]',
 '[["1 call on 150 shares at $30","call אחד על 150 מניות במימוש 30"],["2 calls on 100 shares at $22.50","2 אופציות call על 100 מניות במימוש 22.50"],["2 calls on 100 shares at $30","2 אופציות call על 100 מניות במימוש 30"],["1 call on 100 shares at $45","call אחד על 100 מניות במימוש 45"]]')
s=R(s,'[["40 shares","40 מניות"],["10 shares","10 מניות"],["20 shares","20 מניות"],["30 shares","30 מניות"]]','[["40 shares","40 מניות"],["10 shares","10 מניות"],["20 shares","20 מניות"],["80 shares","80 מניות"]]')
s=R(s,'["Monday, May 10","יום שני, 10 במאי"]','["Tuesday, May 25","יום שלישי, 25 במאי"]')
s=R(s,'["The day after the payable date","היום שאחרי תאריך התשלום"]','["Wednesday, the day after","יום רביעי, יום אחרי"]')
s=R(s,'[["Notice of a dividend, split or rights offering","הודעה על דיבידנד, פיצול או הנפקת זכויות"],["A copy of its annual report","עותק של הדוח השנתי"]','[["Notice of a stock split or dividend","הודעה על פיצול מניות או דיבידנד"],["A copy of its most recent annual report","עותק של הדוח השנתי האחרון"]')
s=R(s,'[["The broker may not be able to tender the shares","ייתכן שהברוקר לא יוכל להגיש את המניות"],["The offer is extended for this customer","ההצעה מוארכת ללקוח הזה"],["The shares are tendered automatically","המניות מוגשות אוטומטית"],["FINRA forwards the instructions","FINRA מעבירה את ההוראות"]]',
 '[["The shares may not be tendered in time","ייתכן שהמניות לא יוגשו בזמן"],["The issuer must extend the offer for him","המנפיק חייב להאריך לו את ההצעה"],["The shares are tendered automatically","המניות מוגשות אוטומטית"],["FINRA may forward the instructions","ייתכן ש-FINRA תעביר את ההוראות"]]')
s=R(s,'[["10 business days","10 ימי עסקים"],["20 business days","20 ימי עסקים"],["5 calendar days","5 ימים קלנדריים"],["30 calendar days","30 ימים קלנדריים"]]','[["10 business days","10 ימי עסקים"],["20 business days","20 ימי עסקים"],["15 business days","15 ימי עסקים"],["30 calendar days","30 ימים קלנדריים"]]')
s=R(s,'["Any amount, since some will be prorated","כל כמות, כי חלק יקוצץ בכל מקרה"]','["Any amount it wants","כל כמות שהוא רוצה"]')
s=R(s,'[["Cash, shares of the buyer, or both","מזומן, מניות של הרוכשת, או שניהם"],["Only a long-term warrant","רק כתב אופציה ארוך טווח"],["Nothing until a proxy vote","כלום עד הצבעה באסיפה"],["New shares of the target","מניות חדשות של החברה הנרכשת"]]',
 '[["Cash, buyer\'s shares, or a mix","מזומן, מניות של הרוכשת, או שילוב"],["Only a long-term warrant on the buyer","רק כתב אופציה ארוך טווח על הרוכשת"],["Nothing until a proxy vote","כלום עד הצבעה באסיפה"],["New shares of the target company","מניות חדשות של החברה הנרכשת"]]')
s=R(s,'[["$7,500","$7,500"],["$9,000","$9,000"],["$10,000","$10,000"],["$6,750","$6,750"]]','[["$7,500","$7,500"],["$9,000","$9,000"],["$2,500","$2,500"],["$6,750","$6,750"]]')
s=R(s,'[["A holder\'s right to buy new shares before the public","זכות של מחזיק לקנות מניות חדשות לפני הציבור"]','[["A right to buy new shares before others","זכות לקנות מניות חדשות לפני אחרים"]')
s=blk(s,'Q("A stock trades ex-rights at $36.','''Q("A stock trades ex-rights at $39. The subscription price is $30, and 3 rights buy one new share. What is one right worth?","מניה נסחרת בלי זכויות ב-39. מחיר המימוש 30, ו-3 זכויות קונות מניה חדשה. כמה שווה זכות אחת?",
[["$3.00","$3.00"],["$2.25","$2.25"],["$9.00","$9.00"],["$4.50","$4.50"]],
"שלב 1: 39 − 30 = 9. שלב 2: בלי זכויות מחלקים במספר הזכויות, בלי להוסיף אחת: 9 ÷ 3 = 3.00. (2.25 מחלק ב-4 בטעות.)",["B30","B31"]),''')
s=blk(s,'Q("A shareholder with 800 shares','''Q("A shareholder with 900 shares gets one right per share; 6 rights plus $20 buy one new share. How many new shares can she buy?","לבעלת מניות 900 מניות, וזכות אחת לכל מניה; 6 זכויות ועוד 20 דולר קונים מניה חדשה. כמה מניות חדשות היא יכולה לקנות?",
[["150","150"],["900","900"],["45","45"],["5,400","5,400"]],
"שלב 1: 900 מניות = 900 זכויות. שלב 2: 900 ÷ 6 = 150 מניות חדשות, ב-20 דולר כל אחת.",["B13","B69"]),''')
s=R(s,'[["A standby underwriter","חתם בכוננות"],["The transfer agent","סוכן ההעברות"],["DTC","DTC"],["FINRA","FINRA"]]','[["A standby underwriter","חתם בכוננות"],["The transfer agent","סוכן ההעברות"],["The subscription agent","סוכן המימוש"],["The issuer\'s auditor","רואה החשבון של המנפיק"]]')
s=R(s,'[["As a sweetener that lets the issuer pay less interest","כממתיק שמאפשר למנפיק לשלם פחות ריבית"]','[["To let the issuer pay a lower coupon","כדי שהמנפיק ישלם ריבית נמוכה יותר"]')
s=R(s,'["Because SEC rules require them","כי כללי ה-SEC מחייבים"]','["Because SEC rules require them for bonds","כי כללי ה-SEC מחייבים אותם באג״ח"]')
s=R(s,'["The Form 1099","טופס 1099"]','["The annual Form 1099","טופס 1099 השנתי"]')
s=R(s,'[["Forward them promptly to the beneficial owners","להעביר אותם מהר לבעלים המוטבים"],["Vote all the shares as management asks","להצביע בכל המניות כמו שההנהלה מבקשת"],["Keep them until a customer asks","לשמור אותם עד שלקוח מבקש"]',
 '[["Send them on to the beneficial owners","להעביר אותם לבעלים המוטבים"],["Vote all the shares as management asks","להצביע בכל המניות כמו שההנהלה מבקשת"],["Keep them on file until a customer asks","לשמור אותם בתיק עד שלקוח מבקש"]')
s=R(s,'["Proxy forwarding","העברת חומרי הצבעה"]','["Plurality voting","הצבעת רוב יחסי"]')
open(P+"ch14.js","w").write(s)
# words
w=R(w,'["Open GTC orders on the stock are canceled.","פקודות GTC פתוחות על המניה מבוטלות.",1]','["Rule 5330 cancels open orders on the stock.","כלל 5330 מבטל פקודות פתוחות על המניה.",1]')
w=R(w,'["Open orders on the stock are canceled.","פקודות פתוחות על המניה מבוטלות.","b"]','["Rule 5330 cancels open orders on the stock.","כלל 5330 מבטל פקודות פתוחות על המניה.","b"]')
w=R(w,'def:"On the ex-date, open buy orders and sell stops are changed for dividends and splits; reverse splits cancel them."','def:"On the ex-date, open buy limit and sell stop orders are changed for dividends and splits; reverse splits cancel them."')
w=R(w,'["exchange offer","הצעת החלפה","exchange offer = תשלום בניירות."],\n','')
for a,b in [('"Mandatory corporate action":{pr:"מֶנְדַּטוֹרִי"','"Mandatory corporate action":{pr:"מֶנְדַּטוֹרִי קוֹרְפּוֹרֵט אֶקְשֶׁן"'),('"Voluntary corporate action":{pr:"וָולוּנְטֶרִי"','"Voluntary corporate action":{pr:"וָולוּנְטֶרִי קוֹרְפּוֹרֵט אֶקְשֶׁן"'),('"Reverse stock split":{pr:"רִיוֶורְס סְפְּלִיט"','"Reverse stock split":{pr:"רִיוֶורְס סְטוֹק סְפְּלִיט"'),('"Voting instruction form":{pr:"ווֹטִינְג אִינְסְטְרַקְשֶׁן"','"Voting instruction form":{pr:"ווֹטִינְג אִינְסְטְרַקְשֶׁן פוֹרְם"')]:
    w=R(w,a,b)
open(P+"ch14_words.js","w").write(w); print("ok")
