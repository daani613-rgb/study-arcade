const fs=require("fs"),P="/home/claude/sie/ch18/";const C=require(P+"ch18.js"),W=require(P+"ch18_words.js");
const R=(o,k,a,b)=>{if(o[k].split(a).length!==2)throw "miss: "+a;o[k]=o[k].replace(a,b)};
const L=C.lessons,E=C.exam,st=(i,j)=>L[i].story[j],ck=(i,j)=>L[i].checks[j];
const O=(q,arr,stem)=>{if(stem&&!q.en.startsWith(stem))throw "stem "+stem+" | "+q.en;q.o=arr};
const S1=(q,i,en,he)=>{q.o[i]=[en,he]};
const ex=(i,s)=>{if(!E[i].en.startsWith(s))throw "ex"+i+" "+E[i].en;return E[i]};
/* ---- facts ---- */
R(st(4,1),"he","אם המעסיק מבקש, הברוקר השני","אם המעסיק מבקש בכתב, הברוקר השני");
R(st(5,0),"he","על דרכים אחרות לקבל מידע, כמו אימייל או אתר.","על דרכים אחרות לקבל מידע, כמו אימייל או אתר, ומקבל מהלקוח אישור שקיבל את ההודעה.");
{const w=W.examWords.find(x=>x[0]==="confirmation");w[2]="לפני או בזמן הסיום."}
W.words["Duplicate statements"].def="Copies of confirmations and statements sent to the employer on its written request.";
ck(7,1).why+=" (מספרי חשבון: אסור למסור לשיווק בכלל.)";
/* ---- learner ---- */
R(st(0,0),"he","אחרי כל יום מסחר,","<b>ברוקר-דילר</b> (<span class=en>broker-dealer</span>), ובקיצור: הברוקר.<br>אחרי כל יום מסחר,");
R(st(0,1),"he","וחישוב ההון העצמי:","וחישוב <b>ההון הנזיל</b> (<span class=en>net capital</span>: כמה כסף זמין יש לברוקר אחרי ניכויים):");
{const t=L[0].terms.find(x=>x[0]==="Trial balance");t[2]="מאזן חודשי של החשבונות, יחד עם חישוב ההון הנזיל (net capital)."}
R(st(1,0),"he","שלוש קבוצות:","שתי קבוצות עיקריות:");
R(st(1,0),"he","ורשומת הניירות.","ורשומת הניירות (<span class=en>stock record</span>: כל נייר, של מי ואיפה הוא).");
R(st(1,1),"he","וטופס BD:","וטופס BD (טופס הרישום של הברוקר-דילר ב-SEC):");
R(st(1,1),"he","וגם של מי שממשיך אותה.","וגם של חברה שממשיכה אותה (<span class=en>successor</span>).");
R(st(1,2),"he","מותר לשמור במחשב, בשתי דרכים:","מותר לשמור במחשב, בשתי דרכים (מאז תיקון של 2022, מותרות שתיהן):");
R(st(2,1),"he","מדווחים ל-FINRA תוך 30 יום.","מדווחים ל-FINRA תוך 30 יום (כלל 4530).");
{const s=st(3,1);const n=(s.he.match(/<br>• כ<b>/g)||[]).length;if(n!==2)throw "nested "+n;s.he=s.he.replace(/<br>• כ<b>/g,"<br>&nbsp;&nbsp;◦ כ<b>")}
R(st(6,1),"he","<b>מנהל רשום</b> (<span class=en>registered principal</span>)","<b>מפקח מורשה</b> (<span class=en>registered principal</span>: בעל רישיון פיקוח, כמו Series 24. לא קשור ל-principal של \"צד לעסקה\" בשיעור 4)");
R(st(6,2),"he","• ובודקים אחרי כל סוף שנה.","• ובודקים תוך 17 ימי עסקים מסוף כל שנה (כלל 4517).");
R(st(7,1),"he","<b>חברה זרה</b>","<b>חברה לא קשורה</b>");
R(st(7,2),"he","<b>חברה קשורה</b>","<b>חברה קשורה</b> (חברה באותה קבוצה)");
{const s=st(7,0);R(s,"he","<br>• ללקוח לשעבר לא שולחים הודעה שנתית.","");R(s,"he","<br>שימו לב: S-P מגינה על אנשים פרטיים, לא על חברות.","");
 R(s,"he","<b>מידע אישי לא ציבורי</b> (<span class=en>nonpublic personal information, NPI</span>)","<b>מידע אישי לא ציבורי</b> (<span class=en>NPI</span>, nonpublic personal information)");
 R(st(7,2),"he","מתי <b>לא</b> צריך","שתי הערות: ללקוח לשעבר לא שולחים הודעה שנתית. ו-S-P מגינה על אנשים פרטיים, לא על חברות.<br>מתי <b>לא</b> צריך")}
R(st(8,0),"he","<b>כלל השמירה</b>","נציג שוכח ברכבת לפטופ עם קובץ לקוחות. מה היה צריך להגן עליו?<br><b>כלל השמירה</b>");
R(st(9,0),"he","או בנק, בלי שעבוד.","או בנק, בלי שעבוד (כלומר הניירות לא משמשים כביטחון להלוואה).");
{const s=st(9,1);R(s,"he","ששווים יותר מ-<b>140%</b> מהחוב של הלקוח.","ששווים יותר מ-<b>140%</b> מהחוב של הלקוח (<span class=en>debit balance</span>).");
 R(s,"he","לקוח חייב 40,000, ויש לו ניירות ב-100,000.","לקוח חייב $40,000, ויש לו ניירות ב-$100,000.");
 R(s,"he","שלב 1: 140% × 40,000 = 56,000. את זה הברוקר רשאי לשעבד.","שלב 1: 140% × $40,000 = $56,000. את זה הברוקר רשאי לשעבד (<span class=en>hypothecate</span>: למשכן בבנק כביטחון להלוואה שמממנת את המרג'ין).");
 R(s,"he","שלב 2: 100,000 − 56,000 = 44,000.","שלב 2: $100,000 − $56,000 = $44,000.")}
{const old=st(9,2);const c3={he:"ומה עם <b>כסף</b> של לקוחות?<br>• הברוקר מחזיק <b>חשבון בנק מיוחד</b> (<span class=en>special reserve bank account</span>), נפרד מהכסף שלו.<br>• פעם בשבוע הוא מחשב כמה הוא חייב ללקוחות, פחות מה שהם חייבים לו, ומפקיד את ההפרש. (מאמצע 2026 הברוקרים הגדולים ביותר מחשבים כל יום. למבחן: שבועי.)<br>דוגמה, בפשטות: חייב ללקוחות $12 מיליון, הלקוחות חייבים לו $9 מיליון. מפקיד $3 מיליון.",c:["B84","B85","B86","B87","B104"]};
 const c4={he:"<b>יתרת מזומן חופשית</b> (<span class=en>free credit balance</span>): כסף שהברוקר חייב ללקוח, והלקוח יכול לקבל מתי שירצה. לפחות כל 3 חודשים מודיעים ללקוח כמה יש לו ושאפשר למשוך.<br>ו-SIPC? רשת ביטחון נוספת: עד $500,000 ללקוח (מתוכם עד $250,000 במזומן), למקרה שהברוקר נכשל.",c:["B90","B91","B94","B95"]};
 if(!old.he.includes("Special Reserve"))throw "l10c3";L[9].story.splice(2,1,c3,c4)}
/* ---- attacker: lessons ---- */
{const q=ck(0,0);q.en="Which record lists every trade and every receipt and delivery of cash and securities, in date order?";q.he="איזו רשומה מפרטת כל עסקה וכל קבלה ומסירה של כסף וניירות, לפי סדר התאריכים?";O(q,[["The blotter","היומן (blotter)"],["The trial balance","מאזן הבוחן (trial balance)"],["The customer agreement","הסכם הלקוח (customer agreement)"],["The Form BD","טופס BD (Form BD)"]])}
O(ck(0,1),[["Yes, executed or not","כן, בין אם בוצעה ובין אם לא"],["Yes, but only for 30 days","כן, אבל רק ל-30 יום"],["No, only filled orders are kept","לא, שומרים רק פקודות שבוצעו"],["No, unless the customer asks for it","לא, אלא אם הלקוח מבקש"]],"A customer places");
S1(ck(0,2),3,"At least four years","לפחות ארבע שנים");
O(ck(1,0),[["3 years","3 שנים"],["6 years","6 שנים"],["4 years","4 שנים"],["1 year","שנה אחת"]],"How long must a firm keep copies");
S1(ck(1,1),1,"The general ledger","ספר החשבונות הראשי");
O(ck(1,2),[["2033","2033"],["2030","2030"],["2031","2031"],["2035","2035"]],"An account closes");
O(ck(2,0),[["To the old address","לכתובת הישנה"],["To the new address","לכתובת החדשה"],["To the branch manager","למנהל הסניף"],["To the customer's rep","לנציג של הלקוח"]],"A customer reports");
S1(ck(3,0),3,"Within three business days","תוך שלושה ימי עסקים");
S1(ck(3,2),3,"MSRB Rule G-37","כלל G-37 של MSRB");
O(ck(4,1),[["Its employer's prior written consent","הסכמה מראש ובכתב של המעסיק"],["Firm B's prior written consent","הסכמה מראש ובכתב של ברוקר B"],["Written notice to Firm A after opening","הודעה בכתב לברוקר A אחרי הפתיחה"],["A $25,000 minimum deposit","הפקדה מינימלית של $25,000"]],"A rep at Firm A");
O(ck(5,0),[["Only the customer, in writing","רק הלקוח, בכתב"],["The customer, by phone","הלקוח, בטלפון"],["The rep, by phone","הנציג, בטלפון"],["The firm, when mail is returned","הברוקר, כשדואר חוזר"]],"Who may start");
O(ck(5,1),[["Over 3 months needs a reason like safety","מעל 3 חודשים צריך סיבה כמו בטיחות"],["Over 6 months needs a reason like safety","מעל 6 חודשים צריך סיבה כמו בטיחות"],["Convenience is a valid reason if in writing","נוחות היא סיבה מספיקה אם זה בכתב"],["The firm may decide the length","הברוקר מחליט על התקופה"]],"A customer asks to hold");
O(ck(5,2),[["Reach the customer with key facts","להגיע ללקוח עם מידע חשוב"],["Mail every statement anyway","לשלוח בכל זאת כל דוח בדואר"],["Freeze trading until the hold ends","להקפיא מסחר עד סוף העיכוב"],["Get a new request every month","לקבל בקשה חדשה כל חודש"]],"While mail is held");
O(ck(6,0),[["A senior manager and registered principal","מנהל בכיר שהוא גם מפקח מורשה"],["Any registered principal in any branch office","כל מפקח מורשה בכל סניף"],["The firm's board of directors","הדירקטוריון של החברה"],["The firm's outside auditor","רואה החשבון החיצוני של החברה"]],"Who must approve");
O(ck(6,1),[["How they get prompt access to their assets","איך יקבלו גישה מהירה לנכסים שלהם"],["How it will keep trading from a backup site","איך ימשיך לסחור מאתר גיבוי"],["That orders resume within one business day","שהפקודות יחזרו תוך יום עסקים אחד"],["Which firm will buy the accounts","איזה ברוקר יקנה את החשבונות"]],"What must a BCP say");
{const q=ck(6,2);q.en="How many emergency contacts does a firm give, and to whom?";q.he="כמה אנשי קשר לחירום הברוקר מוסר, ולמי?";O(q,[["Two, to FINRA","שניים, ל-FINRA"],["Two, to the SEC","שניים, ל-SEC"],["One, to FINRA","אחד, ל-FINRA"],["One, to the SEC","אחד, ל-SEC"]])}
S1(ck(7,0),2,"Within 30 days of the first trade","תוך 30 יום מהעסקה הראשונה");
O(ck(7,1),[["Give notice and a chance to opt out","לתת הודעה והזדמנות לסרב"],["Get each customer's written opt-in","לקבל מכל לקוח הסכמה בכתב מראש"],["Give notice only; no opt out is needed","לתת הודעה בלבד; אין צורך באפשרות לסרב"],["Nothing; lists are not private data","כלום; רשימות לקוחות אינן מידע פרטי"]],"A firm wants to sell");
S1(ck(7,2),3,"No, but each customer must be told first","לא, אבל צריך להודיע לכל לקוח קודם");
O(ck(8,0),[["30 days after becoming aware","30 יום אחרי שגילה"],["72 hours after becoming aware","72 שעות אחרי שגילה"],["30 days after the breach began","30 יום אחרי שהפריצה התחילה"],["60 days after the breach began","60 יום אחרי שהפריצה התחילה"]],"A firm learns");
O(ck(8,1),[["The Disposal Rule","כלל הגריסה"],["The Safeguards Rule","כלל השמירה (Safeguards)"],["Regulation S-ID","Regulation S-ID"],["Rule 17a-4","כלל 17a-4"]],"A firm sells");
O(ck(8,2),[["Respond to red flags that are found","להגיב לנורות אדומות שנמצאו"],["Hire an outside firm to run the program","להעביר את התוכנית לחברה חיצונית"],["Reimburse customers for theft losses","לפצות לקוחות על הפסדי גניבה"],["Check each customer's credit report yearly","לבדוק את דוח האשראי של כל לקוח כל שנה"]],"Which is one of the four");
O(ck(9,0),[["Fully paid and excess margin securities","ששולמו במלואם ועודפים במרג'ין"],["Margin securities up to 140% of the debit","ניירות מרג'ין עד 140% מהחוב"],["Fully paid securities, but not margin ones","ניירות ששולמו במלואם, בלי ניירות מרג'ין"],["Margin securities, but not fully paid ones","ניירות מרג'ין, בלי אלה ששולמו במלואם"]],"Which customer securities");
O(ck(9,2),[["At least every three months","לפחות כל שלושה חודשים"],["At least once a year","לפחות פעם בשנה"],["At least every month","לפחות כל חודש"],["When the customer asks","כשהלקוח מבקש"]],"How often must a customer");
/* ---- attacker: exam ---- */
O(ex(1,"How long must a firm keep its blotters"),[["Six years, the first two easily accessible","שש שנים, השנתיים הראשונות בהישג יד"],["Three years, the first two easily accessible","שלוש שנים, השנתיים הראשונות בהישג יד"],["Six years, the first one easily accessible","שש שנים, השנה הראשונה בהישג יד"],["Three years, the first one easily accessible","שלוש שנים, השנה הראשונה בהישג יד"]]);
O(ex(2,"How long must a firm keep communications"),[["3 years","3 שנים"],["6 years","6 שנים"],["1 year","שנה אחת"],["10 years","10 שנים"]]);
O(ex(4,"Which is TRUE of electronic"),[["WORM or a full audit trail is allowed","מותר WORM או תיעוד שינויים מלא"],["Only WORM storage is allowed","מותר רק WORM"],["Paper copies must also be kept","חובה לשמור גם עותק בנייר"],["Backups are optional if WORM is used","גיבוי אינו חובה אם משתמשים ב-WORM"]]);
O(ex(5,"Where must a firm keep"),[["At the office of supervisory jurisdiction","במשרד הפיקוח (OSJ)"],["With the rep who got the complaint","אצל הנציג שקיבל את התלונה"],["In each customer's account file at the branch","בתיק החשבון של כל לקוח בסניף"],["At the firm's compliance vendor","אצל ספק הציות של הברוקר"]]);
{const q=ex(7,"Why is a change-of-address");S1(q,1,"To confirm the new address was typed correctly","כדי לוודא שהכתובת החדשה נכתבה נכון");S1(q,2,"So the post office can forward the mail","כדי שהדואר יעביר את המכתבים")}
{const q=ex(8,"What must a confirmation show");S1(q,1,"The markup over the market price","התוספת מעל מחיר השוק");S1(q,2,"Whether the firm makes a market","אם הברוקר עושה שוק");S1(q,3,"The rep's registration number","מספר הרישום של הנציג")}
O(ex(9,"A confirmation does not show"),[["Yes, if time is available on request","כן, אם השעה תימסר לפי בקשה"],["Yes, if the trade was under $10,000","כן, אם העסקה הייתה מתחת ל-$10,000"],["No, unless the trade was done on margin","לא, אלא אם העסקה נעשתה במרג'ין"],["No, agency trades must show the time","לא, בעסקה כסוכן השעה חייבת להופיע"]]);
O(ex(10,"Which statement about account"),[["The rule's minimum is once a quarter","המינימום לפי הכלל הוא פעם ברבעון"],["The rule's minimum is once a month","המינימום לפי הכלל הוא פעם בחודש"],["The rule's minimum is twice a year","המינימום לפי הכלל הוא פעמיים בשנה"],["They replace trade confirmations","הם מחליפים את אישורי העסקה"]]);
{const q=ex(11,"A rep's employer asks");O(q,[["Firm B must send copies to the employer","ברוקר B חייב לשלוח עותקים למעסיק"],["Firm B needs the rep's consent first","ברוקר B צריך קודם הסכמה של הנציג"],["Firm B may refuse under Regulation S-P","ברוקר B יכול לסרב לפי S-P"],["Firm B must send them to FINRA instead","ברוקר B שולח אותם ל-FINRA במקום"]]);q.en="A rep's employer asks Firm B in writing for copies of the rep's account statements there. What applies?";q.he="המעסיק של נציג מבקש בכתב מברוקר B עותקים של דוחות החשבון של הנציג. מה חל?";q.why="כלל 3210: לפי בקשה בכתב של המעסיק, הברוקר השני שולח עותקים של אישורים ודוחות."}
O(ex(12,"A customer asks in writing"),[["Give written notice of other ways to get information","להודיע בכתב על דרכים אחרות לקבל מידע"],["Refuse, since travel is not an acceptable reason for a hold","לסרב, כי נסיעה היא לא סיבה מקובלת לעיכוב"],["Get the branch manager's written approval before starting","לקבל אישור בכתב של מנהל הסניף לפני ההתחלה"],["Hold the mail but freeze all trading meanwhile","לעכב את הדואר ולהקפיא בינתיים את כל המסחר"]]);
O(ex(13,"What risk is Rule 3150"),[["A rep hiding activity from the customer","נציג שמסתיר מהלקוח פעילות"],["A customer missing a margin call while away","לקוח שמפספס קריאת מרג'ין בזמן שהוא לא בבית"],["Customer data leaking from stored mail","דליפת מידע מדואר שמאוחסן"],["A customer moving without telling the firm","לקוח שעובר דירה בלי להודיע לברוקר"]]);
{const q=ex(14,"Which is a required topic");S1(q,1,"A plan to keep trading through a disaster","תוכנית להמשיך לסחור באסון");S1(q,2,"A list of every customer's holdings","רשימה של כל הניירות של כל לקוח");S1(q,3,"A merger partner to take over accounts","שותף למיזוג שיקבל את החשבונות")}
{const q=ex(15,"How must a firm make its BCP");S1(q,1,"By mailing the full plan to each new customer","בשליחת התוכנית המלאה לכל לקוח חדש");S1(q,2,"On the website, and to FINRA on request","באתר, ול-FINRA לפי בקשה");S1(q,3,"At opening, and again after any disruption","בפתיחה, ושוב אחרי כל שיבוש")}
O(ex(16,"How often must a firm review"),[["At least once a year","לפחות פעם בשנה"],["At least every two years","לפחות כל שנתיים"],["At least every five years","לפחות כל חמש שנים"],["At least once a quarter","לפחות פעם ברבעון"]]);
{const q=ex(17,"A firm's second emergency");S1(q,1,"A rep with five years of experience","נציג עם חמש שנות ניסיון");S1(q,2,"A compliance clerk at the main office","פקיד ציות במשרד הראשי");S1(q,3,"A registered rep at any of the firm's branches","נציג רשום באחד הסניפים")}
O(ex(18,"Which is nonpublic"),[["A customer's account balance","יתרת החשבון של לקוח"],["Data with all names and IDs removed","מידע שהוסרו ממנו כל השמות והמזהים"],["Total assets of all customers","סך הנכסים של כל הלקוחות"],["A company's published earnings","הרווחים שפרסמה חברה"]]);
S1(ex(19,"Regulation S-P protects"),0,"Only individuals, for personal use","רק אנשים פרטיים, לשימוש אישי");
O(ex(20,"A firm's privacy policy"),[["No; it is not required","לא; זה לא נדרש"],["Yes, once every 12 months","כן, פעם ב-12 חודשים"],["Yes, but it may be sent by email","כן, אבל מותר לשלוח באימייל"],["No; only former customers get one","לא; רק לקוחות לשעבר מקבלים"]]);
{const q=ex(21,"A customer opted out");q.en="A customer opted out of sharing three years ago and never changed it. Is the opt-out still in effect?";q.he="לקוח סירב לשיתוף לפני שלוש שנים, ומאז לא שינה את דעתו. האם הסירוב עדיין בתוקף?";O(q,[["Yes, until the customer revokes it","כן, עד שהלקוח מבטל אותו"],["Yes, until the customer's account closes","כן, עד שהחשבון של הלקוח נסגר"],["No, it expires after one year","לא, הוא פג אחרי שנה"],["No, it expires after two years","לא, הוא פג אחרי שנתיים"]])}
O(ex(24,"A vendor sends breach"),[["The broker-dealer","הברוקר-דילר"],["The vendor that sent them","הספק ששלח אותן"],["The cloud vendor's insurer","חברת הביטוח של הספק"],["The vendor and firm, split equally","הספק והברוקר, שווה בשווה"]]);
{const q=ex(25,"Which is a red flag");S1(q,1,"A customer who trades often","לקוח שסוחר הרבה");S1(q,2,"A wire to the customer's own bank","העברה לחשבון הבנק של הלקוח עצמו")}
{const q=ex(26,"Customer securities held at DTC");q.he="ניירות של לקוח שמוחזקים ב-DTC בלי שעבוד נחשבים כנמצאים ב...?";q.o[0][1]="בשליטת הברוקר";q.o[1][1]="בחזקת הברוקר";q.o[2][1]="במשכון של הברוקר";q.o[3][1]="במרג'ין של הברוקר"}
{const q=ex(27,"A margin customer owes $25,000");O(q,[["$45,000","$45,000"],["$55,000","$55,000"],["$35,000","$35,000"],["$40,000","$40,000"]]);q.he="לקוח מרג'ין חייב $25,000 ויש לו ניירות ב-$80,000. איזה שווי הברוקר חייב להחזיק בחזקה או בשליטה כניירות עודפים?";q.why="שלב 1: 140% × $25,000 = $35,000. שלב 2: $80,000 − $35,000 = $45,000."}
{const q=ex(28,"What may a firm do");S1(q,2,"Lend it to margin customers","להלוות אותו ללקוחות מרג'ין");S1(q,3,"Use it to settle the firm's own trades","להשתמש בו לסליקת העסקאות של הברוקר")}
{const q=ex(29,"A broker-dealer's weekly");O(q,[["$3 million","$3 מיליון"],["$13 million","$13 מיליון"],["$8 million","$8 מיליון"],["$4.2 million","$4.2 מיליון"]]);q.he="החישוב השבועי של ברוקר מראה שהוא חייב ללקוחות $8 מיליון, והלקוחות חייבים לו $5 מיליון. כמה צריך להיות בחשבון המיוחד?"}
O(ex(30,"A firm wants to lend"),[["The customer's written authorization","הרשאה בכתב של הלקוח"],["The customer's verbal OK, recorded","אישור בעל פה של הלקוח, מוקלט"],["Notice to the customer after the loan","הודעה ללקוח אחרי ההשאלה"],["Approval from the borrowing firm","אישור מהברוקר הלווה"]]);
ex(31,"Which is TRUE about SIPC").why="15c3-3 שומר את הנכסים בנפרד. SIPC מגינה עד $500,000 אם הברוקר נכשל, ולא מפני ירידת שווי.";
S1(ck(0,1),3,"No, unless the customer asks for it","לא, אלא אם הלקוח מבקש");
/* $ in Hebrew */
{const q=ck(0,1);}
/* global: מנהל רשום -> מפקח מורשה */
const walk=o=>{if(typeof o==="string")return o.replace(/מנהל רשום/g,"מפקח מורשה");if(Array.isArray(o))return o.map(walk);if(o&&typeof o==="object"){for(const k in o)o[k]=walk(o[k]);return o}return o};
walk(C);
/* sorter */
const SI=W.sorter.items,si=t=>{const i=SI.findIndex(x=>x[0]===t);if(i<0)throw "s "+t;return i};
SI[si("A customer's signed new-account form, after she leaves.")]=["A customer's signed new-account form.","טופס פתיחת החשבון החתום של לקוח.",3];
SI[si("The terms agreed when an account was opened.")]=["The terms set for a customer's account.","התנאים שנקבעו לחשבון של לקוח.",3];
SI[si("The firm's articles of incorporation.")]=["The articles of incorporation.","מסמכי ההתאגדות.",2];
SI[si("The firm's registration form as a broker-dealer.")]=["The registration form filed to become a broker-dealer.","טופס הרישום שהוגש כדי להיות ברוקר-דילר.",2];
SI[si("An email a rep sent to a client.")]=["An email the firm's rep sent to a client.","אימייל שנציג של הברוקר שלח ללקוח.",0];
SI[si("The monthly net capital computation.")]=["The trial balance prepared every month.","מאזן הבוחן שמוכן כל חודש.",0];
{const w=W.examWords.find(x=>x[0]==="possession or control");w[1]="חזקה ושליטה במשמורת"}
fs.writeFileSync(P+"ch18.js","/* Chapter 18 (v3, JSON). Claim IDs refer to LEDGER18.md. */\nmodule.exports="+JSON.stringify(C,null,1)+";\n");
fs.writeFileSync(P+"ch18_words.js","module.exports="+JSON.stringify(W,null,1)+";\n");console.log("ok",require(P+"ch18.js").lessons[9].story.length);
