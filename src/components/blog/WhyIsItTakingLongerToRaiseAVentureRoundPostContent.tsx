import type { ReactNode } from "react";
import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST,
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST,
  WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_POST,
  WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_FAQ,
  WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_HEADINGS,
  WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_HEADINGS.map((h) => [
    h.text,
    h.id,
  ]),
) as Record<string, string>;

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function WhyIsItTakingLongerToRaiseAVentureRoundPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        Venture rounds are taking longer. SEC staff data through the first half of 2025
        shows more time between rounds, more time for venture funds to raise their own
        money, and little money coming back to the people who invest in those funds. That
        is about the whole market. It says nothing about your company.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        The next venture round is not coming. You wonder whether it is just your company.
        Here is what the data says about the market.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            The SEC staff report shows more time between venture rounds (data through the
            first half of 2025).
          </li>
          <li>Venture funds also took longer to raise their own money.</li>
          <li>Limited partners, the investors in funds, got little money back.</li>
          <li>
            Our reading: slower fund raising can mean less new money to put to work. The
            report makes no such claim about any one fund.
          </li>
          <li>The data is about the whole market. It says nothing about your company.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        An SEC staff report shows the median time between financing rounds kept increasing,
        and venture funds took longer to raise their own money, through the first half of
        2025. Fund investors also got little money back (our reading: that can slow new
        investing). This is the whole market. It says nothing about one company.
      </p>
      <h3>A few words you will hear</h3>
      <ul>
        <li>
          Venture round: a funding round in which venture funds put money into a company
          (our plain words).
        </li>
        <li>
          Financing round: a time when a company raises money from investors (our plain
          words).
        </li>
        <li>
          Fund: a pool of money from many investors that invests in companies (our plain
          words).
        </li>
        <li>Fund manager: the firm that runs a fund (our plain words).</li>
        <li>
          Limited partner (LP): an investor who puts money into a private fund (SEC staff
          glossary, paraphrased).
        </li>
        <li>
          Distribution: money a fund pays back to its limited partners (our plain words).
        </li>
      </ul>
      <h2
        id={H["Why is it taking longer to raise a venture round?"]}
      >
        Why is it taking longer to raise a venture round?
      </h2>
      <p>
        Through the first half of 2025, an SEC staff report shows more time between
        financing rounds. It also shows more time for funds to raise their own money. Our
        reading: that adds up to a slower market, not a verdict on any one company.
      </p>
      <p>
        The report comes from the staff of the SEC Office of the Advocate for Small
        Business Capital Formation. It is staff material, not a Commission view or rule.
        Its figures come from public filings and third party data. It is not an SEC survey
        of funds. You can read the{" "}
        <ExtLink href="https://www.sec.gov/files/2025-oasb-staff-report.pdf">
          SEC staff report for fiscal year 2025
        </ExtLink>
        .
      </p>
      <p>
        The data runs through the first half of 2025. Newer data may differ. The data
        covers the whole venture market. It says nothing about any one company.
      </p>
      <p>
        <em>
          &quot;The median time between financing rounds continued to increase.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>
        That is the official line. The median is the middle number when you line them all
        up. So the middle wait between rounds got longer. The report gives no number for
        this line.
      </p>
      <h2
        id={H["What does the SEC data show about venture deals?"]}
      >
        What does the SEC data show about venture deals?
      </h2>
      <p>
        From the second half of 2024 to the first half of 2025, fewer venture deals were
        done, but they added up to more money (SEC staff report). Deal count is how many
        deals were done. Deal value is how much money they added up to.
      </p>
      <p>
        <em>
          &quot;While overall deal volume decreased, overall deal value increased.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>
        That is the official line. From the second half of 2024 to the first half of 2025,
        the number of deals fell by about 4 percent, and the total value rose by 33
        percent (SEC staff report).
      </p>
      <TableWrap caption="What the report measured, what it found, and period">
        <table>
          <caption>What the report measured, what it found, and period</caption>
          <thead>
            <tr>
              <th>What the report measured</th>
              <th>What it found</th>
              <th>Period</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="What the report measured">
                Time between financing rounds (median)
              </td>
              <td data-label="What it found">Kept increasing</td>
              <td data-label="Period">Through the first half of 2025</td>
            </tr>
            <tr>
              <td data-label="What the report measured">
                Time venture fund managers spent raising a new fund (average)
              </td>
              <td data-label="What it found">
                Rose from 15.9 months to 17.4 months
              </td>
              <td data-label="Period">2024 to the first half of 2025</td>
            </tr>
            <tr>
              <td data-label="What the report measured">Number of venture deals</td>
              <td data-label="What it found">Fell by about 4 percent</td>
              <td data-label="Period">
                Second half of 2024 to the first half of 2025
              </td>
            </tr>
            <tr>
              <td data-label="What the report measured">Total value of venture deals</td>
              <td data-label="What it found">Rose by 33 percent</td>
              <td data-label="Period">
                Second half of 2024 to the first half of 2025
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        Source: SEC Office of the Advocate for Small Business Capital Formation, staff
        report for fiscal year 2025 (staff material, not a Commission view; figures draw on
        public filings and third party data).
      </p>
      <p>This is about the whole market, not any one company.</p>
      <p>
        Our reading: the market was doing fewer deals for more money in total.
      </p>
      <h2
        id={H["Why do venture funds need to raise money too?"]}
      >
        Why do venture funds need to raise money too?
      </h2>
      <p>
        A venture fund is a pool of money. The fund manager raises that money from
        investors called limited partners, then invests it in companies. When a fund manager
        has a harder time raising its own money, that is part of the market too.
      </p>
      <p>
        <em>
          &quot;Fund managers faced a challenging environment, raising less capital and
          fewer funds.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>
        That is the official line. The funds raised less money, and there were fewer of
        them, through the first half of 2025.
      </p>
      <p>
        <em>
          &quot;The average time spent fundraising increased from 15.9 months in 2024 to
          17.4 months during the first half of 2025&quot;
        </em>{" "}
        (SEC staff report).
      </p>
      <p>
        An average is what you get when you add them up and divide by how many. So the
        time to raise a new fund rose from 15.9 months in 2024 to 17.4 months in the first
        half of 2025. The report calls 17.4 months in the first half of 2025 the longest
        average in over a decade. This is the time fund managers spend raising a new fund.
        It is not the time a company spends raising a round.
      </p>
      <h2
        id={
          H[
            "Why does it matter if limited partners are not getting their money back?"
          ]
        }
      >
        Why does it matter if limited partners are not getting their money back?
      </h2>
      <p>
        Limited partners put money into a fund and then wait to be paid back. The report
        says they received little money back through the first half of 2025. Our reading:
        a fund that gets paid back slowly can have less to invest next time, and the
        report makes no such claim about any one fund.
      </p>
      <p>
        A distribution is money a fund pays back to its limited partners.
      </p>
      <p>
        <em>
          &quot;Liquidity refers to how easily or quickly a security can be bought or sold
          in a secondary market without significantly impacting its trading price.&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        That is the official line. Liquidity is how easily an investment turns into cash.
      </p>
      <p>
        <em>
          &quot;LPs continued to receive low distributions, contributing to a liquidity
          crunch.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>
        LP means limited partner. So the money going back to fund investors stayed low
        through the period the report covers.
      </p>
      <p>
        Here is our reading. Money comes back slowly. Fund raising can then slow. That can
        mean less new money to put to work. This is our reading. The report does not say it
        about any one fund, investor, or company.
      </p>
      <h2
        id={
          H["Does a slow venture market mean your company is the problem?"]
        }
      >
        Does a slow venture market mean your company is the problem?
      </h2>
      <p>
        The data makes no such claim. It describes the whole venture market, not any one
        company. Our reading: a market can be slow for reasons that have nothing to do
        with one company.
      </p>
      <p>
        The report says nothing about what makes a company fundable. We say nothing about
        it either.
      </p>
      <h2
        id={
          H[
            "What should you work out first when venture rounds are taking longer?"
          ]
        }
      >
        What should you work out first when venture rounds are taking longer?
      </h2>
      <p>
        Write down what you want the money to do. Read what the data says and what it does
        not say. Read your company papers with your lawyer and your board.
      </p>
      <p>
        Here are three short steps (our reading). Write down what the money is for and how
        much growth you want to fund. Note the date on every number you read about the
        market, because markets change. Read your company papers with your lawyer and your
        board. Do this before you decide anything. Then see all your options side by side.
      </p>
      <h2
        id={
          H["What is the next step if you want capital to keep growing?"]
        }
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        You can fund growth with another venture round, with your own cash, with other
        outside capital, or with a mix. One of these options is growth capital. Lambda
        Capital offers this type of financing, helping companies go from a venture style
        business to a profitable, cash flow style business.
      </p>
      <p>
        Growth capital is money from an investor to fund growth in a company that is
        profitable or working toward profit, without planning on more venture rounds (our
        term).
      </p>
      <p>Our view at Lambda Capital: know the market, then choose your path.</p>
      <p>
        Write down what the money is for (our reading). Date every number you rely on (our
        reading). Read your papers with your lawyer and your board (our reading).
      </p>
      <p>
        Know the market, then choose your path. If you want to talk through the capital you
        need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_POST.slug}`}>
            Existing investors don't follow on
          </Link>
        </li>
        <li>
          <Link href={`/blog/${HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST.slug}`}>
            Fund growth without another venture round
          </Link>
        </li>
        <li>
          <Link href={`/blog/${OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST.slug}`}>
            Options if you can't raise your next round
          </Link>
        </li>
      </ul>
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax advice.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_POST.slug}
      />
      <h2 id={H["About Lambda Capital"]}>About Lambda Capital</h2>
      <p>
        Lambda Capital provides growth capital to profitable software companies in GovTech
        and other vertical markets. We take a patient approach and invest for the long
        term.
      </p>
      <p>
        <Link href="/contact">Contact Lambda Capital</Link>
      </p>
      <p>We read every note and reply to founders directly.</p>
    </div>
  );
}