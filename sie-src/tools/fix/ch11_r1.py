p="/home/claude/sie/ch11/ch11.js";s=open(p).read()
def blk(start,new):
    global s
    assert s.count(start)==1,start
    i=s.index(start); j=s.index("\nQ(",i+3)
    s=s[:i]+new+s[j:]
blk('Q("How long does a good-til','''Q("On Monday a customer enters a GTC buy limit. The price is not reached all week. What is its status at Friday's close?","ביום שני לקוח נותן פקודת קנייה מוגבלת עד ביטול. המחיר לא מגיע כל השבוע. מה מצבה בסגירה ביום שישי?",
[["Still open","עדיין פתוחה"],["Expired at Monday's close","פגה בסגירה של יום שני"],["Converted to a market order","הפכה לפקודת שוק"],["Expired at Friday's close","פגה בסגירה של יום שישי"]],
"GTC בתוקף עד שהיא מתבצעת או שמבטלים אותה. שבוע בלי ביצוע לא מבטל אותה. בפועל חברות רבות קובעות לה תקרת זמן, אבל ארוכה בהרבה משבוע.",["A53","A55","A56"]),''')
blk('Q("Under FINRA Rule 3260, which','''Q("A rep has only a customer's verbal OK to choose which stock to buy. May the rep enter the trade?","לנציג יש רק אישור בעל פה מהלקוח לבחור איזו מניה לקנות. האם הוא רשאי לבצע?",
[["No, written authorization must come first","לא, קודם צריך הרשאה בכתב"],["No, the SEC must approve it","לא, ה-SEC צריכה לאשר"],["Yes, if a principal approves it that day","כן, אם מנהל מאשר באותו יום"],["Yes, verbal OK is enough for one trade","כן, אישור בעל פה מספיק לעסקה אחת"]],
"בחירת המניה היא שיקול דעת מלא. כלל 3260 דורש הרשאה בכתב מראש מהלקוח, והחברה מאשרת את החשבון בכתב. אישור בעל פה לא מספיק.",["A63","A64","A65","A68"]),''')
blk('Q("A customer says, \\"Buy 1,000','''Q("A customer tells his rep, \\"Buy 1,000 shares of ABC when the price looks good,\\" and gives no time limit. Absent other written instructions, until when may the rep act?","לקוח אומר לנציג: \\"תקנה 1,000 מניות ABC כשהמחיר ייראה טוב\\", בלי מגבלת זמן. בלי הוראה אחרת בכתב, עד מתי הנציג רשאי לפעול?",
[["Only until the end of that business day","רק עד סוף אותו יום עסקים"],["Until the end of the next business day","עד סוף יום העסקים הבא"],["For 30 days","30 יום"],["Until the customer cancels it","עד שהלקוח מבטל"]],
"הלקוח קבע מה וכמה, והנציג בוחר רק זמן ומחיר. ההרשאה הזו בתוקף רק עד סוף יום העסקים שבו ניתנה, אלא אם יש הוראה אחרת בכתב.",["A68","A69"]),''')
blk('Q("The prevailing market price of a stock is $40.00','''Q("The prevailing market price of a stock is $50.00. A dealer sells it to a customer at $51.50. What is the markup percentage?","מחיר השוק של מניה הוא 50.00. דילר מוכר אותה ללקוח ב-51.50. מה אחוז התוספת?",
[["3%","3%"],["2.91%","2.91%"],["1.5%","1.5%"],["5%","5%"]],
"שלב 1: 51.50 − 50.00 = 1.50. שלב 2: מחלקים במחיר השוק: 1.50 ÷ 50.00 = 3%. (2.91% מחלק במחיר ששולם, וזו טעות.)",["C50","C71"]),''')
B='<bdi dir="ltr">'
R=[("דוגמה: bid 10.00, ask 10.05, 100 מניות.","דוגמה: 100 מניות. הציטוט: "+B+"bid 10.00 / ask 10.05</bdi>."),
("מניה מצוטטת 25.10 bid, ‏25.15 ask.","מניה מצוטטת "+B+"25.10 bid / 25.15 ask</bdi>."),
("בציטוט של 41.20 bid, ‏41.30 ask,","בציטוט "+B+"41.20 bid / 41.30 ask</bdi>,"),
("מניה מצוטטת 8.00 bid, ‏8.04 ask.","מניה מצוטטת "+B+"8.00 bid / 8.04 ask</bdi>."),
('["Riskless principal","מוכר ללא סיכון"]','["Riskless principal","צד ללא סיכון"]'),
("גם תבנית של 5% או פחות","גם תוספת של 5% או פחות"),
("הנפקת אוצר שנסחרת הרבה","אג״ח של האוצר האמריקאי שנסחרת הרבה"),
("זו הפרה של חובת הרישום ב-FINRA","זו הפרה של חובת ניהול הרשומות (books and records) של FINRA"),
("מהלקוח, לאדם או אנשים מסוימים.","מהלקוח, שמציינת את האדם או האנשים שמורשים לסחור."),
("• כל פקודה בשיקול דעת <b>מאושרת בכתב</b> מהר.","• החברה <b>מאשרת בכתב</b>, מיד, כל פקודה בשיקול דעת."),
("פקודות בשיקול דעת, ופקודות ביוזמה","פקודות בשיקול דעת; ביוזמת הנציג או הלקוח"),
("כותב call מכוסה: יציב עד עלייה קלה.","כותב call מכוסה: ניטרלי עד עלייה קלה."),
("כותב call עירום: יציב עד ירידה.","כותב call עירום: ניטרלי עד ירידה."),
("כותב put: יציב עד עלייה.","כותב put: ניטרלי עד עלייה."),
("מעל ה-bid הלאומי, היום ומחר.","מעל ה-bid הלאומי, היום ויום המסחר הבא."),
('"הקנייה והמכירה הטובות בארה״ב"','"ה-bid וה-offer הטובים ביותר בארה״ב"'),
("מהחשבון שלה וגובה תוספת או הפחתה.","מהחשבון שלה ומרוויחה מתוספת מחיר או מהפחתת מחיר."),
("משמשת למשל מי שמכר בחסר","משמשת למשל מי שמכר בחסר (מכר מניה ששאל; נלמד בשיעור 6)"),
("לקוח שקונה עכשיו משלם","לקוח שקונה עכשיו (בפקודת שוק, שיעור 2) משלם"),
("ו-Reg BI חלות על <b>המלצות</b>.","ו-Reg BI (Regulation Best Interest: חובה לפעול לטובת לקוח קמעונאי כשממליצים) חלות על <b>המלצות</b>."),
("(<span class=en>confirmation</span>), שנשלח","(<span class=en>confirmation</span>, כלל 10b-10 של ה-SEC), שנשלח"),
("כך יודעים מתי חלים כללי השורט.","כך יודעים מתי חלים כללי השורט. \\\"short exempt\\\" = מכירה בחסר שפטורה מכלל 201."),
('טריק: סטופ \\"מחכה\\" לתנועה <b>נגדכם</b>. limit מחכה למחיר <b>טוב</b> יותר.','טריק: סטופ יושב בצד ה\\"גרוע\\" של המחיר (sell stop מתחת, buy stop מעל). limit יושב בצד ה\\"טוב\\".'),
("כלל 204: חייבים <b>לסגור</b> את הכשל,","כלל 204: בעסקת שורט, חברת הסליקה חייבת <b>לסגור</b> את הכשל,"),
('"It may fill far above the limit price","ייתכן שתתבצע הרבה מעל מחיר הגבול"','"It may fill at a worse price than the limit","ייתכן שתתבצע במחיר גרוע מהגבול"'),
('T("Naked put","put עירום","כתיבת put; הפסד מקסימלי: מימוש פחות פרמיה."','T("Naked put","put עירום","כתיבת put בלי מזומן בצד ובלי שורט במניה; הפסד מקסימלי: מימוש פחות פרמיה."'),
('"כשל במסירה נסגר עד תחילת המסחר ביום הסליקה הבא."','"כשל במסירה ממכירה בחסר נסגר (על ידי חברת הסליקה) עד תחילת המסחר ביום הסליקה שאחרי מועד הסליקה."'),
("כותבים put. ההפסד","כותבים put, בלי מזומן בצד. ההפסד"),
]
for a,b in R:
    assert s.count(a)==1,a; s=s.replace(a,b)
s=s.replace('["Not held","לא מחייבת"]','["Not held","not held (הנציג לא מחויב למחיר או לזמן)"]')
i=s.index('{he:"עוד כמה כללים: מכירה בחסר'); j=s.index("\n",i)
s=s[:i]+'''{he:"עוד כמה כללים: מכירה בחסר נעשית ב<b>חשבון מרג'ין</b> (<span class=en>margin account</span>): חשבון שבו הברוקר נותן אשראי. משלמים ריבית על ההלוואה, ואם המניה מחלקת דיבידנד, המוכר בחסר משלם אותו למי שהשאיל.<br>כמה כסף צריך בחשבון? לפי <b>Reg T</b>:<br>• קנייה במרג'ין: מפקידים <b>50%</b>. דוגמה: קנייה של 4,000: מפקידים 2,000.<br>• מכירה בחסר: בחשבון צריך <b>150%</b> משווי המכירה. למה 150? 100% הם הכסף מהמכירה עצמה, שנשאר בחשבון, ועוד 50% שהמשקיע מפקיד.<br>שלב 1: 100% × 5,000 = 5,000 (מהמכירה).<br>שלב 2: 50% × 5,000 = 2,500 (הפקדה).<br>שלב 3: 5,000 + 2,500 = 7,500, כלומר 150%.<br>ואם ההון בחשבון יורד מתחת למינימום? <b>קריאת מרג'ין</b> (<span class=en>margin call</span>): דרישה להפקיד עוד כסף, אחרת החברה יכולה למכור.",c:["B21","B22","B23","B69","B70","B81","B76"]},'''+s[j:]
a='"Reg T דורש 150% משווי המכירה בחסר: 150% × 8,000 = 12,000. (4,000 הוא 50% של קנייה, ו-2,400 הוא 30% של דרישת שימור.)"'
assert s.count(a)==1
s=s.replace(a,'"שלב 1: 100% מהמכירה נשאר בחשבון: 8,000. שלב 2: ועוד 50% הפקדה: 4,000. שלב 3: 8,000 + 4,000 = 12,000, כלומר 150%. (4,000 הוא רק מה שהמשקיע מפקיד.)"')
a='T("Good-til-canceled (GTC)","עד ביטול","בתוקף עד שמתבצעת או שמבטלים אותה.",["A53"])'
assert s.count(a)==1
s=s.replace(a,a+''',
T("Fill-or-kill (FOK)","הכל מיד או כלום","חייבת להתבצע מיד ובמלואה, אחרת מבוטלת.",["A59","A61"]),
T("Immediate-or-cancel (IOC)","מיד או ביטול","מה שאפשר מתבצע מיד, והשאר מבוטל.",["A58"]),
T("All-or-none (AON)","הכל או כלום","מתבצעת רק במלואה, בלי חובה שיהיה מיד.",["A60"])''')
open(p,"w").write(s)
p2="/home/claude/sie/ch11/ch11_words.js";w=open(p2).read()
for a,b in [("shorts may sell only above the national best bid, today and tomorrow.","shorts may sell only above the national best bid, for the rest of the day and the next trading day."),
('["national best bid","ה-bid הלאומי","national best bid = ה-bid הכי גבוה."],\n',''),
('"Good-til-canceled (GTC)":{','"Fill-or-kill (FOK)":{pr:"פִיל אוֹר קִיל",def:"Must execute at once and in full, or the whole instruction is dropped.",hint:"kill = לבטל."},\n"Immediate-or-cancel (IOC)":{pr:"אִימִידְיֶאט אוֹר קַנְסֶל",def:"Whatever can execute right away does; the rest is dropped.",hint:"immediate = מיד."},\n"All-or-none (AON)":{pr:"אוֹל אוֹר נַאן",def:"Executes only in full, with no requirement to happen at once.",hint:"none = כלום."},\n"Good-til-canceled (GTC)":{'),
('["The stock never reaches the price, so nothing fills.","המניה לא מגיעה למחיר, אז שום דבר לא מתבצע.",1]','["No trigger; the market never comes to the set price, so nothing fills.","אין טריגר; השוק לא מגיע למחיר שנקבע, אז שום דבר לא מתבצע.",1]'),
('["Triggered by a gap and filled well below the trigger.","הופעלה בקפיצה ובוצעה הרבה מתחת לטריגר.",2]','["Triggered by a gap and filled at whatever price was there, well below the trigger.","הופעלה בקפיצה ובוצעה בכל מחיר שהיה, הרבה מתחת לטריגר.",2]'),
('["After a gap down, it fills near the new lower price.","אחרי קפיצה למטה, מתבצעת ליד המחיר הנמוך החדש.","a"]','["After a gap down, it fills at whatever lower price is there.","אחרי קפיצה למטה, מתבצעת בכל מחיר נמוך שיש.","a"]'),
('def:"Writing a right-to-sell; the most it can lose is strike minus premium."','def:"Writing a right-to-sell without cash set aside or a short stock position; the most it can lose is strike minus premium."'),
]:
    assert w.count(a)==1,a; w=w.replace(a,b)
open(p2,"w").write(w)
# engine generators
p3="/home/claude/sie/engine_site.html";e=open(p3).read()
for a,b in [
('ok,must:[opp],bad:[same(d),same(c*s),same(p*s),(up?G:L)(d*s/2),same(amt*2),same(d*s/2)].filter(x=>x!==ok&&x!==opp),','ok,must:(x=>[opp,G(x),L(x)])(Rn([amt/2,amt/2,amt*2,p*s])),bad:[],'),
('g(){const m=Rn([20,25,40,50,80]),','g(){const m=Rn([20,40,50,80]),'),
('bad:[d/cp*100,pc*2,pc/2,d,pc+1,5,pc*10].map(P).filter(x=>x!==ok)','bad:[d/cp*100,d,pc+1,pc-1,pc+2,pc-0.5,pc+0.5,5].filter(x=>x>0).map(P).filter(x=>x!==ok)'),
('bad:[sp,cost*2,cost/2,s*a/100,cost*10,cost/10].filter(x=>Math.abs(x-cost)>0.005).map(usd)','bad:[sp,s*(sp+0.01),s*(sp-0.01),s*a/100,s*b/100,cost+s*0.02].filter(x=>x>0&&Math.abs(x-cost)>0.005).map(usd)'),
('(k-cost-pr)*100].filter(x=>x!==g).map(usd)','(k-cost-pr)*100].filter(x=>x>0&&x!==g).map(usd)'),
('(mk-k-2*pr)*100].filter(x=>x!==l).map(usd)','(mk-k-2*pr)*100].filter(x=>x>0&&x!==l).map(usd)'),
('g(){const s=Rn([100,200,300,500]),p=Rn([20,25,30,40,50]),v=s*p,sh=','g(){const s=Rn([200,300,500]),p=Rn([20,25,30,40,50]),v=s*p,sh='),
('`שלב 1: שווי המכירה: ${nm(s)} × ${usd(p)} = ${usd(v)}. שלב 2: Reg T לשורט: 150% × ${usd(v)} = ${usd(ok)} (תמורת המכירה ועוד 50%).`','`שלב 1: שווי המכירה: ${nm(s)} × ${usd(p)} = ${usd(v)}. שלב 2: 100% מהמכירה נשאר בחשבון, ועוד הפקדה של 50% (${usd(v*.5)}). שלב 3: ${usd(v)} + ${usd(v*.5)} = ${usd(ok)}, כלומר 150%.`'),
('en:`A stock is quoted ${usd(b)} bid, ${usd(a)} ask.','en:`A stock is quoted $${b.toFixed(2)} bid, $${a.toFixed(2)} ask.'),
('he:`מניה מצוטטת ${usd(b)} bid, ‏${usd(a)} ask.','he:`מניה מצוטטת <bdi dir="ltr">$${b.toFixed(2)} bid / $${a.toFixed(2)} ask</bdi>.'),
]:
    assert e.count(a)==1,a; e=e.replace(a,b)
open(p3,"w").write(e)
print("ok")
