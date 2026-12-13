p="/home/claude/sie/ch11/ch11.js";s=open(p).read()
R=[('["It is illegal only when abusive","היא אסורה רק כשהיא מניפולטיבית"]','["It is not illegal in itself","היא לא בלתי חוקית כשלעצמה"]'),
("החברה <b>מאשרת בכתב</b>, מיד, כל פקודה","החברה <b>מאשרת בכתב</b>, בהקדם, כל פקודה"),
("אחרת החברה יכולה למכור.","אחרת החברה יכולה לסגור פוזיציות בחשבון."),
('["A limit","לימיט"]','["A limit","פקודה מוגבלת"]'),
("<bdi dir=ltr>bid 10.00 / ask 10.05</bdi>","<bdi dir=ltr style='white-space:nowrap'>bid 10.00 / ask 10.05</bdi>"),
("= 7,500, כלומר 150%.","= 7,500. כלומר 150%."),
]
for a,b in R: assert s.count(a)==1,a; s=s.replace(a,b)
assert s.count("חברת הסליקה")==2; s=s.replace("חברת הסליקה","הברוקר הסולק (חבר בסליקה)")
open(p,"w").write(s)
p2="/home/claude/sie/ch11/ch11_words.js";w=open(p2).read()
a="הקנייה והמכירה הטובות מכל השווקים.";assert w.count(a)==1;w=w.replace(a,"ה-bid וה-offer הטובים ביותר מכל השווקים.");open(p2,"w").write(w)
p3="/home/claude/sie/engine_site.html";e=open(p3).read()
for a,b in [("bad:[v*.5,v,v*1.5,v*2,v*.25,v*.3,v*1.25]","bad:[v*.5,v,v*1.5,v*2,v*.25,v*.3,v*1.25,v*1.75,v*3]"),
("ב-ask ${usd(a)} ומוכרים ב-bid ${usd(b)}",'במחיר ה-ask, <bdi dir="ltr">$${a.toFixed(2)}</bdi>, ומוכרים במחיר ה-bid, <bdi dir="ltr">$${b.toFixed(2)}</bdi>')]:
    assert e.count(a)==1,a; e=e.replace(a,b)
open(p3,"w").write(e)
L="/home/claude/sie/ch11/LEDGER11.md";l=open(L).read().replace("—",", ").replace("–"," to ")
l=l.replace("## Decisions","## Decisions\n- D12 Reg T short sale 150% is taught as \"100% sale proceeds plus a 50% deposit\". 12 CFR 220.12(c) gives only the 150% figure; the split is standard industry teaching without a primary quote (honesty debt, marked).",1)
open(L,"w").write(l);print("ok")
