import Link from 'next/link';
import { TRY_URL } from '@/lib/constants';
import { TableWrap } from '@/components/learn/blocks';
import { SEAN_MORRIER } from '../authors';
import type { LearnArticle } from '../types';

/*
 * Every figure below comes from PropStack's calculator (investment-calculator repo, brag-social/posts/renewal-rate-shock/numbers.md), except the
 * "most a lender would renew" and "short by" columns, which are derived from it:
 *   Illustrative Ontario 6-plex: $1,000,000, 25% down ($750,000 loan), $1,400/unit, 3% vacancy, benchmark expenses,
 *   5.49% over 25 years with a 5-year term. Rent and expenses held flat so only the rate moves. Year 1 NOI $67,884,
 *   debt service $54,883, cash flow $13,001, DSCR 1.24. Balance at the start of year 6: $668,807, 20 years left.
 *   Renewal at 5.49 / 5.99 / 6.49 / 7.49%: payment $4,573.57 / $4,759.41 / $4,948.70 / $5,337.15 a month,
 *   debt service $54,883 / $57,113 / $59,384 / $64,046, cash flow $13,001 / $10,771 / $8,500 / $3,838,
 *   DSCR 1.24 / 1.19 / 1.14 / 1.06, cash-on-cash 4.82 / 3.99 / 3.15 / 1.42%.
 *   Most a lender sizing to 1.20 would renew = (NOI ÷ 1.20) ÷ (debt service ÷ balance), NOI/1.20 = $56,570:
 *   $689,366 / $662,449 / $637,110 / $590,739, so short by (balance − that) $0 / $6,358 / $31,696 / $78,067.
 *   (Re-running the calculator with the loan sized to $637,110 and $689,366 gives 1.20 to two decimals.)
 */
export const mortgageRenewalRateIncreaseArticle: LearnArticle = {
  slug: 'mortgage-renewal-rate-increase-multiplex',
  title: 'What a Higher Mortgage Renewal Rate Does to a Multiplex',
  shortTitle: 'Mortgage renewal rate increase',
  seoTitle: 'Higher Mortgage Renewal Rate: Multiplex Math',
  description:
    'On a $1M 6-plex, renewing 1 point higher cuts cash flow by a third and drops the DSCR from 1.24 to 1.14. See the renewal math and what a lender would renew.',
  summary: [
    'At renewal you owe the balance left after your term, not the original loan, and the new rate applies to that balance over the remaining amortization.',
    'In our 6-plex example, renewing 1 percentage point higher adds $375 a month, cuts cash flow from $13,001 to $8,500 a year and drops the DSCR from 1.24 to 1.14.',
    'Even half a point is enough to push this building below a 1.20 DSCR, so a deal that cleared the lender’s test at purchase can fail it at renewal.',
    'Test every deal at renewal, not only at purchase: run the renewal rate 1 and 2 points higher on the balance you will owe.',
  ],
  publishedAt: '2026-12-02',
  updatedAt: '2026-12-02',
  author: SEAN_MORRIER,
  readingMinutes: 6,
  keywords: [
    'mortgage renewal multiplex',
    'mortgage renewal higher rate rental property',
    'multifamily mortgage renewal Canada',
    'renewal rate risk investment property',
    'DSCR at renewal',
    'rental property mortgage renewal',
  ],
  sections: [
    {
      id: 'short-answer',
      title: 'The short answer',
      body: (
        <>
          <p>
            <strong>
              When a mortgage on a multiplex renews at a higher rate, the payment rises on the balance you still
              owe, cash flow falls by the same amount, and the debt service coverage ratio (DSCR) drops. If it drops below
              the lender’s minimum, you may not be able to renew the full balance.
            </strong>{' '}
            In our example, one percentage point more costs $375 a month and moves the DSCR from 1.24 to 1.14.
          </p>
          <p>
            Rent and expenses are held at today’s level in every figure below, so you can see what the rate alone
            does.
          </p>
        </>
      ),
    },
    {
      id: 'what-renews',
      title: 'What actually renews: the balance, not the original loan',
      body: (
        <>
          <p>
            <strong>
              A Canadian multiplex mortgage has a term (often five years) and a longer amortization (often 25 years).
              At the end of the term you renew whatever balance is left, with your lender or another one, at the rate on offer then.
            </strong>{' '}
            Our illustrative Ontario 6-plex costs $1,000,000. With 25% down, the loan is $750,000 at 5.49% over 25
            years with a 5-year term. Rent is $1,400 a unit, vacancy is 3% and expenses are PropStack’s benchmarks.
          </p>
          <TableWrap>
            <table>
              <caption>6-plex today, before renewal (illustrative)</caption>
              <thead>
                <tr><th>Item</th><th className="text-right">Year 1</th></tr>
              </thead>
              <tbody>
                <tr><td>Net operating income (NOI)</td><td className="text-right">$67,884</td></tr>
                <tr><td>Debt service</td><td className="text-right">$54,883</td></tr>
                <tr><td>Cash flow</td><td className="text-right">$13,001</td></tr>
                <tr><td><Link href="/learn/what-is-dscr">DSCR</Link></td><td className="text-right">1.24</td></tr>
              </tbody>
            </table>
          </TableWrap>
          <p>
            After five years of payments the balance is $668,807, with 20 years of amortization left. That balance is what
            gets renewed. PropStack uses semi-annual compounding, the usual Canadian convention for fixed-rate mortgages; check your commitment letter, since some commercial loans compound monthly.
          </p>
        </>
      ),
    },
    {
      id: 'rate-shock',
      title: 'What +0.5, +1 and +2 points do',
      body: (
        <>
          <p>
            <strong>
              Each extra point of rate on the $668,807 balance adds roughly $4,500 to $4,700 a year in debt service, and it all comes out of cash flow.
            </strong>{' '}
            Here is the same building renewing at four rates.
          </p>
          <TableWrap>
            <table>
              <caption>Same 6-plex at renewal, by renewal rate (rent and expenses held flat)</caption>
              <thead>
                <tr>
                  <th>Renewal rate</th>
                  <th className="text-right">Payment / month</th>
                  <th className="text-right">Cash flow / year</th>
                  <th className="text-right">Cash-on-cash</th>
                  <th className="text-right">DSCR</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>5.49% (no change)</td><td className="text-right">$4,574</td><td className="text-right">$13,001</td><td className="text-right">4.82%</td><td className="text-right">1.24</td></tr>
                <tr><td>5.99% (+0.5)</td><td className="text-right">$4,759</td><td className="text-right">$10,771</td><td className="text-right">3.99%</td><td className="text-right">1.19</td></tr>
                <tr><td>6.49% (+1)</td><td className="text-right">$4,949</td><td className="text-right">$8,500</td><td className="text-right">3.15%</td><td className="text-right">1.14</td></tr>
                <tr><td>7.49% (+2)</td><td className="text-right">$5,337</td><td className="text-right">$3,838</td><td className="text-right">1.42%</td><td className="text-right">1.06</td></tr>
              </tbody>
            </table>
          </TableWrap>
          <p>
            One point costs $375 a month, or $4,501 a year, which is about a third of this building’s cash flow. Two
            points removes about 70% of it. Cash-on-cash is cash flow divided by the $270,000 invested (down payment
            plus 2% closing costs), as explained in{' '}
            <Link href="/learn/cap-rate-vs-cash-on-cash">cap rate vs cash-on-cash</Link>.
          </p>
          <p>
            Over five years rent usually rises too, which offsets part of this. Holding it flat isolates what the rate
            alone does, and rent-controlled units can’t be counted on to close the gap.
          </p>
        </>
      ),
    },
    {
      id: 'lender-test',
      title: 'The lender test: the most a lender would renew',
      body: (
        <>
          <p>
            <strong>
              If your lender sizes the renewal to a 1.20 DSCR, the balance it will renew is your NOI divided by 1.20,
              divided by the annual debt service per dollar of balance at the new rate.
            </strong>{' '}
            Lenders often want a DSCR of at least 1.20 on conventional multi-unit loans. Not every lender re-tests at renewal, so ask
            yours, but a lender that does will usually size to the new rate on its own underwritten NOI, which may differ from yours.
          </p>
          <p>
            Here the NOI supports at most $56,570 of debt service ($67,884 ÷ 1.20). Dividing by the debt service per
            dollar of balance at each rate gives the most the lender would renew:
          </p>
          <TableWrap>
            <table>
              <caption>Most a lender sizing to a 1.20 DSCR would renew on a $668,807 balance (illustrative)</caption>
              <thead>
                <tr>
                  <th>Renewal rate</th>
                  <th className="text-right">Most they’d renew</th>
                  <th className="text-right">Short by</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>5.49% (no change)</td><td className="text-right">$689,366</td><td className="text-right">$0</td></tr>
                <tr><td>5.99% (+0.5)</td><td className="text-right">$662,449</td><td className="text-right">$6,358</td></tr>
                <tr><td>6.49% (+1)</td><td className="text-right">$637,110</td><td className="text-right">$31,696</td></tr>
                <tr><td>7.49% (+2)</td><td className="text-right">$590,739</td><td className="text-right">$78,067</td></tr>
              </tbody>
            </table>
          </TableWrap>
          <p>
            At the same rate the building could carry more than it owes. At +1 point it is $31,696 short, and that
            difference is cash you would need to bring, refinance elsewhere or cover some other way. The{' '}
            <Link href="/learn/rental-property-down-payment-canada">down payment guide</Link> shows the same
            DSCR-sized logic at purchase.
          </p>
        </>
      ),
    },
    {
      id: 'what-to-do',
      title: 'What to do about it',
      body: (
        <>
          <ul>
            <li>
              <strong>Underwrite the renewal when you buy.</strong> Run the deal at today’s rate, then 1 and 2 points
              higher on the balance you will owe at the end of the term. If it only works at today’s rate, you are
              betting on rates.
            </li>
            <li>
              <strong>Keep a cushion above 1.20.</strong> A building at 1.24 was less than half a point from failing the test.
            </li>
            <li>
              <strong>Plan the paydown.</strong> The shortfall table tells you how much cash a lender sizing to 1.20
              could ask for at renewal. Build that into your reserves.
            </li>
            <li>
              <strong>Ask about amortization and lender options early.</strong> Some lenders will re-amortize or refinance
              at renewal, and insured multi-unit financing has its own coverage rules. Terms vary by lender, so ask
              before the renewal window, not during it.
            </li>
            <li>
              <strong>Don’t count on rent to fix it.</strong> Provincial rules limit rent increases on existing tenants in
              several provinces, so treat higher rent as upside, not a plan.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'renewal-in-propstack',
      title: 'Find your renewal balance in PropStack',
      body: (
        <>
          <p>
            PropStack projects a deal year by year, including the mortgage balance left at the end of each year. The
            balance at the end of your term is the figure to run the renewal math on. You can run a deal without an
            account: <Link href={TRY_URL}>paste a listing link or enter a deal</Link>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: 'What happens to a rental property’s cash flow when the mortgage renews at a higher rate?',
      answer:
        'The payment rises on the balance you still owe, and cash flow falls by the same amount. In our 6-plex example, renewing 1 percentage point higher adds $375 a month and cuts cash flow from $13,001 to $8,500 a year.',
    },
    {
      question: 'Do I have to qualify again when my multiplex mortgage renews?',
      answer:
        'It depends on the lender and the loan. Some lenders renew without re-testing, while others, especially on commercial or multi-unit loans or when you change lenders, size the new loan to the building’s DSCR. Ask your lender before the renewal window.',
    },
    {
      question: 'What DSCR do lenders want on a multi-unit property?',
      answer:
        'Lenders typically want at least 1.20 on conventional multi-unit loans, and CMHC-insured loans set their own minimum. In our example the DSCR falls from 1.24 to 1.19 with only a half-point increase.',
    },
    {
      question: 'What if my lender will only renew a smaller balance?',
      answer:
        'You would cover the difference with cash, other financing or a different lender. In our example, at a 6.49% renewal a lender sizing to a 1.20 DSCR would renew up to about $637,000 of the $668,807 balance, leaving $31,696 to cover.',
    },
  ],
  sources: [
    {
      title: 'Mortgage Loan Insurance for Multi-Unit Residential Properties (5+ Units)',
      publisher: 'Canada Mortgage and Housing Corporation (CMHC)',
      url: 'https://assets.cmhc-schl.gc.ca/sf/project/cmhc/pdfs/content/en/reference-guide.pdf',
    },
    {
      title: 'DSCR requirements by lender type in Canada',
      publisher: 'LendCity (updated September 2026)',
      url: 'https://lendcity.ca/blog/dscr-requirements-by-lender-type-canada/',
    },
    {
      title: 'Residential rent increases',
      publisher: 'Government of Ontario',
      url: 'https://www.ontario.ca/page/residential-rent-increases',
    },
  ],
  related: ['what-is-dscr', 'how-to-analyze-a-multiplex-deal', 'rental-property-down-payment-canada'],
};
