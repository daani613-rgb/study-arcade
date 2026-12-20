const fs=require("fs"),P="/home/claude/sie/ch18/";const C=require(P+"ch18.js"),W=require(P+"ch18_words.js");
const L=C.lessons,E=C.exam,ck=(i,j)=>L[i].checks[j];
const set=(q,i,en,he,was)=>{if(was&&q.o[i][0]!==was)throw "mismatch "+was+" / "+q.o[i][0];q.o[i]=[en,he]};
set(ck(1,1),1,"The blotter for each trading day","היומן של כל יום מסחר","The daily blotter");
set(ck(2,2),0,"Every 36 months","כל 36 חודשים","At least every 36 months");
set(ck(3,0),0,"At or before trade completion","לפני או בזמן סיום העסקה");
set(ck(4,0),0,"Every calendar quarter","כל רבעון");set(ck(4,0),1,"Every month with activity","כל חודש שיש בו פעילות","Once a month");set(ck(4,0),2,"Every six months","כל חצי שנה","Twice a year");set(ck(4,0),3,"Once each calendar year","פעם בשנה קלנדרית","Once a year");
set(ck(4,1),1,"Approval from FINRA's district office","אישור מהמשרד המחוזי של FINRA","Approval from FINRA");
set(ck(5,1),0,"Over 3 months needs a reason like safety","מעל 3 חודשים צריך סיבה כמו בטיחות");set(ck(5,1),2,"Holds may never exceed one month in total","עיכוב לא יכול לעבור חודש בסך הכל","Holds may never exceed one month");
set(ck(5,2),0,"Reach the customer with key facts","להגיע ללקוח עם מידע חשוב");set(ck(5,2),2,"Close the account whenever it wishes","לסגור את החשבון מתי שהוא רוצה","Close the account at will");
set(ck(6,0),0,"A senior manager and registered principal","מנהל בכיר שהוא גם מנהל רשום");set(ck(6,0),1,"Any registered representative with 10 years' experience","כל נציג רשום עם 10 שנות ניסיון","Any registered representative");
set(ck(7,2),3,"No, but the SEC must be told each time","לא, אבל צריך לדווח ל-SEC בכל פעם","No, but the SEC must be told");
set(ck(8,2),3,"Stop opening any new accounts online","להפסיק לפתוח חשבונות חדשים באינטרנט","Stop opening accounts online");
set(ck(9,0),1,"Only securities held in margin accounts","רק ניירות שמוחזקים בחשבונות מרג'ין","Only securities in margin accounts");
set(ck(9,2),1,"Every month, with the statement","כל חודש, עם הדוח","Every month");
set(E[5],3,"At the SEC's regional office","במשרד האזורי של ה-SEC","At the SEC");set(E[5],1,"At FINRA's district office for the region","במשרד המחוזי של FINRA באזור","At FINRA's district office");
set(E[9],0,"Yes, if time is available on request","כן, אם השעה תימסר לפי בקשה");set(E[9],3,"No, unless the trade was done on margin","לא, אלא אם העסקה נעשתה במרג'ין","No, unless the trade was on margin");set(E[9],1,"No, the exact time must always appear","לא, השעה המדויקת חייבת להופיע תמיד","No, the time must always appear");
set(E[12],3,"Close the account until the customer comes home again","לסגור את החשבון עד שהלקוח חוזר הביתה","Close the account until the customer returns");
set(E[15],0,"At opening, online, and by mail on request","בפתיחה, באתר, ובדואר לפי בקשה");set(E[15],1,"By mailing the full plan to all customers every year","בשליחת התוכנית המלאה לכל הלקוחות כל שנה","By sending the full plan every year");
set(E[19],0,"Individuals, for personal use","אנשים פרטיים, לשימוש אישי");
set(E[31],2,"SIPC replaces the need for any special reserve account","SIPC מייתרת את הצורך בחשבון מיוחד כלשהו","SIPC replaces the need for a reserve account");
set(E[22],3,"An electronic opt-out link on the website","קישור לסירוב באתר","An electronic opt-out link");
// dash in l4 story
const s=L[3].story[1];s.he=s.he.replace(/–\s*/g,"• ");
const D={"Six-year records":"Blotters, ledgers and the stock record; the first two of the six easily accessible.","Three-year records":"Order memos, confirmations, trial balances and correspondence; the first two easily accessible.","Change of address notice":"Mailed to the previous residence within 30 days, so the real owner can spot fraud.","Holding of customer mail":"Allowed only on the client's written request; Rule 3150.","Business continuity plan (BCP)":"Written procedures for a significant disruption or disaster; Rule 4370.","Annual review":"The BCP is checked each year and updated on any material change.","Customer Protection Rule":"SEC 15c3-3: client securities and cash kept apart from the firm's own.","Excess margin securities":"Holdings worth more than 140% of the debit balance.","Special reserve bank account":"Separate deposit funded weekly with net cash owed to clients."};
for(const k in D){if(!W.words[k])throw k;W.words[k].def=D[k]}
fs.writeFileSync(P+"ch18.js","/* Chapter 18 (v2, JSON). Claim IDs refer to LEDGER18.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");
fs.writeFileSync(P+"ch18_words.js","module.exports="+JSON.stringify(W,null,1)+";\n");console.log("ok");
