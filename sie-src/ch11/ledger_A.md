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
