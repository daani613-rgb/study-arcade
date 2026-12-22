# LEDGER25: decisions for chapter 25 (SIE 1.1.3 Other Regulators and Agencies)

Sources: ledger_A.md (A1 to A108) and ledger_B.md (B1 to B113). Every content line in ch25.js and ch25_words.js cites claim IDs in its `c` field.

## Decisions

K1. Scope follows the five 1.1.3 bullets (A3, B3 to B7): Treasury/IRS; state regulators (NASAA); the Federal Reserve; SIPC; FDIC. SEC and SROs are recapped only as contrasts (chapters 23, 24).

K2. Treasury: government department; manages finances, collects taxes, borrows by issuing Treasury securities backed by full faith and credit; five marketable securities sold at public auction; savings bonds non-marketable; bureaus IRS, Fiscal Service, FinCEN, OCC; OFAC (A13 to A26, A51).

K3. IRS: administers and enforces federal tax law; 1099-B, 1099-DIV, 1099-INT; TIN on W-9; W-8BEN for foreign beneficial owners; backup withholding 24% on interest, dividends and broker payments (A27 to A41). No other tax rates.

K4. FinCEN and OFAC taught at SIE level (also in 3.2.3): CTR for more than $10,000 cash in one business day (aggregated), SAR for $5,000 or more within 30 days (60 if no suspect), SDN property blocked (frozen, not seized) (A42 to A52).

K5. Federal Reserve: 1913 Act; Board of 7 governors, 14-year staggered terms; 12 Reserve Banks; FOMC 12 voting members; dual mandate; tools (open market operations, discount window, reserve requirements, interest on reserve balances); supervises bank holding companies and state member banks; Reg T (50% initial, 150% short) and Reg U under Exchange Act Section 7; the Fed does not regulate broker-dealers (derived from A74, A75) (A55 to A75).

K6. States: blue-sky laws; administrators license broker-dealers, agents and advisers under $100 million, register offerings unless exempt, enforce; Kansas 1911; SEC-registered broker-dealers also need state licenses (A76 to A82). NASAA: voluntary association (1919) of 67 administrators; members license and enforce, not NASAA; model rules; Series 63/65/66 run by FINRA; the Uniform Securities Act was written by the Uniform Law Commission, not NASAA (A83 to A88). NSMIA covered securities, states keep antifraud authority (A89 to A91).

K7. SIPC: SIPA 1970; nonprofit membership corporation, not a government agency, not a regulator; most registered broker-dealers must be members; funded by member assessments, SEC loans backed by Treasury notes up to $2.5 billion; SEC oversight; $500,000 per customer per separate capacity including $250,000 cash (unchanged from January 1, 2027 for five years); custody only; not covered: market losses, bad advice, worthless stock, commodity futures, forex, fixed annuities (B13 to B73). Stablecoins are not tested (open item).

K8. FDIC: independent federal agency, Banking Act of 1933; $250,000 per depositor, per insured bank, per ownership category, permanent since Dodd-Frank; deposits only; not covered: stocks, bonds, mutual funds including money market funds, annuities, life insurance, crypto, safe deposit boxes, even when sold by a bank; Treasury securities not FDIC-insured but backed by full faith and credit; funded by bank assessments, fund backed by full faith and credit; primary federal regulator of state nonmember banks (B74 to B104).

K9. Calculators: backup withholding 24%; Reg T deposit (50%) and short requirement (150%); SIPC coverage in one capacity assuming nothing recovered from customer property; FDIC single plus joint share at one bank (B106 to B112, A93 to A96).

K10. Hebrew terms: משרד האוצר, נייר ערך סחיר, אמונה ואשראי מלאים, ניכוי גיבוי, דוח על עסקה במזומן, דוח על פעילות חשודה, הפדרל ריזרב, פעולות בשוק הפתוח, מרג׳ין התחלתי, רגולטור ניירות ערך של מדינה, סוכן (agent), נייר ערך מכוסה, מעמד נפרד, משמורת, קטגוריית בעלות, חשבון פיקדון כספי.


## Corrections after review

Round 1 (facts, test-wiseness, learner/design):
- Reg T short sale: questions ask for the deposit (150% requirement, proceeds count, deposit 50%), since the SIE tests the deposit (12 CFR 220.12(c)).
- NSMIA item: "a private note" replaced (Rule 506 offerings can be covered securities under 18(b)(4)(F)).
- Kansas 1911 is 23 years before the SEC (1934), not "almost 20".
- Reg U pair item limited to purpose credit; CTR aggregation by one person; FDIC calculator assumes equal joint shares; advisers "usually" state under $100 million.
- Hebrew: שטר אוצר, Social Security number, פיקדון לזמן קצוב (CD), דוח עסקת מזומן, דוח פעילות חשודה, הגיבוי המלא של ממשלת ארה״ב, מרג'ין as in earlier chapters.
- Learner: Fiscal Service and separate capacity taught in the story; Fed, SIPC and FDIC cards split; jargon explained (discount window, reserve requirements, holding companies, state member banks).
- Attacker rewrite adopted (42 items, 5 stems) and proposed calculators (significant-digit-matched distractors; SIPC and FDIC cap values no longer the key too often).

Round 2 (re-attack):
- The מק״מ analogy now warns that in Israel the Bank of Israel issues it, while in the U.S. the Treasury issues T-bills.
- Same-capacity accounts are combined (B49, B109) taught in the SIPC card.
- Reserve requirements note: 0% since March 2020.
- Hebrew SEC name aligned with chapter 23 (רשות ניירות הערך האמריקאית); "גיבוי" kept for full faith and credit only in examWords drill wording; remaining option-length and Hebrew fixes (key unique longest EN 6, HE 8 of 59).

---
# Research Ledger A: SIE 1.1.3 Other Regulators and Agencies (Treasury/IRS, Federal Reserve, State regulators)

Chapter: SIE Chapter 25, outline 1.1.3 "Other Regulators and Agencies"
Scope A: the exact 1.1.3 bullets and related Section 1 (and cross-section) rules list items; then three bullets in depth: Department of the Treasury/IRS (with FinCEN and OFAC), The Federal Reserve, State regulators (with NASAA). SIPC and FDIC are outside this ledger.
Built: 2026-12-22. Memory was not used as a source.
Tags: [SIE] = needed to answer outline-level exam items; [Depth] = background, nuance, or teaching example.
Status key: V = primary-source quote; V2 = two independent secondary sources; D = derived arithmetic or derivation from V claims (steps shown); UNVERIFIABLE; REFUTED.
Note on quotes: unlike earlier ledgers, most quotes here were taken from the raw page text downloaded with curl on 2026-12-22 and converted to plain text (not from a WebFetch helper summary). The one exception is SEC-BDG (WebFetch, stored copy retrieved 2026-12-20). Quotes are verbatim except: en dashes in source text (in the Series 63/65/66 page titles and in "Pub. L. 104-290") are written here as hyphens, to keep this file free of dashes; "..." marks a cut.

## Source shorthand

| Code | Title | URL | Fetched |
|---|---|---|---|
| OUT | FINRA SIE Content Outline (c) 2024 FINRA (PDF, text via pdftotext) | https://www.finra.org/sites/default/files/SIE_Content_Outline.pdf | 2026-12-22 |
| TR-ROLE | U.S. Treasury, Role of the Treasury | https://home.treasury.gov/about/general-information/role-of-the-treasury | 2026-12-22 |
| BFS | Bureau of the Fiscal Service, About Us | https://www.fiscal.treasury.gov/about/ | 2026-12-22 |
| TD-MKT | TreasuryDirect, About Treasury Marketable Securities | https://www.treasurydirect.gov/marketable-securities/ | 2026-12-22 |
| TD-BILL | TreasuryDirect, Treasury Bills | https://www.treasurydirect.gov/marketable-securities/treasury-bills/ | 2026-12-22 |
| TD-TIPS | TreasuryDirect, TIPS | https://www.treasurydirect.gov/marketable-securities/tips/ | 2026-12-22 |
| TD-AUC | TreasuryDirect, Auctions (Auction FAQs) | https://www.treasurydirect.gov/auctions/ | 2026-12-22 |
| IRS-ABOUT | IRS, About IRS | https://www.irs.gov/about-irs | 2026-12-22 |
| IRS-BWH | IRS, Backup withholding | https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding | 2026-12-22 |
| IRS-W9 | IRS, About Form W-9 | https://www.irs.gov/forms-pubs/about-form-w-9 | 2026-12-22 |
| IRS-W8 | IRS, About Form W-8 BEN | https://www.irs.gov/forms-pubs/about-form-w-8-ben | 2026-12-22 |
| IRS-1099B | IRS, About Form 1099-B | https://www.irs.gov/forms-pubs/about-form-1099-b | 2026-12-22 |
| IRS-1099DIV | IRS, About Form 1099-DIV | https://www.irs.gov/forms-pubs/about-form-1099-div | 2026-12-22 |
| IRS-1099INT | IRS, About Form 1099-INT | https://www.irs.gov/forms-pubs/about-form-1099-int | 2026-12-22 |
| IRS-I1099B | IRS, Instructions for Form 1099-B | https://www.irs.gov/instructions/i1099b | 2026-12-22 |
| FINCEN-M | FinCEN, Mission | https://www.fincen.gov/about-fincen/mission/ | 2026-12-22 |
| FINCEN-BSA | FinCEN, The Bank Secrecy Act | https://www.fincen.gov/resources/statutes-and-regulations/bank-secrecy-act/ | 2026-12-22 |
| CFR311 | 31 CFR 1010.311 Filing obligations for reports of transactions in currency (Cornell LII) | https://www.law.cornell.edu/cfr/text/31/1010.311 | 2026-12-22 |
| CFR313 | 31 CFR 1010.313 Aggregation (Cornell LII) | https://www.law.cornell.edu/cfr/text/31/1010.313 | 2026-12-22 |
| CFR320 | 31 CFR 1023.320 Reports by brokers or dealers in securities of suspicious transactions (Cornell LII) | https://www.law.cornell.edu/cfr/text/31/1023.320 | 2026-12-22 |
| OFAC-HOME | OFAC home page | https://ofac.treasury.gov/ | 2026-12-22 |
| OFAC-ABOUT | OFAC, About OFAC | https://ofac.treasury.gov/about-ofac | 2026-12-22 |
| OFAC-FAQ | OFAC FAQs, Basic Information on OFAC and Sanctions (topic 1501) | https://ofac.treasury.gov/faqs/topic/1501 | 2026-12-22 |
| FRB-STR | Federal Reserve Board, Structure of the Federal Reserve System | https://www.federalreserve.gov/aboutthefed/structure-federal-reserve-system.htm | 2026-12-22 |
| FRB-MP | Federal Reserve, The Fed Explained: Monetary Policy | https://www.federalreserve.gov/aboutthefed/fedexplained/monetary-policy.htm | 2026-12-22 |
| FRB-TOOLS | Federal Reserve Board, Policy Tools | https://www.federalreserve.gov/monetarypolicy/policytools.htm | 2026-12-22 |
| FRB-OMO | Federal Reserve Board, Open Market Operations | https://www.federalreserve.gov/monetarypolicy/openmarket.htm | 2026-12-22 |
| FRB-IORB | Federal Reserve Board, Interest on Reserve Balances | https://www.federalreserve.gov/monetarypolicy/reserve-balances.htm | 2026-12-22 |
| FRB-DW | Federal Reserve Board, Discount Window | https://www.federalreserve.gov/monetarypolicy/discountrate.htm | 2026-12-22 |
| FRB-REGS | Federal Reserve Board, Regulations listing | https://www.federalreserve.gov/supervisionreg/reglisting.htm | 2026-12-22 |
| FRB-SR | Federal Reserve, The Fed Explained: Supervision and Regulation | https://www.federalreserve.gov/aboutthefed/fedexplained/supervision-regulation.htm | 2026-12-22 |
| USC241 | 12 U.S.C. 241 Board of Governors (Cornell LII) | https://www.law.cornell.edu/uscode/text/12/241 | 2026-12-22 |
| USC263 | 12 U.S.C. 263 Federal Open Market Committee (Cornell LII) | https://www.law.cornell.edu/uscode/text/12/263 | 2026-12-22 |
| USC78g | 15 U.S.C. 78g Margin requirements (Exchange Act Section 7) (Cornell LII) | https://www.law.cornell.edu/uscode/text/15/78g | 2026-12-22 |
| CFR2201 | 12 CFR 220.1 Regulation T: Authority, purpose, and scope (Cornell LII) | https://www.law.cornell.edu/cfr/text/12/220.1 | 2026-12-22 |
| CFR22012 | 12 CFR 220.12 Regulation T: Supplement: margin requirements (Cornell LII) | https://www.law.cornell.edu/cfr/text/12/220.12 | 2026-12-22 |
| FINRA-MRG | FINRA Key Topics: Margin Accounts | https://www.finra.org/rules-guidance/key-topics/margin-accounts | 2026-12-22 |
| SEC-BDG | SEC, Guide to Broker-Dealer Registration (page dated Oct. 6, 2009; division attribution April 2008) | https://www.sec.gov/reportspubs/investor-publications/divisionsmarketregbdguidehtm.html | 2026-12-20 (WebFetch stored copy) |
| NASAA-ABT | NASAA, About Us | https://www.nasaa.org/about-us/ | 2026-12-22 |
| NASAA-ROLE | NASAA, Our Role | https://www.nasaa.org/about-us/our-role/ | 2026-12-22 |
| NASAA-EX | NASAA, Exams | https://www.nasaa.org/exams/ | 2026-12-22 |
| NASAA-FAQ | NASAA, Exam FAQs | https://www.nasaa.org/exams/exam-faqs/ | 2026-12-22 |
| NASAA-USA | NASAA, Uniform Securities Acts | https://www.nasaa.org/industry-resources/uniform-securities-acts/ | 2026-12-22 |
| INV-BLUE | Investor.gov glossary: Blue Sky Laws | https://www.investor.gov/introduction-investing/investing-basics/glossary/blue-sky-laws | 2026-12-22 |
| USC77r | 15 U.S.C. 77r Exemption from State regulation of securities offerings (Securities Act Section 18) (Cornell LII) | https://www.law.cornell.edu/uscode/text/15/77r | 2026-12-22 |
| PL290 | Public Law 104-290 (govinfo) | https://www.govinfo.gov/content/pkg/PLAW-104publ290/html/PLAW-104publ290.htm | 2026-12-22 |
| FINRA-S63 | FINRA, Series 63 Uniform Securities Agent State Law Exam | https://www.finra.org/registration-exams-ce/qualification-exams/series63 | 2026-12-22 |
| FINRA-S65 | FINRA, Series 65 Uniform Investment Adviser Law Exam | https://www.finra.org/registration-exams-ce/qualification-exams/series65 | 2026-12-22 |
| FINRA-S66 | FINRA, Series 66 Uniform Combined State Law Exam | https://www.finra.org/registration-exams-ce/qualification-exams/series66 | 2026-12-22 |

## Ledger

### Part 1: the outline (verbatim)

| ID | Claim | Source code | Quote | Status |
|---|---|---|---|---|
| A1 | [SIE] 1.1.3 sits in Section 1 "Knowledge of Capital Markets", under 1.1 "Regulatory Entities, Agencies and Market Participants". | OUT | "Section 1: Knowledge of Capital Markets"; "1.1 Regulatory Entities, Agencies and Market Participants" | V |
| A2 | [SIE] Section 1 is 16% of the exam, 12 questions. | OUT | "1 Knowledge of Capital Markets 16% 12" | V |
| A3 | [SIE] 1.1.3 has exactly five bullets, verbatim: Department of the Treasury/IRS; State regulators (e.g., NASAA); The Federal Reserve; Securities Investor Protection Corporation (SIPC); Federal Deposit Insurance Corporation (FDIC). There is no separate "Knowledge of" list under 1.1.3. | OUT | "1.1.3 Other Regulators and Agencies • Department of the Treasury/IRS • State regulators (e.g., NASAA) • The Federal Reserve • Securities Investor Protection Corporation (SIPC) • Federal Deposit Insurance Corporation (FDIC)" | V |
| A4 | [SIE] Neighbors: 1.1.1 is the SEC; 1.1.2 is SROs (e.g., CBOE, FINRA, MSRB). | OUT | "1.1.1 The Securities and Exchange Commission (SEC)"; "Jurisdiction and authority of SROs (e.g., CBOE, FINRA, MSRB)" | V |
| A5 | [SIE] Related Section 1 economic item: 1.3.1 on the Federal Reserve Board, with monetary vs. fiscal policy, open market activities, and rates (interest rate, discount rate, federal funds rate). | OUT | "1.3.1 The Federal Reserve Board's Impact on Business Activity and Market Stability • Monetary vs. fiscal policy • Open market activities and impact on economy • Different rates (e.g., interest rate, discount rate, federal funds rate)" | V |
| A6 | [SIE] The Section 1 rules list includes FINRA Rule 2266 SIPC Information and ends with the Securities Investor Protection Act of 1970 (SIPA). | OUT | "2266 - SIPC Information"; "Securities Investor Protection Act of 1970 (SIPA)" | V |
| A7 | [SIE] The Section 1 rules list also names Exchange Act Section 15 (registration of brokers and dealers) and Section 15A (registered securities associations). | OUT | "Section 15 - Registration and Regulation of Brokers and Dealers"; "Section 15A - Registered Securities Associations" | V |
| A8 | [SIE] Cross-section link (Treasury agencies): outline 3.2.3 AML lists SAR, CTR, FinCEN, and OFAC with the SDN list. | OUT | "Suspicious Activity Report (SAR) • Currency Transaction Report (CTR) • FinCEN • Office of Foreign Asset Control (OFAC) and the Specially Designated Nationals and Blocked Persons (SDNs) List" | V |
| A9 | [SIE] Cross-section link (Fed): the Section 3 rules list names "Federal Reserve Board, Regulation T"; it also names the USA PATRIOT Act Sections 314, 326, 352. | OUT | "Federal Reserve Board Regulation T"; "USA PATRIOT Act Section 314 ... Section 326 ... Section 352" | V |
| A10 | [SIE] Cross-section link (states): outline 4.1.1 lists state registration requirements (blue-sky laws). | OUT | "State registration requirements (e.g., blue-sky laws)" | V |
| A11 | [SIE] Cross-section link (Treasury as issuer): 2.1.2 lists Treasury securities (bills, notes, receipts, bonds). | OUT | "Treasury securities (e.g., bills, notes, receipts, bonds)" | V |
| A12 | [Depth] The outline prints only "(c) 2024 FINRA"; no effective date. | OUT | "(c) 2024 FINRA" | V |

### Part 2: Department of the Treasury / IRS (with FinCEN and OFAC)

| ID | Claim | Source code | Quote | Status |
|---|---|---|---|---|
| A13 | [SIE] Treasury's mission includes managing the government's finances and protecting the integrity of the financial system. | TR-ROLE | "...strengthen national security by combating threats and protecting the integrity of the financial system, and manage the U.S. Government's finances and resources effectively." | V |
| A14 | [SIE] Treasury is an executive agency (a government department, unlike SIPC). | TR-ROLE | "The Treasury Department is the executive agency responsible for promoting economic prosperity and ensuring the financial security of the United States." | V |
| A15 | [SIE] Treasury's systems include revenue collection and borrowing the funds needed to run the federal government. | TR-ROLE | "...revenue collection, and the borrowing of funds necessary to run the federal government." | V |
| A16 | [SIE] Treasury's basic functions include managing federal finances; collecting taxes; managing the public debt; supervising national banks; enforcing federal finance and tax laws. | TR-ROLE | "Managing Federal finances; Collecting taxes, duties and monies paid to and due to the U.S. ...; Managing Government accounts and the public debt; Supervising national banks and thrift institutions; ... Enforcing Federal finance and tax laws" | V |
| A17 | [SIE] Treasury's bureaus include FinCEN, the Bureau of the Fiscal Service, the IRS, and the Office of the Comptroller of the Currency (OCC). | TR-ROLE | "Bureau of the Fiscal Service (BFS) Financial Crimes Enforcement Network (FinCEN) Internal Revenue Service (IRS) Office of the Comptroller of the Currency (OCC)" | V |
| A18 | [Depth] Treasury also implements economic sanctions against foreign threats. | TR-ROLE | "...enhancing national security by implementing economic sanctions against foreign threats to the U.S." | V |
| A19 | [SIE] The Bureau of the Fiscal Service finances the government by issuing Treasury securities to investors. | BFS | "Meeting the financing needs of the government at the lowest cost over time by issuing debt to investors in the form of Treasury securities." | V |
| A20 | [Depth] Scale (Fiscal Service, data through 4th quarter FY 2026): 436 auctions, $32.89 trillion awarded. | BFS | "Conducted 436 auctions and awarded $32.89 trillion in Treasury marketable securities" | V |
| A21 | [SIE] The federal government finances itself partly by selling securities, all backed by the full faith and credit of the U.S. government. | TD-MKT | "All these securities are backed by the full faith and credit of the United States government." | V |
| A22 | [SIE] Treasury offers five marketable securities: Bills, Notes, Bonds, TIPS, FRNs. | TD-MKT | "...five types of Treasury marketable securities: Treasury Bills , Treasury Notes , Treasury Bonds , Treasury Inflation-Protected Securities (TIPS) , and Floating Rate Notes (FRNs) ." | V |
| A23 | [SIE] "Marketable" means transferable and sellable before maturity; savings bonds are non-marketable. | TD-MKT | "'Marketable' means that you can transfer the security to someone else and you can sell the security before it matures"; "You cannot sell them or transfer them to someone else." | V |
| A24 | [Depth] T-bills run 4 to 52 weeks and are sold at a discount or at par. | TD-BILL | "We sell Treasury Bills (Bills) for terms ranging from four weeks to 52 weeks. Bills are sold at a discount or at par (face value)." | V |
| A25 | [Depth] TIPS principal can rise or fall with inflation. | TD-TIPS | "Unlike other Treasury securities, where the principal is fixed, the principal of a TIPS can go up or down over its term." | V |
| A26 | [SIE] Every Treasury marketable security is sold at public auction; investors bid through a broker, dealer, financial institution, or TreasuryDirect. | TD-AUC | "Each U.S. Treasury Bill, Note, Bond, Treasury Inflation-Protected Security (TIPS) or Floating Rate Note (FRN) is sold at a public auction."; "submit a tender with a bid through a broker, dealer, financial institution, or TreasuryDirect" | V |
| A27 | [SIE] The IRS was created under the Treasury Secretary's authority to administer and enforce the internal revenue laws (IRC Section 7801). | IRS-ABOUT | "The IRS was created based on the secretary's authority to administer and enforce the internal revenue laws." | V |
| A28 | [Depth] IRS mission: help taxpayers meet their tax responsibilities and enforce the law. | IRS-ABOUT | "...helping them understand and meet their tax responsibilities and to enforce the law with integrity and fairness to all." | V |
| A29 | [SIE] Brokers must file Form 1099-B for each person for whom they sold stocks, options, debt instruments, etc., for cash. | IRS-1099B | "A broker or barter exchange must file this form for each person: For whom, they sold stocks, commodities, ... debt instruments, options, securities futures contracts, etc., for cash" | V |
| A30 | [SIE] Form 1099-DIV reports dividends and other distributions to taxpayers and to the IRS. | IRS-1099DIV | "Form 1099-DIV is used by banks and other financial institutions to report dividends and other distributions to taxpayers and to the IRS." | V |
| A31 | [Depth] Form 1099-INT is filed for interest of at least $10, and for anyone subject to backup withholding regardless of amount. | IRS-1099INT | "To whom you paid amounts reportable in boxes 1, 3, and 8 of at least $10."; "...under the backup withholding rules regardless of the amount of the payment." | V |
| A32 | [Depth] Cost basis reporting: Form 1099-B Box 1e is "Cost or Other Basis"; stock bought for cash in an account after 2010 is a "covered security" for basis reporting. | IRS-I1099B | "Box 1e. Cost or Other Basis"; "Stock acquired for cash in an account after 2010 except stock for which the average basis method is available." | V |
| A33 | [SIE] Payments reported on information returns are generally not withheld on, because the payee is expected to report the income. | IRS-BWH | "The person or business paying you doesn't generally withhold taxes from these types of payments, as it is assumed you will report and pay taxes on this income" | V |
| A34 | [SIE] Backup withholding rate is 24 percent. | IRS-BWH | "There are situations when the payer is required to withhold at the current rate of 24 percent." | V |
| A35 | [SIE] Trigger 1 (BWH-B): failure to give the payer a correct TIN (SSN, EIN, or ITIN). | IRS-BWH | "...because you failed to provide a correct taxpayer identification number (TIN) to the payer ... A TIN can be either your social security number (SSN), employer identification number (EIN), or individual taxpayer identification number (ITIN)" | V |
| A36 | [SIE] Trigger 2 (BWH-C): underreporting interest and dividends, or failing to certify you are not subject to backup withholding. | IRS-BWH | "...because you failed to report or underreported interest and dividend income ...; or you failed to certify that you're not subject to BWH for underreporting of interest and dividends." | V |
| A37 | [SIE] Backup withholding can apply to interest (1099-INT), dividends (1099-DIV), and broker payments (1099-B). | IRS-BWH | "Interest payments (Form 1099-INT) Dividends (Form 1099-DIV) ... Payments by brokers/barter exchanges (Form 1099-B)" | V |
| A38 | [SIE] When opening an account, the customer must furnish the TIN in writing and certify it under penalties of perjury, often on Form W-9. | IRS-BWH | "When you open a new account, make an investment, or begin to receive payments reportable on Form 1099, you must furnish your TIN in writing ... and certify under penalties of perjury that it's correct." | V |
| A39 | [SIE] Form W-9 provides the correct TIN to the person who files an information return with the IRS. | IRS-W9 | "Use Form W-9 to provide your correct Taxpayer Identification Number (TIN) to the person who is required to file an information return with the IRS" | V |
| A40 | [Depth] To stop backup withholding, fix the cause, e.g. give the correct TIN. | IRS-BWH | "This can include providing the correct TIN to the payer, resolving the underreported income and paying the amount owed, or filing the missing return(s)" | V |
| A41 | [SIE] Form W-8 BEN is given by a foreign person who is the beneficial owner of an amount subject to withholding. | IRS-W8 | "Give Form W-8 BEN to the withholding agent or payer if you are a foreign person and you are the beneficial owner of an amount subject to withholding." | V |
| A42 | [SIE] FinCEN mission: safeguard the financial system, counter money laundering and terrorist financing, and use financial intelligence. | FINCEN-M | "The mission of the Financial Crimes Enforcement Network is to safeguard the financial system from illicit activity, counter money laundering and the financing of terrorism" | V |
| A43 | [SIE] The Bank Secrecy Act (Currency and Foreign Transactions Reporting Act of 1970) authorizes Treasury to impose reporting rules to detect and prevent money laundering. | FINCEN-BSA | "The BSA authorizes the Department of the Treasury to impose reporting and other requirements on financial institutions and other businesses to help detect and prevent money laundering." | V |
| A44 | [SIE] BSA rules require reports of cash transactions over $10,000 (daily aggregate) and reports of suspicious activity. | FINCEN-BSA | "...file reports of cash transactions exceeding $10,000 (daily aggregate amount), and to report suspicious activity that might signify money laundering, tax evasion, or other criminal activities." | V |
| A45 | [SIE] CTR rule text: a report is filed for a currency transaction of more than $10,000. | CFR311 | "...which involves a transaction in currency of more than $10,000" | V |
| A46 | [SIE] Multiple cash transactions by or for one person in one business day are added together when the institution knows of them. | CFR313 | "multiple currency transactions shall be treated as a single transaction if the financial institution has knowledge that they are by or on behalf of any person and result in either cash in or cash out totaling more than $10,000 during any one business day" | V |
| A47 | [SIE] Broker-dealers file SARs with FinCEN. | CFR320 | "Every broker or dealer in securities within the United States ... shall file with FinCEN ... a report of any suspicious transaction relevant to a possible violation of law or regulation." | V |
| A48 | [SIE] Broker-dealer SAR threshold: at least $5,000, plus knowledge or suspicion. | CFR320 | "...it involves or aggregates funds or other assets of at least $5,000, and the broker-dealer knows, suspects, or has reason to suspect" | V |
| A49 | [SIE] SAR deadline: 30 calendar days after initial detection; up to 60 days if no suspect is identified. | CFR320 | "A SAR shall be filed no later than 30 calendar days after the date of the initial detection ... but in no case shall reporting be delayed more than 60 calendar days" | V |
| A50 | [Depth] A broker-dealer may file a SAR voluntarily even when not required. | CFR320 | "A broker-dealer may also file with FinCEN a report of any suspicious transaction ... whose reporting is not required by this section." | V |
| A51 | [SIE] OFAC is part of Treasury and administers and enforces economic and trade sanctions. | OFAC-HOME | "The Office of Foreign Assets Control ("OFAC") of the US Department of the Treasury administers and enforces economic and trade sanctions based on US foreign policy and national security goals" | V |
| A52 | [SIE] People on the SDN List are blocked; their property must be frozen, not seized, and U.S. persons generally may not deal with them. | OFAC-FAQ | "Blocked persons include persons that appear on OFAC's List of Specially Designated Nationals and Blocked Persons (SDN List)"; "must be blocked (i.e., "frozen"), not seized" | V |
| A53 | [Depth] Blocked property must be reported to OFAC within 10 business days. | OFAC-FAQ | "parties must report blocked property to OFAC within 10 business days of the property becoming blocked." | V |
| A54 | [Depth] OFAC was formally created in December 1950. | OFAC-ABOUT | "OFAC itself was formally created in December 1950" | V |

### Part 3: The Federal Reserve

| ID | Claim | Source code | Quote | Status |
|---|---|---|---|---|
| A55 | [SIE] The Fed is the U.S. central bank, created by the Federal Reserve Act of 1913. | FRB-STR | "The Federal Reserve is the U.S. central bank, created by the Federal Reserve Act of 1913" | V |
| A56 | [SIE] The System: the Board of Governors (a federal agency in Washington, D.C.) and 12 Federal Reserve Banks. | FRB-STR | "The Board of Governors, a federal agency located in Washington, D.C., and 12 Federal Reserve Banks around the nation." | V |
| A57 | [SIE] The Board has 7 governors with staggered 14-year terms, nominated by the President and confirmed by the Senate. | FRB-STR | "is run by 7 members, or "governors" serving staggered 14-year terms, who are nominated by the President of the United States and confirmed in their positions by the U.S. Senate" | V |
| A58 | [Depth] Statute: seven members, appointed by the President with Senate consent, for fourteen-year terms. | USC241 | "shall be composed of seven members, to be appointed by the President, by and with the advice and consent of the Senate ... for terms of fourteen years" | V |
| A59 | [SIE] The FOMC has 12 voting members and sets U.S. monetary policy, meeting at least 8 times a year. | FRB-STR | "The Federal Open Market Committee, or FOMC , is a 12-person group of Federal Reserve System officials that sets crucial U.S. monetary policy at meetings held at least 8 times each year." | V |
| A60 | [SIE] FOMC voters: the 7 governors, the New York Fed president, and 4 of the other 11 Reserve Bank presidents on one-year rotation. | FRB-STR | "the 7 members of the Board of Governors; the president of the Federal Reserve Bank of New York; and 4 of the remaining 11 Reserve Bank presidents, who serve one-year terms on a rotating basis." | V |
| A61 | [Depth] Statute: Reserve Banks may do open market operations only as the FOMC directs. | USC263 | "No Federal Reserve bank shall engage or decline to engage in open-market operations ... except in accordance with the direction of and regulations adopted by the Committee." | V |
| A62 | [SIE] Dual mandate: maximum employment and stable prices, set by Congress. | FRB-MP | "It's what the Fed does to accomplish two key goals mandated by the U.S. Congress: promoting maximum employment ... promoting stable prices" | V |
| A63 | [SIE] Fed policy tools include open market operations, the discount window, reserve requirements, and interest on reserve balances. | FRB-TOOLS | "Open Market Operations Discount Window Reserve Requirements Interest on Reserve Balances" | V |
| A64 | [SIE] Open market operations = the central bank buying and selling securities in the open market; the FOMC sets their objective. | FRB-OMO | "Open market operations (OMOs)--the purchase and sale of securities in the open market by a central bank--are a key tool"; "The short-term objective for open market operations is specified by the Federal Open Market Committee (FOMC)." | V |
| A65 | [Depth] The IORB rate is set by the Board and is an important monetary policy tool. | FRB-IORB | "The interest rate on reserve balances (IORB rate) is determined by the Board and is an important tool for the Federal Reserve's conduct of monetary policy." | V |
| A66 | [SIE] The discount window lets depository institutions borrow from Reserve Banks against collateral; the primary credit rate has been at the top of the fed funds target range since March 2020. | FRB-DW | "The discount window allows depository institutions ... to borrow from Federal Reserve Banks after executing legal agreements and pledging collateral."; "Since March 2020 the primary credit rate has been set at the top of the target range that the FOMC has set for the federal funds rate." | V |
| A67 | [SIE] Exchange Act Section 7 (15 U.S.C. 78g) directs the Fed Board to set credit limits for buying and carrying securities, to prevent excessive use of credit. | USC78g | "For the purpose of preventing the excessive use of credit for the purchase or carrying of securities, the Board of Governors of the Federal Reserve System shall ... prescribe rules and regulations with respect to the amount of credit that may be initially extended" | V |
| A68 | [Depth] 15 U.S.C. 78g is Section 7 of the Securities Exchange Act of 1934. | USC78g | "June 6, 1934, ch. 404, title I, § 7" | V |
| A69 | [SIE] Regulation T is issued by the Fed Board under the Exchange Act; its main purpose is to regulate credit extended by brokers and dealers. | CFR2201 | "Regulation T (this part) is issued by the Board of Governors of the Federal Reserve System (the Board) pursuant to the Securities Exchange Act of 1934"; "Its principal purpose is to regulate extensions of credit by brokers and dealers" | V |
| A70 | [SIE] Reg T initial margin on a margin equity security is 50 percent of current market value. | CFR22012 | "Margin equity security ...: 50 percent of the current market value of the security or the percentage set by the regulatory authority where the trade occurs, whichever is greater." | V |
| A71 | [SIE] FINRA plain wording: under Reg T brokers can lend up to 50 percent of the purchase price; Reg T sets only initial margin, FINRA Rule 4210 adds more. | FINRA-MRG | "under Federal Reserve Board Regulation T (Reg T), brokers can lend a customer up to 50 percent of the total purchase price of a margin equity security for new purchases. Regulation T only sets the initial margin requirements" | V |
| A72 | [Depth] Reg T short sale requirement: 150 percent of current market value. | CFR22012 | "(1) 150 percent of the current market value of the security" | V |
| A73 | [SIE] Reg T covers brokers and dealers; Regulation U covers banks and others who are not brokers or dealers. | FRB-REGS | "T 12 CFR 220 Credit by Brokers and Dealers"; "U 12 CFR 221 Credit by Banks and Persons other than Brokers or Dealers for the Purpose of Purchasing or Carrying Margin Stock" | V |
| A74 | [SIE] The Fed supervises bank holding companies, state member banks, and other banking organizations; other banks may be under the FDIC or the OCC. | FRB-SR | "These include bank holding companies, state member banks, savings and loan holding companies, foreign bank offices in the U.S., and foreign branches and operations of U.S. banks."; "...such as the Federal Deposit Insurance Corporation or the Office of the Comptroller of the Currency." | V |
| A75 | [SIE] Broker-dealers register with the SEC under Exchange Act Section 15(b) and must join an SRO (FINRA for most) before doing business. The Fed is not named as a broker-dealer registrar; the guide mentions the Fed only for Regulation R (bank broker exceptions). | SEC-BDG | "it must register with the Commission under Section 15(b) of the Act"; "Before it begins doing business, a broker-dealer must become a member of an SRO."; "Regulation R, which was adopted jointly by the Commission and the Board of Governors of the Federal Reserve System" | V |

### Part 4: State regulators and NASAA

| ID | Claim | Source code | Quote | Status |
|---|---|---|---|---|
| A76 | [SIE] Every state has its own securities laws, called "Blue Sky Laws", designed against fraudulent sales practices. | INV-BLUE | "every state has its own set of securities laws, commonly referred to as "Blue Sky Laws", that are designed to protect investors against fraudulent sales practices and activities." (source uses dashes around the middle phrase) | V |
| A77 | [SIE] Blue sky laws generally require offerings to register in the state unless exempt, and license brokerage firms, their brokers, and IARs. | INV-BLUE | "most state laws typically require companies making offerings of securities to register their offerings before they can be sold in a particular state, unless a specific state exemption is available. The laws also license brokerage firms, their brokers, and investment adviser representatives." | V |
| A78 | [SIE] A state securities administrator licenses firms and professionals (broker-dealers, investment advisers), registers certain offerings, audits branch sales practices, and enforces state securities law. | NASAA-ROLE | "the securities administrator in your state is responsible for licensing securities firms and investment professionals, such as broker-dealers and investment advisers, registering certain securities offerings, ... auditing branch office sales practices and record-keeping, ... and most importantly, enforcing state securities laws." | V |
| A79 | [SIE] States license investment adviser firms managing less than $100 million. | NASAA-ROLE | "Licensing stockbrokers , investment adviser firms (those managing less than $100 million in assets), and securities firms that conduct business in the state." | V |
| A80 | [SIE] State enforcement tools: fines, penalties, restitution, prosecuting white-collar criminals, binding conduct remedies. | NASAA-ROLE | "Enforcing state securities laws by fining, penalizing, providing restitution to investors, prosecuting white-collar criminals, and imposing legally binding conduct remedies" | V |
| A81 | [Depth] State regulation predates the SEC by almost two decades; Kansas passed the first securities law in 1911. | NASAA-ROLE; NASAA-USA | "State securities regulation predates the creation of the federal Securities and Exchange Commission by almost two decades."; "Kansas adopted the first securities law in 1911" | V |
| A82 | [SIE] SEC guide confirms states separately regulate broker-dealers doing business in them. | SEC-BDG | "Every state has its own requirements for a person conducting business as a broker-dealer within that state." | V |
| A83 | [SIE] NASAA, organized in 1919, is a voluntary association of 67 state, provincial, and territorial securities administrators (U.S., Canada, Mexico). | NASAA-ABT | "Organized in 1919, the North American Securities Administrators Association (NASAA) is the oldest international organization devoted to investor protection. NASAA is a voluntary association whose membership consists of 67 state, provincial, and territorial securities administrators" | V |
| A84 | [SIE] It is NASAA's members (the state administrators) that license firms and agents and file enforcement actions; NASAA itself is the association, the "voice" of state regulators. | NASAA-ABT | "NASAA members license firms and their agents, investigate violations of state and provincial law, file enforcement actions when appropriate"; "The voice of state and provincial securities regulators." | V |
| A85 | [SIE] The Uniform Securities Act models were written by the Uniform Law Commission (formerly NCCUSL), not by NASAA; current model is the 2002 Act, earlier 1956 and 1985. NASAA adds commentary and the 1956 Act with NASAA updates is the version tested on NASAA exams. | NASAA-USA | "the Uniform Law Commission (formerly known as the National Conference of Commissioners on Uniform State Laws) has, over time, developed model acts"; "this is the version of the 1956 Act tested in NASAA examinations" | V |
| A86 | [Depth] NASAA adopts Model Rules (e.g. amendments adopted May 2026). | NASAA-EX | "amendments to the following NASAA Model Rules"; "model rule amendments adopted in May of 2026" | V |
| A87 | [SIE] NASAA exams are administered for NASAA by FINRA; passing one is normally required before a state licenses an agent or IAR. | NASAA-EX | "Passing an exam is normally a prerequisite for being licensed by a state before a broker-dealer agent or investment adviser representative can work with investors. NASAA's exams are administered for NASAA by the Financial Industry Regulatory Authority (FINRA)." | V |
| A88 | [SIE] Series 63 = Uniform Securities Agent State Law Exam; Series 65 = Uniform Investment Adviser Law Exam; Series 66 = Uniform Combined State Law Exam; all NASAA exams administered by FINRA. Series 7 is a co-requisite for Series 66. | FINRA-S63; FINRA-S65; FINRA-S66 | "Series 63 - Uniform Securities Agent State Law Exam"; "Series 65 - Uniform Investment Adviser Law Exam"; "Series 66 - Uniform Combined State Law Exam"; "the Series 7 exam is a co-requisite to the Series 66 exam." | V |
| A89 | [SIE] NSMIA is Public Law 104-290, dated Oct. 11, 1996. | PL290 | "This Act may be cited as the "National Securities Markets Improvement Act of 1996""; "Oct. 11, 1996" | V |
| A90 | [SIE] Covered securities (Securities Act Section 18) include exchange-listed NMS securities and securities of registered investment companies (e.g. mutual funds); states cannot require their registration. | USC77r | "Exclusive Federal registration of nationally traded securities ... listed, or authorized for listing, on a national securities exchange"; "a security issued by an investment company that is registered ... under the Investment Company Act of 1940" | V |
| A91 | [SIE] Even for covered securities, states keep authority to investigate and bring actions for fraud or deceit and unlawful broker-dealer conduct. | USC77r | "the securities commission ... of any State shall retain jurisdiction under the laws of such State to investigate and bring enforcement actions ... with respect to fraud or deceit; or unlawful conduct by a broker, dealer , or funding portal" | V |
| A92 | [Depth] Section 18 was given its current title by Pub. L. 104-290 (NSMIA). | USC77r | "Pub. L. 104-290 substituted "Exemption from State regulation of securities offerings"" | V |

### Part 5: Worked examples (all [SIE] D)

| ID | Claim | Source code | Steps | Status |
|---|---|---|---|---|
| A93 | [SIE] Backup withholding on dividends. A customer who never returned a W-9 receives $1,000 of dividends. Withheld = $1,000 x 24% = $240. Customer is credited $1,000 minus $240 = $760. The $240 goes to the IRS (Treasury), not to the SEC or FINRA. | A34, A35, A37 | 1,000 x 0.24 = 240; 1,000 minus 240 = 760 | D |
| A94 | [SIE] Backup withholding on bond interest. $2,500 of interest, TIN missing: $2,500 x 24% = $600 withheld; $1,900 paid. Because tax was withheld, a 1099-INT is required regardless of amount. | A31, A34, A37 | 2,500 x 0.24 = 600; 2,500 minus 600 = 1,900 | D |
| A95 | [SIE] Reg T initial margin. Buying $20,000 of a margin equity security: deposit = $20,000 x 50% = $10,000; the broker lends $20,000 minus $10,000 = $10,000. The rule maker is the Federal Reserve Board (Reg T), not the SEC. | A69, A70, A71 | 20,000 x 0.50 = 10,000; 20,000 minus 10,000 = 10,000 | D |
| A96 | [SIE] Reg T short sale. Short $10,000 of stock: requirement = $10,000 x 150% = $15,000. The $10,000 sale proceeds count toward it, so the customer deposits $15,000 minus $10,000 = $5,000 (= 50% of $10,000). | A72 | 10,000 x 1.50 = 15,000; 15,000 minus 10,000 = 5,000; 5,000 / 10,000 = 50% | D |
| A97 | [SIE] CTR aggregation. A customer deposits $6,000 cash in the morning and $4,500 cash in the afternoon, same business day, and the firm knows of both. Total = $6,000 + $4,500 = $10,500, which is more than $10,000, so one CTR is filed (with FinCEN, a Treasury bureau). If the total were exactly $10,000, no CTR is required ("more than $10,000"). | A44, A45, A46 | 6,000 + 4,500 = 10,500 > 10,000 | D |
| A98 | [SIE] SAR threshold and deadline. A suspicious $7,200 transfer detected on March 2: $7,200 is at least $5,000, so a SAR is required; deadline 30 calendar days later, April 1 (March has 31 days: 29 remaining days in March plus 1). A suspicious $3,000 transfer is below $5,000: not required by the rule, but may be filed voluntarily. | A48, A49, A50 | 7,200 >= 5,000; March 2 + 30 days: 31 minus 2 = 29 days left in March, 30 minus 29 = 1, so April 1; 3,000 < 5,000 | D |
| A99 | [SIE] FOMC voting count: 7 governors + 1 (New York Fed president) + 4 rotating presidents = 12. Non-voting presidents attending: 12 Reserve Banks minus 1 (New York) minus 4 = 7, matching the Fed's "remaining 7". | A56, A59, A60 | 7 + 1 + 4 = 12; 12 minus 1 minus 4 = 7 | D |
| A100 | [Depth] Staggered terms: 7 seats over a 14-year cycle means one governor's term begins every 14 / 7 = 2 years (assuming evenly staggered seats as "staggered" implies). | A57, A58 | 14 / 7 = 2 | D |

### Part 6: "Which regulator handles it?" (teaching map, built from V claims above)

| ID | Situation | Regulator / agency | Supporting claims | Status |
|---|---|---|---|---|
| A101 | [SIE] A customer's account is hit with 24% withholding for a missing TIN. | IRS (Treasury) | A27, A34, A35 | D |
| A102 | [SIE] A broker-dealer must report $12,000 cash deposited in one day, or a suspicious $8,000 transfer. | FinCEN (Treasury): CTR / SAR | A17, A42, A44, A47, A48 | D |
| A103 | [SIE] A new account holder's name matches the SDN List. | OFAC (Treasury): block (freeze) and report | A51, A52, A53 | D |
| A104 | [SIE] Who sets the 50% initial margin on stock? | Federal Reserve Board (Reg T, under Exchange Act Section 7) | A67, A69, A70 | D |
| A105 | [SIE] Who issues T-bills, notes, bonds, TIPS? | U.S. Treasury (Bureau of the Fiscal Service runs the auctions) | A19, A22, A26 | D |
| A106 | [SIE] A small, non-listed company wants to sell stock to residents of one state; an agent wants to sell securities in that state. | State securities administrator (blue sky registration and Series 63 licensing) | A77, A78, A87, A88 | D |
| A107 | [SIE] A listed stock or a registered mutual fund is offered nationally: can a state demand registration? No (covered security), but the state can still pursue fraud. | SEC registration; state keeps antifraud power | A90, A91 | D |
| A108 | [SIE] Which group writes model rules and runs the 63/65/66 content but does not itself license anyone? | NASAA (its members, the state administrators, license and enforce) | A83, A84, A86, A87 | D |

## Contradictions and open items

1. REFUTED premise from the task wording: "NASAA ... writes ... the Uniform Securities Act." NASAA's own page says the Uniform Securities Acts (1956, 1985, 2002) were developed by the Uniform Law Commission (formerly NCCUSL). NASAA adds commentary (the "1956 Act with NASAA Updates and Commentary" is the version tested) and adopts its own Model Rules (A85, A86). Teach: ULC wrote the Act; NASAA writes model rules and the exams.
2. "NASAA itself is not a regulator and does not enforce laws": no primary sentence says this in those words. Supported by inference from A83 and A84 (NASAA is a "voluntary association" whose members license and enforce). Status of the exact wording: UNVERIFIABLE as a direct quote; the teaching point is sound.
3. "The Fed does not regulate broker-dealers' sales practices": no primary sentence says this directly. Supported by A74 (the Fed's supervised list names banking organizations, not broker-dealers) and A75 (broker-dealers register with the SEC and join an SRO). The Fed's role over broker-dealers is credit (Reg T). Status of the exact wording: UNVERIFIABLE as a direct quote.
4. Two meanings of "covered security": under NSMIA / Securities Act Section 18 it means federally registered, state-preempted securities (A90); in IRS cost basis rules it means a security whose basis the broker must report (e.g. stock bought after 2010, A32). The chapter should flag this confusable pair.
5. Discount rate wording: the Fed's discount window page describes primary, secondary and seasonal credit rates (A66) but the downloaded text does not contain a one-line definition "the discount rate is the rate charged to banks". The rate-level details belong to 1.3.1 (other ledger/chapter).
6. Reserve requirements: listed as a tool on FRB-TOOLS (A63). The task brief listed only three tools (OMO, IORB, discount rate). Not researched further here (the requirement level is a 1.3.1 item); flag if the chapter mentions it.
7. Fed governor 2-year cadence (A100) is arithmetic plus the assumption that "staggered" means evenly spaced; the statute text at USC241 was not checked for the exact staggering rule.
8. FinCEN's "/about/mission" URL redirects; the working page is /about-fincen/mission/. Treasury's FinCEN being a "bureau" comes from TR-ROLE (A17).
9. The IRS form pages and Fed pages carry no visible publication date in the downloaded text; the SEC-BDG guide is old (2008/2009) but its 15(b) and SRO-membership statements are still the statutory structure.
10. Tax rates other than backup withholding were deliberately left out (Section 3 tax chapters).

## Summary

The ledger holds 108 claims (A1 to A108). By status: 92 V (primary-source quotes from the FINRA outline, Treasury, Fiscal Service, TreasuryDirect, IRS, FinCEN, eCFR/US Code via Cornell LII, OFAC, Federal Reserve, FINRA, SEC, NASAA, Investor.gov, govinfo), 16 D (8 worked numeric examples A93 to A100, and 8 regulator-mapping items A101 to A108 derived from V claims), 0 V2, 0 UNVERIFIABLE claims in the table (two task phrasings are marked UNVERIFIABLE as direct quotes in open items 2 and 3), and 1 REFUTED premise from the task wording (NASAA writing the Uniform Securities Act; open item 1).

---
# Research Ledger B: SIE 1.1.3 Other Regulators and Agencies (SIPC, FDIC, and exam contrasts)

Chapter: SIE Chapter 25, outline 1.1.3 "Other Regulators and Agencies"
Scope B: verify the 1.1.3 bullets verbatim; then SIPC in depth, FDIC in depth, and exam contrasts (SIPC vs FDIC, SIPC vs SEC, Federal Reserve vs FDIC vs OCC as bank regulators).
Built: 2026-12-22. Memory was not used as a source.
Tags: [SIE] = needed to answer outline-level exam items; [Depth] = background, nuance, or teaching example.
Status key: V = primary-source quote; V2 = two independent secondary sources; D = derived arithmetic from V claims; UNVERIFIABLE; REFUTED.
Note on quotes: sipc.org, Cornell LII (U.S. Code), govinfo.gov (Federal Register), federalreserve.gov, occ.gov, federalreservehistory.org, finra.org (Rule 2266) and the outline PDF were downloaded raw with curl and the quotes were copied from the raw text. fdic.gov returned HTTP 403 to curl, so fdic.gov, investor.gov and the FINRA investor page were read through WebFetch; those quotes were extracted by a helper model and were not re-checked against raw HTML. Statute quotes that contain long dashes in the source are quoted only up to the dash.

## Source shorthand

| Code | Title | URL | Fetched |
|---|---|---|---|
| OUT | FINRA SIE Content Outline PDF, 15 pages, "(c) 2024 FINRA" (raw pdftotext) | https://www.finra.org/sites/default/files/SIE_Content_Outline.pdf | 2026-12-22 |
| SIPC-WP | SIPC, For Investors: What SIPC Protects | https://www.sipc.org/for-investors/what-sipc-protects | 2026-12-22 |
| SIPC-MA | SIPC, For Investors: Investors with Multiple Accounts | https://www.sipc.org/for-investors/investors-with-multiple-accounts | 2026-12-22 |
| SIPC-MIS | SIPC, About SIPC: Our Mission | https://www.sipc.org/about-sipc/sipc-mission | 2026-12-22 |
| SIPC-HIST | SIPC, About SIPC: History and Track Record | https://www.sipc.org/about-sipc/history | 2026-12-22 |
| SIPC-ABOUT | SIPC, About SIPC | https://www.sipc.org/about-sipc/ | 2026-12-22 |
| SIPC-INTRO | SIPC, For Investors: What is SIPC? | https://www.sipc.org/for-investors/introduction | 2026-12-22 |
| SIPC-WHEN | SIPC, For Investors: When SIPC Gets Involved | https://www.sipc.org/for-investors/when-sipc-gets-involved | 2026-12-22 |
| SIPC-LIQ | SIPC, Cases and Claims: How a Liquidation Works | https://www.sipc.org/cases-and-claims/how-a-liquidation-works | 2026-12-22 |
| SIPC-RATE | SIPC, For Member Firms: Assessment Rate | https://www.sipc.org/for-members/assessment-rate | 2026-12-22 |
| SIPA-3 | 15 U.S.C. 78ccc, Securities Investor Protection Corporation (Cornell LII) | https://www.law.cornell.edu/uscode/text/15/78ccc | 2026-12-22 |
| SIPA-4 | 15 U.S.C. 78ddd, SIPC Fund (Cornell LII) | https://www.law.cornell.edu/uscode/text/15/78ddd | 2026-12-22 |
| SIPA-9 | 15 U.S.C. 78fff-3, SIPC advances (Cornell LII) | https://www.law.cornell.edu/uscode/text/15/78fff-3 | 2026-12-22 |
| SIPA-11 | 15 U.S.C. 78ggg, SEC functions (Cornell LII) | https://www.law.cornell.edu/uscode/text/15/78ggg | 2026-12-22 |
| SIPA-16 | 15 U.S.C. 78lll, Definitions (Cornell LII) | https://www.law.cornell.edu/uscode/text/15/78lll | 2026-12-22 |
| FR26A | SEC Release SIPA-185, File SIPC-2026-01, Notice of Inflation Adjustment Determination, 91 FR 2579 (2026-01-21) | https://www.govinfo.gov/content/pkg/FR-2026-01-21/html/2026-01093.htm | 2026-12-22 |
| FR26B | SEC order approving SIPC Board determination, 91 FR 16040 (2026-03-31), FR Doc 2026-06152 | https://www.govinfo.gov/content/pkg/FR-2026-03-31/pdf/2026-06152.pdf | 2026-12-22 |
| FR21 | SEC order, 86 FR (2021-03-30), FR Doc 2021-06493 (prior five-year determination) | https://www.govinfo.gov/content/pkg/FR-2021-03-30/pdf/2021-06493.pdf | 2026-12-22 |
| INV-SIPC1 | Investor.gov Investor Bulletin: SIPC Protection Part 1, SIPC Basics (2023-06-07) | https://www.investor.gov/index.php/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-sipc-protection-part-1-sipc-basics | 2026-12-22 |
| INV-SWEEP | Investor.gov Investor Bulletin: Cash Sweep Programs (2025-05-14) | https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/cash-sweep-programs-uninvested-cash-your-investment-accounts-investor-bulletin | 2026-12-22 |
| INV-GL | Investor.gov glossary: Securities Investor Protection Corporation (SIPC) | https://www.investor.gov/introduction-investing/investing-basics/glossary/securities-investor-protection-corporation-sipc?advisorid=3003338 | 2026-12-22 |
| FINRA-CLOSE | FINRA Investor Insights: If a Brokerage Firm Closes Its Doors (2023-05-15) | https://finra.org/investors/insights/if-brokerage-firm-closes-its-doors | 2026-12-22 |
| R2266 | FINRA Rule 2266 SIPC Information | https://www.finra.org/rules-guidance/rulebooks/finra-rules/2266 | 2026-12-22 |
| FDIC-UDI | FDIC, Understanding Deposit Insurance | https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance | 2026-12-22 |
| FDIC-GL | FDIC, Deposit Insurance at a Glance | https://fdic.gov/resources/deposit-insurance/brochures/deposits-at-a-glance | 2026-12-22 |
| FDIC-WWD | FDIC, What We Do | https://www.fdic.gov/about/what-we-do/ | 2026-12-22 |
| FDIC-FIL | FDIC Financial Institution Letter FIL-49-2010 | https://www.fdic.gov/news/financial-institution-letters/2010/fil10049.html | 2026-12-22 |
| FDIC-AR10 | FDIC 2010 Annual Report, Dodd-Frank section | https://www.fdic.gov/about/financial-reports/report/2010annualreport/AR10doddfrank.pdf | 2026-12-22 |
| FDIC-ARCH | FDIC archive record: "Basic FDIC Insurance Coverage Permanently Increased to $250,000 Per Depositor" (2010-07-21) | https://archive.fdic.gov/view/fdic/4000 | 2026-12-22 |
| USC1821 | 12 U.S.C. 1821, Insurance Funds (Cornell LII) | https://www.law.cornell.edu/uscode/text/12/1821 | 2026-12-22 |
| FRH-GS | Federal Reserve History essay: Banking Act of 1933 (Glass-Steagall) | https://www.federalreservehistory.org/essays/glass-steagall-act | 2026-12-22 |
| FRB-PUR | Federal Reserve FAQ: What is the purpose of the Federal Reserve System? | https://www.federalreserve.gov/faqs/about_12594.htm | 2026-12-22 |
| FRB-SR | Federal Reserve Board: Supervision and Regulation | https://www.federalreserve.gov/supervisionreg.htm | 2026-12-22 |
| FRB-IND | Federal Reserve FAQ: What does it mean that the Federal Reserve is "independent within the government"? | https://www.federalreserve.gov/faqs/about_12799.htm | 2026-12-22 |
| OCC-WHO | OCC, Who We Are | https://www.occ.gov/about/who-we-are/index-who-we-are.html | 2026-12-22 |

## Ledger

### Part 1: Outline bullets (verbatim)

| ID | Claim | Source | Quote | Status |
|---|---|---|---|---|
| B1 | [SIE] 1.1.3 sits in Section 1 "Knowledge of Capital Markets", under 1.1 "Regulatory Entities, Agencies and Market Participants", after 1.1.1 (SEC) and 1.1.2 (SROs). | OUT | "Section 1: Knowledge of Capital Markets"; "1.1 Regulatory Entities, Agencies and Market Participants" | V |
| B2 | [SIE] The 1.1.3 heading, verbatim. | OUT | "1.1.3 Other Regulators and Agencies" | V |
| B3 | [SIE] 1.1.3 bullet 1, verbatim. | OUT | "Department of the Treasury/IRS" | V |
| B4 | [SIE] 1.1.3 bullet 2, verbatim; NASAA is the named example. | OUT | "State regulators (e.g., NASAA)" | V |
| B5 | [SIE] 1.1.3 bullet 3, verbatim. | OUT | "The Federal Reserve" | V |
| B6 | [SIE] 1.1.3 bullet 4, verbatim. | OUT | "Securities Investor Protection Corporation (SIPC)" | V |
| B7 | [SIE] 1.1.3 bullet 5, verbatim. | OUT | "Federal Deposit Insurance Corporation (FDIC)" | V |
| B8 | [SIE] 1.1.3 has exactly these five bullets and no separate "Knowledge of" sub-list; the next line is 1.1.4. | OUT | raw pdftotext lines 79 to 86: heading, five bullets, blank line, "1.1.4 Market Participants and their Roles" | V |
| B9 | [SIE] The Section 1 rules list includes FINRA Rule 2266, titled SIPC Information. | OUT | "2266"; "SIPC Information" | V |
| B10 | [SIE] The Section 1 rules list ends with the Securities Investor Protection Act of 1970 (SIPA). | OUT | "Securities Investor Protection Act of 1970 (SIPA)" | V |
| B11 | [Depth] The Section 1 rules list does not name the Banking Act of 1933, the Federal Reserve Act, or the FDIC Act. | OUT | raw text of the Section 1 rules list (FINRA, MSRB, SEC rules, then SIPA only) | V |
| B12 | [SIE] Section 1 is 16% of the exam, 12 of 75 scored items. | OUT | "Knowledge of Capital Markets 16% 12" | V |

### Part 2: SIPC

| ID | Claim | Source | Quote | Status |
|---|---|---|---|---|
| B13 | [SIE] SIPC was created by the Securities Investor Protection Act of 1970 (SIPA), passed after the 1968 to 1970 broker-dealer failures. | SIPC-HIST | "Congress acted swiftly, passing the Securities Investor Protection Act of 1970, 15 U.S.C. § 78aaa et seq. (SIPA)." | V |
| B14 | [SIE] SIPA's purpose: protect customers against certain losses from broker-dealer failure and promote investor confidence. | SIPC-HIST | "SIPA's purpose is to protect customers against certain types of loss resulting from broker-dealer failure and, thereby, to promote investor confidence in the nation's securities markets." | V |
| B15 | [Depth] Background: the paperwork crunch and a severe price decline in 1968 to 1970 drove hundreds of broker-dealers out of business. | SIPC-HIST | "the paperwork crunch, brought on by unexpectedly high trading volume, was followed by a very severe decline in stock prices." | V |
| B16 | [SIE] SIPC is a nonprofit membership corporation created under SIPA. | SIPC-MIS | "SIPC was created under the Securities Investor Protection Act as a non-profit membership corporation." | V |
| B17 | [SIE] By statute SIPC is NOT an agency or establishment of the U.S. Government. | SIPA-3 | "SIPC shall be a nonprofit corporation"; "not be an agency or establishment of the United States Government" | V |
| B18 | [SIE] SIPC is not a regulator: it has no authority to investigate or regulate its members. | SIPC-MIS | "SIPC is not an agency or establishment of the United States Government, and it has no authority to investigate or regulate its member broker-dealers." | V |
| B19 | [SIE] SIPC says it is "neither a government agency nor a regulatory authority"; complaints about a broker go to FINRA or the SEC. | SIPC-WHEN | "SIPC is neither a government agency nor a regulatory authority. If you have a complaint about your broker, you should contact FINRA or the SEC." | V |
| B20 | [SIE] Investor.gov also calls SIPC a non-government entity. | INV-GL | "SIPC, a non-government entity, protects most types of securities, such as stocks, bonds, and mutual funds." | V |
| B21 | [SIE] Membership: SIPC members are all persons registered as brokers or dealers under Exchange Act Section 15(b), with listed exceptions. | SIPA-3 | "the members of which shall be all persons registered as brokers or dealers under section 78 o (b) of this title, other than" | V |
| B22 | [Depth] Exception 1: firms whose principal business is conducted outside the United States and its territories. | SIPA-3 | "persons whose principal business, in the determination of SIPC , taking into account business of affiliated entities, is conducted outside the United States" | V |
| B23 | [SIE] Exception 2: firms whose broker-dealer business is exclusively mutual fund or UIT distribution, variable annuity sales, insurance, or advisory services to registered investment companies or insurance separate accounts. | SIPA-3 | "consists exclusively of (I) the distribution of shares of registered open end investment companies or unit investment trusts, (II) the sale of variable annuities, (III) the business of insurance" | V |
| B24 | [Depth] Exception 3: firms registered under Section 15(b)(11)(A) (notice registration). | SIPA-3 | "persons who are registered as a broker or dealer pursuant to section 78o(b)(11)(A) of this title" | V |
| B25 | [SIE] SIPC's own plain wording: most U.S. brokerage firms must be SIPC members; over 3,200 members. | SIPC-INTRO | "SIPC protects the customers of over 3,200 members. Most U.S. brokerage firms are required to be SIPC members." | V |
| B26 | [SIE] SIPC has a seven-person board: one from Treasury, one from the Federal Reserve Board, five appointed by the President with Senate consent. | SIPA-3 | "The Board of Directors shall consist of seven persons"; "One director shall be appointed by the Secretary of the Treasury"; "One director shall be appointed by the Federal Reserve Board"; "Five directors shall be appointed by the President" | V |
| B27 | [Depth] Of the five presidential appointees, three come from the securities industry and two from the general public. | SIPA-3 | "three such directors shall be selected from among persons who are associated with"; "two such directors shall be selected from the general public" | V |
| B28 | [SIE] SIPC keeps a SIPC Fund; all receipts go in and all expenditures come out of it. | SIPA-4 | "SIPC shall establish a \" SIPC Fund\""; "all expenditures made by SIPC shall be made out of the fund." | V |
| B29 | [SIE] The fund is financed by assessments that SIPC imposes on its members. | SIPA-4 | "SIPC shall, by bylaw, impose upon its members such assessments as, after consultation with self-regulatory organizations, SIPC may deem necessary and appropriate to establish and maintain the fund" | V |
| B30 | [Depth] Current assessment rate: 0.0015 of net operating revenues, continuing for 2027 (Board decision 2026-09-17). | SIPC-RATE | "the assessment rate effective January 1, 2027 will continue to be .0015 of Net Operating Revenues." | V |
| B31 | [SIE] Backstop: if the fund is or may be insufficient, the SEC may lend to SIPC, funded by notes the SEC issues to the Treasury up to $2.5 billion (commonly called SIPC's "line of credit with the Treasury"). | SIPA-4 | "the Commission is authorized to make loans to SIPC"; "issue to the Secretary of the Treasury notes or other obligations in an aggregate amount of not to exceed $2,500,000,000" | V |
| B32 | [SIE] SIPC's own history page: Dodd-Frank (2010) raised the Treasury line of credit to $2.5 billion. | SIPC-HIST | "It increases SIPC's line of credit with the Treasury to $2.5 billion" | V |
| B33 | [Depth] SIPC Board raised the SIPC Fund target balance to $2.5 billion in 2009. | SIPC-HIST | "SIPC Board of Directors raises the target balance of the SIPC fund to $2.5 billion." | V |
| B34 | [SIE] What SIPC does: restores customers' cash and securities when a member brokerage firm fails and assets are missing. | SIPC-WP | "SIPC protects against the loss of cash and securities ... held by a customer at a financially-troubled SIPC-member brokerage firm." | V |
| B35 | [SIE] SIPC protects only the custody function: it restores what was in the accounts when the liquidation began. | SIPC-WP | "SIPC only protects the custody function of the broker dealer, which means that SIPC works to restore to customers their securities and cash that are in their accounts when the brokerage firm liquidation begins." | V |
| B36 | [SIE] Coverage limit: $500,000 per customer, including a $250,000 limit for cash. | SIPC-WP | "The limit of SIPC protection is $500,000, which includes a $250,000 limit for cash." | V |
| B37 | [SIE] Statute: SIPC advances up to $500,000 per customer; a cash claim is capped at the "standard maximum cash advance amount". | SIPA-9 | "not to exceed $500,000 for each customer"; "shall not exceed the standard maximum cash advance amount for each such customer" | V |
| B38 | [SIE] Statute: the standard maximum cash advance amount is $250,000, adjustable after 2010. | SIPA-9 | "the term \" standard maximum cash advance amount \" means $250,000, as such amount may be adjusted after December 31, 2010" | V |
| B39 | [SIE] Statute: a customer with accounts in separate capacities is treated as a different customer in each capacity. | SIPA-9 | "a customer who holds accounts with the debtor in separate capacities shall be deemed to be a different customer in each capacity" | V |
| B40 | [Depth] SIPC's advance covers what the customer's net equity exceeds his ratable share of "customer property" (the firm's customer assets are shared out first). | SIPA-9 | "claims for the amount by which the net equity of each customer exceeds his ratable share of customer property" | V |
| B41 | [Depth] No SIPC advance for insiders: general partners, officers, directors, 5% owners, or controlling persons of the failed firm. | SIPA-9 | "any net equity claim of a customer who is a general partner, officer, or director of the debtor, a beneficial owner of five per centum or more" | V |
| B42 | [Depth] Every five years the SIPC Board must decide whether to adjust the cash limit for inflation, subject to SEC approval; result rounded down to the nearest $10,000. | SIPA-9 | "every 5 years thereafter, and subject to the approval of the Commission"; "rounded down to the nearest $10,000" | V |
| B43 | [SIE] Latest determination: the cash limit stays $250,000 from January 1, 2027 for the next five years (SEC approved, notice of 2026-03-31). | FR26B | "the standard maximum cash advance amount is $250,000 beginning January 1, 2027, and for the five-year period immediately thereafter." | V |
| B44 | [Depth] The SIPC Board's filing (2026-01-06) said an inflation adjustment "would not be appropriate"; the Board analyzed it on 2025-09-18. | FR26A | "The Board has determined that an inflation adjustment of the maximum cash advance amount would not be appropriate." | V |
| B45 | [Depth] The prior determination (2021) also kept $250,000, from January 1, 2022 for five years. | FR21 | "the standard maximum cash advance amount will remain $250,000 beginning January 1, 2022, and for the five-year period immediately thereafter." | V |
| B46 | [SIE] The cash limit has been $250,000 since Dodd-Frank (2010); it was raised from $100,000 to align with FDIC insurance. | FR21 | "raise the \"standard maximum cash advance amount\" from $100,000 to $250,000 per customer"; "aligned that amount with the maximum insurance amount provided by the Federal Deposit Insurance Corporation" | V |
| B47 | [Depth] History of limits: 1970 $50,000 ($20,000 cash); 1978 $100,000 ($40,000 cash); 1980 $500,000 ($100,000 cash). | SIPC-HIST | "Each customer is protected up to $50,000, including a ceiling of $20,000 for cash claims."; "$100,000, with a ceiling of up to $40,000 for cash"; "raised to $500,000, including up to $100,000 for cash." | V |
| B48 | [SIE] SIPC's own examples of separate capacities: individual, joint, corporation, trust, IRA, Roth IRA, executor for an estate, guardian for a ward or minor. | SIPC-MA | "individual account; joint account; an account for a corporation; an account for a trust created under state law; an individual retirement account; a Roth individual retirement account" | V |
| B49 | [SIE] Accounts in the SAME capacity are combined. | SIPC-MA | "Accounts held in the same capacity are combined for purposes of the SIPC protection limits." | V |
| B50 | [SIE] SIPC example: two individual accounts in one name are combined, $500,000 total. | SIPC-MA | "Joe's accounts are combined, and Joe is protected by SIPC only up to a total of $500,000." | V |
| B51 | [SIE] SIPC example: a joint account gets its own additional $500,000; IRA and Roth IRA are each separately protected. | SIPC-MA | "An additional maximum of $500,000 of SIPC protection is available for the joint account."; "Joe is protected up to $500,000 for the Roth account and up to $500,000 for his IRA account." | V |
| B52 | [SIE] What SIPC protects as "securities": stocks, bonds, Treasury securities, CDs, mutual funds, money market mutual funds and certain others. | SIPC-WP | "SIPC protects stocks, bonds, Treasury securities, certificates of deposit, mutual funds, money market mutual funds and certain other investments as \"securities.\"" | V |
| B53 | [SIE] Cash is protected only if held for buying or from selling securities; cash for a commodities trade is not. Money market mutual funds count as securities, not cash. | SIPC-WP | "SIPC protects cash in a brokerage firm account from the sale of or for the purchase of securities. Cash held in connection with a commodities trade is not protected by SIPC. Money market mutual funds, often thought of as cash, are protected as securities by SIPC." | V |
| B54 | [SIE] NOT covered: decline in market value. | SIPC-WP | "SIPC does not protect against the decline in value of your securities." | V |
| B55 | [SIE] NOT covered: being sold worthless stocks; bad investment advice; inappropriate recommendations. | SIPC-WP | "SIPC does not protect individuals who are sold worthless stocks and other securities. SIPC does not protect against losses due to a broker's bad investment advice, or for recommending inappropriate investments." | V |
| B56 | [SIE] NOT covered: commodity futures (unless in a special portfolio margining account), foreign exchange trades, and investment contracts (e.g., limited partnerships) and fixed annuities not registered with the SEC under the 1933 Act. | SIPC-WP | "SIPC does not protect commodity futures contracts (unless held in a special portfolio margining account), or foreign exchange trades, or investment contracts (such as limited partnerships) and fixed annuity contracts that are not registered with the U.S. Securities and Exchange Commission" | V |
| B57 | [SIE] NOT covered: crypto or digital assets that are not "securities" under SIPA; unregistered investment-contract digital assets are not protected even at a SIPC member. | SIPC-WP | "SIPC does not protect any digital or crypto asset that does not qualify as a \"security.\""; "Digital asset securities that are unregistered investment contracts do not qualify as \"securities\" under SIPA" | V |
| B58 | [Depth] SIPA's definition of "security" excludes currency and commodity or futures contracts; SIPC's page also lists stablecoins (see open item 2). | SIPA-16 | "the term \"security\" does not include any currency, or any commodity or related contract or futures contract" | V |
| B59 | [SIE] SIPC is not FDIC for brokerage accounts: SIPC does not protect the value of any security. | SIPC-WP | "SIPC protection is not the same as protection for your cash at a Federal Deposit Insurance Corporation (FDIC) insured banking institution because SIPC does not protect the value of any security." | V |
| B60 | [SIE] Fraud: SIPC was not chartered to combat fraud; it does not protect against non-custody fraud or misrepresentation such as being sold worthless stock (that is, fraud by an issuer or seller is not a SIPC event). | SIPC-MIS; INV-SIPC1 | "SIPC was not chartered by Congress to combat fraud."; "does not protect you against non-custody related fraud or misrepresentations such as being sold worthless stock" | V |
| B61 | [Depth] FINRA's wording of when SIPC applies: assets missing "because of theft, conversion or unauthorized trading" at the failed firm (custody failures). | FINRA-CLOSE | "because of theft, conversion or unauthorized trading" | V |
| B62 | [SIE] SIPC protection applies only if the firm fails and SIPC steps in, and the customer must file a claim. | SIPC-INTRO | "SIPC protection is only available if your brokerage firm fails and SIPC steps in. You must file a claim to receive protection from SIPC." | V |
| B63 | [SIE] SIPC starts a liquidation on referral from a regulator such as the SEC or an SRO such as FINRA; the case runs in federal bankruptcy court with a court-appointed Trustee. | SIPC-WHEN | "SIPC initiates the liquidation process when it receives a referral from a securities regulator such as the U.S. Securities and Exchange Commission (SEC) or a securities self-regulator such as the Financial Industry Regulatory Authority (FINRA)." | V |
| B64 | [SIE] In a failure with accurate records, customer accounts are often transferred to another brokerage firm; customers should still file a claim. | SIPC-LIQ | "the Trustee and SIPC may arrange to have some or all customer accounts transferred to another brokerage firm."; "Even if a customer's account is transferred, the customer should still file a claim with the Trustee." | V |
| B65 | [Depth] Lehman Brothers Inc. (2008): more than 110,000 accounts with more than $92 billion transferred within weeks. | SIPC-HIST | "The Trustee transfers more than 110,000 customer accounts, containing more than $92 billion in customer assets, within weeks." | V |
| B66 | [Depth] Direct Payment Procedure: for the smallest failures (all claims within limits and in aggregate not over $250,000) SIPC pays customers directly, out of court. | SIPC-LIQ | "In cases where the claims of all customers are within the limits of protections under SIPA and, in the aggregate, will not exceed $250,000, no court proceeding is initiated and no Trustee is appointed." | V |
| B67 | [Depth] Track record: since 1970 SIPC advanced $3.6 billion to make possible recovery of $143.8 billion for about 773,000 investors. | SIPC-HIST | "SIPC advanced $3.6 billion in order to make possible the recovery of $143.8 billion in assets for an estimated 773,000 investors." | V |
| B68 | [Depth] Citizenship does not matter: non-U.S. citizens at a SIPC member are treated the same. | SIPC-WP | "There is no requirement that a customer reside in or be a citizen of the United States." | V |
| B69 | [SIE] SEC oversight: the SEC may examine and inspect SIPC and require reports; SIPC files an annual report with the SEC, which the SEC sends to the President and Congress. | SIPA-11 | "The Commission may make such examinations and inspections of SIPC"; "SIPC shall submit to the Commission a written report" | V |
| B70 | [SIE] SEC oversight: if SIPC refuses to act for customers, the SEC may go to federal district court to compel it. | SIPA-11 | "In the event of the refusal of SIPC to commit its funds or otherwise to act for the protection of customers of any member of SIPC, the Commission may apply to the district court" | V |
| B71 | [SIE] SEC oversight: SIPC rule changes do not take effect unless approved by the SEC (or otherwise permitted). | SIPA-3 | "No proposed rule change shall take effect unless approved by the Commission or otherwise permitted in accordance with the provisions of this paragraph." | V |
| B72 | [SIE] Excess SIPC: some firms carry additional private insurance above SIPC limits. | FINRA-CLOSE | "Some firms carry additional insurance over the protection limits currently provided by SIPC." | V |
| B73 | [SIE] FINRA Rule 2266: SIPC members must tell new customers in writing at account opening how to get SIPC information (brochure, website, phone), and repeat it at least once a year. | R2266 | "shall advise all new customers, in writing, at the opening of an account, that they may obtain information about SIPC, including the SIPC brochure"; "at least once each year" | V |

### Part 3: FDIC

| ID | Claim | Source | Quote | Status |
|---|---|---|---|---|
| B74 | [SIE] The FDIC is an independent agency of the federal government, established in 1933. | FDIC-WWD | "An independent agency of the federal government, the FDIC was established in 1933" | V |
| B75 | [SIE] The Banking Act of 1933 (Glass-Steagall), signed June 1933, created the FDIC. | FRH-GS | "The Glass-Steagall Act effectively separated commercial banking from investment banking and created the Federal Deposit Insurance Corporation, among other things." | V |
| B76 | [Depth] First coverage: $2,500 in January 1934, $5,000 from July 1934, later raised to $250,000. | FRH-GS | "A temporary fund became effective in January 1934, insuring deposits up to $2,500. The fund became permanent in July 1934 and the limit was raised to $5,000." | V |
| B77 | [SIE] FDIC mission: maintain stability and public confidence in the nation's financial system. | FDIC-WWD | "maintain stability and public confidence in the nation's financial system" | V |
| B78 | [SIE] Standard maximum: $250,000 per depositor, per insured bank, for each account ownership category. | FDIC-WWD | "The standard insurance amount is $250,000 per depositor, per insured bank, for each account ownership category." | V |
| B79 | [Depth] Statute: "standard maximum deposit insurance amount" means $250,000. | USC1821 | "the term \" standard maximum deposit insurance amount \" means $250,000, adjusted as provided under subparagraph (F) after March 31, 2010" | V |
| B80 | [SIE] Dodd-Frank (2010) permanently raised the standard amount from $100,000 to $250,000. | FDIC-FIL; FDIC-AR10 | "permanently increased the standard maximum deposit insurance amount (SMDIA) from $100,000 to $250,000."; "The Dodd-Frank Act permanently increases the standard maximum deposit insurance amount to $250,000" | V |
| B81 | [Depth] FDIC title of its 2010-07-21 release. | FDIC-ARCH | "Basic FDIC Insurance Coverage Permanently Increased to $250,000 Per Depositor" | V |
| B82 | [SIE] FDIC insures deposits only. | FDIC-WWD | "The FDIC insures deposits only." | V |
| B83 | [SIE] Covered: checking, NOW, savings, money market deposit accounts (MMDAs), CDs, and cashier's checks, money orders and other official bank items. | FDIC-GL | "Checking Accounts"; "Savings Accounts"; "Money Market Deposit Accounts (MMDAs)"; "Time Deposits, such as Certificates of Deposit (CDs)" | V |
| B84 | [SIE] Not covered: stocks, bonds, mutual funds, crypto assets, life insurance, annuities, municipal securities, safe deposit boxes or contents, U.S. Treasury bills, bonds or notes. | FDIC-GL | "Stock Investments," "Bond Investments," "Mutual Funds," "Crypto Assets," "Life Insurance Policies," "Annuities," "Municipal Securities," "Safe Deposit Boxes or their contents," "U.S. Treasury Bills, Bonds, or Notes" | V |
| B85 | [SIE] Non-deposit investment products are not covered even when sold by an FDIC-insured bank. | FDIC-UDI | "it does not cover non-deposit investment products, even those offered by FDIC-insured banks." | V |
| B86 | [SIE] Treasury securities are not FDIC-insured but are backed by the full faith and credit of the U.S. government. | FDIC-GL | "are not insured by the FDIC, but they are backed by the full faith and credit of the U.S. government." | V |
| B87 | [SIE] Money market mutual funds have no FDIC coverage (contrast: a money market deposit account at a bank is insured). | INV-SWEEP; FDIC-GL | "An investment in a money market fund, however, has no FDIC insurance coverage"; "Money Market Deposit Accounts (MMDAs)" | V |
| B88 | [SIE] Coverage is automatic when a deposit account is opened at an FDIC-insured bank. | FDIC-GL | "FDIC insurance coverage is automatic when you open a deposit account at an FDIC-insured bank." | V |
| B89 | [SIE] Ownership categories: single, joint, certain retirement accounts, trust, employee benefit plan, corporation/partnership/unincorporated association, government. | FDIC-UDI | "Ownership categories include:" Single Accounts, Joint Accounts, Certain Retirement Accounts, Trust Accounts, Employee Benefit Plan Accounts, Corporation / Partnership / Unincorporated Association Accounts, Government Accounts | V |
| B90 | [SIE] Per-category amounts: single $250,000 per owner; joint $250,000 per co-owner; certain retirement accounts (incl. IRAs) $250,000 per owner. | FDIC-GL | "$250,000 per owner"; "$250,000 per co-owner"; "$250,000 per owner regardless of the number of beneficiaries" | V |
| B91 | [Depth] Trust accounts: $250,000 per owner per distinct beneficiary, capped at $1,250,000 per owner for all trust accounts. | FDIC-GL | "# of Owners X # of Distinct Beneficiaries X $250,000 = Amount Insured"; "(not to exceed $1,250,000 per owner for all trust accounts)" | V |
| B92 | [SIE] Funding: banks pay assessments (premiums); the FDIC gets no Congressional appropriations. | FDIC-WWD | "The FDIC receives no Congressional appropriations - it is funded by assessments that banks and savings associations pay" | V |
| B93 | [SIE] The Deposit Insurance Fund (DIF) is backed by the full faith and credit of the United States. | FDIC-UDI | "The DIF is backed by the full faith and credit of the United States government," | V |
| B94 | [Depth] FDIC record: no depositor has lost a penny of insured funds since 1933. | FDIC-UDI | "Since the FDIC was founded in 1933, no depositor has lost a penny of FDIC-insured funds." | V |
| B95 | [SIE] The FDIC is the primary federal regulator of state-chartered banks that are not Federal Reserve members (state nonmember banks), and supervises over 2,700 institutions. | FDIC-WWD | "The FDIC is the primary federal regulator of banks that are chartered by the states"; "that do not join the Federal Reserve System"; "directly supervises and examines over 2,700 banks and savings associations" | V |
| B96 | [Depth] FDIC also handles bank failures (resolutions). | FDIC-WWD | "the FDIC responds immediately when a bank or savings association fails." | V |

### Part 4: Exam contrasts

| ID | Claim | Source | Quote | Status |
|---|---|---|---|---|
| B97 | [SIE] SIPC vs FDIC, status and backing: FDIC is a federal agency whose fund is backed by the U.S. full faith and credit; SIPC is not a government agency, is funded by member assessments, with an SEC/Treasury loan backstop. SIPC itself says it is not the securities equivalent of the FDIC. | SIPC-MIS; FDIC-UDI; SIPA-4 | "SIPC is not the securities world equivalent of the Federal Deposit Insurance Corporation (FDIC), which insures depositors of insured banks." | V |
| B98 | [SIE] SIPC vs FDIC, what is covered: SIPC = missing securities and cash at a failed broker-dealer (custody); FDIC = bank deposits at a failed bank. Neither covers investment losses. | SIPC-WP; FDIC-WWD | "SIPC only protects the custody function of the broker dealer"; "The FDIC insures deposits only." | V |
| B99 | [SIE] SIPC vs FDIC, limits: SIPC $500,000 per customer per separate capacity (cash $250,000 of it); FDIC $250,000 per depositor per insured bank per ownership category. | SIPC-MA; FDIC-WWD | "Each separate capacity is protected up to $500,000 for securities and cash (including a $250,000 limit for cash only)."; "$250,000 per depositor, per insured bank, for each account ownership category." | V |
| B100 | [SIE] SIPC vs SEC: the SEC is the regulator that oversees SIPC (examinations, reports, rule approval, court action); SIPC does not regulate or investigate broker-dealers. | SIPA-11; SIPC-MIS | "The Commission may make such examinations and inspections of SIPC"; "it has no authority to investigate or regulate its member broker-dealers." | V |
| B101 | [SIE] Federal Reserve, one line: conducts monetary policy and supervises and regulates banks and other important financial institutions; its supervision covers bank holding companies and state member banks. | FRB-PUR; FRB-SR | "Conducting the nation's monetary policy"; "Supervising and regulating banks and other important financial institutions"; "bank holding companies, state member banks" | V |
| B102 | [Depth] The Federal Reserve is not funded through the congressional budget process. | FRB-IND | "The Federal Reserve does not receive funding through the congressional budgetary process." | V |
| B103 | [SIE] OCC, one line: an independent bureau of the Treasury that charters, regulates and supervises all national banks and federal savings associations. | OCC-WHO | "The Office of the Comptroller of the Currency (OCC) is an independent bureau of the U.S. Department of the Treasury. The OCC charters, regulates, and supervises all national banks, federal savings associations" | V |
| B104 | [SIE] FDIC, one line (for the bank-regulator contrast): insures deposits and is the primary federal regulator of state nonmember banks. | FDIC-WWD | see B78, B95 | V |
| B105 | [SIE] Where the money market fund sits: a money market mutual fund at a broker is a SIPC "security" (custody protection only), never FDIC-insured. | SIPC-WP; INV-SWEEP | "Money market mutual funds, often thought of as cash, are protected as securities by SIPC."; "has no FDIC insurance coverage" | V |

### Part 5: Worked examples (each step shown)

| ID | Claim | Source | Quote | Status |
|---|---|---|---|---|
| B106 | [SIE] Example 1. Customer at a failed SIPC member: $600,000 securities + $100,000 cash, one individual account, nothing recovered from customer property. Step 1: cash $100,000 is under the $250,000 cash limit, so all $100,000 counts. Step 2: total claim $600,000 + $100,000 = $700,000. Step 3: overall cap $500,000, so SIPC covers $500,000. Step 4: uncovered $700,000 minus $500,000 = $200,000. | from B36, B37 | arithmetic | D |
| B107 | [SIE] Example 2. Cash-only claim of $300,000 at a failed broker (no securities). Step 1: cash limit $250,000. Step 2: covered = lesser of $300,000 and $250,000 = $250,000. Step 3: uncovered $300,000 minus $250,000 = $50,000 (the $500,000 cap is not the binding limit, because the claim is cash). | from B36, B38 | arithmetic | D |
| B108 | [SIE] Example 3. Same customer, same firm: individual account $400,000 securities, joint account with spouse $400,000 securities, IRA $300,000 securities. Step 1: three separate capacities, each up to $500,000. Step 2: $400,000 ≤ $500,000; $400,000 ≤ $500,000; $300,000 ≤ $500,000. Step 3: covered $400,000 + $400,000 + $300,000 = $1,100,000, all of it. | from B39, B48, B51 | arithmetic | D |
| B109 | [SIE] Example 4. Two individual accounts in the same name at one failed firm: $300,000 and $350,000 in securities. Step 1: same capacity, so combine: $300,000 + $350,000 = $650,000. Step 2: cap $500,000. Step 3: covered $500,000; uncovered $150,000. | from B49, B50 | arithmetic | D |
| B110 | [SIE] Example 5. One single-ownership account of $300,000 at one FDIC-insured bank. Step 1: limit $250,000 per depositor, per bank, per category. Step 2: insured $250,000. Step 3: uninsured $300,000 minus $250,000 = $50,000. | from B78, B90 | arithmetic | D |
| B111 | [SIE] Example 6. At one bank: single account $250,000 in A's name, plus a joint account of $500,000 owned by A and B. Step 1: single category: A insured $250,000. Step 2: joint category: $250,000 per co-owner; each co-owner's share is $500,000 / 2 = $250,000, fully insured. Step 3: total insured $250,000 + $500,000 = $750,000. | from B89, B90 | arithmetic | D |
| B112 | [SIE] Example 7. $200,000 single account at Bank X and $200,000 single account at Bank Y (different insured banks). Step 1: limit applies per insured bank. Step 2: $200,000 ≤ $250,000 at each. Step 3: all $400,000 insured. | from B78 | arithmetic | D |
| B113 | [Depth] Example 8 (how the SIPC cash limit would have been adjusted). Step 1: $250,000 × 1.3907 (PCE ratio 2024 vs 2009) = $347,675 (FR26A states the increase as $97,684, a rounding difference in the ratio). Step 2: with the 2025 forecast, FR26A gives $357,698. Step 3: round down to the nearest $10,000 = $350,000. Step 4: the Board chose not to adjust, so the limit stays $250,000. | FR26A; SIPA-9 | "$250,000 multiplied by 1.3907"; "the resulting total adjusted amount for 2025 would be $357,698"; "the adjusted amount considering the forecasted value of the index for 2025 would be $350,000." | D |

## Contradictions and open items

1. "Line of credit with the Treasury": SIPC's own history page (B32) uses this phrase, but the statute (B31) describes SEC loans to SIPC funded by SEC notes sold to the Treasury, up to $2.5 billion. Teach the exam phrase ("line of credit with the U.S. Treasury") and, in depth only, that it runs through the SEC.
2. Stablecoins in the SIPA definition of "security": SIPC's page (SIPC-WP) quotes 78lll(14) as excluding "stablecoins, currency, any commodity ...". The Cornell LII text fetched the same day (SIPA-16) does not show the word "stablecoins", though its credits list an amendment by Pub. L. 119-27, § 17(e), July 18, 2025. Cornell's text may lag the amendment. Do not test stablecoins; teach "crypto that is not a registered security is not protected" (B57), which both agree with.
3. "Fraud by an issuer": no source uses that exact phrase. SIPC says it was "not chartered by Congress to combat fraud" and does not protect investors sold worthless stock (B55, B60), while FINRA says SIPC does apply when assets are missing through "theft, conversion or unauthorized trading" at the firm (B61). Teach: fraud that makes the securities worthless or misleads the investor is not covered; missing assets at the failed firm (custody) are.
4. FDIC-GL lists only the exclusions shown in B84. "Money market mutual funds" by name comes from INV-SWEEP (B87), not from the FDIC page. Both are primary.
5. Uncovered balances (Examples 1, 2, 4): the statute pays SIPC advances on top of each customer's ratable share of customer property (B40), so in a real case part of the "uncovered" amount may come back from customer property or the general estate. The examples assume no such recovery, as exam items do.
6. FDIC.gov blocked curl (HTTP 403); FDIC quotes are helper-extracted via WebFetch and were not checked against raw HTML. The FDIC "financial-products-not-insured" page and the FDIC FAQ could not be fetched; B84 uses the "Deposit Insurance at a Glance" page instead.
7. FDIC-AR10 adds that the $250,000 increase was retroactive to January 1, 2008 (helper paraphrase; USC1821 confirms coverage for receiverships from January 1, 2008 to October 3, 2008). Not for the exam.
8. The FDIC supervised-institution count ("over 2,700") and the SIPC member count ("over 3,200") are page snapshots on 2026-12-22. Do not test numbers.
9. Treasury/IRS, state regulators (NASAA) and the Federal Reserve beyond one line are out of scope for this ledger (ledger A or others).

## Summary

113 claims: 105 V (all primary sources: SIPC, U.S. Code via Cornell LII, Federal Register via govinfo, FINRA, FDIC, Investor.gov, Federal Reserve, OCC, FINRA outline), 8 D (worked examples B106 to B113), 0 V2, 0 UNVERIFIABLE, 0 REFUTED. Open items: 9 (none changes an exam answer; item 2 and item 3 affect wording only).
