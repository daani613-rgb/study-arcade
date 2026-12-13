import re
P="/home/claude/sie/ch12/"
s=open(P+"ch12.js").read(); w=open(P+"ch12_words.js").read(); f=open(P+"f12_generators.js").read()
def R(t,a,b,n=1):
    assert t.count(a)==n,(a[:80],t.count(a)); return t.replace(a,b)
def opts(t,a,b): return R(t,a,b)
def blk(t,start,new):
    assert t.count(start)==1,start
    i=t.index(start); j=t.index("\nQ(",i+3) if "\nQ(" in t[i+3:] else None
    k=t.index("\n]\n};",i) if j is None else j
    return t[:i]+new+t[k:]
# ---------- lessons: learner + facts ----------
s=R(s,"<br>• <b>דיבידנד רגיל</b> משולם לפי לוח קבוע, לרוב כל רבעון.","<br>• <b>דיבידנד שוטף</b> (<span class=en>regular dividend</span>) משולם לפי לוח קבוע, לרוב כל רבעון.")
s=R(s,"6,600 ÷ 220 = 30 דולר למניה.<br>","6,600 ÷ 220 = 30 דולר למניה.<br>שלב 3: אם קניתם ב-33, הבסיס הכולל נשאר 6,600, והבסיס למניה יורד ל-30.<br>")
s=R(s,"למשל מניות של חברה בת. נדיר.","למשל מניות של חברה בת (<span class=en>subsidiary</span>). נדיר.")
s=R(s,"• <b>מניה בכורה</b> (<span class=en>preferred</span>)","• <b>מניית בכורה</b> (<span class=en>preferred</span>)")
s=R(s,"<b>קרנות</b> מחלקות שני סוגים:","<b>קרנות נאמנות</b> (<span class=en>mutual funds</span>) מחלקות שני סוגים:")
s=R(s,"מניירות שהקרן מכרה ברווח. ממוסה כ<b>רווח לטווח ארוך</b>,","מרווחי הון נטו לטווח ארוך על ניירות שהקרן מכרה. ממוסה כ<b>רווח לטווח ארוך</b> (<span class=en>long-term</span>, שיעור 7),")
s=R(s,"הדירקטוריון מאשר את הדיבידנד וקובע את התאריכים.","הדירקטוריון מאשר את הדיבידנד וקובע את תאריך הרשומה ואת תאריך התשלום.",2)
s=R(s,"דוגמה: תאריך הרשומה יום שני, 16 במרץ.","דוגמה: תאריך הרשומה יום שני, 16 במרץ 2026.")
s=R(s,"(חלוקה גדולה מאוד, 25% או יותר:","(חלוקה גדולה מאוד, 25% או יותר משווי המניה:")
s=R(s,"הוא אחוז קבוע מהערך הנקוב.","הוא אחוז קבוע מהערך הנקוב (<span class=en>par value</span>).")
i=s.index('{he:"<b>סדר התשואות</b>'); j=s.index("\n",i)
s=s[:i]+'''{he:"<b>סדר התשואות</b>, מהנמוכה לגבוהה.<br>דוגמה: אג״ח בקופון 6%, ל-10 שנים, שאפשר לפדות בפדיון מוקדם בעוד 5 שנים, נקנית ב-900 (בניכיון).<br>• הכי נמוך: הקופון, 6.00%.<br>• אחריו: התשואה השוטפת, 60 ÷ 900 = 6.67%.<br>• אחריה: התשואה לפדיון (YTM), ‏7.45%.<br>• הכי גבוה: התשואה לפדיון מוקדם (YTC), ‏8.54%. הרווח של 100 עד הנקוב מגיע תוך 5 שנים במקום 10.<br>בפרמיה הסדר מתהפך. מהנמוכה לגבוהה: YTC, ואז YTM, ואז שוטפת, ואז קופון.<br>בנקוב: כולן שוות.<br><b>התשואה הגרועה ביותר</b> (<span class=en>yield to worst</span>): הנמוכה מבין YTM ו-YTC. בפרמיה זו בדרך כלל YTC.",c:["A52","A53","A54","A55","A51","A56","A79"]},'''+s[j:]
s=R(s,"שלב 3: ÷ 40 = 20%.","שלב 3: 8 ÷ 40 = 20%.")
s=R(s,"(36 − 40 + 2) ÷ 40 = −2 ÷ 40 = <bdi dir=ltr>−5%</bdi>.","(36 − 40 + 2) ÷ 40 = −2 ÷ 40 = −5%.")
s=R(s,"קניתם את אותה מניה כמה פעמים, ומוכרים רק חלק.","קניתם את אותה מניה כמה פעמים, כמה מנות (<span class=en>lots</span>), ומוכרים רק חלק.")
s=R(s,"קנייה ב-31 בינואר 2025 ומכירה ב-29 בינואר 2026: קצר.","קנייה ב-15 ביולי 2025: מכירה ב-15 ביולי 2026 היא עדיין טווח קצר (שנה בדיוק, לא יותר). מכירה ב-16 ביולי 2026: טווח ארוך.")
s=R(s,"• <b>דיבידנד מוכר</b> (<span class=en>qualified dividend</span>)","• <b>דיבידנד מוּכָּר</b> (<span class=en>qualified dividend</span>)")
s=R(s,"התנאי במניה רגילה:","התנאי במניה רגילה (<span class=en>common stock</span>):")
s=R(s,"השאר עובר לשנים הבאות.<br>דוגמה: הפסד נטו","השאר עובר לשנים הבאות (<span class=en>carryforward</span>).<br>דוגמה: הפסד נטו")
s=R(s,"וקניתם מניה זהה <b>30 יום לפני או אחרי</b> המכירה.","וקניתם מניה זהה (<span class=en>substantially identical</span>) <b>בתוך 30 יום לפני המכירה או אחריה</b>.")
s=R(s,"• <b>מתנה</b> (<span class=en>gift</span>): המקבל לוקח את הבסיס של הנותן.","• <b>מתנה</b> (<span class=en>gift</span>): המקבל לוקח את הבסיס של הנותן (לחישוב רווח).")
s=R(s,"• <b>S&amp;P 500</b>: כ-500 חברות","• <b>S&amp;P&nbsp;500</b>: כ-500 חברות")
s=R(s,"• <b>Dow Jones Industrial Average</b>: 30 חברות גדולות. משוקלל לפי <b>מחיר</b> המניה.","• <b>Dow Jones Industrial Average</b>: משוקלל לפי <b>מחיר</b> המניה. 30 חברות גדולות.")
s=R(s,"• <b>Russell 2000</b>: כ-2,000 חברות <b>קטנות</b>.","• <b>Russell&nbsp;2000</b>: כ-2,000 חברות <b>קטנות</b> (<span class=en>small-cap</span>).")
s=R(s,"• <b>Wilshire 5000</b>:","• <b>Wilshire&nbsp;5000</b>:")
s=R(s,"שוק <b>האג״ח</b> בדירוג השקעה.","שוק <b>האג״ח</b> בדירוג השקעה (<span class=en>investment-grade</span>).")
s=R(s,"ה-S&amp;P 500 עלה 10%, וה-Russell 2000 עלה 15%.","מדד S&amp;P&nbsp;500 עלה 10%, ומדד Russell&nbsp;2000 עלה 15%.")
s=R(s,"שלב 1: מול S&amp;P 500 היא נראית טוב: +2%.","שלב 1: מול S&amp;P&nbsp;500 היא נראית טוב: +2%.")
s=R(s,"שלב 2: אבל המדד המתאים למניות קטנות הוא Russell 2000: היא פיגרה ב-3%.<br>ההפרש מול המדד נקרא לפעמים <b>אלפא</b> (<span class=en>alpha</span>). 2% = 200 נקודות בסיס.","שלב 2: אבל המדד המתאים למניות קטנות הוא Russell&nbsp;2000: היא פיגרה ב-3%.<br>ההפרש מול המדד נקרא לפעמים <b>אלפא</b> (<span class=en>alpha</span>). מול S&amp;P&nbsp;500 ההפרש הוא +2%, כלומר 200 נקודות בסיס. מול Russell&nbsp;2000 הוא −3%, כלומר −300.")
# ---------- checks ----------
s=R(s,'[["It lowers his cost basis and is not taxed now","היא מקטינה את הבסיס שלו ואינה ממוסה עכשיו"],["It is taxed now as ordinary income","היא ממוסה עכשיו כהכנסה רגילה"],["It raises his cost basis by that amount","היא מגדילה את הבסיס שלו באותו סכום"]',
 '[["It lowers his cost basis and is not taxed now","היא מקטינה את הבסיס שלו ואינה ממוסה עכשיו"],["It is taxed now as ordinary income, like interest","היא ממוסה עכשיו כהכנסה רגילה, כמו ריבית"],["It raises his cost basis and is not taxed now","היא מגדילה את הבסיס שלו ואינה ממוסה עכשיו"]')
s=R(s,'["Bid and ask","bid ו-ask"]','["The bid price and the ask price","מחיר ה-bid ומחיר ה-ask"]')
s=R(s,'["520 shares at $23.08","520 מניות ב-23.08 דולר"]','["500 shares at $24","500 מניות ב-24 דולר"]')
s=R(s,'["They are tax-free until the shares are sold","הם פטורים ממס עד שמוכרים את המניות"]','["They are taxable only when the shares are sold","הם ממוסים רק כשהמניות נמכרות"]')
s=R(s,'["They are taxed only at the holder\'s death","הם ממוסים רק במות המחזיק"]','["They are tax-free because no cash was received","הם פטורים ממס כי לא התקבל מזומן"]')
s=R(s,'[["Thursday, the record date itself","יום חמישי, תאריך הרשומה עצמו"],["Wednesday, one business day earlier","יום רביעי, יום עסקים אחד לפני"],["Tuesday, two business days earlier","יום שלישי, שני ימי עסקים לפני"],["Friday, one business day later","יום שישי, יום עסקים אחד אחרי"]]',
 '[["Thursday, the same day as the record date","חמישי, אותו יום כמו תאריך הרשומה"],["Wednesday, one business day before the record date","רביעי, יום עסקים אחד לפני תאריך הרשומה"],["Tuesday, two business days before the record date","שלישי, שני ימי עסקים לפני"],["Friday, one business day after the record date","שישי, יום עסקים אחד אחרי"]]')
s=R(s,'["She receives half of it","היא מקבלת חצי ממנו"]','["No, the dividend is canceled for that trade","לא, הדיבידנד מבוטל לעסקה הזו"]')
s=R(s,'["About $62.40","בערך 62.40"]','["About $64.80","בערך 64.80"]')
s=R(s,'[["50","50"],["5","5"],["0.5","0.5"],["40","40"]]','[["50","50"],["5","5"],["500","500"],["0.5","0.5"]]')
s=R(s,'Q("A stock pays $0.30 a quarter and trades at $40. What is its dividend yield?","מניה משלמת 0.30 דולר כל רבעון ונסחרת ב-40. מה תשואת הדיבידנד?",\n[["3%","3%"],["0.75%","0.75%"],["1.2%","1.2%"],["4%","4%"]],\n"שלב 1: דיבידנד שנתי: 0.30 × 4 = 1.20. שלב 2: 1.20 ÷ 40 = 3%. (0.75% שוכח להכפיל ב-4.)"',
 'Q("A stock pays $0.45 a quarter and trades at $36. What is its dividend yield?","מניה משלמת 0.45 דולר כל רבעון ונסחרת ב-36. מה תשואת הדיבידנד?",\n[["5%","5%"],["1.25%","1.25%"],["1.8%","1.8%"],["4%","4%"]],\n"שלב 1: דיבידנד שנתי: 0.45 × 4 = 1.80. שלב 2: 1.80 ÷ 36 = 5%. (1.25% שוכח להכפיל ב-4.)"')
s=R(s,'[["Coupon, current yield, YTM, YTC","קופון, שוטפת, YTM, ‏YTC"],["YTC, YTM, current yield, coupon","YTC, ‏YTM, שוטפת, קופון"],["Coupon, YTM, current yield, YTC","קופון, YTM, שוטפת, YTC"],["Current yield, coupon, YTC, YTM","שוטפת, קופון, YTC, ‏YTM"]]',
 '[["Coupon, current yield, YTM, YTC","קופון, שוטפת, YTM, ‏YTC"],["YTC, YTM, current yield, coupon","YTC, ‏YTM, שוטפת, קופון"],["Coupon, current yield, YTC, YTM","קופון, שוטפת, YTC, ‏YTM"],["YTC, YTM, coupon, current yield","YTC, ‏YTM, קופון, שוטפת"]]')
s=R(s,'["YTM is zero until maturity","ה-YTM אפס עד הפדיון"]','["YTM equals the current yield","ה-YTM שווה לתשואה השוטפת"]')
s=R(s,'[["11%","11%"],["8%","8%"],["3%","3%"],["10.2%","10.2%"]]','[["11%","11%"],["8%","8%"],["10.2%","10.2%"],["14%","14%"]]')
s=R(s,"(8% שוכח את הדיבידנד; 3% הוא רק הדיבידנד.)","(8% שוכח את הדיבידנד; 10.2% מחלק במחיר המכירה.)")
s=R(s,'[["21%","21%"],["20%","20%"],["10%","10%"],["11%","11%"]]','[["21%","21%"],["20%","20%"],["10%","10%"],["19%","19%"]]')
s=R(s,'["The fund\'s returns are insured by the SEC","התשואות של הקרן מבוטחות על ידי ה-SEC"],["The manager\'s personal holdings","ההחזקות הפרטיות של המנהל"],["A promise to match its index","התחייבות להשיג את המדד"]',
 '["That the SEC has approved its performance figures","שה-SEC אישרה את נתוני הביצועים"],["A forecast of its performance for the next year","תחזית ביצועים לשנה הבאה"],["Its best one-year return since the fund opened","התשואה השנתית הטובה ביותר מאז שהקרן נפתחה"]')
s=R(s,'["Long-term, since it is one full year","טווח ארוך, כי זו שנה שלמה"]','["Long-term, since it is held one full calendar year","טווח ארוך, כי הוחזק שנה קלנדרית שלמה"]')
s=R(s,'["It is deducted in full this year","הוא מקוזז במלואו השנה"],["It is lost forever","הוא אובד לתמיד"]','["It is deducted in full this year as a capital loss","הוא מקוזז במלואו השנה כהפסד הון"],["It is lost forever and can never be deducted","הוא אובד לתמיד ולא ניתן לקזז אותו"]')
s=R(s,'[["Federally taxable, state tax-exempt","ממוסה פדרלית, פטורה ממס מדינה"],["Federally exempt, state taxable","פטורה פדרלית, ממוסה במדינה"],["Exempt from all income tax","פטורה מכל מס הכנסה"],["Taxable at both levels","ממוסה בשתי הרמות"]]',
 '[["Federally taxable, state exempt","חייבת פדרלית, פטורה במדינה"],["Federally exempt, state taxable","פטורה פדרלית, חייבת במדינה"],["Federally exempt, state exempt","פטורה פדרלית, פטורה במדינה"],["Federally taxable, state taxable","חייבת פדרלית, חייבת במדינה"]]')
s=R(s,'[["The Dow Jones Industrial Average","Dow Jones Industrial Average"],["The S&P 500","S&P 500"],["The Nasdaq Composite","Nasdaq Composite"],["The Wilshire 5000","Wilshire 5000"]]',
 '[["The Dow (DJIA)","הדאו (DJIA)"],["The S&P 500","S&P 500"],["The Nasdaq Composite","Nasdaq Composite"],["The Wilshire 5000","Wilshire 5000"]]')
s=R(s,'[["150","150"],["15","15"],["1.5","1.5"],["1,550","1,550"]]','[["150","150"],["15","15"],["1.5","1.5"],["1,500","1,500"]]')
# ---------- exam ----------
s=R(s,'[["A dividend received","דיבידנד שהתקבל"],["The commission paid","העמלה ששולמה"]','[["The dividend received","הדיבידנד שהתקבל"],["The commission paid to buy it","העמלה ששולמה בקנייה"]')
s=R(s,'[["When the stock is sold","כשהמניה נמכרת"]','[["When the shares are sold","כשהמניות נמכרות"]')
s=R(s,'[["It raises the share count but not total value","הוא מגדיל את מספר המניות, לא את השווי הכולל"],["It is taxed as ordinary income when received","הוא ממוסה כהכנסה רגילה כשמקבלים אותו"],["It raises the price per share","הוא מעלה את המחיר למניה"],["It is paid in cash at the record date","הוא משולם במזומן בתאריך הרשומה"]]',
 '[["It adds shares and leaves total value unchanged","הוא מוסיף מניות ומשאיר את השווי הכולל כמו שהוא"],["It adds shares and is taxed now as ordinary income","הוא מוסיף מניות וממוסה עכשיו כהכנסה רגילה"],["It raises the price per share and the total value","הוא מעלה את המחיר למניה ואת השווי הכולל"],["It is paid in cash on the record date","הוא משולם במזומן בתאריך הרשומה"]]')
s=R(s,'["The exchange where it is listed","הבורסה שבה החברה רשומה"]','["The exchange where the stock is listed","הבורסה שבה המניה רשומה"]')
s=blk(s,'Q("A $1,000 bond with a 4% coupon trades at $800.','''Q("A $1,000 bond with a 3% coupon trades at $750. What is its current yield?","אג״ח של 1,000 דולר עם קופון של 3% נסחרת ב-750 דולר. מה התשואה השוטפת שלה?",
[["4%","4%"],["3%","3%"],["2.25%","2.25%"],["5%","5%"]],
"שלב 1: ריבית שנתית: 3% × 1,000 = 30. שלב 2: 30 ÷ 750 = 4%. (2.25% מכפיל במחיר במקום לחלק.)",["A37"]),''')
s=R(s,'[["35","35"],["3.5","3.5"],["0.35","0.35"],["45","45"]]','[["35","35"],["45","45"],["3.5","3.5"],["4.5","4.5"]]')
s=blk(s,'Q("A stock trading at $80 pays $0.60 each quarter.','''Q("A stock trading at $70 pays $0.35 each quarter. What is its dividend yield?","מניה שנסחרת ב-70 דולר משלמת 0.35 דולר בכל רבעון. מה תשואת הדיבידנד שלה?",
[["2%","2%"],["0.5%","0.5%"],["1%","1%"],["6%","6%"]],
"שלב 1: 0.35 × 4 = 1.40 דולר בשנה. שלב 2: 1.40 ÷ 70 = 2%.",["A75"]),''')
s=R(s,'["Both stay the same until maturity","שניהם נשארים כמו שהם עד הפדיון"]','["Price rises and current yield falls","המחיר עולה והתשואה השוטפת יורדת"]')
s=R(s,'Q("Which measure of a bond\'s return accounts for the gain or loss to par if held until the bond matures?","איזה מדד של תשואת אג״ח מביא בחשבון את הרווח או ההפסד עד הערך הנקוב, אם מחזיקים עד הפדיון?",',
 'Q("Which measure of a bond\'s return counts both the coupon and the gain or loss from the purchase price back to par?","איזה מדד לתשואת אג״ח מביא בחשבון גם את הקופון וגם את הרווח או ההפסד ממחיר הקנייה חזרה לערך הנקוב?",')
s=R(s,'["Nominal yield","תשואה נקובה"]','["Nominal (coupon) yield","תשואה נומינלית (קופון)"]')
s=R(s,'["Its current yield is below 6%","התשואה השוטפת שלה מתחת ל-6%"],["Its coupon falls below 6%","הקופון שלה יורד מתחת ל-6%"]','["Its current yield equals 6%","התשואה השוטפת שלה שווה ל-6%"],["Its coupon rate rises above 6%","שיעור הקופון שלה עולה מעל 6%"]')
s=R(s,'"בניכיון: קופון < שוטפת < YTM < YTC. הקופון קבוע ולא משתנה."','"בניכיון הקופון הכי נמוך, ואחריו שוטפת, YTM ו-YTC. לכן ה-YTM מעל 6%. הקופון קבוע ולא משתנה."')
s=R(s,'[["12%","12%"],["8%","8%"],["4%","4%"],["11.1%","11.1%"]]','[["12%","12%"],["8%","8%"],["11.1%","11.1%"],["16%","16%"]]')
s=R(s,'["Dividends received in cash","דיבידנדים שהתקבלו במזומן"],["The stock\'s later price gains","עליות המחיר המאוחרות של המניה"],["The broker\'s annual account fee","דמי ניהול החשבון השנתיים"]',
 '["Dividends received in cash over the years","דיבידנדים שהתקבלו במזומן לאורך השנים"],["The stock\'s later price gains while held","עליות המחיר של המניה בזמן ההחזקה"],["The broker\'s yearly account maintenance fee","דמי ניהול החשבון השנתיים של הברוקר"]')
s=R(s,'[["More than one year","יותר משנה"],["At least six months","לפחות שישה חודשים"],["Exactly one year or more","שנה בדיוק או יותר"],["More than 60 days","יותר מ-60 יום"]]',
 '[["More than one year","יותר משנה"],["One year or more","שנה או יותר"],["More than six months","יותר משישה חודשים"],["Six months or more","שישה חודשים או יותר"]]')
s=R(s,'[["Holding the stock more than 60 days in a set window","החזקה של יותר מ-60 יום בחלון קבוע"],["Holding the stock more than one year","החזקה של יותר משנה"],["Reinvesting the dividend in more shares","השקעה מחדש של הדיבידנד במניות"],["Buying the stock on the ex-dividend date","קנייה של המניה בתאריך האקס"]]',
 '[["A holding period of more than 60 days","תקופת החזקה של יותר מ-60 יום"],["A holding period of more than one year","תקופת החזקה של יותר משנה"],["Reinvesting it through a DRIP","השקעה מחדש דרך DRIP"],["Buying before the record date","קנייה לפני תאריך הרשומה"]]')
s=R(s,'"יותר מ-60 יום בחלון של 121 יום שמתחיל 60 יום לפני תאריך האקס."','"יותר מ-60 יום בחלון של 121 יום שמתחיל 60 יום לפני תאריך האקס. (שנה ויותר היא התנאי לרווח הון לטווח ארוך, לא לדיבידנד.)"')
s=R(s,'[["Exempt from federal and New York tax","פטורה ממס פדרלי וממס ניו יורק"],["Taxable federally, exempt in New York","ממוסה פדרלית, פטורה בניו יורק"],["Exempt federally, taxable in New York","פטורה פדרלית, ממוסה בניו יורק"],["Taxable at both levels","ממוסה בשתי הרמות"]]',
 '[["Exempt federally, exempt in New York","פטורה פדרלית, פטורה בניו יורק"],["Taxable federally, exempt in New York","חייבת פדרלית, פטורה בניו יורק"],["Exempt federally, taxable in New York","פטורה פדרלית, חייבת בניו יורק"],["Taxable federally, taxable in New York","חייבת פדרלית, חייבת בניו יורק"]]')
s=R(s,'[["$20,000","$20,000"],["$5,000","$5,000"],["$15,000","$15,000"],["$25,000","$25,000"]]','[["$20,000","$20,000"],["$5,000","$5,000"],["$12,500","$12,500"],["$25,000","$25,000"]]')
s=blk(s,'Q("Which index is weighted by share price rather than','''Q("In a price-weighted index, which stock moves the index the most?","במדד משוקלל לפי מחיר, איזו מניה מזיזה את המדד הכי הרבה?",
[["The one with the highest share price","זו עם מחיר המניה הגבוה ביותר"],["The one with the largest market value","זו עם שווי השוק הגדול ביותר"],["The one with the most shares outstanding","זו עם הכי הרבה מניות במחזור"],["The one with the highest price-to-earnings ratio","זו עם מכפיל הרווח הגבוה ביותר"]],
"בשקלול לפי מחיר רק מחיר המניה קובע: מניה יקרה מזיזה יותר. כך בנוי הדאו. בשקלול לפי שווי שוק, החברה הגדולה מזיזה יותר.",["C20","C23","C82"]),''')
s=R(s,'Q("Which index is the usual benchmark for U.S. investment-grade bonds?","איזה מדד הוא מדד הייחוס המקובל לאג״ח אמריקאיות בדירוג השקעה?",','Q("Which index is the usual benchmark for the investment-grade bond market?","איזה מדד הוא מדד הייחוס המקובל לשוק אג״ח בדירוג השקעה?",')
s=R(s,'["The Wilshire 5000","Wilshire 5000"],["The Russell 2000","Russell 2000"],["The Nasdaq Composite","Nasdaq Composite"]]','["The Dow Jones Industrial Average","מדד הדאו ג׳ונס"],["The Russell 2000","Russell 2000"],["The Nasdaq Composite","Nasdaq Composite"]]')
s=R(s,'["Indexes are rebalanced only once a decade","מדדים מתעדכנים רק פעם בעשור"],["Indexes add a bonus for dividends","מדדים מוסיפים בונוס על דיבידנדים"],["Index funds are barred from holding stocks","לקרנות מחקות אסור להחזיק מניות"]',
 '["Indexes are rebalanced only once a decade","מדדים מתעדכנים רק פעם בעשור"],["The index counts dividends but the fund does not","המדד מחשב דיבידנדים והקרן לא"],["Index funds cannot reinvest dividends","קרנות מחקות לא יכולות להשקיע דיבידנדים מחדש"]')
open(P+"ch12.js","w").write(s)
# ---------- words ----------
w=R(w,'calcs:["cy","f12total"','calcs:["f12total"')
w=R(w,"approves the payout and sets the other key days.","approves the payout and sets the record and payable days.")
w=R(w,'def:"A fund payout from securities it sold at a profit; always long-term for the holder."','def:"A fund payout of net long-term gains on securities it sold; always long-term for the holder."')
w=R(w,'def:"Up to $3,000 a year may offset ordinary income; the rest carries forward."','def:"Up to $3,000 a year ($1,500 if married filing separately) may offset ordinary income; the rest carries forward."')
w=R(w,'def:"Selling at a loss and buying the same security within 30 days; the deduction is postponed and added to the new cost."','def:"Selling at a loss and buying substantially identical stock within 30 days before or after; the deduction is postponed and added to the new cost."')
w=R(w,"<b>Declaration date</b><br>board approves<br>sets the other dates<br>first in time","<b>Declaration date</b><br>board approves<br>sets record and payable dates<br>first in time")
w=R(w,'["The day the other three dates are announced.","היום שבו מודיעים על שלושת התאריכים האחרים.",0]','["The day the record and payable dates are announced.","היום שבו מודיעים על תאריך הרשומה ועל תאריך התשלום.",0]')
w=R(w,'["Buy on this day and the seller keeps the dividend.","קונים ביום הזה, והמוכר שומר את הדיבידנד.",2]','["Under the old T+2 rule, it fell one business day before the record date.","בכלל הישן של T+2, הוא חל יום עסקים אחד לפני תאריך הרשומה.",2]')
w=R(w,'["The first day the stock trades without the dividend.","היום הראשון שבו המניה נסחרת בלי הדיבידנד.",2]','["The date the exchange marks the stock as trading \'ex\'.","היום שבו הבורסה מסמנת את המניה כנסחרת \'אקס\'.",2]')
w=R(w,'["The last of the four dates in time.","האחרון מבין ארבעת התאריכים בזמן.",3]','["Normally the last of the four dates in time.","בדרך כלל האחרון מבין ארבעת התאריכים בזמן.",3]')
w=R(w,'["For a 25% distribution, the ex-date comes after it.","בחלוקה של 25%, האקס מגיע אחריו.",3]','["For a distribution of 25% or more, the ex-date is the next business day after it.","בחלוקה של 25% או יותר, האקס הוא יום העסקים שאחרי היום הזה.",3]')
w=R(w,'["Buyers from this day on get no dividend.","מי שקונה מהיום הזה לא מקבל דיבידנד.","b"]','["For a distribution of 25% or more, it moves to after the payable date.","בחלוקה של 25% או יותר, הוא זז לאחרי תאריך התשלום.","b"]')
w=R(w,'["A $200 stock moves the index more than a $20 stock.","מניה של 200 דולר מזיזה את המדד יותר ממניה של 20.","b"]','["Because of its higher share price alone, a $200 stock moves the index more.","רק בגלל מחיר המניה הגבוה, מניה של 200 דולר מזיזה את המדד יותר.","b"]')
open(P+"ch12_words.js","w").write(w)
# ---------- generators ----------
G=[("bad:[(s-p)/p*100,d/p*100,(s-p+d)/s*100,(s-p-d)/p*100,(s-p+2*d)/p*100,(s-p+d)/p*100+1,(s-p+d)/(p-d)*100].map(P)","bad:[(s-p)/p*100,(s-p+d)/s*100,(s-p-d)/p*100,(s-p+2*d)/p*100,(s-p+d)/(p-d)*100].filter(x=>x>0).map(P)"),
("p=(1+k)*Rn([12,16,20,24,30,40])","p=Rn([22,24,25,27,30,33,36,40,44,45,48,50,55,60])"),
("bad:[p,p*(1-k),p*(1+k),q-1,p-K/10]","bad:[p,p*(1-k),p*(1+k),q-1,p*(1-k/2),p/(1+2*k)]"),
("bad:[n,n*k,n*(1+2*k),n+K,n*(1+k/2)]","bad:[n,n*(1+2*k),n+K,n*(1+k/2),n*(1+k)*(1+k),n*(1+1.5*k)]"),
("g(){const n=Rn([100,200,300]),p=Rn([20,25,40,50]),c=Rn([10,15,20,25]),r=Rn([200,300,400,600]),S=n*p*Rn([1.2,1.3,1.5]),b=n*p+c+r,g=S-b;","g(){let n,p,c,r,S,b,g;do{n=Rn([100,200,300]);p=Rn([20,25,40,50]);c=Rn([10,15,20,25]);r=Rn([200,300,400,600]);S=n*p*Rn([1.2,1.3,1.5]);b=n*p+c+r;g=S-b}while(g<300);"),
("bad:[S-n*p,S-n*p-c,S-n*p-r,g-r,g-c,g-r-c].filter(x=>x!==g)","bad:[S-n*p,S-n*p-c,S-n*p-r,g-r,g-c,g-r-c].filter(x=>x>0&&x!==g)"),
("N=L*Rn([1.04,1.08,1.1])","N=L+Rn([200,300,400,500])"),
("bad:[N,N-loss,B,N+loss/2,B+N-L+loss,N+2*loss,B+N]","bad:[N,N-loss,B,N+loss/2,B+loss,N+2*loss,B+N]"),
("X=nb+Rn([500,1000,1500])","X=nb+Rn([2300,2700,3100,3600,4200])"),
("bad:[X-N,X-L,X-B,g+loss/2,X-N+loss,X-N-2*loss,loss]","bad:[X-N,X-L,X-B,g+loss/2,X-N+loss,g-loss,g-loss/2,X-B-loss]"),
("Lt=G+Rn([5000,6000,8000,9000,12000])","Lt=G+Rn([7000,8000,9000,11000,12000,15000])"),
("bad:[Lt-3000,net,net-G,Lt-G+3000,net-6000,3000,c-G]","bad:[Lt-3000,net,net-G,Lt-G+3000,3000,c-G,c-1000]")]
e=open("/home/claude/sie/engine_site.html").read()
for a,b in G: f=R(f,a,b); e=R(e,a,b)
open(P+"f12_generators.js","w").write(f); open("/home/claude/sie/engine_site.html","w").write(e)
print("ok")
