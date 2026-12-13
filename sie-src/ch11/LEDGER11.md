# LEDGER 11: Orders and Strategies (SIE 3.1.1). Merged ledgers A, B, C (2026-12-12)

## Decisions
- D12 Reg T short sale 150% is taught as "100% sale proceeds plus a 50% deposit". 12 CFR 220.12(c) gives only the 150% figure; the split is standard industry teaching without a primary quote (honesty debt, marked).
- D1 Outline 3.1.1 (A2, A3, B2, C): types of orders (market, stop, limit, GTC, discretionary vs non-discretionary, solicited vs unsolicited); buy and sell, bid-ask; trade capacity (principal, agency); long and short, naked and covered; bearish and bullish. Each has a lesson.
- D2 "Customer buys at the ask, sells at the bid" (C5) is V2; it matches A9 and C10 (market orders execute at or near the bid or ask), so it is taught.
- D3 One capacity per trade (C33) is V2: taught as "generally", not as a rule number.
- D4 FINRA 5% Policy is a guide, not a rule; a markup of 5% or less can still be unfair (C46, C47). Never "5% is the maximum".
- D5 Pattern day trader: replaced by intraday margin standards (Notice 26-10, effective June 4, 2026, B77). Not in the outline; not taught or tested.
- D6 Rule 204 close-out timing: not tested as a number (T+1 changed the day count, B33).
- D7 Naked short selling is not illegal in itself; abusive or manipulative naked shorting is (B46, B47).
- D8 Solicited vs unsolicited: suitability and Reg BI attach to recommendations (A77 to A79). Ticket marking is firm procedure (A83 refuted as an SEC rule); "must place and mark unsolicited" (A82, unverifiable) is not taught.
- D9 GTC: until filled or canceled; firms may set time limits (A53 to A56).
- D10 Rule 201: 10% drop from the prior day's close; applies the rest of that day and the next; short sales then only above the national best bid, except "short exempt" orders (B35 to B43).
- D11 Test-wiseness rules from chapters 5 to 10, plus: no story numbers reused in the exam; same-shape distractors (hedged or "but" statements) next to hedged keys; no option names that the stem gives away.

# Research Ledger A: SIE 3.1.1 Orders and Strategies (order types and order handling)

Chapter: SIE Chapter 11, outline 3.1.1 "Orders and Strategies"
Scope A: order types, time-in-force qualifiers, stop risks, discretionary vs non-discretionary, solicited vs unsolicited.
Built: 2026-12-12. All quotes were taken from WebFetch output on the dates below. Memory was not used as a source.
Tags: [SIE] = needed to answer outline-level exam items; [Depth] = background, nuance, or teaching example.
Status key: V = primary-source quote; V2 = two independent secondary sources; D = derived arithmetic from V claims; UNVERIFIABLE; REFUTED.
Note on quotes: WebFetch returns quotes extracted by a helper model, capped near 125 characters. Where a quote ends with "..." the source sentence continues. Quotes were not re-checked against a raw HTML dump.

## Source shorthand

| Code | Title | URL | Fetched |
|---|---|---|---|
| OUT | FINRA SIE Content Outline (c) 2024 FINRA | https://WWW.FINRA.ORG/sites/default/files/SIE_Content_Outline.pdf | 2026-12-12 |
| SEC-OT | SEC/Investor.gov Investor Bulletin: Understanding Order Types (pub. 2017-07-12, upd. 2026-08-18) | https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-understanding-order-types | 2026-12-12 |
| SEC-TB | Investor.gov Trading Basics: Understanding the Different Ways to Buy and Sell Stock (pub. 2017-07-12, upd. 2026-08-18) | https://www.investor.gov/news-alerts/trading-basics-understanding-different-ways-buy-sell-stock | 2026-12-12 |
| SEC-STOP | SEC/Investor.gov Investor Bulletin: Stop, Stop-Limit, and Trailing Stop Orders (pub. 2017-07-13, upd. 2026-08-18) | https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-stop-stop-limit-trailing-stop | 2026-12-12 |
| SEC-TYPES | Investor.gov "Types of Orders" | https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders | 2026-12-12 |
| SEC-FA | SEC Fast Answers: Stop Orders | https://www.sec.gov/answers/stopord.htm | 2026-12-12 |
| GL-AON | Investor.gov glossary: All-Or-None Order | https://www.investor.gov/introduction-investing/investing-basics/glossary/all-or-none-order | 2026-12-12 |
| GL-FOK | Investor.gov glossary: Fill-Or-Kill Order | https://www.investor.gov/introduction-investing/investing-basics/glossary/fill-or-kill-order | 2026-12-12 |
| GL-IOC | Investor.gov glossary: Immediate-Or-Cancel Order | https://www.investor.gov/introduction-investing/investing-basics/glossary/immediate-or-cancel-order | 2026-12-12 |
| GL-DISC | Investor.gov glossary: Discretionary Account (page body empty) | https://www.investor.gov/introduction-investing/investing-basics/glossary/discretionary-account | 2026-12-12 |
| SEC-BA | SEC Investor Bulletin: How to Open a Brokerage Account (2021-06-10) | https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-43 | 2026-12-12 |
| FINRA-OT | FINRA Investor Insights: Order Types (Understanding Order Types Can Save Time and Money), no date shown | https://www.finra.org/investors/alerts/understanding-order-types-can-save-time-and-money | 2026-12-12 |
| FINRA-OT2 | FINRA Order Types (Stocks), no date shown | https://www.finra.org/investors/investing/investment-products/stocks/order-types | 2026-12-12 |
| FINRA-TP | FINRA Trading Terms: Time Parameters and Qualifiers on Stock Orders (pub. 2024-06-04, upd. 2024-07-17) | https://www.finra.org/investors/insights/time-parameters-qualifiers-stock-orders | 2026-12-12 |
| FINRA-STOP | FINRA Stop Orders: Factors to Consider During Volatile Markets (2025-03-26) | https://www.finra.org/investors/insights/stop-orders-factors-consider-during-volatile-markets | 2026-12-12 |
| RN16-19 | FINRA Regulatory Notice 16-19, "FINRA Issues Guidance Regarding the Use of Stop Orders During Volatile Market Conditions" (2016-05-26) | https://www.finra.org/rules-guidance/notices/16-19 | 2026-12-12 |
| R3260 | FINRA Rule 3260 Discretionary Accounts | https://www.finra.org/rules-guidance/rulebooks/finra-rules/3260 | 2026-12-12 |
| FINRA-DT | FINRA Discretionary Trading: What it Means and How to Protect Yourself, no date shown | https://www.finra.org/investors/discretionary-trading-what-it-means-and-how-protect-yourself | 2026-12-12 |
| R2111 | FINRA Rule 2111 Suitability | https://finra.org/rules-guidance/rulebooks/finra-rules/2111 | 2026-12-12 |
| R2111FAQ | FINRA Rule 2111 (Suitability) FAQ | https://www.finra.org/rules-guidance/key-topics/suitability/faq | 2026-12-12 |
| REGBI | 17 CFR 240.15l-1 Regulation Best Interest (Cornell LII) | https://www.law.cornell.edu/cfr/text/17/240.15l-1 | 2026-12-12 |
| 17A3 | 17 CFR 240.17a-3 Records to be made by broker-dealers (Cornell LII) | https://www.law.cornell.edu/cfr/text/17/240.17a-3 | 2026-12-12 |
| BLANK | FINRA Hearing Panel decision, D. Allen Blankenship, No. 2019064333401 (2025-10-31) | https://www.finra.org/sites/default/files/2026-03/2019064333401_Blankenship_2842335_20251031.pdf | 2026-12-12 |
| SCHWAB | Schwab, 3 Order Types: Market, Limit and Stop Orders (secondary) | https://www.schwab.com/learn/story/3-order-types-market-limit-and-stop-orders | 2026-12-12 |
| SAXO | Saxo, Stop-loss orders: insurance with a gap in the cover (secondary, c. 2026-11-27) | https://www.home.saxo/en-gb/content/articles/equities/stop-loss-orders-insurance-with-a-gap-in-the-cover-27112026 | 2026-12-12 |
| IBKR | Interactive Brokers, Information Regarding the Use of Stop Orders (secondary) | https://www.interactivebrokers.com/support/faq/content/1000188511 | 2026-12-12 |
| FID | Fidelity, General order types FAQ (secondary) | https://www.fidelity.com/trading/faqs-order-types | 2026-12-12 |
| CERT | CertFuel SIE, Solicited vs. Unsolicited Orders (secondary, prep provider) | https://app.certfuel.com/sie/learn/trading-accounts-prohibited/orders-and-strategies/solicited-vs-unsolicited | 2026-12-12 |
| INVLAW | Investor law firm page, Solicited vs Unsolicited Trades (secondary) | https://www.investorlawyers.com/solicited-vs-unsolicited-trades.html | 2026-12-12 |
| ACH | Achievable SIE, Customer orders: customer order rules (secondary, prep provider) | https://app.achievable.me/study/finra-sie/learn/the-secondary-market-customer-orders-customer-order-rules | 2026-12-12 |
| BB | BrokeAndBroker blog on In re Joseph L. Bess AWC (secondary, 2016-08-19) | https://www.brokeandbroker.com/3223/finra-unsolicited-order/ | 2026-12-12 |

## Ledger

| ID | Claim | Source URL | Quote | Status |
|---|---|---|---|---|
| A1 | [SIE] Outline 3.1.1 sits in Section 3 "Understanding Trading, Customer Accounts and Prohibited Activities", under 3.1 "Trading, Settlement and Corporate Actions". | OUT | "Section 3: Understanding Trading, Customer Accounts and Prohibited Activities"; "3.1 Trading, Settlement and Corporate Actions" | V |
| A2 | [SIE] 3.1.1 lists order types including market, stop, limit, GTC, discretionary vs non-discretionary, solicited vs unsolicited. | OUT | "Types of orders (e.g., market, stop, limit, good-til-canceled (GTC), discretionary vs. non-discretionary," "solicited vs. unsolicited)" | V |
| A3 | [SIE] 3.1.1 also lists buy/sell and bid-ask; trade capacity; long/short, naked/covered; bearish/bullish (covered in other ledgers). | OUT | "Buy and sell, bid-ask"; "Trade capacity (e.g., principal, agency)"; "Long and short, naked and covered"; "Bearish and bullish" | V |
| A4 | [Depth] The outline PDF shows only "(c) 2024 FINRA"; no effective date is printed. | OUT | "(c) 2024 FINRA" | V |
| A5 | [SIE] Market order: an order to buy or sell at the best available price. | SEC-OT | "A market order is an order to buy or sell a stock at the best available price." | V |
| A6 | [SIE] Market order is meant to execute immediately. | SEC-TYPES | "an order to buy or sell a security immediately" | V |
| A7 | [SIE] Market order guarantees execution but not price. | SEC-TYPES | "guarantees that the order will be executed, but does not guarantee the execution price" | V |
| A8 | [SIE] Market order price is not guaranteed (SEC bulletin wording). | SEC-OT | "the price at which a market order will be executed is not guaranteed." | V |
| A9 | [SIE] A market buy generally executes near the ask; a market sell near the bid. | SEC-TYPES | "generally will execute at or near the current bid (for a sell order) or ask (for a buy order) price" | V |
| A10 | [Depth] The last-traded price is not necessarily the market order's fill price. | SEC-TYPES | "the last-traded price is not necessarily the price at which a market order will be executed" | V |
| A11 | [Depth] FINRA ties market order execution to normal trading hours (9:30 a.m. to 4 p.m. ET). | FINRA-OT | "A market order generally will execute at or near the current bid or ask prices in the marketplace during normal trading hours" (page gives "9:30 a.m. to 4 p.m. Eastern Time") | V |
| A12 | [SIE] Limit order: buy or sell at a specific price or better. | SEC-OT | "A limit order is an order to buy or sell a stock at a specific price or better." | V |
| A13 | [SIE] Buy limit executes only at the limit price or lower. | SEC-TYPES | "A buy limit order can only be executed at the limit price or lower" | V |
| A14 | [SIE] Sell limit executes only at the limit price or higher. | SEC-TYPES | "a sell limit order can only be executed at the limit price or higher" | V |
| A15 | [SIE] FINRA states the same rule: buy limit at or below, sell limit at or above. | FINRA-OT2 | "A buy limit order can be executed only at or below the limit price"; "a sell limit order can be executed only at or above the limit price" | V |
| A16 | [SIE] A limit order is not guaranteed to execute. | SEC-OT | "A limit order is not guaranteed to execute." | V |
| A17 | [SIE] If the market never reaches the limit price while the order is active, it is not executed. | FINRA-OT | "if the market price fails to match or better your limit price while your order remains active, it will not be executed." | V |
| A18 | [Depth] SEC limit example: buy ABC for no more than $10 executes only at $10 or lower. | SEC-TYPES | "An investor wants to purchase shares of ABC stock for no more than $10."; "this order will only execute if the price of ABC stock is $10 or lower." | V |
| A19 | [SIE] Stop order (also called stop-loss): buy or sell once the price reaches the stop price. | SEC-STOP | "an order to buy or sell a stock once the price of the stock reaches a specified price, known as the stop price." | V |
| A20 | [SIE] When the stop price is reached, a stop order becomes a market order. | SEC-STOP | "When the stop price is reached, a stop order becomes a market order." | V |
| A21 | [SIE] FINRA RN 16-19 states the same conversion to a market order. | RN16-19 | "A "stop order" becomes a "market order" when the "stop price" is reached" | V |
| A22 | [SIE] Buy stop is entered above the current market price. | SEC-STOP | "A buy stop order is entered at a stop price above the current market price." | V |
| A23 | [SIE] Sell stop is entered below the current market price. | SEC-STOP | "A sell stop order is entered at a stop price below the current market price." | V |
| A24 | [SIE] SEC Fast Answers repeats buy stop above, sell stop below. | SEC-FA | "A buy stop order is entered at a stop price above the current market price."; "A sell stop order is entered at a stop price below the current market price." | V |
| A25 | [SIE] Sell stop use: limit losses on a stock you own. | FINRA-OT2 | "This type of order can help limit your losses if a stock you own falls more than you'd like" | V |
| A26 | [Depth] Buy stop use: mainly to limit losses on short positions (FINRA page, paraphrase only; no exact quote returned). | FINRA-OT2 | No verbatim quote returned; helper paraphrase: buy stop "used mainly to limit losses on short positions". | UNVERIFIABLE |
| A27 | [SIE] The stop price is not the guaranteed execution price. | SEC-STOP | "The stop price is not the guaranteed execution price for a stop order." | V |
| A28 | [SIE] A triggered stop can fill far from the stop price. | SEC-STOP | "The execution price an investor receives for this market order can deviate significantly from the stop price." | V |
| A29 | [SIE] In fast markets a stop may execute at a price significantly different from the stop price. | FINRA-STOP | "your stop order may be executed at a price that's significantly different from your stop price." | V |
| A30 | [SIE] Volatile markets: stop orders may execute at prices materially above or below expectations. | RN16-19 | "during volatile market conditions, their orders may be executed at prices materially above or below their price expectations" | V |
| A31 | [Depth] Why: once triggered, firms must execute a market order fully and promptly at the current market price. | RN16-19 | "firms are required to execute a market order fully and promptly at the current market price." | V |
| A32 | [Depth] A sell stop triggered in a steep decline is more likely to fill well below the stop price. | RN16-19 | "a sell stop order also is more likely to result in an execution well below the stop price." | V |
| A33 | [SIE] Short-term or intraday price moves can trigger a stop. | SEC-STOP | "A stop order may be triggered by a short-term, intraday price move." | V |
| A34 | [Depth] The stock may recover after the stop is triggered; the trade is not undone. | RN16-19 | "trigger an execution of a stop order (and the stock may later resume trading at its prior price level)." | V |
| A35 | [Depth] Sell stop activations can add downward price pressure. | RN16-19 | "The activation of sell stop orders may add downward price pressure on a security." | V |
| A36 | [Depth] Stop risk is higher around the open and close; FINRA suggested firms consider blocking activation then. | RN16-19 | "preclude the activation of stop orders around the open and close when markets may be more volatile." | V |
| A37 | [Depth] News outside trading hours can move the price when the market reopens. | FINRA-OT | "might significantly impact the price of the security when the market opens again." | V |
| A38 | [SIE] Gap: a sharp price move with no trading in between, often at the open after off-hours news; a stop then fills at the prevailing price, which can be well past the stop. | SCHWAB; SAXO | SCHWAB: "A price gap occurs when a stock's price makes a sharp move up or down with no trading occurring in between."; "Gaps frequently occur when exchanges open or when news or events outside of trading hours". SAXO: "You own 100 shares and you have a stop at 88."; "The next morning the share opens at 78." | V2 |
| A39 | [Depth] Secondary example: sell stop $34, stock gaps to about $32, fills near $32. | SCHWAB | Helper summary: sell stop at $34 "could be significantly lower than intended, and worse for the seller" (fill as market order near $32). | V2 (with A38 SAXO pattern; figures single-source) |
| A40 | [Depth] Broker disclosure: stop risk higher around open and close; executions can be very far from the trigger. | IBKR | "The risks inherent in stop orders may be higher during illiquid market hours or around the open and close."; "may result in executions at prices very far from the trigger price." | V2 support for A36/A38 |
| A41 | [SIE] Stop-limit order combines a stop order and a limit order. | SEC-OT | "A stop-limit order is an order to buy or sell a stock that combines the features of a stop order and a limit order." | V |
| A42 | [SIE] When the stop price is reached, a stop-limit becomes a limit order at the limit price or better. | SEC-STOP | "a stop-limit order becomes a limit order that will be executed at a specified price (or better)." | V |
| A43 | [SIE] FINRA RN 16-19: stop-limit becomes a limit order when the stock reaches the stop price. | RN16-19 | "A stop order with a "limit price" (a "stop limit" order) becomes a "limit order" when the stock reaches the "stop price."" | V |
| A44 | [SIE] A stop-limit may never execute if the price moves away from the limit. | SEC-STOP | "a stop-limit order may not be executed if the stock's price moves away from the specified limit price." | V |
| A45 | [SIE] RN 16-19: with a stop-limit, the order may not execute at all. | RN16-19 | "there is the possibility that the order will not be executed at all." | V |
| A46 | [Depth] Stop-limit numeric example: sell stop-limit with stop $3.00 and limit $2.50. | SEC-STOP | "a sell stop limit order with a stop price of $3.00 may have a limit price of $2.50." | V |
| A47 | [Depth] Adding a limit price to a stop can help manage some stop risks. | RN16-19 | "Placing a "limit price" on a stop order may help manage some of these risks." | V |
| A48 | [Depth] Trailing stop: the stop price is a set percentage or dollar amount from the market price, not a fixed price. | SEC-STOP | "A trailing stop order is a stop or stop limit order in which the stop price is not a specific price."; "the stop price is either a defined percentage or dollar amount, above or below the current market price." | V |
| A49 | [Depth] SEC trailing stop example: buy $20, rises to $22, $1 trailing sell stop, peaks $24, stop stays $23, sells when it reaches $23 (fill may differ). | SEC-STOP | "The price of XYZ peaks at $24 then starts to drop"; "Your trailing stop price will remain at $23."; "Shares are sold when XYZ reaches $23, though the execution price may deviate from $23." | V |
| A50 | [Depth] Check of A49: $24 peak minus $1 trail = $23 stop. | derived from A49 | 24 - 1 = 23 | D |
| A51 | [SIE] Day order: good only during the trading day it is entered. | SEC-OT | "meaning they are good only during the trading day that the order is entered." | V |
| A52 | [SIE] Day orders expire at the end of the trading day if not executed. | FINRA-OT | "day orders, which expire at the end of the trading day if they aren't executed." | V |
| A53 | [SIE] GTC: lasts until executed in full or canceled. | SEC-OT | "A GTC order is an order to buy or sell a stock that lasts until it is executed in full or it is canceled." | V |
| A54 | [SIE] FINRA GTC: remains in effect until executed or canceled by the customer. | FINRA-OT | "good 'til canceled orders, which remain in effect until they're executed by the brokerage firm or canceled by the customer." | V |
| A55 | [Depth] In practice firms cap how long GTC orders stay active. | FINRA-TP | "brokerage firms typically set a limit on how many days these orders can be active." | V |
| A56 | [Depth] FINRA suggested firms may limit GTC stop and stop-limit orders to 90 days. | RN16-19 | "firms may limit the life of good-til-cancelled stop and stop limit orders to 90 days" | V |
| A57 | [Depth] Example firm practice: Fidelity GTC default expiry 180 calendar days (helper paraphrase only). | FID | No verbatim quote returned; helper paraphrase: GTC "defaults to an expiration of 180 calendar days from entry". | UNVERIFIABLE |
| A58 | [SIE] Immediate-or-cancel (IOC): execute immediately; any unfilled part is canceled (partial fills allowed). | GL-IOC | "An Immediate-Or-Cancel (IOC) order is an order to buy or sell a stock that must be executed immediately."; "Any portion of an IOC order that cannot be filled immediately will be cancelled." | V |
| A59 | [SIE] Fill-or-kill (FOK): execute immediately and in full, or the whole order is canceled. | GL-FOK | "A Fill-Or-Kill order is an order to buy or sell a stock that must be executed immediately in its entirety;" | V |
| A60 | [SIE] All-or-none (AON): execute in full or not at all, with no immediacy requirement. | GL-AON; FINRA-TP | GL-AON: "An All-Or-None (AON) order is an order to buy or sell a stock that must be executed in its entirety, or not executed at all." FINRA-TP: "they don't have the immediacy of an FOK order." | V |
| A61 | [Depth] FINRA FOK wording: entire order immediately or not at all. | FINRA-TP | "your firm will execute your entire order immediately or not at all." | V |
| A62 | [SIE] Discretionary trading: the broker trades in the customer's account without first consulting the customer. | FINRA-DT | "a broker makes trades in a customer's account without first consulting the customer" | V |
| A63 | [SIE] Discretion requires the customer's written authorization. | FINRA-DT | "the customer has given the broker written authorization to do so" | V |
| A64 | [SIE] Rule 3260(b): prior written authorization to a named individual or individuals. | R3260 | "such customer has given prior written authorization to a stated individual or individuals" | V |
| A65 | [SIE] Rule 3260(b): the firm must accept the account, evidenced in writing. | R3260 | "the account has been accepted by the member, as evidenced in writing by the member" | V |
| A66 | [SIE] Rule 3260(c): each discretionary order must be approved promptly in writing. | R3260 | "The member or the person duly designated shall approve promptly in writing each discretionary order entered" | V |
| A67 | [SIE] Rule 3260(a): no discretionary trading excessive in size or frequency (churning concept). | R3260 | "excessive in size or frequency" | V |
| A68 | [SIE] Rule 3260(d) exception: discretion over only price and/or time, on a customer order for a definite amount of a specified security, is not "discretion" under the rule. | R3260 | "for the purchase or sale of a definite amount of a specified security"; discretion over "the price at which or the time when" | V |
| A69 | [SIE] Time-and-price discretion lasts only until end of the business day it was granted (unless written instruction says otherwise). | R3260 | "in effect only until the end of the business day on which the customer granted such discretion" | V |
| A70 | [Depth] Exercise of time-and-price discretion must be shown on the order ticket. | R3260 | "Any exercise of time and price discretion must be reflected on the order ticket" | V |
| A71 | [Depth] SEC Rule 17a-3: orders entered under discretionary authority must be designated as such on the order memorandum. | 17A3 | "An order entered pursuant to the exercise of discretionary authority" | V |
| A72 | [Depth] SEC: granting someone discretionary authority needs written legal authorization; it does not make the broker an investment adviser. | SEC-BA | "you will need to provide him or her with written legal authorization"; "Granting a broker discretionary trading authority does not mean that the broker is an investment adviser." | V |
| A73 | [SIE] Unauthorized discretionary trading is prohibited and serious. | FINRA-DT | "FINRA rules prohibit unauthorized discretionary trading, and doing so is a serious offense." | V |
| A74 | [SIE] Non-discretionary = customer decides; no primary quote found that defines "non-discretionary" in those words. | none | No primary definition found; follows by contrast with A62. | UNVERIFIABLE (definition by contrast only) |
| A75 | [SIE] Solicited order = recommended by the rep; unsolicited = initiated by the customer without a recommendation. | CERT; INVLAW | CERT: "A solicited order is one where the registered representative recommends the trade to the customer"; "An unsolicited order is initiated entirely by the customer without a recommendation from the rep". INVLAW: "Solicited trades are transactions recommended by the broker to a client." | V2 |
| A76 | [Depth] A firm's WSPs (in a FINRA decision) treat a solicited transaction as a recommended one. | BLANK | "Regulatory authorities consider a transaction as solicited (recommended)" | V (quote of firm WSPs inside FINRA decision) |
| A77 | [SIE] Suitability (Rule 2111) attaches to recommended transactions or strategies. | R2111 | "A member or an associated person must have a reasonable basis to believe that a recommended transaction" | V |
| A78 | [SIE] Rule 2111 does not apply to recommendations covered by Reg BI. | R2111 | "This Rule shall not apply to recommendations subject to SEA Rule 15l-1 ("Regulation Best Interest")." | V |
| A79 | [SIE] Reg BI applies when a broker-dealer makes a recommendation to a retail customer. | REGBI | "A broker, dealer, or a natural person who is an associated person of a broker or dealer, when making a recommendation" | V |
| A80 | [Depth] Trades executed for a client without specific authorization are treated as implicitly recommended. | R2111FAQ | "Transactions that were not specifically authorized by a client but were executed on the client's behalf" | V |
| A81 | [Depth] Mismarking solicited trades as "unsolicited" is a books-and-records violation (Rules 4511 and 2010) in FINRA enforcement. | BLANK; BB | BLANK: "Respondent falsely marked numerous transactions as unsolicited when they were not." BB (Bess AWC): "...MARKING THOSE SOLICITED TRADES AS UNSOLICITED." | V (BLANK) |
| A82 | [Depth] Prep providers say an order the rep thinks unsuitable must still be placed if the customer insists and marked unsolicited. | ACH | "Must be placed if the customer insists."; "Marked unsolicited." | UNVERIFIABLE (single prep source; no FINRA text found) |
| A83 | [Depth] Claim that SEC order-ticket rules require marking solicited/unsolicited. | CERT vs 17A3 | CERT: "Every order ticket must be marked as either solicited or unsolicited under the SEC's order-ticket recordkeeping rules". 17A3 (a)(6) does not mention solicited or unsolicited (helper answer: "No"). | REFUTED as to the SEC rule citation (see Contradictions) |
| A84 | [SIE] Worked example 1: stock at $48, buy limit at $45. The order cannot fill now (48 > 45). It fills only if the price falls to $45 or lower; it may never fill. | derived from A13, A16 | 48 > 45, so no execution at current price; execution needs price <= 45 | D |
| A85 | [SIE] Worked example 1b: if it fills at $45, the buyer pays at most $45, saving at least $3 per share vs. $48 (at least $300 per 100 shares). | derived from A13 | 48 - 45 = 3; 3 x 100 = 300 | D |
| A86 | [SIE] Worked example 2: stock closed above $40, sell stop at $40 (valid: below market). It opens at $39. The stop is reached, becomes a market sell, and fills near $39, not $40. | derived from A20, A23, A27, A38 | open 39 <= stop 40, so triggered; fill at prevailing price about 39 | D |
| A87 | [SIE] Worked example 2b: the gap costs about $1 per share vs. the stop price ($100 per 100 shares). | derived from A86 | 40 - 39 = 1; 1 x 100 = 100 | D |
| A88 | [SIE] Worked example 3: same gap, sell stop-limit with stop $40, limit $39.50. Open at $39 triggers it; it becomes a sell limit at $39.50; $39 is below the limit, so it does not fill unless the price comes back to $39.50 or higher. | derived from A14, A42, A44 | 39 <= 40 triggers; 39 < 39.50, sell limit needs >= 39.50 | D |
| A89 | [SIE] Worked example 3b: if the stock keeps falling, the stop-limit holder still owns the shares; if it recovers to $39.50 or above, the sale fills at $39.50 or better. | derived from A14, A44 | sell limit executes only at >= 39.50 | D |

## Contradictions

1. A83: Prep source CERT says solicited/unsolicited marking is required "under the SEC's order-ticket recordkeeping rules". The order memorandum rule, 17 CFR 240.17a-3(a)(6), lists terms, account, times, price, responsible person, and a discretionary designation, but does not mention solicited or unsolicited. The marking exists as firm procedure and is enforced by FINRA through Rules 4511 and 2010 (BLANK, BB). Teach: tickets are marked solicited/unsolicited by firm practice, and false marking is a books-and-records violation; do not attribute the requirement to SEC 17a-3.
2. GTC duration (A53 to A57): SEC-OT and FINRA-OT define GTC as lasting until executed or canceled. FINRA-TP says firms "typically set a limit"; RN16-19 suggests 90 days for GTC stop orders; Fidelity reportedly uses 180 days. Not a true conflict (definition vs firm practice). For the exam, use the definition: until filled or canceled.
3. Gap wording: no primary SEC or FINRA page fetched uses the word "gap". Primary sources support the mechanics (A20, A27, A28, A36, A37); the term "gap" itself rests on secondary sources (A38, V2).
4. Stop trigger wording: SEC says the stop triggers when the price "reaches" the stop price (A19, A20); RN 16-19 says the stop becomes a market order "when a transaction occurs" (rest of sentence not returned). Consistent in substance; the exact "at or through" phrasing was not captured.

## Unverifiable

- A26: FINRA-OT2 buy stop "used mainly to limit losses on short positions": helper gave paraphrase, no verbatim quote.
- A57: Fidelity 180-day GTC default: paraphrase only. Firm-specific; not needed for the exam.
- A74: No primary-source definition of "non-discretionary" order/account found. GL-DISC (investor.gov discretionary account glossary) returned an empty page body; replaced by FINRA-DT and SEC-BA for "discretionary".
- A82: "Unsuitable but customer insists: place it and mark unsolicited" found only in one prep source (ACH). No FINRA text found.
- FINRA-STOP page: helper returned only short quotes; full sentences not obtained (A29 quote is short-form).
- Investor.gov glossary pages "understanding-order-types" and "stop-limit-order" returned no definition text; content covered by SEC-OT and SEC-STOP instead.
- RN16-19 footnote 4 (buy stop above, sell stop below) was returned in quotes but not added as a separate row; consistent with A22 to A24.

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
| B57 | [SIE] Covered call max gain = strike - stock purchase price + premium; max loss = purchase price - premium; breakeven = stock price - premium. | OIC-CC | "Strike price - stock purchase price + premium received" / "Stock purchase price - premium received (substantial)" / "Break even = starting stock price  to  premium received" | V |
| B58 | [Depth] Covered calls do not protect against a steep sell-off. | OCC-CC | "Covered calls are not meant as protection against a steep market sell-off." | V |
| B59 | [SIE] Naked (uncovered) call: sell a call without owning the stock. | FINRA-OPT; OIC-NC | "an investor sells a call option without owning the underlying stock" | V |
| B60 | [SIE] Naked call max loss is theoretically unlimited. | FINRA-OPT; OIC-NC | "The maximum loss for the writer of an uncovered call, also known as a naked call, is theoretically unlimited." / "The maximum loss is unlimited." | V |
| B61 | [SIE] Naked call writer, if assigned, must buy stock at the market (however high) and sell at the strike. | OIC-NC | "the investor would have to buy stock in the market at that undefinably high price and sell it at the strike price." | V |
| B62 | [SIE] Naked call: max gain is the premium; breakeven = strike + premium; outlook steady to falling (bearish). | OIC-NC | "the investor pockets the premium received for selling the call option." / "Breakeven = strike + premium" / "flat to bearish short-term forecast for the stock" | V |
| B63 | [Depth] Uncovered writers must post margin. | OIC-NC; OCC-SP | "It requires posting a significant cash margin to initiate the transaction." / "Writers of such uncovered calls and puts are obligated to post margin" | V |
| B64 | [SIE] Naked put: outlook steady or rising (bullish); max gain = premium; max loss = strike - premium; breakeven = strike - premium. | OIC-NP | "The investor is expecting a steady or rising stock price during life of option" / "Strike price - premium received (substantial)" / "Breakeven = strike  to  premium" | V |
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

# Research Ledger C: Orders and Strategies (SIE outline 3.1.1)

Scope C: bid, ask (offer), spread, NBBO; trade capacity (agency, principal, riskless principal); broker and dealer definitions; confirmation disclosure (Rule 10b-10); FINRA Rule 2121 and the 5% Policy; FINRA Rule 5310 best execution; payment for order flow and Rule 606; worked examples.
Outline bullets covered: "Buy and sell, bid-ask"; "Trade capacity (e.g., principal, agency)".
Built: 2026-12-12. Method: WebSearch then WebFetch; every V row carries a quote returned by the fetch. No claim rests on memory.
Tags: [SIE] = likely tested at SIE level. [Depth] = background or exam-adjacent detail.
Status key: V = primary-source quote; V2 = two independent secondary sources; D = derived arithmetic from V/V2 rows; UNVERIFIABLE; REFUTED.
Note on quotes: the fetch tool returns quotes of at most about 125 characters, so many quotes are exact fragments of a longer sentence. "..." marks a gap between two exact fragments.

## Sources (shorthand)

| Code | Title | URL | Fetched |
|---|---|---|---|
| P1 | FINRA Rule 2121, Fair Prices and Commissions (with Supplementary Material .01, .02) | https://www.finra.org/rules-guidance/rulebooks/finra-rules/2121 | 2026-12-12 |
| P2 | FINRA Rule 5310, Best Execution and Interpositioning | https://www.finra.org/rules-guidance/rulebooks/finra-rules/5310 | 2026-12-12 |
| P3 | 15 U.S.C. 78c (Exchange Act Section 3), Cornell LII | https://www.law.cornell.edu//uscode/text/15/78c | 2026-12-12 |
| P4 | 17 CFR 240.10b-10, Confirmation of transactions, Cornell LII | https://www.law.cornell.edu/cfr/text/17/240.10b-10 | 2026-12-12 |
| P5 | 17 CFR 242.600, Regulation NMS definitions, Cornell LII | https://www.law.cornell.edu/cfr/text/17/242.600 | 2026-12-12 |
| P6 | SEC EMSAC, Regulation NMS Rule 611 (Federal Register excerpt, 2005 text) | https://sec.gov/spotlight/emsac/regulation-nms-rule-611.pdf | 2026-12-12 |
| P7 | SEC Fact Sheet, Release 34-105655 (June 2026 proposal on Rules 611 and 610(e)) | https://www.sec.gov/files/34-105655-fact-sheet.pdf | 2026-12-12 |
| P8 | SEC Division of Trading and Markets, Responses to FAQs Concerning Rule 606 of Regulation NMS | https://www.sec.gov/tm/faq-rule-606-regulation-nms | 2026-12-12 |
| P9 | SEC, Trade Execution: What Every Investor Should Know | https://www.sec.gov/files/investor/pubs/tradexec.htm | 2026-12-12 |
| P10 | Investor.gov (SEC), Executing an Order | https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order | 2026-12-12 |
| P11 | Investor.gov (SEC), Investor Bulletin: Understanding Order Types | https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-understanding-order-types | 2026-12-12 |
| P12 | FINRA Investor Insights, Understanding Market Liquidity and Your Investments | https://www.finra.org/investors/insights/market-liquidity-risk | 2026-12-12 |
| P13 | FINRA Investor Alert, Understanding Order Types Can Save Time and Money | https://www.finra.org/investors/alerts/understanding-order-types-can-save-time-and-money | 2026-12-12 |
| P14 | FINRA Regulatory Notice 18-29 | https://www.finra.org/rules-guidance/notices/18-29 | 2026-12-12 |
| P15 | SEC, Guide to Broker-Dealer Registration | https://www.sec.gov/reportspubs/investor-publications/divisionsmarketregbdguidehtm.html | 2026-12-12 |
| S1 | Chase, Bid-ask spread insights for investors (secondary) | https://www.chase.com/personal/investments/learning-and-insights/article/bid-ask-spread-insights-for-investors | 2026-12-12 |
| S2 | Robinhood Learn, What is a bid/ask spread? (secondary) | https://robinhood.com/us/en/learn/articles/what-is-a-bid-ask-spread | 2026-12-12 |
| S3 | EduRev, Bid-Ask Spread, FINRA SIE Domain 1 (secondary) | https://edurev.in/t/518059/bid-ask-spread | 2026-12-12 |
| S4 | AllianceBernstein glossary, Bid-Ask (Bid-Offer) Spread (secondary) | https://www.alliancebernstein.com/us/en-us/investments/glossary/bid-ask-bid-offer-spread.html | 2026-12-12 |
| S5 | Achievable SIE, The secondary market: roles (secondary) | https://app.achievable.me/study/finra-sie/learn/the-secondary-market-roles | 2026-12-12 |
| S6 | Open Exam Prep, Series 7 ch. 11.5 Market Participants (secondary) | https://open-exam-prep.com/study-guides/series7/chapter-11/market-participants | 2026-12-12 |
| S7 | Achievable, Agency vs principal (definition page, secondary) | https://achievable.me/define/agency-vs-principal/ | 2026-12-12 |

Several fetches were served from the fetch tool's stored copy; the stored-copy dates it reported ranged 2026-11-22 to 2026-12-12.

## Ledger

| ID | Claim | Source URL | Quote | Status |
|---|---|---|---|---|
| C1 | [SIE] The bid is the price a buyer is willing to pay; the ask is the price a seller is willing to accept. | P12 | "the difference between the price a buyer is willing to pay (the bid) and the price a seller is willing to accept (the ask)" | V |
| C2 | [SIE] The spread is the difference between the bid and the ask. | P12; S2 | P12: "the difference between the price a buyer is willing to pay (the bid) and the price a seller is willing to accept (the ask)". S2: "This difference between the bid and ask price is called the bid/ask spread." | V |
| C3 | [SIE] In SEC rules the selling side of a quote is called the "offer"; the best bid and best offer are the highest bid and lowest offer. | P5 (b)(15) | "the highest priced bid and the lowest priced offer." | V |
| C4 | [SIE] "Ask" and "offer" are two names for the same price. | S3; S4 | S3: "Also called the offer price." S4 heading: "Bid-Ask (Bid-Offer) Spread" | V2 |
| C5 | [SIE] A customer buying pays the ask (the higher price) and a customer selling receives the bid (the lower price). | S3; S2; S1 | S3: "they buy at the ask (higher price) and sell at the bid (lower price)." S2: "For buyers, the natural price is the ask price" ... "For sellers, the natural price is the bid price". S1: "If you buy at the ask price and immediately sell at the bid price, you lose the amount of the spread" | V2 |
| C6 | [SIE] A wider spread costs the investor by raising the buy price or lowering the sell price. | P12 | "by increasing the buy price or lowering the sell price." | V |
| C7 | [SIE] Illiquid investments often have wide spreads. | P12 | "illiquid investments often have a wide bid-ask spread" | V |
| C8 | [Depth] A narrow spread suggests good liquidity but is not the whole picture. | P12 | "A narrow spread can indicate good liquidity but doesn't provide a complete picture on its own." | V |
| C9 | [Depth] Small caps, thinly traded ETFs, options and some bonds tend to have wider spreads. | S1 | "small-cap stocks, thinly traded ETFs, options and certain bonds tend to have wider spreads" | UNVERIFIABLE (one secondary source only; the general point is V at C7) |
| C10 | [SIE] A market order generally executes at or near the current bid or ask. | P13 | "A market order generally will execute at or near the current bid or ask prices in the marketplace" | V |
| C11 | [SIE] A market order is an order to buy or sell at the best available price. | P11 | "A market order is an order to buy or sell a stock at the best available price." | V |
| C12 | [SIE] The execution price of a market order is not guaranteed and may differ from the last-traded price. | P11 | "However, the price at which a market order will be executed is not guaranteed." ... "the last-traded price is not necessarily the price at which a market order will be executed." | V |
| C13 | [SIE] A market maker stands ready to buy or sell at publicly quoted prices. | P10 | "A \"market maker\" is a firm that stands ready to buy or sell a stock listed on an exchange at publicly quoted prices." | V |
| C14 | [SIE] An OTC market maker is a dealer holding itself out as willing both to buy and to sell (a two-sided market). | P5 (b)(75) | "any dealer that holds itself out as being willing to buy from and sell to its customers, or others." | V |
| C15 | [SIE] Market makers continuously quote both a bid and an offer. | S6; S5 | S6: "Market makers supply liquidity by continuously quoting both a bid and an offer." S5: "They continuously quote bid and ask prices (see below), meaning prices at which they're willing to buy and sell." | V2 |
| C16 | [SIE] A market maker is a dealer (acts as principal). | P15 | "a firm that advertises publicly that it makes a market in securities is obviously a dealer." | V |
| C17 | [SIE] Market makers seek to earn the spread by buying at the bid and selling at the ask. | S6; S2 | S6: "Market makers earn the spread, buy at the bid, sell at the ask." S2: "The market makers' cut is the difference between the bid and the ask." | V2 |
| C18 | [SIE] The NBBO is the best bid and best offer for a stock calculated and disseminated on a current and continuing basis. | P5 (b)(60) | "the best bid and best offer for such stock that are calculated and disseminated on a current and continuing basis." | V |
| C19 | [SIE] "Best bid" means the highest bid; "best offer" means the lowest offer. | P5 (b)(15) | "the highest priced bid and the lowest priced offer." | V |
| C20 | [Depth] A quote under Reg NMS is a price communicated by an exchange member at which it is willing to buy or sell. | P5 (b)(16) | "the bid price or the offer price communicated by a member of a national securities exchange." | V |
| C21 | [Depth] A trade-through is a trade at a price lower than a protected bid or higher than a protected offer. | P5 (b)(105); P6 | P5: "the purchase or sale of an NMS stock during regular trading hours, either as principal or agent." P6: "at a price that is lower than a protected bid or higher than a protected offer." | V |
| C22 | [Depth] Rule 611 (Order Protection Rule) requires trading centers to have policies reasonably designed to prevent trade-throughs of protected quotations. | P6 (242.611(a)(1)) | "reasonably designed to prevent trade-throughs on that trading center of protected quotations in NMS stocks" | V |
| C23 | [Depth] A protected quote is an automated best bid or offer of a national securities exchange. | P5 (b)(81) | "Is an automated quotation that is the best bid or best offer of a national securities exchange." | V |
| C24 | [Depth] Rule 611 was adopted in 2005; in June 2026 the SEC proposed rescinding Rules 611 and 610(e). | P7 | "Rule 611 of Regulation NMS was adopted in 2005 and established intermarket protection against" ... "The proposal would rescind Rules 611 and 610(e) of Regulation NMS and related defined terms." | V |
| C25 | [Depth] Locked market: best bid equals best offer. Crossed market: best bid above best offer. | P7 | "A locked market occurs when the best bid price equals the best offer price" ... "a crossed market occurs when the best bid price is higher than the best offer price" | V |
| C26 | [SIE] A broker is a person in the business of effecting securities transactions for the account of others (Exchange Act 3(a)(4)(A)). | P3; P15 | P3: "any person engaged in the business of effecting transactions in securities for the account of others." | V |
| C27 | [SIE] A dealer is a person in the business of buying and selling securities for its own account (Exchange Act 3(a)(5)(A)). | P3; P15 | P3: "any person engaged in the business of buying and selling securities" ... "for such person's own account through a broker or otherwise." | V |
| C28 | [SIE] A broker acts as agent; a dealer acts as principal. | P15 | "Unlike a broker, who acts as agent, a dealer acts as principal." | V |
| C29 | [Depth] Buying and selling for one's own account, but not as part of a regular business, is not dealer activity (the "trader" exception). | P3 (a)(5)(B); P15 | P3: "for such person's own account, either individually or in a fiduciary capacity," ... "but not as a part of a regular business." P15: "Individuals who buy and sell securities for themselves generally are considered traders and not dealers." | V |
| C30 | [SIE] In agency capacity the firm does not own the security and is paid a commission. | S7; S5 | S7: "The firm never owns the security during the trade and is compensated with a disclosed commission." S5: "the broker-dealer connects the investor with a market maker and charges a commission." | V2 |
| C31 | [SIE] In principal capacity the firm trades for its own account (from inventory). | S7; S5 | S7: "In a principal capacity, the firm acts as a dealer, trading for its own account." S5 lists "Firms buying and selling with inventory" under principal capacity. | V2 (also consistent with P3, P15) |
| C32 | [SIE] A dealer selling from inventory charges a markup; buying from a customer it takes a markdown. | S6; S5 | S6: "When a firm sells from inventory it adds a markup; when it buys into inventory it takes a markdown." S5: "Mark-ups and mark-downs earned" | V2 |
| C33 | [SIE] A firm acts in only one capacity per trade and cannot charge both a commission and a markup on the same transaction. | S6; S7 | S6: "a firm cannot charge both a commission and a markup on the same transaction, it is one capacity per trade." S7: "A firm cannot act in both capacities on the same trade." | V2 (no primary text found; see Unverifiable) |
| C34 | [SIE] A confirmation must be given or sent to the customer in writing at or before completion of the transaction. | P4 (a) | "at or before completion of such transaction, gives or sends to such customer written notification disclosing:" | V |
| C35 | [SIE] The confirmation must state whether the firm acted as agent for the customer, agent for another person, agent for both, or principal for its own account. | P4 (a)(2) | "Whether the broker or dealer is acting as agent for such customer, as agent for some other person," ... "as agent for both such customer and some other person, or as principal for its own account" | V |
| C36 | [SIE] When acting as agent, the confirmation discloses the amount of remuneration (commission) received from the customer. | P4 (a)(2)(i)(B) | "The amount of any remuneration received or to be received by the broker from such customer" | V |
| C37 | [Depth] For agency trades the confirmation states whether payment for order flow is received. | P4 (a)(2)(i)(C) | "a statement whether payment for order flow is received by the broker or dealer for transactions in such securities" | V |
| C38 | [Depth] When acting as principal, the confirmation states whether the firm is a market maker in the security. | P4 (a)(2) lead-in | "whether it is a market maker in the security" | V |
| C39 | [Depth] A non-market maker acting as riskless principal in an equity must disclose the difference between the customer's price and its contemporaneous offsetting price. | P4 (a)(2)(ii)(A) | "In the case where such broker or dealer is not a market maker in an equity security" ... "the difference between the price to the customer and the dealer's contemporaneous purchase" | V |
| C40 | [SIE] Riskless principal: after receiving a customer order, the firm fills it by buying (selling) as principal in an offsetting trade. | P4 (a)(2)(ii)(A); P14 fn. 9 | P4: "purchased the equity security from another person to offset a contemporaneous sale to such customer". P14: "a transaction in which a member, after having received an order to buy (sell) a security," | V |
| C41 | [Depth] In a riskless principal trade the two legs are effected at the same price (trade-reporting context). | P14 | "where the initial transaction and the offsetting transaction are effected at the same price." | V |
| C42 | [Depth] Payment for order flow is defined as any monetary payment, service, property or other benefit resulting in remuneration for routing orders. | P4 (d)(8) | "Payment for order flow shall mean any monetary payment, service, property, or other benefit that results in remuneration" | V |
| C43 | [SIE] Rule 2121 requires a fair price in principal trades and no more than a fair commission in agency trades. | P1 | "he shall buy or sell at a price which is fair, taking into consideration all relevant circumstances" ... "he shall not charge his customer more than a fair commission or service charge" | V |
| C44 | [SIE] Markups must be reasonably related to the current market price. | P1 .01 | "at any price not reasonably related to the current market price of the security" | V |
| C45 | [SIE] The 5% Policy dates from 1943. | P1 .01(a) | "In 1943, the Association's Board adopted what has become known as the '5% Policy'." | V |
| C46 | [SIE] The 5% Policy is a guide, not a rule. | P1 .01(a)(1) | "The \"5% Policy\" is a guide, not a rule." | V |
| C47 | [SIE] A markup pattern of 5% or even less may still be unfair. | P1 .01(a)(4) | "A mark-up pattern of 5% or even less may be considered unfair or unreasonable under the \"5% Policy.\"" | V |
| C48 | [SIE] The markup percentage is only one factor in judging fairness. | P1 .01(a) | "of which the percentage of mark-up is only one." | V |
| C49 | [Depth] Excessive expenses do not justify a markup. | P1 .01(a)(2) | "A member may not justify mark-ups on the basis of expenses which are excessive." | V |
| C50 | [SIE] The markup is measured from the prevailing market price; the firm's own contemporaneous cost is the best indication of it. | P1 .01(a)(3); .01(c)(2) | "a member's own contemporaneous cost is the best indication of the prevailing market price of a security." ... "the mark-up would be determined on the basis of the mark-up over the bona fide representative current market." | V |
| C51 | [SIE] Factor: some securities customarily carry higher markups than others (type of security). | P1 .01(b)(1) | "Some securities customarily carry a higher mark-up than others." | V |
| C52 | [SIE] Factor: the percentage generally rises as the price of the security falls. | P1 .01(b)(3) | "the percentage of mark-up or rate of commission generally increases as the price of the security decreases." | V |
| C53 | [SIE] Factor: small dollar amounts may warrant a higher percentage. | P1 .01(b)(4) | "may warrant a higher percentage of mark-up to cover the expenses of handling." | V |
| C54 | [SIE] Disclosure alone does not make an unfair markup or commission fair. | P1 .01(b)(5) | "Disclosure itself, however, does not justify a commission or mark-up which is unfair or excessive" | V |
| C55 | [Depth] Other factors: availability (inactive securities), pattern of markups, nature of the member's business. | P1 .01(b)(2),(6),(7) | "In the case of an inactive security the effort and cost of buying or selling the security" ... "particular attention should be given to the pattern of a member's mark-ups." | V |
| C56 | [SIE] The policy covers riskless (simultaneous) trades, sales from inventory, markdowns on purchases from customers, agency commissions and proceeds transactions. | P1 .01(c)(1)-(5) | "This transaction would include the so-called \"riskless\" or \"simultaneous\" transaction." ... "must be reasonably related to the prevailing market price of the security." ... "the commission charged the customer must be fair in light of all relevant circumstances." | V |
| C57 | [SIE] Proceeds transaction: customer sells securities and uses the proceeds to buy others; the combined charge is judged. | P1 .01(c)(5) | "the proceeds from which are utilized to pay for other securities purchased from, or through, the broker/dealer" | V |
| C58 | [SIE] The 5% Policy does not apply to sales at the public offering price where a prospectus or offering circular is required. | P1 .01(d) | "is not applicable to the sale of securities where a prospectus or offering circular is required to be delivered." ... "the securities are sold at the specific public offering price." | V |
| C59 | [Depth] For debt securities, the markup or markdown is from the prevailing market price, presumed to be the dealer's contemporaneous cost. | P1 .02(b)(1) | "must mark-up or mark-down the transaction from the prevailing market price." ... "the prevailing market price for a debt security is established by referring to the dealer's contemporaneous cost" | V |
| C60 | [SIE] Best execution: a member must use reasonable diligence to ascertain the best market for the security. | P2 (a)(1) | "use reasonable diligence to ascertain the best market for the subject security" | V |
| C61 | [Depth] Reasonable-diligence factors: character of the market, size and type of transaction, number of markets checked, accessibility of the quotation, terms and conditions of the order. | P2 (a)(1)(A)-(E) | "the character of the market for the security" ... "the size and type of transaction" ... "the number of markets checked" ... "accessibility of the quotation" ... "the terms and conditions of the order which result in the transaction" | V |
| C62 | [Depth] Interpositioning a third party between the member and the best market is prohibited when inconsistent with best execution. | P2 (a)(2) | "interject a third party between the member and the best market for the subject security" | V |
| C63 | [SIE] Best execution applies whether the firm acts as agent or as principal. | P2 (e) | "exist not only where the member acts as agent for the account of its customer" ... "where transactions are executed as principal." | V |
| C64 | [Depth] A member cannot transfer its best execution obligation to another firm. | P2 .09(a) | "No member can transfer to another person its obligation to provide best execution to its customers' orders." | V |
| C65 | [SIE] SEC plain-language statement: the broker has a duty to seek the best execution reasonably available. | P9; P10 | "your broker has a duty to seek the best execution that is reasonably available for its customers' orders" | V |
| C66 | [SIE] Payment for order flow: market makers or exchanges pay the broker for routing orders to them, perhaps a penny or more per share. | P9; P10 | P9: "As a way to attract orders from brokers, some regional exchanges or third market makers will pay your broker" ... "This is called \"payment for order flow.\"" P10: "some market makers will pay your broker for routing your order to them -- perhaps a penny or more per share." | V |
| C67 | [SIE] Rule 606: brokers publish quarterly order-routing reports, posted free on a website, including payments from venues. | P8; P9 | P8: "aggregated order routing disclosures that broker-dealers must make publicly available on a quarterly basis for held orders." ... "require more detailed disclosure of payments received from or paid to certain trading centers." P9: "require brokers that route orders on behalf of customers to disclose, on a quarterly basis," | V |
| C68 | [Depth] On request, a broker must tell customers where their orders were routed (Rule 606(b), customer-specific reports, not-held orders). | P8; P9 | P8: "to require a broker-dealer, upon request of a customer that places not held orders, to provide specific disclosures." P9: "brokers must respond to the requests of customers interested in learning where their individual orders were routed" | V |
| C69 | [Depth] Price improvement is the chance, not a guarantee, of execution at a better price than the quote. | P10 | "\"Price improvement\" is the opportunity, but not the guarantee, for an order to be executed at a better price" | V |
| C70 | [SIE] Worked example: bid $10.00, ask $10.05, 100 shares. Buy at ask = 100 x $10.05 = $1,005.00; sell at bid = 100 x $10.00 = $1,000.00; round-trip cost = $5.00 = spread $0.05 x 100 (before any commission). | from C2, C5 | (arithmetic) | D |
| C71 | [SIE] Worked example: dealer cost (prevailing market price) $20.00, sold to customer at $20.50. Markup = $0.50; $0.50 / $20.00 = 2.5%. The percentage is computed on the prevailing market price, not on the customer's price ($0.50 / $20.50 = 2.44% would be the wrong base). 2.5% is under the 5% guide but is not automatically fair. | from C46, C47, C48, C50 | (arithmetic) | D |
| C72 | [SIE] Worked example (markdown): prevailing market price $20.00, dealer buys from customer at $19.60. Markdown = $0.40; $0.40 / $20.00 = 2.0%. | from C32, C50, C56 | (arithmetic) | D |
| C73 | [SIE] Worked example (agency): customer buys 100 shares at $50.00 through a broker charging a $25 commission (hypothetical amount). Principal amount = $5,000; total cost = $5,025. The firm never owns the shares, and the $25 appears on the confirmation as remuneration. | from C30, C36 | (arithmetic) | D |
| C74 | [Depth] Worked example (riskless principal, non-market maker): firm buys 100 shares at $20.00 to fill a customer buy order, sells to customer at $20.30. Difference disclosed on confirmation = $0.30 per share = $30.00 total; $0.30 / $20.00 = 1.5% markup. | from C39, C40, C50 | (arithmetic) | D |
| C75 | [SIE] Worked example (spread as percent): $0.05 / $10.05 ask = about 0.50% of the purchase price lost on an immediate round trip. | from C70 | (arithmetic) | D |

Count: 75 claims. V = 60; V2 = 8 (C4, C5, C15, C17, C30, C31, C32, C33); D = 6 (C70 to C75); UNVERIFIABLE = 1 (C9); REFUTED = 0.

## Contradictions

1. Two meanings of "spread" in SEC material. P10 (Investor.gov, Executing an Order) uses "spread" for a dealer's markup: "the difference between the price the firm paid for the security and the price at which the firm sells it to you." P12 and S2 use "spread" for bid minus ask. For the SIE, teach "spread" = ask minus bid (C2) and "markup" = price to customer minus prevailing market price (C71). Flag the P10 wording if it is shown to learners.
2. Who keeps the spread. S2: "The market makers' cut is the difference between the bid and the ask." S1: "earning a portion of the spread." S3 warns: "The spread is gross revenue potential," with costs and inventory risk. Teach: the market maker aims to earn the spread (C17); it is not guaranteed profit.
3. Rule 611 status. P6 describes Rule 611 as current rule text (2005). P7 shows a June 2026 SEC proposal to rescind Rules 611 and 610(e). If adopted, C21 to C23 become historical. Teach NBBO (C18) as current; treat trade-through protection as "subject to a pending SEC proposal" (status as of 2026-12-12 not confirmed; see Unverifiable).
4. NBBO definition wording changed. P6 (2005 text) defines the NBBO in terms of plan dissemination; current P5 (b)(60) refers to calculation by a competing consolidator or self-aggregator. The plain meaning (best bid and best offer across markets) is the same. Use P5.
5. "Over 5% is excessive" folk rule. Common prep wording implies 5% is a ceiling. P1 says only that the 5% Policy is "a guide, not a rule" and that a pattern of "5% or even less" may be unfair. P1 (as fetched) does not say that a markup above 5% is always a violation, nor that it is always permitted. Teach C46 to C48 as written.
6. Rule 611 PDF vs. current CFR paragraph numbers: P6 cites 242.600(b)(7), (42), (57), (77); P5 now uses (b)(15), (60), (81), (105). Cite current numbers from P5.

## Unverifiable

1. Investor.gov glossary pages requested in scope (bid-ask-spread, bid-ask, bid-and-ask, market-maker): each fetch returned only the page heading with no definition text (content likely rendered by script). Replaced with P12 (FINRA), P5 (CFR), P10 (Investor.gov), and secondary sources for C4, C5, C15.
2. Investor.gov "Understanding Order Types" bulletin (P11): fetched, but it contains no text on bid, ask, spread or NBBO. Used only for C11 and C12.
3. SEC "Regulation NMS fact pages": no general Reg NMS fact page found by search; the found pages were the 2005 Rule 611 text (P6) and the June 2026 proposal fact sheet (P7). NBBO definition sourced from P5 instead.
4. "One capacity per trade / no commission plus markup on the same trade" (C33): found only in two secondary prep sources (S6, S7). No primary rule text found that states it in those words. Status kept at V2; do not quote it as a FINRA or SEC rule.
5. "Customer buys at the ask and sells at the bid" (C5): no primary (SEC or FINRA) sentence found stating it directly; P13 says only "at or near the current bid or ask prices" and P12 says a spread raises "the buy price" and lowers "the sell price." Status V2 from S1, S2, S3.
6. A "riskless principal" definition inside Rule 10b-10(d): the fetch reported that 10b-10(d) does not define the term; the concept is described in (a)(2)(ii)(A) and defined in FINRA Notice 18-29 footnote 9 (C40, C41).
7. Whether the June 2026 proposal to rescind Rule 611 has been adopted as of 2026-12-12: not checked; UNVERIFIABLE.
8. Direct page download by shell (curl) to sec.gov, finra.org, investor.gov and law.cornell.edu was blocked by the session's network settings; all quotes come through WebFetch, which limits quotes to about 125 characters. Full sentences were not independently re-read beyond those fragments.
9. C9 (small caps, thinly traded ETFs, options and some bonds have wider spreads): only one secondary source (S1). Kept for context; the general rule is verified at C7.
