// SIE ch27 round 2 fixes. Usage: node /tmp/a27/ch27r2.js [dir]   (default dir: /home/claude/sie/ch27)
// Exact unique string replacement; throws if any target is not found exactly once; writes nothing unless every target in every file matches.
const fs=require('fs'),path=require('path');
const dir=process.argv[2]||'/home/claude/sie/ch27';
const E={
"ch27.js":[
// F1 facts: tier names changed July 2025 (K6, B68); OTC Link is one of two quotation systems (B64)
['אחריה OTCQB, ובתחתית Pink, עם הכי מעט מידע. המערכת שבה עושי השוק מצטטים נקראת OTC Link.',
 'אחריה OTCQB, ומתחתיהן רמות עם פחות מידע (בספרים ישנים: Pink). עושי השוק מצטטים במערכות כמו OTC Link ATS.'],
// X1 cross-item: "What sets the price... Treasury" was answered by the next item's stem ("in a Treasury auction"); replaced with the noncompetitive-bid rule (taught in l3)
['{en:"What sets the price and interest rate of new Treasury securities?",he:"מה קובע את המחיר והריבית של ניירות חדשים של משרד האוצר?",o:[["The auction","המכרז"],["A negotiation with one bank","משא ומתן עם בנק אחד"],["The Federal Reserve\'s discount rate","ריבית ההיוון של הפדרל ריזרב"],["FINRA\'s TRACE system","מערכת TRACE של FINRA"]],a:0,why:"משרד האוצר מוכר ניירות חדשים במכרז, והמכרז קובע את המחיר והריבית.",c:["A44","A46"]}',
 '{en:"In a Treasury auction, what does a noncompetitive bid do?",he:"במכרז של משרד האוצר, מה עושה הצעה לא תחרותית?",o:[["It accepts the yield set by the auction","היא מקבלת את התשואה שהמכרז קובע"],["It names the yield the bidder will accept","היא מציינת את התשואה שהמשקיע מוכן לקבל"],["It must be placed through a bank or broker","היא חייבת לעבור דרך בנק או ברוקר"],["It is filled only after all competitive bids","היא מתמלאת רק אחרי כל ההצעות התחרותיות"]],a:0,why:"הצעה לא תחרותית מקבלת את מה שנקבע במכרז. הצעה תחרותית היא זו שמציינת תשואה, והיא עוברת דרך בנק, ברוקר או דילר. הצעה לא תחרותית אפשר להגיש גם ב-TreasuryDirect.",c:["A46","A48"]}'],
// T1 echo: stem said "away from an exchange", key said "otherwise than on an exchange"
['{en:"Today, what does FINRA call trading of listed stocks away from an exchange, which members must report?",he:"איך FINRA קוראת היום למסחר במניות רשומות מחוץ לבורסה, שחברות חייבות לדווח עליו?"',
 '{en:"Today, what does FINRA call the trading that the exam calls the third market, which members must report?",he:"איך FINRA קוראת היום למסחר שהמבחן מכנה השוק השלישי, שחברות חייבות לדווח עליו?"'],
// T2 word-match giveaway: only option with "primary" in a "NOT secondary" stem
['{en:"Which market is NOT part of secondary market trading?",he:"איזה שוק אינו חלק מהמסחר בשוק המשני?",o:[["The primary market","השוק הראשוני"],["The third market","השוק השלישי"],["The fourth market","השוק הרביעי"],["The OTC market","השוק מעבר לדלפק"]],a:0,why:"השוק השלישי, הרביעי וה-OTC הם מסחר בין משקיעים. בשוק הראשוני המנפיק מוכר ניירות חדשים."',
 '{en:"Which of these is NOT secondary market trading?",he:"מה מהבאים אינו מסחר בשוק המשני?",o:[["A company\'s IPO of new shares","IPO של מניות חדשות של חברה"],["A third market trade","עסקה בשוק השלישי"],["A fourth market block trade","עסקת בלוק בשוק הרביעי"],["An OTC trade in an unlisted stock","עסקת OTC במניה לא רשומה"]],a:0,why:"השוק השלישי, הרביעי וה-OTC הם מסחר בין משקיעים. ב-IPO המנפיק מוכר ניירות חדשים ומקבל את הכסף: זה שוק ראשוני."'],
// T3 static numeric items: key was 2nd-lowest in 4 of 8; dilution key moves to 3rd (H/(S+2K), same mistake family as f27dil)
['o:[["1.6%","1.6%"],["2.0%","2.0%"],["1.8%","1.8%"],["0.4%","0.4%"]]','o:[["1.6%","1.6%"],["2.0%","2.0%"],["1.3%","1.3%"],["0.4%","0.4%"]]'],
['0.4% היא רק הירידה, לא האחוז החדש."','0.4% היא רק הירידה, לא האחוז החדש. 1.3% יוצא למי שמוסיף את המניות החדשות פעמיים (800,000 ÷ 60,000,000)."'],
// P1 grammar: plural stem, singular options
['What are these shares called?",he:"המניות של חברה לא רשומות בשום בורסה לאומית. איך נקראות המניות האלה?"','What is such a stock called?",he:"המניות של חברה לא רשומות בשום בורסה לאומית. איך נקראת מניה כזו?"'],
// P2 Hebrew: "חברה שחברה" (company that is a member) read awkwardly
['עובדים של חברות שחברות בבורסה (member firms), שמבצעים','עובדים של פירמות שחברות בבורסה (member firms), שמבצעים'],
['"עובד של חברה שחברה בבורסה שמבצע הזמנות ברצפת המסחר של הבורסה."','"עובד של פירמה שחברה בבורסה, שמבצע הזמנות ברצפת המסחר."'],
['בשביל חברה שחברה בבורסה?"','בשביל פירמה שחברה בבורסה?"'],
['ברוקר ברצפה הוא עובד של חברה שחברה בבורסה שמבצע הזמנות ברצפת המסחר.','ברוקר ברצפה הוא עובד של פירמה שחברה בבורסה, שמבצע הזמנות ברצפת המסחר.'],
],
"ch27_words.js":[
// P3 Hebrew: plural imperative; pronunciation of "follow"
['intro:"ארבע תשובות, תמיד באותו סדר. שאלו:','intro:"ארבע תשובות, תמיד באותו סדר. שאל את עצמך:'],
['פָאלוֹאוּ אוֹן','פָאלוֹ אוֹן'],
],
"f27_generators.js":[
// G1 f27inside: the key sat alone in the bid/ask gap (isolated 38% on buys); add midpoint and average-quote mistakes
['ok=r(N*(buy?Math.min(...A):Math.max(...B)));bad=[...new Set([...A,...B].map(x=>r(N*x)))]',
 'ok=r(N*(buy?Math.min(...A):Math.max(...B)));const mid=(Math.max(...B)+Math.min(...A))/2,av=v=>v.reduce((x,y)=>x+y,0)/v.length;bad=[...new Set([...A,...B,mid,av(A),av(B)].map(x=>r(N*x)))]'],
// G2 f27bond: crowded 37% (buy) and most-round 38% (spread); drop the midpoint that crowded the key, add "1 point = $100"
['(a-b)*10*N,b*N,a*N,b*10,a*10,(a-b)*10,(a+b)/2*10*N,','(a-b)*10*N,(a-b)*100*N,b*N,a*N,b*10,a*10,(a-b)*10,'],
// G3 f27ipo: smallest product of two stem numbers was the key 48% to 51% before the spread; add "spread read as $s per share" values (same family as X*(P-s))
['X*(P-s),Y*(P-s),(X+Y)*(P-s),','X*(P-s),Y*(P-s),(X+Y)*(P-s),X*s,Y*s,(X+Y)*s,'],
]};
const out={};
for(const f in E){let s=fs.readFileSync(path.join(dir,f),'utf8');for(const [a,b] of E[f]){const n=s.split(a).length-1;if(n!==1)throw new Error(f+': target found '+n+' times: '+a.slice(0,100));s=s.replace(a,()=>b)}out[f]=s}
for(const f in out){fs.writeFileSync(path.join(dir,f),out[f]);console.log('edited',f,E[f].length,'replacements')}
