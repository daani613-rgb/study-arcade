// generator edits (part of ch27r.js)
module.exports=[
// f27book: 30% single-level fills (key is a pure product); more non-product two-level mistakes; fewer pure-product distractors
["let b,o,q1,q2,N,mode,ok,bad,t=0;","let b,o,q1,q2,N,mode,one,ok,bad,t=0;"],
["N=q1+Rn([100,200]);mode=Rn([0,0,1,1,1]);","one=Math.random()<.3;N=one?q1-100:q1+Rn([100,200]);mode=Rn([0,0,1,1,1]);"],
["else{ok=r(q1*b[0]+(N-q1)*b[1]);bad=[...new Set([N*b[0],N*b[1],N*b[2],N*o[0],N*o[1],q1*b[0]+(N-q1)*b[2],q1*b[1]+(N-q1)*b[0],q1*o[0]+(N-q1)*o[1],q1*b[0]+(N-q1)*o[0],q1*b[2]+(N-q1)*b[1]].map(r))].filter(x=>x!==ok)}",
 "else if(one){ok=r(N*b[0]);bad=[...new Set([N*b[1],N*b[2],N*o[0],N*o[1],q1*b[0],N*(b[0]+o[0])/2,N*(b[0]+b[1])/2,100*b[0]+(N-100)*b[1],100*o[0]+(N-100)*o[1]].map(r))].filter(x=>x!==ok)}\n   else{ok=r(q1*b[0]+(N-q1)*b[1]);bad=[...new Set([N*b[0],N*b[1],N*o[0],q1*b[0]+(N-q1)*b[2],q1*b[1]+(N-q1)*b[0],q1*o[0]+(N-q1)*o[1],q1*b[0]+(N-q1)*o[0],q1*b[2]+(N-q1)*b[1],N*(b[0]+b[1])/2,q1*b[0]+(N-q1)*(b[1]+b[2])/2,(N-q1)*b[0]+q1*b[1]].map(r))].filter(x=>x!==ok)}"],
[",why:`שלב 1: מוכרת מתמלאת קודם מול הקנייה הגבוהה:",",why:one?`שלב 1: מוכרת מתמלאת קודם מול הקנייה הגבוהה, ${b[0].toFixed(2)}. יש שם ${q1} מניות, מספיק לכל ה-${N}. שלב 2: ${N} × ${b[0].toFixed(2)} = ${usd(ok)}.`:`שלב 1: מוכרת מתמלאת קודם מול הקנייה הגבוהה:"],
// f27ipo: founders' block can be larger than the new block; add "founders after spread"; add "spread taken as dollars" mistakes
["X=Rn([4,5,6,7,8,9,12])*1e6;Y=Rn([1,1.5,2,2.5,3])*1e6;P=Rn([12,14,16,18,22,24,26]);s=Rn([5,6,7]);mode=Rn([0,1,2]);",
 "X=Rn([2,3,4,5,6,8,10])*1e6;Y=Rn([2,3,4,5,6,8,10])*1e6;P=Rn([12,14,16,18,22,24,26]);s=Rn([5,6,7]);mode=Rn([0,1,2,3]);"],
["ok=mode===0?X*P:mode===1?Y*P:n(X*P);bad=[...new Set([X*P,Y*P,(X+Y)*P,(X-Y)*P,n(X*P),n(Y*P),n((X+Y)*P),Math.round(X*P*s/100),Math.round((X+Y)*P*s/100),X*P-Y*P*s/100])].filter(x=>x>0&&x!==ok)}while(!bal(ok,bad)&&++t<60);",
 "ok=mode===0?X*P:mode===1?Y*P:mode===2?n(X*P):n(Y*P);bad=[...new Set([X*P,Y*P,(X+Y)*P,Math.abs(X-Y)*P,n(X*P),n(Y*P),n((X+Y)*P),Math.round(X*P*s/100),Math.round(Y*P*s/100),Math.round((X+Y)*P*s/100),X*P-Y*P*s/100,X*(P-s),Y*(P-s),(X+Y)*(P-s),Math.round(X*P*(100+s)/100),Math.round(Y*P*(100+s)/100),Math.round((X+Y)*P*(100+s)/100)])].filter(x=>x>0&&x!==ok)}while((X===Y||!bal(ok,bad))&&++t<60);"],
[",[\"What does the company receive after the spread?\",\"כמה החברה מקבלת, אחרי פער החיתום?\"]][mode];",
 ",[\"What does the company receive after the spread?\",\"כמה החברה מקבלת, אחרי פער החיתום?\"],[\"What do the founders receive after the spread?\",\"כמה מקבלים המייסדים, אחרי פער החיתום?\"]][mode];"],
["const why=mode===1?`שלב 1: הכסף על המניות של המייסדים הולך אליהם, לא לחברה. שלב 2: ${nm(Y)} × ${P} = ${usd(ok)}.`:",
 "const why=mode===3?`שלב 1: הכסף על המניות של המייסדים הולך אליהם, לא לחברה: ${nm(Y)} × ${P} = ${usd(Y*P)}. שלב 2: גם מהם יורד פער החיתום: ${usd(Y*P)} × ${100-s}% = ${usd(ok)}.`:mode===1?`שלב 1: הכסף על המניות של המייסדים הולך אליהם, לא לחברה. שלב 2: ${nm(Y)} × ${P} = ${usd(ok)}.`:"],
// f27dil: drop the anchor options above the old percentage (H/S and larger); add three options between the new and old percentage, so "the largest value below the old %" is no longer the key
["bad=[...new Set([H/S,H/K,H/(S-K),(H+K)/(S+K),(H+K)/S,H/(S+2*K),K/(S+K),H*K/S/(S+K),(H/S-H/(S+K)),H/(S+K)/2].filter(x=>x>0&&x<1).map(p))]",
 "bad=[...new Set([(H/S+H/(S+K))/2,H/(S+K/2),H/(S+K-H),H/(S+2*K),H*K/S/(S+K),(H/S-H/(S+K)),H/(S+K)/2].filter(x=>x>0&&x<1).map(p))]"],
// f27ipo: always show the other block (new vs founders) at the same stage, so the key is not "the smallest product of two stem numbers"
["return {en:`${st} ${ask[0]}`,he:`${sh} ${ask[1]}`,ok:usd(ok),rank:1,bad:bad.map(usd),why}","const nn=v=>Math.round(v*(100-s)/100);return {en:`${st} ${ask[0]}`,he:`${sh} ${ask[1]}`,ok:usd(ok),rank:1,bad:bad.map(usd),must:[usd([Y*P,X*P,nn(Y*P),nn(X*P)][mode])],why}"],
// f27ipo stem: state the total offering, so (X+Y)*P is as "computable" as X*P and Y*P
["const st=`An IPO sells ${nm(X)} new shares from the company and ${nm(Y)} shares from the founders, all at $${P}.","const st=`An IPO of ${nm(X+Y)} shares sells ${nm(X)} new shares from the company and ${nm(Y)} shares from the founders, all at $${P}."],
["sh=`ב-IPO נמכרות ${nm(X)} מניות חדשות של החברה ו-${nm(Y)} מניות של המייסדים,","sh=`ב-IPO של ${nm(X+Y)} מניות נמכרות ${nm(X)} מניות חדשות של החברה ו-${nm(Y)} מניות של המייסדים,"],
];
