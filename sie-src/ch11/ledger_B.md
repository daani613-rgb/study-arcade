# Research Ledger B: SIE Chapter 11, Orders and Strategies (outline 3.1.1)

Scope B: long and short, naked and covered, bearish and bullish; short selling and Regulation SHO; covered vs naked options; margin basics for short sales; PDT rule change; worked examples.
Built: 2026-12-12. All sources fetched with WebFetch on 2026-12-12 (some served from the fetch tool's stored copy, retrieval stamp noted where given). No claim rests on memory.
Quotes are exact excerpts as returned by the fetch tool (kept under 125 characters each; long rule paragraphs are quoted in pieces).
Note on access: direct downloads of law.cornell.edu, sec.gov, finra.org and investor.gov were blocked by the session proxy for curl; every source below was reached through WebFetch after a WebSearch hit.

Status key: V = primary-source quote; V2 = two independent secondary sources; D = derived arithmetic from V claims; UNVERIFIABLE; REFUTED.
Tags: [SIE] = needed for the exam; [Depth] = background or teaching depth.

## Source shorthand

| Code | Title | URL | Fetched |
|---|---|---|---|
| OUT | FINRA, SIE Content Outline (© 2024 FINRA) | https://WWW.FINRA.ORG/sites/default/files/SIE_Content_Outline.pdf | 2026-12-12 |
| IG-LS | Investor.gov, Stock Purchases and Sales: Long and Short | https://investor.gov/introduction-investing/basics/how-market-works/stock-purchases-sales-long-short | 2026-12-12 (stored 2026-12-11) |
| IG-BULL | Investor.gov glossary, Bull Market | https://www.investor.gov/introduction-investing/investing-basics/glossary/bull-market | 2026-12-12 |
| IG-BEAR | Investor.gov glossary, Bear Market | https://www.investor.gov/glossary/glossary_terms/bear-market | 2026-12-12 (stored 2026-12-11) |
| IG-SS | Investor.gov, Investor Bulletin: An Introduction to Short Sales (pub. 2015-10-29, upd. 2026-09-09) | https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-introduction-short-sales | 2026-12-12 |
| IG-SS2 | Investor.gov, same bulletin at alternate path (investor-bulletins-51) | https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51 | 2026-12-12 |
| SEC-KP | SEC, Key Points About Regulation SHO | https://sec.gov/investor/pubs/regsho.htm | 2026-12-12 (stored 2026-12-07) |
| FINRA-SI | FINRA Investor Insights, Short Interest: What It Is, What It Is Not (2023-01-25) | https://www.finra.org/investors/insights/short-interest | 2026-12-12 (stored 2026-12-11) |
| CFR200 | 17 CFR 242.200 (Reg SHO definitions, order marking), LII | https://www.law.cornell.edu/cfr/text/17/242.200 | 2026-12-12 (stored 2026-11-25) |
| CFR201 | 17 CFR 242.201 (Rule 201 circuit breaker), eCFR | https://www.ecfr.gov/current/title-17/chapter-II/part-242/subject-group-ECFR1607681c7b4f78d/section-242.201 | 2026-12-12 |
| CFR203 | 17 CFR 242.203 (borrowing and delivery, locate), LII | https://www.law.cornell.edu/cfr/text/17/242.203 | 2026-12-12 (stored 2026-12-11) |
| CFR204 | 17 CFR 242.204 (close-out requirement), LII | https://www.law.cornell.edu/cfr/text/17/242.204 | 2026-12-12 (stored 2026-12-06) |
| PR2010 | SEC Press Release 2010-26, SEC Approves Short Selling Restrictions (2010-02-24) | https://www.sec.gov/newsroom/press-releases/2010-26-sec-approves-short-selling-restrictions | 2026-12-12 (stored 2026-12-03) |
| FAQ201 | SEC Trading and Markets, FAQ Concerning Rule 201 of Regulation SHO (mod. 2013-07-29) | https://www.sec.gov/files/divisions/marketreg/rule201faq.htm | 2026-12-12 (stored 2026-12-08) |
| FAQSHO | SEC, Responses to FAQ Concerning Regulation SHO (mod. 2015-10-15) | https://www.sec.gov/files/divisions/marketreg/mrfaqregsho1204.htm | 2026-12-12 (stored 2026-12-02) |
| SEC-T1G | SEC, Shortening the Securities Transaction Settlement Cycle (small entity compliance guide) | https://www.sec.gov/investment/settlement-cycle-small-entity-compliance-guide-15c6-1-15c6-2-204-2 | 2026-12-12 (stored 2026-11-29) |
| PR2024 | SEC Press Release 2024-62 (2024-05-21), T+1 | https://www.sec.gov/news/press-release/2024-62 | 2026-12-12 (stored 2026-10-27) |
| REGT | 12 CFR 220.12 (Regulation T supplement: margin requirements), LII | https://www.law.cornell.edu/cfr/text/12/220.12 | 2026-12-12 (stored 2026-12-10) |
| F4210 | FINRA Rule 4210, Margin Requirements | https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210 | 2026-12-12 |
| IG-MRG | Investor.gov, Investor Bulletin: Understanding Margin Accounts | https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-understanding-margin-accounts | 2026-12-12 |
| RN26-10 | FINRA Regulatory Notice 26-10 (2026-04-20) | https://www.finra.org/rules-guidance/notices/26-10/ | 2026-12-12 |
| FINRA-IDM | FINRA Investor Insights, Understanding the New Intraday Margin Requirements (2026-04-20) | https://www.finra.org/investors/insights/intraday-margin-requirements | 2026-12-12 |
| FINRA-OPT | FINRA, Options (investor page) | https://www.finra.org/investors/investing/investment-products/options | 2026-12-12 |
| IG-OPT | Investor.gov, An Introduction to Options, Investor Bulletin (pub. 2015-03-18, upd. 2026-07-16) | https://investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-introduction-options | 2026-12-12 |
| OIC-CC | Options Industry Council (OCC), Covered Call (Buy-Write) | https://prd-web.optionseducation.org/strategies/all-strategies/covered-call-buy-write | 2026-12-12 |
| OIC-NC | OIC, Naked Call (Uncovered Call, Short Call) | https://www.optionseducation.org/strategies/all-strategies/naked-call-uncovered-call-short-call | 2026-12-12 |
| OIC-NP | OIC, Naked Put (Uncovered Put, Short Put) | https://prd-web.optionseducation.org/strategies/all-strategies/naked-put-uncovered-put-short-put | 2026-12-12 |
| OIC-CSP | OIC, Cash-Secured Put | https://www.optionseducation.org/strategies/all-strategies/cash-secured-put | 2026-12-12 (stored 2026-10-26) |
| OCC-CC | OCC Insights, Get the Facts About Covered Calls (OIC team, 2018-08-15) | https://www.theocc.com/newsroom/insights/2018/08-15-get-the-facts-about-covered-calls | 2026-12-12 |
| OCC-SC | OCC key information document, Options on Futures (Short Call) | https://prd-web.theocc.com/getmedia/76198a13-ba16-497c-b63f-5871874972af/fo-short-call.pdf | 2026-12-12 |
| OCC-SP | OCC key information document, Standardized Equity Option (Short Put) | https://prd-web.theocc.com/getmedia/c13c2795-3532-40f5-ab1b-01dd484befd9/eo-short-put.pdf | 2026-12-12 |

## Claims

| ID | Claim | Source URL | Quote | Status |
|---|---|---|---|---|
| B1 | [SIE] Outline 3.1.1 is titled "Orders and Strategies", under 3.1 Trading, Settlement and Corporate Actions. | OUT | "3.1.1 Orders and Strategies" | V |
| B2 | [SIE] 3.1.1 lists the bullets "Long and short, naked and covered" and "Bearish and bullish". | OUT | "Long and short, naked and covered"; "Bearish and bullish" | V |
| B3 | [Depth] Section 3 of the SIE carries 31% of items (23 of 75 scored questions). | OUT | Fetch summary: "31% of exam items, or 23 of the 75 scored questions" (figure as reported from the PDF) | V |
| B4 | [SIE] A long position means you own the security. | IG-LS | "Having a “long” position in a security means that you own the security." | V |
| B5 | [SIE] Investors hold long positions expecting the stock to rise. | IG-LS | "Investors maintain “long” security positions in the expectation that the stock will rise in value in the future." | V |
| B6 | [SIE] A short position is generally the sale of a stock you do not own. | IG-LS | "A \"short\" position is generally the sale of a stock you do not own." | V |
| B7 | [SIE] Short sellers expect the price to fall. | IG-LS; SEC-KP | "Investors who sell short believe the price of the stock will decrease in value." / "Short sellers believe the price of the stock will fall." | V |
| B8 | [SIE] Bull market: prices rising, sentiment optimistic. | IG-BULL | "A time when stock prices are rising and market sentiment is optimistic." | V |
| B9 | [Depth] Bull market rule of thumb: broad index up 20% or more over at least two months. | IG-BULL | "Generally, a bull market occurs when there is a rise of 20% or more in a broad market index" ... "over at least a two-month period." | V |
| B10 | [SIE] Bear market: prices declining, sentiment pessimistic. | IG-BEAR | "A time when stock prices are declining and market sentiment is pessimistic." | V |
| B11 | [Depth] Bear market rule of thumb: broad index falls 20% or more over at least two months. | IG-BEAR | "Generally, a bear market occurs when a broad market index falls by 20% or more over at least a two-month period." | V |
| B12 | [SIE] Mapping: long stock = bullish view; short stock = bearish view (expects decline). Follows from B5/B7 with B8/B10 definitions. | IG-LS; IG-BULL; IG-BEAR | See B5, B7, B8, B10 | D |
| B13 | [SIE] Short sale defined: sale of stock you do not own, or that you will borrow for delivery. | SEC-KP; IG-SS | "A short sale is generally the sale of a stock you do not own (or that you will borrow for delivery)." | V |
| B14 | [Depth] Reg SHO legal definition of short sale. | CFR200 | "any sale of a security which the seller does not own" (opening of 242.200(a)) | V |
| B15 | [SIE] The brokerage firm typically lends the stock to the short seller. | IG-SS | "Typically, when you sell short, your brokerage firm loans you the stock." | V |
| B16 | [Depth] Borrowed stock can come from other customers' margin accounts. | IG-SS2 | "the margin account of other brokerage firm clients" | V |
| B17 | [SIE] To close (cover), the short seller buys shares back to replace the borrowed shares. | IG-SS2; FINRA-SI | "the investor buys shares back on the open market to replace the borrowed shares" / "To close the position, the investor can purchase the stock in the market." | V |
| B18 | [SIE] If the price drops, the short seller buys lower and profits. | IG-SS | "If the price of the stock drops, short sellers buy the stock at the lower price and make a profit." | V |
| B19 | [SIE] If the price rises and the short seller buys back higher, they lose. | IG-LS; FINRA-SI | "If the price of the stock rises and you buy it back later at the higher price, you will incur a loss." | V |
| B20 | [SIE] Short selling exposes the investor to potentially unlimited losses. | IG-SS2 | "shorting a stock leaves an investor open to the possibility of unlimited losses" | V |
| B21 | [SIE] Short selling is done in a margin account. | FINRA-SI | "This is done in a margin account." | V |
| B22 | [SIE] Short sellers are subject to margin rules and pay interest on the loan. | IG-SS | "you are subject to the margin rules." / "your brokerage firm will charge you interest on the loan." | V |
| B23 | [Depth] Short seller must pay any dividend on the borrowed stock to the lender. | IG-SS | "If the stock you borrow pays a dividend, you must pay the dividend to the person or firm making the loan." | V |
| B24 | [Depth] Every sell order in an equity security must be marked "long," "short," or "short exempt." | CFR200 | Fetch summary of 242.200(g): mark with one of three marks: "long," "short," or "short exempt." (paragraph quoted only in part) | V |
| B25 | [SIE] Regulation SHO locate rule (Rule 203(b)(1)): a broker-dealer may not accept or effect a short sale in an equity security unless conditions are met. | CFR203 | "A broker or dealer may not accept a short sale order in an equity security from another person," | V |
| B26 | [SIE] Locate condition (i): borrowed, or bona fide arrangement to borrow. | CFR203 | "Borrowed the security, or entered into a bona-fide arrangement to borrow the security." | V |
| B27 | [SIE] Locate condition (ii): reasonable grounds to believe it can be borrowed for delivery when due. | CFR203 | "Reasonable grounds to believe that the security can be borrowed so that it can be delivered on the date delivery is due" | V |
| B28 | [Depth] Locate condition (iii): documented compliance. | CFR203 | "Documented compliance with this paragraph (b)(1)." | V |
| B29 | [Depth] Locate exception for bona fide market making. | CFR203 | "Short sales effected by a market maker in connection with bona-fide market making activities in the security" | V |
| B30 | [SIE] Rule 204 close-out: a fail to deliver must be closed out by the start of regular trading hours on the settlement day after settlement date. | CFR204 | "by no later than the beginning of regular trading hours on the settlement day following the settlement date." | V |
| B31 | [Depth] Closing out means buying or borrowing securities of like kind and quantity. | SEC-KP | "Closing out requires the broker or dealer to purchase or borrow securities of like kind and quantity." | V |
| B32 | [Depth] US settlement moved from T+2 to T+1, compliance date May 28, 2024. | PR2024; SEC-T1G | "The compliance date is May 28, 2024." | V |
| B33 | [Depth] Under T+1, a short-sale fail must be closed out by the start of trading on T+2 (settlement T+1, plus the next settlement day). | CFR204; PR2024 | Derived from B30 and B32 | D |
| B34 | [Depth] Penalty if not closed out: further short sales require pre-borrow. | FAQSHO | "first borrowing the security, or entering into a bona-fide arrangement to borrow the security." | V |
| B35 | [SIE] Rule 201 ("alternative uptick rule") adopted by SEC on Feb. 24, 2010. | PR2010 | "Washington, D.C., Feb. 24, 2010"; "alternative uptick rule (Rule 201)" | V |
| B36 | [SIE] Rule 201 trigger: price decline of 10% or more from the prior day's close as determined by the listing market. | CFR201; PR2010 | "decreases by 10% or more from the covered security's closing price as determined by the listing market" | V |
| B37 | [SIE] Once triggered, it applies for the remainder of that day and the following day. | CFR201; PR2010 | "Impose the requirements of paragraph (b)(1)(i) of this section for the remainder of the day and the following day" | V |
| B38 | [Depth] "Following day" means the next trading day. | FAQ201 | "The 'following day' refers to the next trading day." | V |
| B39 | [SIE] While triggered, short sales at or below the national best bid are blocked; short selling is permitted above the current national best bid. | CFR201; PR2010 | "at a price that is less than or equal to the current national best bid." / "short selling would be permitted if the price of the security is above the current national best bid." | V |
| B40 | [Depth] Rule 201 covers NMS stocks ("covered security"). | CFR201 | "The term covered security shall mean any NMS stock as defined in § 242.600(b)(65)." | V |
| B41 | [Depth] Rule 201 generally applies to all exchange-listed equity securities. | PR2010 | "The rule generally applies to all equity securities that are listed on a national securities exchange" | V |
| B42 | [Depth] Orders may be marked "short exempt" under listed exceptions. | CFR201 | "marked “short exempt” without regard to whether the order is at a price" | V |
| B43 | [Depth] The circuit breaker can be re-triggered with no limit on frequency. | FAQ201 | "does not place any limit on the frequency or number of times the circuit breaker can be re-triggered." | V |
| B44 | [SIE] Rule 201 example: prior close $20.00; restriction triggers at $18.00 or lower (10% decline). | CFR201 | Derived from B36: 20.00 x 0.90 = 18.00 | D |
| B45 | [SIE] Naked short sale: seller does not borrow or arrange to borrow in time to deliver. | SEC-KP | "In a \"naked\" short sale, the seller does not borrow or arrange to borrow the securities in time to make delivery." | V |
| B46 | [SIE] Naked short selling is not necessarily illegal. | SEC-KP | "“Naked” short selling is not necessarily a violation of the federal securities laws or the Commission's rules." | V |
| B47 | [SIE] Abusive short selling is illegal; manipulative short sales are prohibited. | SEC-KP | "abusive short sale practices are illegal." / "Thus, short sales effected to manipulate the price of a stock are prohibited." | V |
| B48 | [SIE] Call = right to buy; put = right to sell, at the strike price. | IG-OPT; FINRA-OPT | "A call option is a contract that gives the buyer the right to buy shares of an underlying stock at the strike price" / "A put option is a contract that gives the buyer the right to sell shares of an underlying stock at the strike price" | V |
| B49 | [SIE] The seller of an option is the writer; the buyer is the holder. | FINRA-OPT | "An option holder is the purchaser of an options contract." / "The investor who sells an options contract is called the writer." | V |
| B50 | [SIE] Call writer must sell, and put writer must buy, the shares if exercised. | IG-OPT | "the seller of the call option is obligated to sell those shares to the buyer of the call option" / "the seller of the put option is obligated to buy those shares from the buyer of the put option" | V |
| B51 | [SIE] Premium is paid up front to the seller and is non-refundable; option buyer risks the whole premium. | IG-OPT | "The premium is paid up front to the seller of the option contract and is non-refundable." / "Option holders risk the entire amount of the premium paid to purchase the option." | V |
| B52 | [SIE] One option contract generally represents 100 shares. | IG-OPT | "An option contract generally represents 100 shares of the underlying stock." | V |
| B53 | [SIE] Covered call: sell a call while owning the underlying stock. | FINRA-OPT; OIC-CC | "A covered call is a situation in which an investor sells a call option while owning the underlying stock" / "This strategy consists of writing a call that is covered by an equivalent long stock position." | V |
| B54 | [Depth] Covered put (FINRA definition): sell a put while short the underlying stock. | FINRA-OPT | "A covered put is a situation in which an investor sells a put option while short the underlying stock." | V |
| B55 | [SIE] Covered call caps upside; stock above strike is likely called away. | OCC-CC; OIC-CC | "it simultaneously places a ceiling on potential gains" / "If the stock price rallies above the call's strike price, the stock is increasingly likely to be called away." | V |
| B56 | [SIE] Covered call outlook: steady or slightly rising stock. | OIC-CC | "The covered call writer is looking for a steady or slightly rising stock price for at least the term of the option." | V |
| B57 | [SIE] Covered call max gain = strike - stock purchase price + premium; max loss = purchase price - premium; breakeven = stock price - premium. | OIC-CC | "Strike price - stock purchase price + premium received" / "Stock purchase price - premium received (substantial)" / "Break even = starting stock price – premium received" | V |
| B58 | [Depth] Covered calls do not protect against a steep sell-off. | OCC-CC | "Covered calls are not meant as protection against a steep market sell-off." | V |
| B59 | [SIE] Naked (uncovered) call: sell a call without owning the stock. | FINRA-OPT; OIC-NC | "an investor sells a call option without owning the underlying stock" | V |
| B60 | [SIE] Naked call max loss is theoretically unlimited. | FINRA-OPT; OIC-NC | "The maximum loss for the writer of an uncovered call, also known as a naked call, is theoretically unlimited." / "The maximum loss is unlimited." | V |
| B61 | [SIE] Naked call writer, if assigned, must buy stock at the market (however high) and sell at the strike. | OIC-NC | "the investor would have to buy stock in the market at that undefinably high price and sell it at the strike price." | V |
| B62 | [SIE] Naked call: max gain is the premium; breakeven = strike + premium; outlook steady to falling (bearish). | OIC-NC | "the investor pockets the premium received for selling the call option." / "Breakeven = strike + premium" / "flat to bearish short-term forecast for the stock" | V |
| B63 | [Depth] Uncovered writers must post margin. | OIC-NC; OCC-SP | "It requires posting a significant cash margin to initiate the transaction." / "Writers of such uncovered calls and puts are obligated to post margin" | V |
| B64 | [SIE] Naked put: outlook steady or rising (bullish); max gain = premium; max loss = strike - premium; breakeven = strike - premium. | OIC-NP | "The investor is expecting a steady or rising stock price during life of option" / "Strike price - premium received (substantial)" / "Breakeven = strike – premium" | V |
| B65 | [Depth] Put writer's loss runs to the stock going to zero (exercise price down to zero). | OCC-SP | "A put option writer bears the risk of a loss equal to the difference between the put exercise price and zero" | V |
| B66 | [SIE] Cash-secured put: write a put and set aside enough cash to buy the stock if assigned. | OIC-CSP | "writing an at-the-money or out-of-the-money put option and simultaneously setting aside enough cash to buy the stock" | V |
| B67 | [Depth] Cash-secured put writer wants to acquire the stock via assignment (unlike a naked put writer). Same max loss formula as naked put. | OIC-CSP | "a cash-secured put writer actually wants to acquire the underlying stock via assignment" / "Strike price - premium received (substantial)" | V |
| B68 | [Depth] Options trading requires firm approval for a specific options level. | FINRA-OPT | "Before you can trade options, your brokerage firm must approve your account for a specific level of options trading" | V |
| B69 | [SIE] Reg T initial margin for a margin equity security: 50% of current market value. | REGT; IG-MRG | "50 percent of the current market value of the security" | V |
| B70 | [SIE] Reg T short sale margin: 150% of current market value. | REGT | "150 percent of the current market value of the security." | V |
| B71 | [SIE] FINRA 4210 minimum equity of $2,000 to open margin activity. | F4210; IG-MRG | "equity of at least $2,000" / "a minimum of $2,000 or 100 percent of the purchase price of the margin securities, whichever is less." | V |
| B72 | [SIE] FINRA 4210 maintenance: 25% of market value for long margin securities. | F4210; IG-MRG | "25 percent of the current market value of all margin securities" | V |
| B73 | [SIE] FINRA 4210 maintenance on short stock at $5 or above: greater of $5.00/share or 30%. | F4210 | "$5.00 per share or 30 percent of the current market value, whichever amount is greater." | V |
| B74 | [Depth] Short stock under $5: greater of $2.50/share or 100%. | F4210 | "$2.50 per share or 100 percent of the current market value, whichever amount is greater." | V |
| B75 | [Depth] Firms may set higher ("house") requirements; many use 30 to 40%. | IG-MRG; FINRA-IDM | Fetch summary of IG-MRG: many firms set higher requirements, typically 30 to 40 percent; FINRA-IDM: "Your firm has the authority to impose higher requirements if they choose." | V |
| B76 | [SIE] Margin call when equity drops below maintenance; firm may sell without consulting you. | IG-MRG | "If your account falls below the firm's maintenance requirement, your firm generally will make a margin call." / "Your broker may be able to sell your securities at any time without consulting you first." | V |
| B77 | [SIE] PDT change: FINRA Regulatory Notice 26-10 replaces the day trading margin rules (including the $25,000 PDT minimum) with intraday margin standards, effective June 4, 2026; firms may phase in until Oct. 20, 2027. | RN26-10; FINRA-IDM | "The effective date of the amendments is June 4, 2026, 45 days from publication of this Notice." / "The new intraday margin rule replaces the outdated requirements in their entirety." / "There's no $25,000 minimum equity requirement for day trading." | V |
| B78 | [SIE] Short 100 @ $50 (proceeds $5,000), cover @ $40 (cost $4,000): gain $1,000 before interest, fees, dividends. | IG-SS; B18 | 100 x (50 - 40) = 1,000 | D |
| B79 | [SIE] Same short, cover @ $65 (cost $6,500): loss $1,500. | IG-LS; B19 | 100 x (50 - 65) = -1,500 | D |
| B80 | [SIE] Contrast: long 100 @ $50 can lose at most $5,000 (price cannot go below zero); the short has no ceiling (B20). | IG-LS; IG-SS2 | 100 x 50 = 5,000 | D |
| B81 | [SIE] Reg T on that short: 150% x $5,000 = $7,500 required in the account. | REGT | 1.5 x 5,000 = 7,500 | D |
| B82 | [Depth] FINRA maintenance on that short at $50: greater of $500 ($5 x 100) or $1,500 (30% x $5,000) = $1,500; at $65: greater of $500 or $1,950 = $1,950. | F4210 | 0.30 x 5,000 = 1,500; 0.30 x 6,500 = 1,950 | D |
| B83 | [Depth] Short 100 @ $4: greater of $250 ($2.50 x 100) or $400 (100% x $400) = $400. | F4210 | 2.50 x 100 = 250; 1.00 x 400 = 400 | D |
| B84 | [SIE] Covered call example: own 100 @ $48, write 1 call, strike $50, premium $3; stock rises to $90: shares called at $50; gain (50 - 48 + 3) x 100 = $500 (= max gain); breakeven $45. | OIC-CC; IG-OPT | (50 - 48 + 3) x 100 = 500; 48 - 3 = 45 | D |
| B85 | [SIE] Same rise without the call: stock gain (90 - 48) x 100 = $4,200; the covered call gave up $3,700 of upside. | OIC-CC | 4,200 - 500 = 3,700 | D |
| B86 | [SIE] Naked call, strike $50, premium $3, stock to $90: loss (90 - 50 - 3) x 100 = $3,700; breakeven $53. | OIC-NC | (90 - 53) x 100 = 3,700 | D |
| B87 | [SIE] Same naked call with stock at $150: loss $9,700; loss keeps growing with the price (no cap). | OIC-NC | (150 - 53) x 100 = 9,700 | D |
| B88 | [Depth] Cash-secured put, strike $45, premium $2: cash set aside $4,500; max loss (45 - 2) x 100 = $4,300; breakeven $43. | OIC-CSP | 45 x 100 = 4,500; (45 - 2) x 100 = 4,300 | D |

## Contradictions

1. Rule 204 deadline labels (B30, B33 vs FAQSHO). The SEC Reg SHO FAQ (last modified 2015) calls the short-sale close-out "T+4" and the long-sale / market-maker close-out "T+6": "the settlement day following the settlement date, referred to as T+4." Those labels were written under T+3 settlement. The rule text (CFR204) ties the deadline to the settlement date, and settlement is now T+1 (May 28, 2024; PR2024), so the short-sale close-out is now start of trading on T+2 (B33, derived). The SEC compliance guide (SEC-T1G) confirms T+1 shortened the Rule 204 time frames but gives no day counts. Older prep material quoting T+4 / T+6 is outdated. Recommendation: teach the rule in words ("the day after settlement"), not as a T+ number.
2. Rule 201 wording "only above the national best bid" (brief) vs PR2010 "permitted if ... above the current national best bid". The rule text prevents short sales "at a price that is less than or equal to the current national best bid", so "only above" is correct for regular short sales, but not absolute: orders marked "short exempt" under the rule's exceptions (B42) may execute regardless. Not a real contradiction; phrase carefully.
3. PDT effective date (B77). Effective June 4, 2026, yet RN26-10 lets firms phase in until October 20, 2027 ("Phase-in Period: Ends October 20, 2027"). So a customer's firm may still apply the old PDT framework during the transition. "Replaced effective June 4, 2026" is true at the rule level only.
4. Margin account for short sales (B21). FINRA-SI says flatly "This is done in a margin account"; the SEC/Investor.gov bulletin (IG-SS) says only "you are subject to the margin rules" and does not use the phrase "margin account" as a requirement. Consistent in substance; FINRA is the cited source.
5. Put writer maximum loss: OCC-SP states the loss as "the difference between the put exercise price and zero" (before premium); OIC-NP / OIC-CSP state "Strike price - premium received". Consistent once the premium received is netted; teach the OIC formula.
6. Investor.gov long/short page (IG-LS) does not mention unlimited loss; the short sales bulletin (IG-SS2) does. Not a conflict, just coverage. Use IG-SS2 for B20.

## Unverifiable

1. How the Reg T 150% splits in practice (100% = the short sale proceeds kept in the account + 50% customer deposit, i.e. $2,500 extra on a $5,000 short). Widely taught, but no primary quote was obtained; REGT only states "150 percent of the current market value". B81 states only the $7,500 total. Mark the $2,500 deposit framing UNVERIFIABLE until a Reg T text or Federal Reserve/FINRA quote is found.
2. Whether the current SIE item bank still tests the $25,000 PDT rule after RN26-10. No FINRA statement on SIE item updates found. UNVERIFIABLE.
3. The OCC "Characteristics and Risks of Standardized Options" (ODD) itself: search returned only broker-hosted copies (Robinhood, Ally, etc.), not an OCC URL, so it was not used. Covered/naked call and put facts rest instead on FINRA-OPT, IG-OPT, OIC and OCC key information documents. ODD wording: UNVERIFIABLE in this ledger.
4. OCC-SC is an options-on-futures short call document, not equity options; used only to corroborate "potentially unlimited loss" and "breakeven = exercise price plus premium". The equity short call KID found (prd-web-deploy.theocc.com ... eo-short-call.pdf) was served in Romanian, so no English quote was taken.
5. Whether a cash-secured put can be held in a cash (non-margin) account: not stated by OIC-CSP. UNVERIFIABLE.
6. Investor.gov glossary "short selling" page returned a heading with no definition text. Not used.
7. Exact Rule 204(a) first sentence: the tool quoted only the deadline clause (B30); the "purchase or borrow" mechanics rest on SEC-KP (B31).
8. Outline version date: OUT shows only "© 2024 FINRA" with no revision date. B3's weight figure is as reported by the fetch of that PDF.

No claims REFUTED.
