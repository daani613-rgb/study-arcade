P="/home/claude/sie/ch13/"
s=open(P+"ch13.js").read(); w=open(P+"ch13_words.js").read()
def R(t,a,b,n=1):
    assert t.count(a)==n,(a[:90],t.count(a)); return t.replace(a,b)
def blk(t,start,new):
    assert t.count(start)==1,start
    i=t.index(start); j=t.index("\nQ(",i+3); return t[:i]+new+t[j:]
# facts C1 business day
s=R(s,'T("Business day","יום עסקים","יום שבו גם השוק וגם הבנקים פתוחים; בלי סופי שבוע וחגים.",["A61","A63"])','T("Business day","יום עסקים","יום מסחר רגיל, בלי סופי שבוע וחגים. לסליקה צריך גם בנקים פתוחים: ב-Columbus Day וב-Veterans Day אין סליקה, אבל לספירת התשלום של Reg T הם כן ימי עסקים.",["A61","A63","A64"])')
w=R(w,'def:"A date when both markets and banks are open; weekends and holidays are skipped."','def:"A weekday that is not a holiday. Settlement also needs banks open: Columbus Day and Veterans Day are not settlement days, but they still count for Regulation T payment."')
s=R(s,"מקרה מיוחד: ב-Columbus Day וב-Veterans Day הבורסה <b>פתוחה</b>, אבל הבנקים <b>סגורים</b>. לכן אלה לא ימי סליקה.","מקרה מיוחד: ב-Columbus Day וב-Veterans Day הבורסה <b>פתוחה</b>, אבל הבנקים <b>סגורים</b>. לכן אלה לא ימי סליקה. (לספירת התשלום של Reg T, בשיעור 7, הם כן נספרים.)")
# clearing terminology: התאמה
s=R(s,'he:"סליקה וסילוק: NSCC, ‏DTC, ‏OCC, ‏FICC"','he:"התאמה וסליקה: NSCC, ‏DTC, ‏OCC, ‏FICC"')
s=R(s,"• <b>סילוק</b> (<span class=en>clearing</span>): משווים את פרטי העסקה בין שני הברוקרים ומכינים הוראות.<br>• <b>סליקה</b> (<span class=en>settlement</span>): הכסף והניירות באמת עוברים.<br>הסילוק בא קודם.",
 "• <b>התאמה</b> (<span class=en>clearing</span>): משווים את פרטי העסקה בין שני הברוקרים ומכינים הוראות.<br>• <b>סליקה</b> (<span class=en>settlement</span>): הכסף והניירות באמת עוברים.<br>דוגמה: קניתם 100 מניות ביום שני. בערב שני הברוקרים משווים: 100 מניות, אותו מחיר? זו ההתאמה. ביום שלישי הכסף יוצא והמניות נכנסות: זו הסליקה.<br>ההתאמה באה קודם.")
s=R(s,'T("Clearing","סילוק","השוואת פרטי העסקה והכנת הוראות; בא לפני הסליקה.",["B6"])','T("Clearing","התאמה","השוואת פרטי העסקה והכנת הוראות; באה לפני הסליקה.",["B6"])')
s=R(s,'Q("Which comes first after a trade: clearing or settlement?","מה בא קודם אחרי עסקה: סילוק או סליקה?",\n[["Clearing, then settlement","סילוק, ואז סליקה"],["Settlement, then clearing","סליקה, ואז סילוק"]',
 'Q("Which comes first after a trade: clearing or settlement?","מה בא קודם אחרי עסקה: התאמה (clearing) או סליקה (settlement)?",\n[["Clearing, then settlement","התאמה, ואז סליקה"],["Settlement, then clearing","סליקה, ואז התאמה"]')
s=R(s,'"סילוק משווה את פרטי העסקה ומכין הוראות. הסליקה היא ההעברה בפועל, אחריו."','"ההתאמה (clearing) משווה את פרטי העסקה ומכינה הוראות. הסליקה (settlement) היא ההעברה בפועל, אחריה."')
s=R(s,"• <b>FICC</b>: סולקת וסולקת אג״ח ממשלתיות.","• <b>FICC</b>: עושה התאמה וסליקה לאג״ח ממשלתיות (אג״ח האוצר).")
s=R(s,"היא גם מקזזת (<span class=en>CNS netting</span>).","היא גם מקזזת (<span class=en>CNS, Continuous Net Settlement</span>).")
s=R(s,'T("NSCC","NSCC","הצד הנגדי המרכזי לעסקאות בין ברוקרים; מקזז לכל ברוקר פוזיציה אחת ביום.",["B12","B13"])','T("NSCC","NSCC","הצד הנגדי המרכזי לעסקאות בין ברוקרים; מקזזת לכל ברוקר פוזיציה אחת ביום.",["B12","B13"])')
s=R(s,'T("DTC","DTC","המאגר המרכזי; מחזיק ניירות ומעביר ברישום.",["B16","B17"])','T("DTC","DTC","המאגר המרכזי; מחזיקה ניירות ומעבירה ברישום.",["B16","B17"])')
s=R(s,'"DTC הוא המאגר: מחזיק ניירות ומעביר אותם ברישום.','"DTC היא המאגר: מחזיקה ניירות ומעבירה אותם ברישום.')
s=R(s,'"OCC הוא הצד הנגדי והמבטיח של אופציות רשומות. DTC הוא המאגר, ו-FICC לאג״ח ממשלתיות."','"OCC הוא הצד הנגדי והמבטיח של אופציות רשומות. DTC היא המאגר, ו-FICC לאג״ח ממשלתיות."')
# DK wording
s=R(s,"ברוקר שלח אישור על עסקה, והצד השני לא מכיר אותה. שולחים הודעת DK. לצד השני יש <b>יום עסקים אחד</b> לאשר או לדחות. שתיקה נחשבת כ-DK.","ברוקר שלח אישור על עסקה, והצד השני לא החזיר תשובה. הברוקר שולח הודעת DK. לצד השני יש <b>יום עסקים אחד</b> לאשר או לדחות (\\\"לא מכיר\\\"). שתיקה נחשבת כ-DK.")
w=R(w,'def:"\\"Don\'t know\\": the other firm does not recognize the trade; one business day to answer."','def:"Notice from the confirming firm asking the other side to confirm or \'don\'t know\' the trade within one business day."')
# confirmation contents
s=R(s,"בו: תאריך ושעה, הנייר, המחיר והכמות, אם הברוקר פעל כסוכן או כצד, ובאג״ח גם התשואה והריבית שנצברה.","בו: התאריך (והשעה, או שתימסר לפי בקשה), הנייר, המחיר והכמות, אם הברוקר פעל כסוכן או כצד, ובאג״ח גם התשואה. באישור על אג״ח מוניציפלית (כלל G-15) גם הריבית שנצברה ותאריך הסליקה.")
s=R(s,"אישור בכתב <b>עד סיום העסקה, או לפני</b> (כלל 10b-10).","אישור בכתב <b>עד סיום העסקה (בדרך כלל יום הסליקה), או לפני</b> (כלל 10b-10).")
# learner polish
s=R(s,"• חוב קטן, <b>1,000 דולר או פחות</b>, הברוקר רשאי לא לטפל בו.","• חוב קטן, <b>1,000 דולר או פחות</b> (<span class=en>de minimis</span>, סכום זניח), הברוקר רשאי לא לטפל בו.")
s=R(s,'T("Stock power","stock power",','T("Stock power","ייפוי כוח להעברה (stock power)",')
s=R(s,'T("Freeriding","freeriding",','T("Freeriding","קנייה בלי תשלום (freeriding)",')
s=R(s,"למשל, מי שחייב את הכסף או את המניה היום.","למשל, מי שצריך שהמניות יימסרו כבר היום.")
s=R(s,"• תעודה פגומה לא תקינה עד שמאשרים אותה.","• תעודה פגומה לא תקינה עד שהנאמן, הרשם, סוכן ההעברות או המנפיק מאשרים אותה.")
# test-wiseness: exam/check fixes
s=R(s,'["With payment by T+3, as usual","עם תשלום עד T+3, כרגיל"]','["Only through a different broker-dealer","רק דרך ברוקר-דילר אחר"]')
s=R(s,'Q("Which of these is excluded from SEC Rule 15c6-1?","מה מהבאים מוחרג מכלל 15c6-1 של ה-SEC?",','Q("The SEC\'s standard settlement cycle rule excludes some securities. Which of these is excluded?","כלל מחזור הסליקה הרגיל של ה-SEC מחריג כמה סוגי ניירות. איזה מהם מוחרג?",')
s=blk(s,'Q("How are shares held when they are registered with the issuer','''Q("Shares are held in street name. Who is the beneficial owner?","המניות מוחזקות בשם רחוב. מי הבעלים המוטב?",
[["The customer","הלקוח"],["The broker-dealer","הברוקר-דילר"],["The transfer agent","סוכן ההעברות"],["The issuer","החברה המנפיקה"]],
"בשם רחוב הברוקר רשום אצל המנפיק, אבל הלקוח הוא הבעלים המוטב ברישומי הברוקר.",["B28","B29"]),''')
s=blk(s,'Q("A customer sells stock regular way on Friday, December 11, 2026.','''Q("A customer sells stock regular way on Friday, March 5, 2027. No holidays fall in the next two weeks. When does the trade settle?","לקוח מוכר מניה בסליקה רגילה ביום שישי, 5 במרץ 2027. אין חגים בשבועיים הקרובים. מתי העסקה נסלקת?",
[["Monday, March 8","יום שני, 8 במרץ"],["Tuesday, March 9","יום שלישי, 9 במרץ"],["Wednesday, March 10","יום רביעי, 10 במרץ"],["Thursday, March 11","יום חמישי, 11 במרץ"]],
"T+1 בימי עסקים: שבת וראשון לא נספרים, אז הסליקה ביום שני.",["A61","A78"]),''')
s=R(s,'[["Friday","יום שישי"],["Monday","יום שני"],["Thursday","יום חמישי"],["Tuesday","יום שלישי"]]','[["Friday","יום שישי"],["Monday","יום שני"],["Tuesday","יום שלישי"],["Wednesday","יום רביעי"]]')
s=R(s,'[["Thursday","יום חמישי"],["Friday","יום שישי"],["Wednesday","יום רביעי"],["Tuesday","יום שלישי"]]','[["Thursday","יום חמישי"],["Wednesday","יום רביעי"],["Tuesday","יום שלישי"],["Monday","יום שני"]]')
s=R(s,'[["Monday","יום שני"],["Friday","יום שישי"],["Thursday","יום חמישי"],["Tuesday","יום שלישי"]]','[["Monday","יום שני"],["Friday","יום שישי"],["Thursday","יום חמישי"],["Wednesday","יום רביעי"]]')
s=R(s,'[["Wednesday, the next business day","יום רביעי, יום העסקים הבא"],["Tuesday, the exercise date","יום שלישי, יום המימוש"],["Thursday, two business days later","יום חמישי, שני ימי עסקים אחר כך"],["Friday, three business days later","יום שישי, שלושה ימי עסקים אחר כך"]]',
 '[["Wednesday, the next business day","יום רביעי, יום העסקים הבא"],["Thursday, two business days later","יום חמישי, שני ימי עסקים אחר כך"],["Friday, three business days later","יום שישי, שלושה ימי עסקים אחר כך"],["Monday, four business days later","יום שני, ארבעה ימי עסקים אחר כך"]]')
s=R(s,'["The market maker","עושה השוק"]','["The issuer","החברה המנפיקה"]')
s=R(s,'[["Cash","במזומן"],["Regular way","רגילה"]','[["Cash settlement","סליקה במזומן"],["Regular way","רגילה"]')
s=R(s,'["Five business days","חמישה ימי עסקים"]','["Same day","באותו יום"]')
s=R(s,'Q("An institutional seller will deliver securities only when payment is received. What is this called?","מוכר מוסדי ימסור ניירות רק כשהתשלום מגיע. איך זה נקרא?",','Q("An institutional customer is selling. Its custodian hands over the securities only as the cash comes in. From the seller\'s side, what is this called?","לקוח מוכר מוסדי. הבנק המשמורן שלו מוסר את הניירות רק ברגע שהכסף נכנס. איך זה נקרא מצד המוכר?",')
s=R(s,'Q("What is the Regulation T payment period under today\'s T+1 settlement?","מהי תקופת התשלום של Regulation T, במחזור הסליקה של היום (T+1)?",','Q("Today, how long is the Regulation T payment period, counted from the trade date?","כמה זמן נמשכת היום תקופת התשלום של Regulation T, כשסופרים מתאריך העסקה?",')
open(P+"ch13.js","w").write(s)
# words
for a,b in [('def:"State and local debt clears T+1 under MSRB rules, not the SEC rule."','def:"State and local debt settles T+1 under MSRB rules, not the SEC rule."'),
('def:"U.S. government notes and bonds close T+1 by market practice."','def:"U.S. government notes and bonds settle T+1 by market practice."'),
('def:"Premiums, and shares delivered on exercise, close T+1."','def:"Premiums, and shares delivered on exercise, settle T+1."'),
('def:"Closing on the same day as the trade (T+0)."','def:"Completing the exchange on the same day as the trade (T+0)."'),
('["clearing","סילוק","clearing = לפני הסליקה."]','["clearing","התאמה (clearing)","clearing = לפני הסליקה."]'),
('["Assigns an exercise notice to a short put writer.","מקצה הודעת מימוש לכותב put.",2]','["Assigns exercise notices to clearing firms with short option positions.","מקצה הודעות מימוש לחברות סליקה עם פוזיציות כתיבה.",2]'),
('["Guarantees broker-to-broker stock and bond trades will settle.","מבטיח שעסקאות מניות ואג״ח בין ברוקרים ייסלקו.",1]','["Guarantees broker-to-broker stock, corporate and municipal bond trades will settle.","מבטיח שעסקאות בין ברוקרים במניות, באג״ח חברות ובאג״ח מוניציפליות ייסלקו.",1]'),
('why:"שם רחוב: הברוקר רשום אצל החברה, הלקוח הוא הבעלים המוטב.','why:"שם רחוב: הברוקר רשום אצל החברה (בפועל לרוב Cede & Co., בשם הברוקרים), הלקוח הוא הבעלים המוטב.')]:
    w=R(w,a,b)
open(P+"ch13_words.js","w").write(w); print("ok")
