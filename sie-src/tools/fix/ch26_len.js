// ch26 pre-review: lengthen one wrong option so the key is not the unique longest (11 items)
const fs=require("fs"),p="/home/claude/sie/ch26/ch26.js";let C=require(p);
const L=id=>{const m=id.match(/^l(\d+)c(\d+)$/);return m?C.lessons[m[1]-1].checks[m[2]]:C.exam[+id.slice(1)]};
const E={
l2c2:[3,"Owns at least $50 million in total assets of any kind","מחזיק נכסים מכל סוג בשווי של לפחות 50 מיליון דולר"],
l3c0:[1,"As a broker (agent for the customer)","כברוקר (agent, סוכן של הלקוח)"],
l5c0:[2,"A newsletter writer paid by each subscriber for specific stock tips","כותב עלון שמקבל תשלום מכל מנוי על המלצות למניות מסוימות"],
l7c2:[1,"The underwriters who buy the whole issue from the issuer","החתמים שקונים את כל ההנפקה מהמנפיק ומתחייבים"],
l9c1:[1,"It trades only for its customers, acting as agent on each order","הוא עובד רק בשביל הלקוחות שלו, כסוכן בכל הזמנה"],
x5:[1,"Any accredited individual investor","כל אדם פרטי שהוא משקיע מוכר בהנפקה"],
x11:[2,"Keeping the issuer's official list of registered shareholders up to date","מנהל ומעדכן את הרשימה הרשמית של בעלי המניות הרשומים של המנפיק"],
x12:[3,"A lawyer whose advice is solely incidental to legal work","עורך דין שהייעוץ שלו רק נלווה לעבודה המשפטית שלו"],
x18:[2,"A bank holding a fund's assets in safekeeping","בנק שמחזיק בשמירה את הנכסים של קרן נאמנות"],
x26:[2,"A markup on a principal trade with a retail customer","תוספת מחיר בעסקה שבה החברה היא צד מול לקוח פרטי"]};
let s=fs.readFileSync(p,"utf8");
const rep=(a,b)=>{const A=JSON.stringify(a),B=JSON.stringify(b);if(s.split(A).length!==2)throw "not unique "+A;s=s.replace(A,()=>B)};
for(const [id,[i,en,he]] of Object.entries(E)){const q=L(id);rep(q.o[i],[en,he])}
// x14: ask for the form, key "Form ADV"
const q=C.exam[14];rep(q.en,"The brochure an adviser gives clients about fees and conflicts is Part 2 of which form?");rep(q.he,"החוברת שיועץ נותן ללקוחות על עמלות וניגודי עניינים היא חלק 2 של איזה טופס?");rep(q.o[0],["Form ADV","Form ADV"]);
fs.writeFileSync(p,s);console.log("ok")
