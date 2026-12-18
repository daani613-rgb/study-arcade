/* Chapter 15: Account Types and Characteristics (v3, after round-2 review). Claim IDs refer to LEDGER15.md. */
module.exports={
 "id": "sie-ch15",
 "section": "3.2.1",
 "title": "Chapter 15: Account Types and Characteristics",
 "heTitle": "פרק 15: סוגי חשבונות ומאפייניהם",
 "lessons": [
  {
   "id": "l1",
   "en": "Cash accounts",
   "he": "חשבון מזומן",
   "story": [
    {
     "he": "<b>חשבון מזומן</b> (<span class=en>cash account</span>) הוא הפשוט ביותר: קונים ומשלמים <b>את כל הסכום</b>. אין הלוואה מהברוקר.<br>דוגמה: קונים 100 מניות ב-40. משלמים 4,000, כולם מהכסף שלכם.",
     "c": [
      "A4",
      "A5"
     ]
    },
    {
     "he": "עד מתי משלמים? לפי Regulation T: תוך <b>תקופת התשלום</b> (<span class=en>payment period</span>), שהיא מחזור הסליקה ועוד שני ימי עסקים. היום: <b>T+3</b>.<br>דוגמה: קנייה ביום רביעי, 16 בדצמבר 2026.<br>שלב 1: סליקה ביום חמישי.<br>שלב 2: עוד שני ימי עסקים: שישי, ואז שני 21 בדצמבר. זה המועד האחרון לתשלום.",
     "c": [
      "A6",
      "A7",
      "A8",
      "A102"
     ]
    },
    {
     "he": "מה אסור בחשבון מזומן?<br>• <b>מכירה בחסר</b>: אפשר למכור רק מניות שיש לכם. שורט נעשה רק בחשבון מרג'ין.<br>• <b>Freeriding</b>: לקנות, למכור לפני ששילמתם, ולשלם מכספי המכירה. העונש: <b>הקפאה ל-90 יום</b>, שבה כל קנייה דורשת תשלום מלא ביום העסקה.",
     "c": [
      "A11",
      "A12",
      "A14",
      "A15",
      "A16",
      "A17"
     ]
    }
   ],
   "terms": [
    [
     "Cash account",
     "חשבון מזומן",
     "משלמים את כל הסכום של כל קנייה; אין הלוואה מהברוקר.",
     [
      "A4",
      "A5"
     ]
    ],
    [
     "Payment period",
     "תקופת התשלום",
     "מחזור הסליקה ועוד שני ימי עסקים; היום T+3.",
     [
      "A7",
      "A8"
     ]
    ],
    [
     "Freeriding",
     "קנייה בלי תשלום (freeriding)",
     "מכירה לפני תשלום, ותשלום מכספי המכירה; מוביל להקפאה.",
     [
      "A14",
      "A15"
     ]
    ],
    [
     "90-day freeze",
     "הקפאה ל-90 יום",
     "90 יום שבהם כל קנייה דורשת תשלום מלא ביום העסקה.",
     [
      "A15",
      "A16",
      "A17"
     ]
    ]
   ],
   "checks": [
    {
     "en": "A customer buys stock in a cash account on Monday. No holidays fall that week. By what day must she pay under Regulation T?",
     "he": "לקוחה קונה מניה בחשבון מזומן ביום שני. אין חגים באותו שבוע. עד איזה יום היא צריכה לשלם לפי Regulation T?",
     "o": [
      [
       "Thursday",
       "יום חמישי"
      ],
      [
       "Tuesday",
       "יום שלישי"
      ],
      [
       "Wednesday",
       "יום רביעי"
      ],
      [
       "Friday",
       "יום שישי"
      ]
     ],
     "a": 0,
     "why": "T+3: שלישי (1), רביעי (2), חמישי (3).",
     "c": [
      "A8"
     ]
    },
    {
     "en": "A customer with only a cash account wants to sell short. What is required?",
     "he": "ללקוח יש רק חשבון מזומן, והוא רוצה למכור בחסר. מה נדרש?",
     "o": [
      [
       "A margin account",
       "חשבון מרג'ין"
      ],
      [
       "A larger cash deposit",
       "הפקדה גדולה יותר של מזומן"
      ],
      [
       "A principal's verbal approval",
       "אישור בעל פה של מנהל"
      ],
      [
       "A 90-day waiting period",
       "תקופת המתנה של 90 יום"
      ]
     ],
     "a": 0,
     "why": "בחשבון מזומן מוכרים רק מניות שיש לכם. מכירה בחסר נעשית בחשבון מרג'ין.",
     "c": [
      "A11",
      "A12",
      "A13"
     ]
    },
    {
     "en": "A customer buys stock in a cash account, sells it before paying, and uses the sale proceeds to pay. What follows under Regulation T?",
     "he": "לקוח קונה מניה בחשבון מזומן, מוכר אותה לפני ששילם, ומשלם מכספי המכירה. מה קורה לפי Regulation T?",
     "o": [
      [
       "The account is frozen for 90 days",
       "החשבון מוקפא ל-90 יום"
      ],
      [
       "The account is closed for good",
       "החשבון נסגר לצמיתות"
      ],
      [
       "Nothing, since he paid in time",
       "שום דבר, כי הוא שילם בזמן"
      ],
      [
       "The account becomes a margin account",
       "החשבון הופך לחשבון מרג'ין"
      ]
     ],
     "a": 0,
     "why": "זה freeriding. העונש: הקפאה של 90 יום, שבהם כל קנייה דורשת תשלום מלא ביום העסקה.",
     "c": [
      "A14",
      "A15",
      "A16"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "en": "Margin accounts and the margin agreement",
   "he": "חשבון מרג'ין והסכם המרג'ין",
   "story": [
    {
     "he": "<b>חשבון מרג'ין</b> (<span class=en>margin account</span>): הברוקר <b>מלווה</b> לכם חלק מהכסף לקנייה, והמניות בחשבון הן ה<b>ביטחון</b> להלוואה. על ההלוואה משלמים <b>ריבית</b>.<br>דוגמה: קונים מניות ב-10,000. אתם מפקידים 5,000, והברוקר מלווה 5,000. החוב לברוקר נקרא <b>יתרת חובה</b> (<span class=en>debit balance</span>).",
     "c": [
      "A20",
      "A21",
      "A94"
     ]
    },
    {
     "he": "פותחים בחתימה על <b>הסכם מרג'ין</b> (<span class=en>margin agreement</span>), שיש בו שלושה חלקים:<br>• <b>הסכם אשראי</b> (<span class=en>credit agreement</span>): תנאי ההלוואה ואיך מחושבת הריבית. חובה.<br>• <b>הסכם שעבוד</b> (<span class=en>hypothecation agreement</span>): אתם משעבדים את המניות כביטחון. חובה.<br>• <b>הסכמה להשאלה</b> (<span class=en>loan consent</span>): הברוקר רשאי להשאיל את המניות שלכם, למשל למוכרים בחסר. <b>רשות</b>.",
     "c": [
      "A22",
      "A23",
      "A24",
      "A25",
      "A27"
     ]
    },
    {
     "he": "לפני הפתיחה או בזמנה, הלקוח מקבל <b>גילוי סיכוני מרג'ין</b> (<span class=en>margin disclosure statement</span>, כלל 2264), ובו בין השאר:<br>• אפשר להפסיד <b>יותר</b> מהכסף שהפקדתם.<br>• הברוקר יכול למכור את הניירות שלכם <b>בלי לשאול</b>, ואתם לא בוחרים מה יימכר.<br>• הברוקר יכול להעלות את הדרישות שלו בכל רגע.",
     "c": [
      "A28",
      "A29",
      "A44",
      "A45"
     ]
    }
   ],
   "terms": [
    [
     "Margin account",
     "חשבון מרג'ין",
     "הברוקר מלווה חלק מהקנייה, והניירות הם הביטחון.",
     [
      "A20"
     ]
    ],
    [
     "Debit balance",
     "יתרת חובה",
     "הסכום שהלקוח חייב לברוקר בחשבון מרג'ין.",
     [
      "A20",
      "A94"
     ]
    ],
    [
     "Credit agreement",
     "הסכם אשראי",
     "תנאי הלוואת המרג'ין ושיטת חישוב הריבית.",
     [
      "A23",
      "A25"
     ]
    ],
    [
     "Hypothecation agreement",
     "הסכם שעבוד",
     "הלקוח משעבד את הניירות כביטחון להלוואה.",
     [
      "A23",
      "A24"
     ]
    ],
    [
     "Loan consent",
     "הסכמה להשאלה",
     "מאפשרת לברוקר להשאיל את ניירות הלקוח; לא חובה.",
     [
      "A23",
      "A27"
     ]
    ],
    [
     "Margin disclosure statement",
     "גילוי סיכוני מרג'ין",
     "מסמך סיכונים לפני פתיחת חשבון מרג'ין; למשל, אפשר להפסיד יותר מההשקעה.",
     [
      "A28"
     ]
    ]
   ],
   "checks": [
    {
     "en": "Which part of the margin agreement is optional for the customer?",
     "he": "איזה חלק מהסכם המרג'ין הוא רשות עבור הלקוח?",
     "o": [
      [
       "The loan consent",
       "ההסכמה להשאלה"
      ],
      [
       "The credit agreement",
       "הסכם האשראי"
      ],
      [
       "The hypothecation agreement",
       "הסכם השעבוד"
      ],
      [
       "The margin disclosure",
       "גילוי סיכוני המרג'ין"
      ]
     ],
     "a": 0,
     "why": "הסכם האשראי והסכם השעבוד חובה. ההסכמה להשאיל את הניירות היא רשות.",
     "c": [
      "A23"
     ]
    },
    {
     "en": "In a margin account, what does the customer pledge as collateral for the loan?",
     "he": "בחשבון מרג'ין, מה הלקוח משעבד כביטחון להלוואה?",
     "o": [
      [
       "The securities in the account",
       "הניירות שבחשבון"
      ],
      [
       "His home",
       "הבית שלו"
      ],
      [
       "His future salary from his employer",
       "המשכורת העתידית שלו מהמעסיק"
      ],
      [
       "The broker's own capital and reserves",
       "ההון והרזרבות של הברוקר"
      ]
     ],
     "a": 0,
     "why": "בהסכם השעבוד הלקוח משעבד את הניירות שבחשבון כביטחון.",
     "c": [
      "A24",
      "A20"
     ]
    },
    {
     "en": "Which statement must a firm give a non-institutional customer at or before opening a margin account?",
     "he": "איזה מסמך חברה חייבת לתת ללקוח שאינו מוסדי לפני פתיחת חשבון מרג'ין או בזמנה?",
     "o": [
      [
       "A margin disclosure statement",
       "גילוי סיכוני מרג'ין"
      ],
      [
       "A Form 1099-B tax statement",
       "טופס מס 1099-B"
      ],
      [
       "A trade confirmation",
       "אישור עסקה"
      ],
      [
       "A margin interest rate schedule",
       "טבלת שיעורי ריבית מרג'ין"
      ]
     ],
     "a": 0,
     "why": "כלל 2264: לפני הפתיחה או בזמנה, גילוי סיכונים, ובו שאפשר להפסיד יותר מהסכום שהופקד.",
     "c": [
      "A28"
     ]
    }
   ]
  },
  {
   "id": "l3",
   "en": "Margin requirements: Reg T and the $2,000 minimum",
   "he": "דרישות מרג'ין: Reg T ומינימום 2,000 דולר",
   "story": [
    {
     "he": "כמה צריך להפקיד בקנייה במרג'ין?<br>• <b>Regulation T</b>: <b>50%</b> משווי הקנייה.<br>• <b>FINRA (כלל 4210)</b>: לפחות <b>2,000 דולר</b> הון בחשבון.<br>דוגמה 1: 200 מניות ב-50.<br>שלב 1: עלות: 10,000.<br>שלב 2: 50% = 5,000. זה יותר מ-2,000, אז מפקידים 5,000.",
     "c": [
      "A31",
      "A32",
      "A34",
      "A94"
     ]
    },
    {
     "he": "ומה כש-50% קטן מ-2,000?<br>דוגמה 2: קנייה ראשונה, 100 מניות ב-30.<br>שלב 1: עלות: 3,000. שלב 2: 50% = 1,500.<br>שלב 3: 1,500 פחות מ-2,000, אז מפקידים <b>2,000</b>.<br>דוגמה 3: קנייה של 50 מניות ב-30, עלות 1,500.<br>שלב 1: אין צורך להפקיד יותר מהעלות.<br>שלב 2: מפקידים 1,500, כלומר <b>הקטן</b> מבין 2,000 לבין מחיר הקנייה המלא.",
     "c": [
      "A34",
      "A35",
      "A95",
      "A96"
     ]
    },
    {
     "he": "<b>מכירה בחסר</b> במרג'ין: Reg T דורש <b>150%</b> משווי המכירה.<br>דוגמה: שורט של 1,000 מניות ב-40.<br>שלב 1: שווי: 40,000, וכסף המכירה נשאר בחשבון.<br>שלב 2: 150% × 40,000 = 60,000.<br>שלב 3: המשקיע מפקיד את ההפרש: 20,000, כלומר 50%.",
     "c": [
      "A33",
      "A97"
     ]
    }
   ],
   "terms": [
    [
     "Regulation T initial requirement",
     "דרישת Reg T הראשונית",
     "50% משווי קנייה במרג'ין; 150% במכירה בחסר.",
     [
      "A31",
      "A33"
     ]
    ],
    [
     "FINRA $2,000 minimum",
     "מינימום 2,000 דולר של FINRA",
     "הון של לפחות 2,000 בחשבון מרג'ין, אבל לא יותר ממחיר הקנייה.",
     [
      "A34",
      "A35"
     ]
    ],
    [
     "Short sale requirement",
     "דרישה במכירה בחסר",
     "150% משווי המכירה: הכסף מהמכירה ועוד הפקדה של 50%.",
     [
      "A33",
      "A97"
     ]
    ]
   ],
   "checks": [
    {
     "en": "A customer makes a first purchase in a new margin account: 200 shares at $15. How much must he deposit?",
     "he": "לקוח קונה לראשונה בחשבון מרג'ין חדש: 200 מניות ב-15. כמה הוא צריך להפקיד?",
     "o": [
      [
       "$2,000",
       "$2,000"
      ],
      [
       "$1,500",
       "$1,500"
      ],
      [
       "$3,000",
       "$3,000"
      ],
      [
       "$750",
       "$750"
      ]
     ],
     "a": 0,
     "why": "שלב 1: עלות: 3,000. שלב 2: 50% = 1,500. שלב 3: זה פחות מ-2,000, והעלות מעל 2,000, אז מפקידים 2,000.",
     "c": [
      "A34",
      "A95"
     ]
    },
    {
     "en": "A customer makes a first purchase in a new margin account: 40 shares at $40. How much must she deposit?",
     "he": "לקוחה קונה לראשונה בחשבון מרג'ין חדש: 40 מניות ב-40. כמה היא צריכה להפקיד?",
     "o": [
      [
       "$1,600",
       "$1,600"
      ],
      [
       "$2,000",
       "$2,000"
      ],
      [
       "$800",
       "$800"
      ],
      [
       "$1,200",
       "$1,200"
      ]
     ],
     "a": 0,
     "why": "שלב 1: עלות: 1,600. שלב 2: המינימום הוא הקטן מבין 2,000 למחיר הקנייה: 1,600. כלומר, משלמים את כל המחיר.",
     "c": [
      "A35",
      "A96"
     ]
    },
    {
     "en": "Under Regulation T, what is the initial requirement for a purchase of margin stock?",
     "he": "לפי Regulation T, מהי הדרישה הראשונית בקנייה של מניה במרג'ין?",
     "o": [
      [
       "50% of the purchase",
       "50% מהקנייה"
      ],
      [
       "25% of the purchase",
       "25% מהקנייה"
      ],
      [
       "30% of the purchase",
       "30% מהקנייה"
      ],
      [
       "150% of the purchase",
       "150% מהקנייה"
      ]
     ],
     "a": 0,
     "why": "Reg T: 50% בקנייה. 25% היא דרישת השמירה של FINRA. 150% היא הדרישה במכירה בחסר.",
     "c": [
      "A31",
      "A36",
      "A33"
     ]
    }
   ]
  },
  {
   "id": "l4",
   "en": "Maintenance and margin calls",
   "he": "דרישת שמירה וקריאת מרג'ין",
   "story": [
    {
     "he": "אחרי הקנייה, ה<b>הון</b> (<span class=en>equity</span>) שלכם = שווי הניירות פחות החוב.<br>FINRA דורשת <b>דרישת שמירה</b> (<span class=en>maintenance requirement</span>): בקנייה, הון של לפחות <b>25%</b> משווי השוק.<br>דוגמה: 200 מניות, חוב 5,000 (מהדוגמה בשיעור 3: נקנו 200 מניות ב-50). המחיר יורד ל-30.<br>שלב 1: שווי: 200 × 30 = 6,000.<br>שלב 2: הון: 6,000 − 5,000 = 1,000.<br>שלב 3: נדרש: 25% × 6,000 = 1,500.<br>שלב 4: חסרים 500.",
     "c": [
      "A36",
      "A37",
      "A99"
     ]
    },
    {
     "he": "כשחסר, מקבלים <b>קריאת מרג'ין</b> (<span class=en>margin call</span>): להפקיד כסף או ניירות. אם לא, הברוקר <b>מוכר</b>, גם בלי לשאול.<br>הרבה ברוקרים דורשים יותר מ-25%, למשל 30% עד 40% (<span class=en>house requirement</span>).<br>באיזה מחיר מתחילה הקריאה?<br>שלב 1: כשההון הוא 25% מהשווי, החוב הוא 75% מהשווי.<br>שלב 2: לכן השווי = החוב חלקי 0.75: <span dir=ltr>5,000 ÷ 0.75 = 6,666.67</span>.<br>שלב 3: מחלקים במספר המניות: <span dir=ltr>6,666.67 ÷ 200 = 33.33</span> למניה.",
     "c": [
      "A40",
      "A42",
      "A43",
      "A44",
      "A100"
     ]
    },
    {
     "he": "<b>במכירה בחסר</b> דרישת השמירה גבוהה יותר: במניה של 5 דולר ומעלה: <b>30%</b> מהשווי או 5 דולר למניה, הגבוה מביניהם.<br>דוגמה: בחשבון 60,000 (המכירה ועוד ההפקדה). שורט של 1,000 מניות, והמחיר עולה ל-50.<br>בשורט ההון מחושב אחרת: הכסף בחשבון פחות שווי המניות שצריך להחזיר.<br>שלב 1: שווי: 50,000. שלב 2: הון: <span dir=ltr style=\"white-space:nowrap\">60,000 − 50,000 = 10,000</span>.<br>שלב 3: נדרש: <span dir=ltr style=\"white-space:nowrap\">30% × 50,000 = 15,000</span>. חסרים 5,000.<br>ועוד דבר: כלל <b>המסחר היומי</b> הישן (<span class=en>pattern day trader</span>, 25,000 דולר) הוחלף ב-2026 בכללי מרג'ין תוך-יומי. (בכלל הישן: 4 עסקאות יומיות או יותר ב-5 ימי עסקים.)",
     "c": [
      "A38",
      "A101",
      "A51",
      "A53"
     ]
    }
   ],
   "terms": [
    [
     "Equity",
     "הון",
     "שווי הניירות פחות החוב לברוקר (בקנייה).",
     [
      "A99"
     ]
    ],
    [
     "Maintenance requirement",
     "דרישת שמירה",
     "הון מינימלי שצריך להישאר: 25% בקנייה, 30% במכירה בחסר.",
     [
      "A36",
      "A38"
     ]
    ],
    [
     "House requirement",
     "דרישת הבית",
     "דרישה גבוהה יותר שהברוקר קובע בעצמו.",
     [
      "A40"
     ]
    ],
    [
     "Margin call",
     "קריאת מרג'ין",
     "דרישה להפקיד כסף או ניירות; אחרת הברוקר מוכר.",
     [
      "A42",
      "A43",
      "A44"
     ]
    ],
    [
     "Pattern day trader rule",
     "כלל המסחר היומי",
     "כלל ה-25,000 דולר הישן; הוחלף ב-2026 בכללי מרג'ין תוך-יומי.",
     [
      "A51",
      "A52",
      "A53"
     ]
    ]
   ],
   "checks": [
    {
     "en": "A customer holds 400 shares bought on margin with a $9,000 debit balance. The price falls to $28. Under the 25% FINRA minimum, what is the margin call?",
     "he": "ללקוח 400 מניות שנקנו במרג'ין, ויתרת החובה 9,000. המחיר יורד ל-28. לפי מינימום 25% של FINRA, מה קריאת המרג'ין?",
     "o": [
      [
       "$600",
       "$600"
      ],
      [
       "$2,800",
       "$2,800"
      ],
      [
       "$2,200",
       "$2,200"
      ],
      [
       "$1,160",
       "$1,160"
      ]
     ],
     "a": 0,
     "why": "שלב 1: שווי: 400 × 28 = 11,200. שלב 2: הון: 11,200 − 9,000 = 2,200. שלב 3: נדרש: 25% × 11,200 = 2,800. שלב 4: קריאה: 2,800 − 2,200 = 600.",
     "c": [
      "A36",
      "A99"
     ]
    },
    {
     "en": "A margin customer gets a maintenance call and does nothing. What may the broker do?",
     "he": "לקוח מרג'ין מקבל קריאת שמירה ולא עושה כלום. מה הברוקר רשאי לעשות?",
     "o": [
      [
       "Sell securities without asking him",
       "למכור ניירות בלי לשאול אותו"
      ],
      [
       "Nothing until the next monthly statement",
       "שום דבר עד הדוח החודשי הבא"
      ],
      [
       "Only charge a late fee on the account",
       "רק לגבות עמלת איחור מהחשבון"
      ],
      [
       "Wait for FINRA's approval to sell",
       "לחכות לאישור של FINRA למכור"
      ]
     ],
     "a": 0,
     "why": "הברוקר רשאי למכור ניירות בלי לשאול, והלקוח לא בוחר מה יימכר.",
     "c": [
      "A44",
      "A29"
     ]
    },
    {
     "en": "What is the FINRA minimum maintenance requirement for a long margin position?",
     "he": "מהי דרישת השמירה המינימלית של FINRA בפוזיציה ארוכה במרג'ין?",
     "o": [
      [
       "25% of market value",
       "25% משווי השוק"
      ],
      [
       "50% of market value",
       "50% משווי השוק"
      ],
      [
       "30% of market value",
       "30% משווי השוק"
      ],
      [
       "150% of market value",
       "150% משווי השוק"
      ]
     ],
     "a": 0,
     "why": "בקנייה: 25%. בשורט: בדרך כלל 30%. 50% היא דרישת Reg T הראשונית.",
     "c": [
      "A36",
      "A38",
      "A31"
     ]
    }
   ]
  },
  {
   "id": "l5",
   "en": "Options accounts",
   "he": "חשבון אופציות",
   "story": [
    {
     "he": "אופציות מסוכנות יותר ממניות, ולכן הפתיחה מסודרת לפי סדר:<br>שלב 1: הברוקר אוסף מידע: מטרות, עבודה, הכנסה, הון, ניסיון.<br>שלב 2: הלקוח מקבל את <b>מסמך הגילוי על אופציות</b> (<span class=en>ODD</span>), עד האישור או לפניו.<br>שלב 3: <b>מנהל</b> מאשר את החשבון בכתב: מנהל סניף, <span class=en>Registered Options Principal</span>, או <span class=en>Limited Principal-General Securities Sales Supervisor</span>.<br>שלב 4: הלקוח חותם על <b>הסכם אופציות</b> תוך <b>15 יום</b> מהאישור.",
     "c": [
      "A63",
      "A64",
      "A65",
      "A66",
      "A67"
     ]
    },
    {
     "he": "מה יש בהסכם? הלקוח מתחייב לפעול לפי הכללים, ולא לעבור את מגבלות הפוזיציה והמימוש.<br><b>רמות</b>: ברוקרים נותנים בדרך כלל כמה רמות. ברמה נמוכה: call מכוסה וקניית אופציות. ברמה הגבוהה: כתיבה עירומה (<span class=en>uncovered</span>).<br>דוגמה: לקוח חדש בלי ניסיון יקבל כנראה רשות לכתוב call מכוסה, ולא לכתוב call עירום.",
     "c": [
      "A66",
      "A68"
     ]
    }
   ],
   "terms": [
    [
     "Options disclosure document (ODD)",
     "מסמך הגילוי על אופציות",
     "\"Characteristics and Risks of Standardized Options\"; ניתן עד אישור החשבון או לפניו.",
     [
      "A64"
     ]
    ],
    [
     "Options account approval",
     "אישור חשבון אופציות",
     "בכתב, על ידי מנהל סניף, Registered Options Principal או Limited Principal-General Securities Sales Supervisor.",
     [
      "A65"
     ]
    ],
    [
     "Options agreement",
     "הסכם אופציות",
     "הלקוח חותם תוך 15 יום מהאישור; מתחייב לכללים ולמגבלות.",
     [
      "A66"
     ]
    ],
    [
     "Options trading levels",
     "רמות מסחר באופציות",
     "שלבים לפי סיכון; ברמה הגבוהה כתיבה עירומה.",
     [
      "A68"
     ]
    ]
   ],
   "checks": [
    {
     "en": "When must a customer receive the options disclosure document?",
     "he": "מתי לקוח חייב לקבל את מסמך הגילוי על אופציות?",
     "o": [
      [
       "At or before account approval",
       "עד אישור החשבון או לפניו"
      ],
      [
       "Within 15 days after approval",
       "תוך 15 יום אחרי האישור"
      ],
      [
       "After the first options trade",
       "אחרי העסקה הראשונה באופציות"
      ],
      [
       "Only if he asks for it",
       "רק אם הוא מבקש"
      ]
     ],
     "a": 0,
     "why": "ה-ODD ניתן עד האישור או לפניו. ההסכם החתום הוא זה שמגיע תוך 15 יום.",
     "c": [
      "A64",
      "A66"
     ]
    },
    {
     "en": "Within how many days after approval must the customer's signed options agreement be obtained?",
     "he": "תוך כמה ימים אחרי האישור צריך לקבל את הסכם האופציות החתום של הלקוח?",
     "o": [
      [
       "15 days",
       "15 יום"
      ],
      [
       "30 days",
       "30 יום"
      ],
      [
       "5 days",
       "5 ימים"
      ],
      [
       "90 days",
       "90 יום"
      ]
     ],
     "a": 0,
     "why": "כלל 2360: הסכם חתום תוך 15 יום מאישור החשבון למסחר באופציות.",
     "c": [
      "A66"
     ]
    },
    {
     "en": "Which strategy usually needs the highest options trading level?",
     "he": "איזו אסטרטגיה דורשת בדרך כלל את רמת המסחר הגבוהה ביותר באופציות?",
     "o": [
      [
       "Writing uncovered calls",
       "כתיבת call לא מכוסה"
      ],
      [
       "Writing covered calls on owned stock",
       "כתיבת call מכוסה על מניה שבבעלותך"
      ],
      [
       "Buying calls",
       "קניית call"
      ],
      [
       "Buying puts",
       "קניית put"
      ]
     ],
     "a": 0,
     "why": "ברמה הנמוכה: call מכוסה וקניית אופציות. כתיבה עירומה, בסיכון הגבוה ביותר, ברמה העליונה.",
     "c": [
      "A68"
     ]
    }
   ]
  },
  {
   "id": "l6",
   "en": "Discretionary vs. non-discretionary",
   "he": "בשיקול דעת או בלי",
   "story": [
    {
     "he": "תזכורת מפרק 11:<br>• <b>חשבון בשיקול דעת</b> (<span class=en>discretionary</span>): הנציג בוחר מה לקנות, כמה, או לאיזה כיוון, בלי לשאול לפני כל עסקה.<br>• <b>חשבון בלי שיקול דעת</b> (<span class=en>non-discretionary</span>): הלקוח מאשר כל עסקה.<br>דוגמה: לקוח אומר \"תעשה מה שאתה חושב שנכון\": זה שיקול דעת.",
     "c": [
      "A80",
      "A86"
     ]
    },
    {
     "he": "מה כלל 3260 דורש בחשבון בשיקול דעת?<br>• <b>הרשאה בכתב</b> מהלקוח, מראש.<br>• החברה <b>מאשרת בכתב</b> את החשבון.<br>• כל פקודה <b>מאושרת בכתב</b>, בהקדם, ובודקים את החשבון לעתים קרובות.<br>• אסור לסחור יותר מדי, בגודל או בתדירות (<span class=en>churning</span>).<br>והחריג: אם הלקוח קבע מה וכמה, והנציג בוחר רק <b>מתי ובאיזה מחיר</b>, זה לא שיקול דעת. ההרשאה נגמרת בסוף אותו יום עסקים, אלא אם הלקוח חתם על הוראה אחרת בכתב.",
     "c": [
      "A81",
      "A82",
      "A83",
      "A84"
     ]
    }
   ],
   "terms": [
    [
     "Discretionary account",
     "חשבון בשיקול דעת",
     "הנציג בוחר נייר, כמות או כיוון בלי לשאול לפני כל עסקה.",
     [
      "A80"
     ]
    ],
    [
     "Non-discretionary account",
     "חשבון בלי שיקול דעת",
     "הלקוח מאשר כל עסקה.",
     [
      "A86"
     ]
    ],
    [
     "Prior written authorization",
     "הרשאה בכתב מראש",
     "נדרשת מהלקוח לפני מסחר בשיקול דעת.",
     [
      "A81"
     ]
    ],
    [
     "Time and price discretion",
     "שיקול דעת על זמן ומחיר",
     "לא נחשב שיקול דעת; נגמר בסוף יום העסקים, אלא אם הלקוח חתם אחרת.",
     [
      "A84"
     ]
    ]
   ],
   "checks": [
    {
     "en": "Which is required before a rep may use discretion in a customer's account?",
     "he": "מה נדרש לפני שנציג יכול להפעיל שיקול דעת בחשבון של לקוח?",
     "o": [
      [
       "The customer's prior written authorization",
       "הרשאה בכתב מראש מהלקוח"
      ],
      [
       "The customer's verbal OK each morning",
       "אישור בעל פה מהלקוח כל בוקר"
      ],
      [
       "A margin agreement",
       "הסכם מרג'ין"
      ],
      [
       "An options agreement",
       "הסכם אופציות"
      ]
     ],
     "a": 0,
     "why": "כלל 3260: הרשאה בכתב מראש, וגם אישור בכתב של החברה.",
     "c": [
      "A81"
     ]
    },
    {
     "en": "A customer tells his rep which stock and how many shares to buy, and lets the rep pick the time and price that day. What is this?",
     "he": "לקוח אומר לנציג איזו מניה וכמה לקנות, ונותן לו לבחור את הזמן והמחיר באותו יום. מה זה?",
     "o": [
      [
       "Not discretion under the rule",
       "לא שיקול דעת לפי הכלל"
      ],
      [
       "Full discretion",
       "שיקול דעת מלא"
      ],
      [
       "A non-discretionary violation",
       "הפרה של חשבון בלי שיקול דעת"
      ],
      [
       "Discretion that needs a principal first",
       "שיקול דעת שדורש אישור מנהל מראש"
      ]
     ],
     "a": 0,
     "why": "כשהלקוח קבע מה וכמה, בחירת זמן ומחיר בלבד לא נחשבת שיקול דעת. היא בתוקף עד סוף היום.",
     "c": [
      "A84"
     ]
    },
    {
     "en": "In a non-discretionary account, who decides on each trade?",
     "he": "בחשבון בלי שיקול דעת, מי מחליט על כל עסקה?",
     "o": [
      [
       "The customer",
       "הלקוח"
      ],
      [
       "The registered rep",
       "הנציג הרשום"
      ],
      [
       "The branch manager",
       "מנהל הסניף"
      ],
      [
       "The clearing firm",
       "חברת הסליקה"
      ]
     ],
     "a": 0,
     "why": "בלי שיקול דעת, הלקוח מאשר כל עסקה.",
     "c": [
      "A86"
     ]
    }
   ]
  },
  {
   "id": "l7",
   "en": "Fee-based vs. commission accounts",
   "he": "חשבון בדמי ניהול או בעמלות",
   "story": [
    {
     "he": "שתי דרכים לשלם לברוקר:<br>• <b>חשבון בעמלות</b> (<span class=en>commission-based</span>, ברוקראז'): משלמים על <b>כל עסקה</b>, עמלה או תוספת מחיר.<br>• <b>חשבון בדמי ניהול</b> (<span class=en>fee-based</span>, ייעוצי): משלמים <b>אחוז מהנכסים</b> בכל שנה, בלי קשר למספר העסקאות.<br>• <b>חשבון wrap</b>: דמי ניהול אחד שמכסה ניהול, מסחר ותפעול.",
     "c": [
      "A70",
      "A71",
      "A72"
     ]
    },
    {
     "he": "מה מתאים למי? דוגמה: לקוח עם 200,000 דולר שעושה שתי עסקאות בשנה.<br>שלב 1: בדמי ניהול של 1.5%: 200,000 × 1.5% = 3,000 בשנה.<br>שלב 2: בעמלות: נניח 50 לעסקה, ו-2 עסקאות: <span dir=ltr>2 × 50 = 100</span>.<br>שלב 3: ללקוח שכמעט לא סוחר, דמי ניהול יקרים בהרבה.<br><b>churning</b> הוא מסחר מופרז כדי לגבות עמלות. <b>ההיפוך שלו</b> (<span class=en>reverse churning</span>): להעביר לקוח שכמעט לא סוחר לחשבון בדמי ניהול שעולה לו יותר. החברה צריכה בסיס סביר להאמין שהחשבון מתאים ללקוח, ו-Reg BI חל גם על <b>המלצה על סוג חשבון</b>.",
     "c": [
      "A73",
      "A74",
      "A75",
      "A76",
      "A77",
      "A78"
     ]
    },
    {
     "he": "עוד הבחנה: <b>לקוח קמעונאי</b> (<span class=en>retail customer</span>) הוא אדם פרטי שמשקיע לצרכים אישיים או משפחתיים. <b>חשבון מוסדי</b> (<span class=en>institutional account</span>) הוא בנק, חברת ביטוח, קרן רשומה, יועץ השקעות רשום, או כל אדם או גוף עם נכסים של לפחות <b>50 מיליון דולר</b>.",
     "c": [
      "A88",
      "A89"
     ]
    }
   ],
   "terms": [
    [
     "Commission-based account",
     "חשבון בעמלות",
     "משלמים לפי עסקה: עמלה או תוספת מחיר.",
     [
      "A70"
     ]
    ],
    [
     "Fee-based account",
     "חשבון בדמי ניהול",
     "משלמים אחוז מהנכסים, בלי קשר למספר העסקאות.",
     [
      "A71"
     ]
    ],
    [
     "Wrap account",
     "חשבון wrap",
     "דמי ניהול אחד שמכסה ניהול, מסחר ותפעול.",
     [
      "A72"
     ]
    ],
    [
     "Reverse churning",
     "דמי ניהול ללקוח שלא סוחר (reverse churning)",
     "העברת לקוח שכמעט לא סוחר לחשבון בדמי ניהול שעולה לו יותר.",
     [
      "A76"
     ]
    ],
    [
     "Institutional account",
     "חשבון מוסדי",
     "בנק, מבטח, קרן רשומה, יועץ רשום, או כל אדם או גוף עם נכסים של 50 מיליון ומעלה.",
     [
      "A88"
     ]
    ],
    [
     "Retail customer",
     "לקוח קמעונאי",
     "אדם פרטי שמשקיע לצרכים אישיים, משפחתיים או של משק בית.",
     [
      "A89"
     ]
    ]
   ],
   "checks": [
    {
     "en": "A customer buys a few bonds and holds them for years, trading about once a year. Which account type is usually cheaper for him?",
     "he": "לקוח קונה כמה אג״ח ומחזיק אותן שנים, עם בערך עסקה אחת בשנה. איזה סוג חשבון בדרך כלל זול יותר בשבילו?",
     "o": [
      [
       "A commission-based account",
       "חשבון בעמלות"
      ],
      [
       "A wrap account",
       "חשבון wrap"
      ],
      [
       "A fee-based advisory account",
       "חשבון ייעוצי בדמי ניהול"
      ],
      [
       "A prime brokerage account",
       "חשבון פריים ברוקראז'"
      ]
     ],
     "a": 0,
     "why": "מי שכמעט לא סוחר משלם פחות בעמלות לפי עסקה מאשר אחוז שנתי מהנכסים.",
     "c": [
      "A73",
      "A75"
     ]
    },
    {
     "en": "What is a wrap account?",
     "he": "מהו חשבון wrap?",
     "o": [
      [
       "One fee for management, trading and admin",
       "דמי ניהול אחד שמכסים ניהול, מסחר ותפעול"
      ],
      [
       "A commission charged separately on each trade",
       "עמלה שנגבית בנפרד על כל עסקה"
      ],
      [
       "A margin account set up for options trading",
       "חשבון מרג'ין שהוקם למסחר באופציות"
      ],
      [
       "An account for a minor child",
       "חשבון לילד קטין"
      ]
     ],
     "a": 0,
     "why": "wrap: דמי ניהול אחד, בדרך כלל לפי שווי החשבון, שמכסה ניהול, מסחר ותפעול.",
     "c": [
      "A72"
     ]
    },
    {
     "en": "Under FINRA Rule 4512(c), which of these is an institutional account?",
     "he": "לפי כלל 4512(c) של FINRA, מה מהבאים הוא חשבון מוסדי?",
     "o": [
      [
       "A company with $60 million in assets",
       "חברה עם נכסים של 60 מיליון דולר"
      ],
      [
       "A retiree with $2 million",
       "פנסיונר עם 2 מיליון דולר"
      ],
      [
       "A couple with a joint account",
       "זוג עם חשבון משותף"
      ],
      [
       "A trust for one child",
       "נאמנות לילד אחד"
      ]
     ],
     "a": 0,
     "why": "חשבון מוסדי כולל כל אדם או גוף עם נכסים של לפחות 50 מיליון דולר.",
     "c": [
      "A88"
     ]
    }
   ]
  },
  {
   "id": "l8",
   "en": "Educational accounts",
   "he": "חשבונות חיסכון ללימודים",
   "story": [
    {
     "he": "<b>תוכנית 529</b> (<span class=en>529 plan</span>): חיסכון ללימודים שמפעילה מדינה (ראינו בפרק 5).<br>• שני סוגים: <b>חיסכון</b> (<span class=en>savings plan</span>), שמשקיע בשוק ואין לו ערבות, ו<b>שכר לימוד משולם מראש</b> (<span class=en>prepaid tuition</span>).<br>• <b>בעלים</b> (<span class=en>owner</span>) פותח ושולט. <b>מוטב</b> (<span class=en>beneficiary</span>) הוא הסטודנט.<br>• ההפקדה לא מקוזזת ממס פדרלי, אבל הרווחים <b>פטורים ממס</b> כשמשתמשים בהם ללימודים.<br>• משיכה שלא ללימודים: מס ועוד <b>10% קנס</b> על הרווח.",
     "c": [
      "B75",
      "B76",
      "B77",
      "B79",
      "B81"
     ]
    },
    {
     "he": "מה נחשב הוצאת לימודים? שכר לימוד, ספרים, מחשב, וגם מגורים (מגורים רק לסטודנט שלומד לפחות בחצי היקף, <span class=en>half-time</span>).<br><b>בית ספר (K-12)</b>: עד <b>20,000 דולר</b> בשנה למוטב, מ-2026. (עד 2025 התקרה הייתה 10,000.)<br>דוגמה: שכר לימוד בבית ספר פרטי 25,000.<br>שלב 1: מותר מה-529: 20,000.<br>שלב 2: את 5,000 הנותרים משלמים מכסף אחר.<br>ועוד: אפשר להעביר עד <b>35,000</b> בכל החיים מ-529 ל-Roth IRA של המוטב, אם החשבון פתוח יותר מ-15 שנה, ובכל שנה עד תקרת ההפקדה ל-Roth.",
     "c": [
      "B83",
      "B84",
      "B85",
      "B87",
      "B110"
     ]
    },
    {
     "he": "<b>Coverdell</b> (<span class=en>Coverdell ESA</span>): עוד חשבון ללימודים.<br>• עד <b>2,000 דולר</b> בשנה למוטב, <b>בסך הכל</b>, לא משנה כמה אנשים מפקידים.<br>• מפקידים רק לפני שהמוטב בן <b>18</b>.<br>• את הכסף צריך למשוך עד גיל <b>30</b>.<br>דוגמה: ההורים הפקידו 1,200. כמה הסבא יכול להוסיף השנה? 2,000 − 1,200 = 800.<br>ובשורה אחת: <b>חשבון ABLE</b> הוא חיסכון דומה להוצאות של אדם עם מוגבלות.",
     "c": [
      "B92",
      "B93",
      "B94",
      "B95",
      "B109",
      "B98"
     ]
    }
   ],
   "terms": [
    [
     "529 plan",
     "תוכנית 529",
     "חיסכון ללימודים של מדינה; רווחים פטורים ממס כשמשמשים ללימודים.",
     [
      "B75",
      "B81"
     ]
    ],
    [
     "Prepaid tuition plan",
     "שכר לימוד משולם מראש",
     "סוג 529 שקונה יחידות שכר לימוד במחירי היום.",
     [
      "B76",
      "B78"
     ]
    ],
    [
     "Owner vs. beneficiary",
     "בעלים מול מוטב",
     "הבעלים פותח ושולט; המוטב הוא הסטודנט.",
     [
      "B77"
     ]
    ],
    [
     "Coverdell ESA",
     "Coverdell",
     "חשבון לימודים עד 2,000 בשנה למוטב; הפקדות עד גיל 18.",
     [
      "B92",
      "B93",
      "B94"
     ]
    ],
    [
     "529-to-Roth rollover",
     "העברה מ-529 ל-Roth",
     "עד 35,000 בכל החיים, לחשבון 529 שפתוח יותר מ-15 שנה.",
     [
      "B87"
     ]
    ],
    [
     "ABLE account",
     "חשבון ABLE",
     "חיסכון עם יתרון מס להוצאות של אדם עם מוגבלות.",
     [
      "B98"
     ]
    ]
   ],
   "checks": [
    {
     "en": "A grandparent opens a 529 plan for a grandchild. Who controls the account?",
     "he": "סבא פותח תוכנית 529 לנכד. מי שולט בחשבון?",
     "o": [
      [
       "The grandparent as owner",
       "הסבא, כבעלים"
      ],
      [
       "The grandchild as beneficiary",
       "הנכד, כמוטב"
      ],
      [
       "The state that runs the plan",
       "המדינה שמפעילה את התוכנית"
      ],
      [
       "The child's school",
       "בית הספר של הילד"
      ]
     ],
     "a": 0,
     "why": "הבעלים פותח ושולט בחשבון. המוטב הוא הסטודנט.",
     "c": [
      "B77"
     ]
    },
    {
     "en": "What happens to 529 earnings withdrawn for a non-qualified purpose?",
     "he": "מה קורה לרווחי 529 שנמשכים שלא להוצאות לימודים?",
     "o": [
      [
       "Taxed plus a 10% penalty",
       "ממוסים, ועוד קנס של 10%"
      ],
      [
       "Tax-free in all cases",
       "פטורים ממס בכל מקרה"
      ],
      [
       "Taxed with no penalty",
       "ממוסים בלי קנס"
      ],
      [
       "Forfeited to the state",
       "מוחרמים לטובת המדינה"
      ]
     ],
     "a": 0,
     "why": "משיכה שלא ללימודים: מס הכנסה על הרווח, ועוד 10% קנס פדרלי.",
     "c": [
      "B81"
     ]
    },
    {
     "en": "Parents contribute $1,500 to their child's Coverdell ESA this year. How much more may anyone add for the same child this year?",
     "he": "ההורים הפקידו השנה 1,500 בחשבון Coverdell של הילד. כמה עוד מישהו יכול להוסיף השנה לאותו ילד?",
     "o": [
      [
       "$500",
       "$500"
      ],
      [
       "$2,000",
       "$2,000"
      ],
      [
       "$1,500",
       "$1,500"
      ],
      [
       "$0",
       "$0"
      ]
     ],
     "a": 0,
     "why": "התקרה היא 2,000 למוטב בשנה, בסך הכל: 2,000 − 1,500 = 500.",
     "c": [
      "B93"
     ]
    }
   ]
  }
 ],
 "exam": [
  {
   "en": "Which is TRUE of a cash account?",
   "he": "מה נכון לגבי חשבון מזומן?",
   "o": [
    [
     "Purchases must be paid in full",
     "קניות משולמות במלואן"
    ],
    [
     "The broker lends half the cost",
     "הברוקר מלווה חצי מהעלות"
    ],
    [
     "Short sales are permitted with a deposit",
     "מותר למכור בחסר אם מפקידים ביטחון"
    ],
    [
     "No payment deadline applies",
     "אין מועד אחרון לתשלום"
    ]
   ],
   "a": 0,
   "why": "בחשבון מזומן משלמים את כל הסכום, עד סוף תקופת התשלום. שורט נעשה רק במרג'ין.",
   "c": [
    "A4",
    "A6",
    "A12"
   ]
  },
  {
   "en": "A customer buys stock in a cash account on Thursday. No holidays fall that week or the next. By what day must she pay?",
   "he": "לקוחה קונה מניה בחשבון מזומן ביום חמישי. אין חגים באותו שבוע ובשבוע הבא. עד איזה יום היא צריכה לשלם?",
   "o": [
    [
     "Tuesday",
     "יום שלישי"
    ],
    [
     "Friday",
     "יום שישי"
    ],
    [
     "Monday",
     "יום שני"
    ],
    [
     "Wednesday",
     "יום רביעי"
    ]
   ],
   "a": 0,
   "why": "T+3: שישי (1), שני (2), שלישי (3). סוף השבוע לא נספר.",
   "c": [
    "A8"
   ]
  },
  {
   "en": "During a 90-day freeze, how may the customer buy securities?",
   "he": "בזמן הקפאה של 90 יום, איך הלקוח יכול לקנות ניירות?",
   "o": [
    [
     "With full payment on the trade date",
     "עם תשלום מלא ביום העסקה"
    ],
    [
     "Only on margin",
     "רק במרג'ין"
    ],
    [
     "He may not buy until it ends",
     "אסור לו לקנות עד שההקפאה נגמרת"
    ],
    [
     "Only through another broker-dealer",
     "רק דרך ברוקר-דילר אחר"
    ]
   ],
   "a": 0,
   "why": "בהקפאה מותר לקנות, אבל רק עם כסף מלא ביום העסקה.",
   "c": [
    "A16",
    "A17"
   ]
  },
  {
   "en": "What does a margin account let a customer do?",
   "he": "מה חשבון מרג'ין מאפשר ללקוח?",
   "o": [
    [
     "Borrow part of the cost from the broker",
     "ללוות מהברוקר חלק מהעלות"
    ],
    [
     "Avoid paying any interest on its purchases",
     "לא לשלם שום ריבית על הקניות"
    ],
    [
     "Buy any security without risk of a loss",
     "לקנות כל נייר בלי סיכון להפסד"
    ],
    [
     "Skip the account agreement",
     "לוותר על הסכם החשבון"
    ]
   ],
   "a": 0,
   "why": "בחשבון מרג'ין הברוקר מלווה חלק מהקנייה, והניירות משמשים ביטחון. על ההלוואה משלמים ריבית.",
   "c": [
    "A20",
    "A21"
   ]
  },
  {
   "en": "Which agreement lets the broker lend a customer's margin securities to others?",
   "he": "איזה הסכם מאפשר לברוקר להשאיל לאחרים את ניירות המרג'ין של הלקוח?",
   "o": [
    [
     "The loan consent",
     "ההסכמה להשאלה"
    ],
    [
     "The credit agreement",
     "הסכם האשראי"
    ],
    [
     "The hypothecation agreement",
     "הסכם השעבוד"
    ],
    [
     "The options agreement",
     "הסכם האופציות"
    ]
   ],
   "a": 0,
   "why": "ההסכמה להשאלה (רשות) מאפשרת להשאיל את הניירות, למשל למוכרים בחסר.",
   "c": [
    "A23",
    "A27"
   ]
  },
  {
   "en": "Under which part of the margin agreement does the customer pledge securities as collateral?",
   "he": "באיזה חלק של הסכם המרג'ין הלקוח משעבד את הניירות כביטחון?",
   "o": [
    [
     "The hypothecation agreement",
     "הסכם השעבוד"
    ],
    [
     "The credit agreement",
     "הסכם האשראי"
    ],
    [
     "The loan consent",
     "ההסכמה להשאלה"
    ],
    [
     "The options agreement",
     "הסכם האופציות"
    ]
   ],
   "a": 0,
   "why": "בהסכם השעבוד הלקוח משעבד את הניירות כביטחון להלוואה.",
   "c": [
    "A23",
    "A24"
   ]
  },
  {
   "en": "Which agreement sets out the margin loan's interest terms?",
   "he": "איזה הסכם קובע את תנאי הריבית של הלוואת המרג'ין?",
   "o": [
    [
     "The credit agreement",
     "הסכם האשראי"
    ],
    [
     "The loan consent",
     "ההסכמה להשאלה"
    ],
    [
     "The hypothecation agreement",
     "הסכם השעבוד"
    ],
    [
     "The ODD",
     "מסמך הגילוי על אופציות"
    ]
   ],
   "a": 0,
   "why": "הסכם האשראי מפרט את תנאי ההלוואה ואת שיטת חישוב הריבית.",
   "c": [
    "A23",
    "A25"
   ]
  },
  {
   "en": "Which risk does the margin disclosure statement warn about?",
   "he": "על איזה סיכון מזהיר גילוי סיכוני המרג'ין?",
   "o": [
    [
     "You can lose more than you deposit",
     "אפשר להפסיד יותר ממה שהפקדת"
    ],
    [
     "Your losses are capped at 50%",
     "ההפסדים מוגבלים ל-50%"
    ],
    [
     "The broker must call before selling",
     "הברוקר חייב להתקשר לפני מכירה"
    ],
    [
     "You may pick which securities are sold",
     "אתה בוחר אילו ניירות יימכרו"
    ]
   ],
   "a": 0,
   "why": "גילוי סיכוני מרג'ין: אפשר להפסיד יותר מההפקדה, והברוקר יכול למכור בלי לשאול ובלי שתבחרו מה.",
   "c": [
    "A28",
    "A29"
   ]
  },
  {
   "en": "A customer buys 300 shares at $40 in a margin account. Under Regulation T, how much must he deposit?",
   "he": "לקוח קונה 300 מניות ב-40 בחשבון מרג'ין. לפי Regulation T, כמה הוא צריך להפקיד?",
   "o": [
    [
     "$6,000",
     "$6,000"
    ],
    [
     "$2,000",
     "$2,000"
    ],
    [
     "$3,000",
     "$3,000"
    ],
    [
     "$3,600",
     "$3,600"
    ]
   ],
   "a": 0,
   "why": "שלב 1: עלות: 12,000. שלב 2: 50% = 6,000, יותר מ-2,000, אז 6,000.",
   "c": [
    "A31",
    "A94"
   ]
  },
  {
   "en": "A customer's first purchase in a new margin account is 70 shares at $25. How much must she deposit?",
   "he": "הקנייה הראשונה של לקוחה בחשבון מרג'ין חדש: 70 מניות ב-25. כמה היא צריכה להפקיד?",
   "o": [
    [
     "$1,750",
     "$1,750"
    ],
    [
     "$875",
     "$875"
    ],
    [
     "$2,000",
     "$2,000"
    ],
    [
     "$437.50",
     "$437.50"
    ]
   ],
   "a": 0,
   "why": "שלב 1: עלות: 70 × 25 = 1,750. שלב 2: מינימום 2,000, אבל לא יותר ממחיר הקנייה: 1,750.",
   "c": [
    "A34",
    "A35",
    "A96"
   ]
  },
  {
   "en": "A customer sells short 600 shares at $35 in a margin account. Under Regulation T, what total must be in the account?",
   "he": "לקוח מוכר בחסר 600 מניות ב-35 בחשבון מרג'ין. לפי Regulation T, כמה צריך להיות בחשבון בסך הכל?",
   "o": [
    [
     "$31,500",
     "$31,500"
    ],
    [
     "$10,500",
     "$10,500"
    ],
    [
     "$21,000",
     "$21,000"
    ],
    [
     "$42,000",
     "$42,000"
    ]
   ],
   "a": 0,
   "why": "שלב 1: שווי: 600 × 35 = 21,000. שלב 2: 150% × 21,000 = 31,500: המכירה ועוד הפקדה של 10,500.",
   "c": [
    "A33",
    "A97"
   ]
  },
  {
   "en": "What is equity in a long margin account?",
   "he": "מהו ההון בחשבון מרג'ין עם פוזיציה ארוכה?",
   "o": [
    [
     "Market value minus the debit balance",
     "שווי השוק פחות יתרת החובה"
    ],
    [
     "Market value plus the debit balance",
     "שווי השוק ועוד יתרת החובה"
    ],
    [
     "Original cost minus the debit balance",
     "עלות הקנייה פחות יתרת החובה"
    ],
    [
     "Original cost plus the debit balance",
     "עלות הקנייה ועוד יתרת החובה"
    ]
   ],
   "a": 0,
   "why": "הון = שווי הניירות פחות החוב לברוקר.",
   "c": [
    "A99"
   ]
  },
  {
   "en": "A customer holds 500 shares worth $20 each with an $8,000 debit balance. What is her equity, and is it above the 25% FINRA minimum?",
   "he": "ללקוחה 500 מניות ששוות 20 כל אחת, ויתרת החובה 8,000. מה ההון שלה, והאם הוא מעל מינימום 25% של FINRA?",
   "o": [
    [
     "$2,000; below the 25% minimum",
     "2,000; מתחת למינימום של 25%"
    ],
    [
     "$2,000; above the 25% minimum",
     "2,000; מעל המינימום של 25%"
    ],
    [
     "$10,000; above the 25% minimum",
     "10,000; מעל המינימום של 25%"
    ],
    [
     "$10,000; below the 25% minimum",
     "10,000; מתחת למינימום של 25%"
    ]
   ],
   "a": 0,
   "why": "שלב 1: שווי: 10,000. שלב 2: הון: 10,000 − 8,000 = 2,000. שלב 3: נדרש 25% × 10,000 = 2,500. חסרים 500.",
   "c": [
    "A36",
    "A99"
   ]
  },
  {
   "en": "What is the FINRA maintenance requirement for a short stock position at $5 or more per share?",
   "he": "מהי דרישת השמירה של FINRA בשורט על מניה של 5 דולר ומעלה?",
   "o": [
    [
     "The greater of $5 a share or 30%",
     "הגבוה מבין 5 דולר למניה או 30%"
    ],
    [
     "The lesser of $5 a share or 25%",
     "הנמוך מבין 5 דולר למניה או 25%"
    ],
    [
     "The greater of $2.50 a share or 25%",
     "הגבוה מבין 2.50 דולר למניה או 25%"
    ],
    [
     "The lesser of $2.50 a share or 30%",
     "הנמוך מבין 2.50 דולר למניה או 30%"
    ]
   ],
   "a": 0,
   "why": "בשורט במניה של 5 דולר ומעלה: הגבוה מבין 5 דולר למניה לבין 30% משווי השוק.",
   "c": [
    "A38"
   ]
  },
  {
   "en": "A firm requires 35% maintenance on long positions, above the FINRA 25%. What is this called?",
   "he": "חברה דורשת 35% שמירה בפוזיציות ארוכות, מעל 25% של FINRA. איך זה נקרא?",
   "o": [
    [
     "A house requirement",
     "דרישת הבית"
    ],
    [
     "A Reg T call",
     "קריאת Reg T"
    ],
    [
     "A freeriding rule",
     "כלל freeriding"
    ],
    [
     "An intraday standard",
     "דרישה תוך-יומית"
    ]
   ],
   "a": 0,
   "why": "ברוקר רשאי לקבוע דרישה גבוהה יותר משלו: דרישת הבית.",
   "c": [
    "A40"
   ]
  },
  {
   "en": "What happened to FINRA's pattern day trader rule and its $25,000 minimum in 2026?",
   "he": "מה קרה בשנת 2026 לכלל המסחר היומי של FINRA ולמינימום של 25,000 דולר?",
   "o": [
    [
     "It was replaced by intraday margin standards",
     "הוא הוחלף בכללי מרג'ין תוך-יומי"
    ],
    [
     "The minimum was raised to $50,000 for all accounts",
     "המינימום הועלה ל-50,000 בכל החשבונות"
    ],
    [
     "It was extended to cash accounts as well as margin",
     "הוא הורחב גם לחשבונות מזומן, לא רק למרג'ין"
    ],
    [
     "It now applies only to options",
     "הוא חל עכשיו רק על אופציות"
    ]
   ],
   "a": 0,
   "why": "Regulatory Notice 26-10: מ-4 ביוני 2026 הכלל הישן הוחלף בכללי מרג'ין תוך-יומי. חברות יכולות לעבור בהדרגה עד 20 באוקטובר 2027.",
   "c": [
    "A51",
    "A53"
   ]
  },
  {
   "en": "Who must approve a customer's account for options trading?",
   "he": "מי חייב לאשר חשבון של לקוח למסחר באופציות?",
   "o": [
    [
     "A firm principal, in writing",
     "מנהל מוסמך בחברה (principal), בכתב"
    ],
    [
     "A registered rep, acting alone",
     "נציג רשום, לבד"
    ],
    [
     "The Options Clearing Corporation",
     "תאגיד סליקת האופציות (OCC)"
    ],
    [
     "The exchange where options trade",
     "הבורסה שבה האופציות נסחרות"
    ]
   ],
   "a": 0,
   "why": "כלל 2360: אישור בכתב של מנהל סניף, Registered Options Principal או מנהל מכירות מוסמך.",
   "c": [
    "A65"
   ]
  },
  {
   "en": "A new options customer was approved on March 2. By when must the firm have his signed options agreement?",
   "he": "לקוח אופציות חדש אושר ב-2 במרץ. עד מתי החברה צריכה לקבל ממנו הסכם אופציות חתום?",
   "o": [
    [
     "March 17",
     "17 במרץ"
    ],
    [
     "March 2",
     "2 במרץ"
    ],
    [
     "April 1",
     "1 באפריל"
    ],
    [
     "March 12",
     "12 במרץ"
    ]
   ],
   "a": 0,
   "why": "הסכם חתום תוך 15 יום מהאישור: 2 + 15 = 17 במרץ.",
   "c": [
    "A66"
   ]
  },
  {
   "en": "What is the ODD?",
   "he": "מהו ה-ODD?",
   "o": [
    [
     "The options risk disclosure document",
     "מסמך הגילוי על סיכוני אופציות"
    ],
    [
     "The options order desk at the exchange",
     "דלפק הפקודות לאופציות בבורסה"
    ],
    [
     "A daily options trade report",
     "דוח יומי של עסקאות באופציות"
    ],
    [
     "The notice sent when an option is exercised",
     "ההודעה שנשלחת כשאופציה ממומשת"
    ]
   ],
   "a": 0,
   "why": "ה-ODD הוא \"Characteristics and Risks of Standardized Options\", וניתן עד האישור או לפניו.",
   "c": [
    "A64"
   ]
  },
  {
   "en": "A customer says, \"Do whatever you think best in my account.\" What does the rep need before acting on this?",
   "he": "לקוח אומר: \"תעשה בחשבון שלי מה שאתה חושב שהכי טוב.\" מה הנציג צריך לפני שהוא פועל לפי זה?",
   "o": [
    [
     "Written authorization and firm acceptance",
     "הרשאה בכתב ואישור של החברה"
    ],
    [
     "Nothing more, since the verbal OK is enough",
     "שום דבר נוסף, כי אישור בעל פה מספיק"
    ],
    [
     "Only a signed margin agreement and loan consent",
     "רק הסכם מרג'ין חתום והסכמה להשאלה"
    ],
    [
     "Only the customer's tax ID",
     "רק את מספר הזיהוי לצורכי מס של הלקוח"
    ]
   ],
   "a": 0,
   "why": "זה שיקול דעת מלא. כלל 3260: הרשאה בכתב מראש, ואישור החשבון בכתב על ידי החברה.",
   "c": [
    "A81"
   ]
  },
  {
   "en": "How must each discretionary order be handled under Rule 3260?",
   "he": "מה צריך לעשות עם כל פקודה בשיקול דעת לפי כלל 3260?",
   "o": [
    [
     "Approved promptly in writing by the firm",
     "החברה מאשרת אותה בכתב, בהקדם"
    ],
    [
     "Approved by the customer beforehand",
     "הלקוח מאשר אותה מראש"
    ],
    [
     "Reported to FINRA the same day",
     "מדווחים עליה ל-FINRA באותו יום"
    ],
    [
     "Held until the next business day",
     "מחכים איתה עד יום העסקים הבא"
    ]
   ],
   "a": 0,
   "why": "כל פקודה בשיקול דעת מאושרת בכתב בהקדם, והחשבון נבדק לעתים קרובות.",
   "c": [
    "A82"
   ]
  },
  {
   "en": "When does time-and-price authority given by a retail customer end?",
   "he": "מתי נגמרת הרשאה על זמן ומחיר שלקוח קמעונאי נתן?",
   "o": [
    [
     "At the end of that business day",
     "בסוף אותו יום עסקים"
    ],
    [
     "After 30 calendar days have passed",
     "אחרי שעברו 30 ימים קלנדריים"
    ],
    [
     "When the customer cancels it",
     "כשהלקוח מבטל"
    ],
    [
     "At the end of that calendar week",
     "בסוף אותו שבוע קלנדרי"
    ]
   ],
   "a": 0,
   "why": "הרשאה על זמן ומחיר בלבד בתוקף רק עד סוף יום העסקים שבו ניתנה.",
   "c": [
    "A84"
   ]
  },
  {
   "en": "How is a fee-based account usually charged?",
   "he": "איך גובים בדרך כלל בחשבון בדמי ניהול?",
   "o": [
    [
     "A yearly percentage of assets",
     "אחוז שנתי מהנכסים"
    ],
    [
     "A commission on each trade the rep places",
     "עמלה על כל עסקה שהנציג מבצע"
    ],
    [
     "A flat dollar fee on every order",
     "סכום קבוע בדולרים על כל פקודה"
    ],
    [
     "A markup on each bond the customer buys",
     "תוספת מחיר על כל אג״ח שהלקוח קונה"
    ]
   ],
   "a": 0,
   "why": "חשבון בדמי ניהול: אחוז שנתי מהנכסים, בלי קשר למספר העסקאות.",
   "c": [
    "A71"
   ]
  },
  {
   "en": "A rep moves a buy-and-hold customer who rarely trades into an account with a 1.5% annual fee. What concern does this raise?",
   "he": "נציג מעביר לקוח שקונה ומחזיק וכמעט לא סוחר לחשבון עם דמי ניהול של 1.5% בשנה. איזו בעיה זה מעורר?",
   "o": [
    [
     "Reverse churning",
     "reverse churning"
    ],
    [
     "Freeriding",
     "freeriding"
    ],
    [
     "Front running",
     "front running"
    ],
    [
     "Marking the close",
     "marking the close"
    ]
   ],
   "a": 0,
   "why": "לקוח שכמעט לא סוחר עלול לשלם בדמי ניהול הרבה יותר מאשר בעמלות. זה מה שמכונה reverse churning.",
   "c": [
    "A73",
    "A76"
   ]
  },
  {
   "en": "Does Regulation Best Interest apply when a rep recommends a type of account to a retail customer?",
   "he": "האם Regulation Best Interest חל כשנציג ממליץ ללקוח קמעונאי על סוג חשבון?",
   "o": [
    [
     "Yes, account choices are covered too",
     "כן, גם המלצה על סוג חשבון מכוסה"
    ],
    [
     "No, only securities trades are covered",
     "לא, רק עסקאות בניירות מכוסות"
    ],
    [
     "Yes, if the account holds over $1 million",
     "כן, אם בחשבון יש יותר ממיליון דולר"
    ],
    [
     "Yes, but only for margin accounts",
     "כן, אבל רק בחשבונות מרג'ין"
    ]
   ],
   "a": 0,
   "why": "Reg BI חל גם על המלצה על סוג חשבון, כולל העברות בין סוגי חשבונות.",
   "c": [
    "A77"
   ]
  },
  {
   "en": "Which of these is a retail customer under Regulation Best Interest?",
   "he": "מי מהבאים הוא לקוח קמעונאי לפי Regulation Best Interest?",
   "o": [
    [
     "A person investing for family purposes",
     "אדם שמשקיע לצרכים משפחתיים"
    ],
    [
     "An insurance company investing its reserves",
     "חברת ביטוח שמשקיעה את הרזרבות שלה"
    ],
    [
     "A registered investment adviser",
     "יועץ השקעות רשום"
    ],
    [
     "A bank that invests for its own account",
     "בנק שמשקיע בחשבון שלו"
    ]
   ],
   "a": 0,
   "why": "לקוח קמעונאי: אדם פרטי שמשקיע לצרכים אישיים, משפחתיים או של משק בית. השאר מוסדיים.",
   "c": [
    "A89",
    "A88"
   ]
  },
  {
   "en": "Which are the two types of 529 plans?",
   "he": "מהם שני הסוגים של תוכניות 529?",
   "o": [
    [
     "Savings plans and prepaid tuition plans",
     "תוכניות חיסכון ותוכניות שכר לימוד משולם מראש"
    ],
    [
     "Roth plans and traditional plans",
     "תוכניות Roth ותוכניות רגילות"
    ],
    [
     "Direct plans and margin plans",
     "תוכניות ישירות ותוכניות מרג'ין"
    ],
    [
     "Coverdell plans and ABLE plans",
     "תוכניות Coverdell ותוכניות ABLE"
    ]
   ],
   "a": 0,
   "why": "529: חיסכון (משקיע בשוק) או שכר לימוד משולם מראש.",
   "c": [
    "B76"
   ]
  },
  {
   "en": "How are 529 savings plan earnings taxed when used for qualified education expenses?",
   "he": "איך ממוסים רווחים בתוכנית חיסכון 529 כשמשתמשים בהם להוצאות לימודים מוכרות?",
   "o": [
    [
     "Free of federal income tax",
     "פטורים ממס הכנסה פדרלי"
    ],
    [
     "Taxed as ordinary income in the year withdrawn",
     "ממוסים כהכנסה רגילה בשנת המשיכה"
    ],
    [
     "Taxed as long-term capital gains",
     "ממוסים כרווחי הון לטווח ארוך"
    ],
    [
     "Taxed plus a 10% federal penalty",
     "ממוסים, ועוד קנס פדרלי של 10%"
    ]
   ],
   "a": 0,
   "why": "רווחים שמשמשים להוצאות לימודים מוכרות פטורים ממס פדרלי.",
   "c": [
    "B81"
   ]
  },
  {
   "en": "From 2026, how much per year may a 529 plan pay toward K-12 tuition for one beneficiary?",
   "he": "מ-2026, כמה בשנה תוכנית 529 יכולה לשלם לשכר לימוד בבית ספר (K-12) למוטב אחד?",
   "o": [
    [
     "Up to $20,000",
     "עד 20,000 דולר"
    ],
    [
     "Up to $10,000",
     "עד 10,000 דולר"
    ],
    [
     "Up to $15,000",
     "עד 15,000 דולר"
    ],
    [
     "Any amount",
     "כל סכום"
    ]
   ],
   "a": 0,
   "why": "חוק משנת 2025 הכפיל את התקרה ל-20,000 בשנה, משנת 2026. עד 2025 היא הייתה 10,000.",
   "c": [
    "B84",
    "B85"
   ]
  },
  {
   "en": "Which is TRUE of a Coverdell education savings account?",
   "he": "מה נכון לגבי חשבון חיסכון ללימודים Coverdell?",
   "o": [
    [
     "No deposits after age 18",
     "אין הפקדות אחרי גיל 18"
    ],
    [
     "Each contributor may add $2,000 a year",
     "כל מפקיד יכול להוסיף 2,000 בשנה"
    ],
    [
     "Contributions are federally deductible",
     "ההפקדות מקוזזות ממס פדרלי"
    ],
    [
     "The money never has to be withdrawn",
     "אף פעם לא חייבים למשוך את הכסף"
    ]
   ],
   "a": 0,
   "why": "Coverdell: 2,000 למוטב בשנה בסך הכל, הפקדות עד גיל 18, ומשיכה עד גיל 30.",
   "c": [
    "B93",
    "B94",
    "B95"
   ]
  },
  {
   "en": "What is the lifetime limit on rollovers from a 529 plan to the beneficiary's Roth IRA?",
   "he": "מהי התקרה לכל החיים להעברות מתוכנית 529 ל-Roth IRA של המוטב?",
   "o": [
    [
     "$35,000",
     "$35,000"
    ],
    [
     "$7,500",
     "$7,500"
    ],
    [
     "$20,000",
     "$20,000"
    ],
    [
     "$15,000",
     "$15,000"
    ]
   ],
   "a": 0,
   "why": "עד 35,000 בכל החיים, בתנאי שחשבון ה-529 פתוח יותר מ-15 שנה, ובכל שנה עד תקרת ההפקדה ל-Roth.",
   "c": [
    "B87"
   ]
  },
  {
   "en": "What is an ABLE account used for?",
   "he": "למה משמש חשבון ABLE?",
   "o": [
    [
     "Saving for disability-related expenses",
     "חיסכון להוצאות של אדם עם מוגבלות"
    ],
    [
     "Saving for college only",
     "חיסכון לקולג' בלבד"
    ],
    [
     "Trading options on margin",
     "מסחר באופציות במרג'ין"
    ],
    [
     "Holding a company's retirement plan",
     "החזקת תוכנית הפרישה של חברה"
    ]
   ],
   "a": 0,
   "why": "חשבון ABLE: חיסכון עם יתרון מס להוצאות של אדם עם מוגבלות.",
   "c": [
    "B98"
   ]
  }
 ]
};
