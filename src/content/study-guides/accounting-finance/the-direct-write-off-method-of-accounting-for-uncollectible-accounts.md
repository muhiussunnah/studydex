---
title: "What Is the Direct Write-Off Method of Accounting for Uncollectible Accounts?"
slug: "the-direct-write-off-method-of-accounting-for-uncollectible-accounts"
subject: "accounting-finance"
volume: 300
answer: "The direct write-off method records bad debt expense only when a specific customer's account is judged uncollectible: debit Bad Debt Expense, credit Accounts Receivable. It uses no estimates, so it violates the matching principle and is not acceptable under GAAP except for sellers with very little credit exposure. U.S. tax rules generally require this specific charge-off approach."
updated: "2026-12-15"
metaTitle: "Direct Write-Off Method of Accounting for Uncollectible Accounts"
metaDescription: "The direct write-off method expenses bad debt only when a specific account proves uncollectible, breaking the matching principle. With entries and tables."
publishAt: "2026-08-02T20:47:56.153Z"
figures:
  diagram: {alt: "Side-by-side diagram of the direct write-off method and the allowance method: when bad debt expense is recorded, the journal entries, how receivables are reported, the matching principle, GAAP status, the IRS rule that business bad debts generally use the specific charge-off method, and a note that a sale in one year and its write-off the next split revenue and expense across periods", caption: "Direct write-off versus allowance method. Sources: OpenStax Principles of Accounting Vol. 1, sec. 9.2; IRS Publication 334; Federal Reserve CECL FAQ.", width: 1600, height: 900}
widget:
  type: "comparison-table"
  props: {"columns": ["Feature", "Direct write-off method", "Allowance method"], "rows": [["When the expense is recorded", "When a specific customer account is judged uncollectible", "Estimated each period, in the same period as the credit sales"], ["Uses estimates?", "No", "Yes: percent of sales, percent of receivables, or aging"], ["Entry at write-off", "Dr Bad Debt Expense; Cr Accounts Receivable", "Dr Allowance for Doubtful Accounts; Cr Accounts Receivable"], ["Contra-asset account", "None", "Allowance for Doubtful Accounts"], ["Receivables reported at", "Gross balance until each write-off", "Net realizable value (receivables minus allowance)"], ["Matching principle", "Violated", "Satisfied"], ["GAAP", "Not acceptable, except for sellers with very little credit exposure", "Standard method; ASC 326 requires an allowance for expected credit losses"], ["U.S. income tax", "Generally required (specific charge-off method)", "Not used: the IRS generally requires the specific charge-off method"]], "highlightRow": 0}
faq:
  - q: "What is the journal entry for the direct write-off method?"
    a: "When a specific account is judged uncollectible, debit Bad Debt Expense and credit Accounts Receivable for that customer's balance. OpenStax's example writes off a $15,000 receivable this way. No allowance account is involved, and nothing is recorded for expected losses before a specific customer fails to pay."
  - q: "Why is the direct write-off method not acceptable under GAAP?"
    a: "It violates the matching principle. The revenue from a credit sale is recorded when the sale happens, but the bad debt expense waits until the account is written off, often in a later period. Current GAAP, ASC Topic 326, also requires an allowance so trade receivables show the net amount expected to be collected."
  - q: "Why does the IRS use the direct write-off method?"
    a: "IRS Publication 334 says that, generally, you must use the specific charge-off method to deduct business bad debts. You deduct specific debts that become partly or totally worthless during the tax year. A deduction for a partly worthless debt is limited to the amount you charged off on your books that year."
  - q: "How do you record a recovery under the direct write-off method?"
    a: "Make two entries. First reinstate the account: debit Accounts Receivable and credit Bad Debt Expense for the amount recovered. Then record the payment: debit Cash and credit Accounts Receivable. For tax, a recovered bad debt you deducted earlier may have to be included in income, up to the amount that reduced your tax."
  - q: "What are the three ways to estimate bad debts under the allowance method?"
    a: "The income statement method applies a percentage to credit sales. The balance sheet method applies a percentage to the ending accounts receivable balance. The aging method applies higher percentages to older receivables. OpenStax's aging example totals $58,097, with 10%, 20% and 30% rates for 0-30, 31-90 and over-90-day balances."
---
## What is the direct write-off method of accounting for uncollectible accounts?

**The direct write-off method records bad debt expense only when a specific customer's account is judged uncollectible.** OpenStax Principles of Accounting describes it as delaying recognition of bad debt until the specific customer receivable is identified. At that point you make one entry, with no estimate and no allowance account:

```
Bad Debt Expense            15,000
    Accounts Receivable            15,000
To record bad debts (OpenStax example)
```

Because the expense waits for a specific failure, the method violates the matching principle, and OpenStax states it is not an acceptable method of recording bad debts under GAAP, except for sellers with very little exposure to bad debts. U.S. tax rules take the opposite view: the IRS generally requires this specific charge-off approach.

Exam questions on this topic mix up the two methods. Here is how the usual statements sort out:

| Statement | Direct write-off? | Why |
|---|---|---|
| Records bad debt expense when a specific account is deemed uncollectible | **True** | That is the definition |
| Violates the matching principle | **True** | Revenue and the related expense can land in different periods |
| Generally required for U.S. income tax | **True** | IRS Pub. 334: you generally must use the specific charge-off method |
| Estimates uncollectible accounts at the end of each period | False | That is the allowance method |
| Uses an Allowance for Doubtful Accounts | False | The direct method has no contra-asset account |
| Required by GAAP for material bad debts | False | GAAP requires an allowance; ASC 326 calls it an allowance for credit losses |

## Why does the direct write-off method violate the matching principle?

The matching principle puts an expense in the same period as the revenue it helped earn. Under direct write-off, the credit sale is recorded as revenue when it happens, but the bad debt expense is recorded only when the account is later judged worthless. If the sale is in one year and the write-off in the next, the first year's income is overstated and the second year's is understated.

{{figure:diagram}}

The balance sheet has the same timing problem. Until a write-off happens, accounts receivable is carried at its full balance, even though some of it will never be collected. The allowance method fixes this with a contra-asset account that is subtracted from accounts receivable to report its net realizable value.

Current U.S. GAAP makes the allowance requirement explicit. FASB's Accounting Standards Update 2016-13 created ASC Topic 326, the current expected credit losses (CECL) model. According to the Federal Reserve's interagency FAQ, it requires an allowance for expected credit losses on financial assets measured at amortized cost, including trade receivables, so they reflect the net amount expected to be collected. CECL replaced the older incurred loss methodology. SEC filers other than smaller reporting companies adopted it first; for most other entities it took effect for fiscal years beginning after December 15, 2022.

## How is the allowance method different?

The allowance method estimates bad debt in the same period as the sales, which is why OpenStax calls it the more widely used method. The estimate is debited to Bad Debt Expense and credited to Allowance for Doubtful Accounts. When a specific customer later fails to pay, the write-off reduces the allowance, not expense.

OpenStax shows three ways to make the estimate, using a company called Billie's Watercraft Warehouse:

| Approach | Base | OpenStax example | Bad debt figure |
|---|---|---|---|
| Income statement (percent of sales) | Credit sales for the period | $458,230 x 5% | $22,911.50 expense |
| Balance sheet (percent of receivables) | Ending accounts receivable | $324,850 x 15% = $48,727.50 target; $23,000 credit balance already in the allowance | $25,727.50 entry |
| Balance sheet (aging of receivables) | Receivables grouped by age | 0-30 days at 10%, 31-90 days at 20%, over 90 days at 30% | $58,097 allowance |

The entries at write-off and recovery also differ:

| Event | Direct write-off | Allowance method |
|---|---|---|
| Specific account fails | Dr Bad Debt Expense; Cr Accounts Receivable | Dr Allowance for Doubtful Accounts; Cr Accounts Receivable |
| Customer later pays: step 1 | Dr Accounts Receivable; Cr Bad Debt Expense | Dr Accounts Receivable; Cr Allowance for Doubtful Accounts |
| Customer later pays: step 2 | Dr Cash; Cr Accounts Receivable | Dr Cash; Cr Accounts Receivable |

## When is the direct write-off method allowed?

In financial statements, only when bad debts barely matter. OpenStax allows it for sellers with very little exposure to the possibility of bad debts, typically small companies that rarely offer credit. For income tax, it is the general rule: IRS Publication 334 says that, generally, you must use the specific charge-off method to claim a business bad debt.

The tax rules add details a book method does not have:

- **Partly or totally worthless.** You can deduct specific business bad debts that become partly or totally worthless during the tax year. For a partly worthless debt, the deduction is limited to the amount you charged off on your books that year.
- **Income first.** IRS Topic 453 says a business bad debt is deductible only if the amount was included in gross income in the current or a prior year. A cash-method business generally cannot deduct unpaid fees it never reported as income.
- **Nonaccrual-experience method.** Some accrual-method service providers do not have to accrue receivables that experience shows will not be collected: those in health, law, engineering, architecture, accounting, actuarial science, performing arts or consulting, or service providers whose average annual gross receipts for the prior three tax years are $31 million or less (indexed for inflation).

## What happens if a written-off customer pays later?

You reverse the write-off, then record the cash. Under the direct method, OpenStax's recovery entries debit Accounts Receivable and credit Bad Debt Expense to reinstate the account, then debit Cash and credit Accounts Receivable.

For tax, Publication 334 says that if you deducted a bad debt and later collect all or part of it, you may have to include the recovery in gross income. The amount is limited to what you deducted, and you can exclude any part of the deduction that did not reduce your tax.

The same ownership-and-timing logic shows up in inventory questions. See [when goods in transit belong in the purchaser's inventory](/study-guides/accounting-finance/goods-in-transit-are-included-in-a-purchaser-s-inventory) for the FOB rules, or browse the [accounting and finance study guides](/study-guides/accounting-finance).

## Sources

- [OpenStax, Principles of Accounting, Volume 1: Financial Accounting, 9.2 Account for Uncollectible Accounts Using the Balance Sheet and Income Statement Approaches](https://openstax.org/books/principles-financial-accounting/pages/9-2-account-for-uncollectible-accounts-using-the-balance-sheet-and-income-statement-approaches)
- [IRS, Publication 334, Tax Guide for Small Business (Bad Debts)](https://www.irs.gov/publications/p334)
- [IRS, Topic No. 453, Bad debt deduction](https://www.irs.gov/taxtopics/tc453)
- [Federal Reserve, Frequently Asked Questions on the New Accounting Standard on Financial Instruments: Credit Losses](https://www.federalreserve.gov/supervisionreg/topics/faq-new-accounting-standards-on-financial-instruments-credit-losses.htm)

Last checked: December 15, 2026.
