import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_FAQ,
  SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_HEADINGS,
  SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_HEADINGS.map((h) => [
    h.text,
    h.id,
  ]),
) as Record<string, string>;

export default function ShouldYourGrowthPlanFollowTheVentureFundCyclePostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        An SEC staff report says that after proceeds are distributed to
        investors, many investors invest in new funds. The venture fund cycle
        does not decide your growth plan. You can still choose how to fund
        growth.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        You may lead a venture backed software company, perhaps in GovTech. Your
        next venture round may not be coming. You may wonder whether your growth
        plan has to follow the way venture funds work. The SEC staff report we
        cite is not a Commission view or rule.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            An SEC staff report says that after proceeds are distributed to
            investors, many investors invest in new funds.
          </li>
          <li>That line describes a step in how venture funds work.</li>
          <li>The venture fund cycle does not decide your growth plan.</li>
          <li>You can still choose how to fund growth.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        The venture fund cycle does not decide your growth plan. You can still
        choose how to fund growth.
      </p>
      <h2
        id={
          H["Should your growth plan follow the venture fund cycle?"]
        }
      >
        Should your growth plan follow the venture fund cycle?
      </h2>
      <p>
        No. The steps a venture fund follows belong to the fund, and your growth
        plan belongs to your company.
      </p>
      <h2
        id={H["What does an SEC staff report say about how VC works?"]}
      >
        What does an SEC staff report say about how VC works?
      </h2>
      <p>
        An SEC staff report says that after proceeds are distributed to
        investors, many investors invest in new funds.
      </p>
      <p>The line is about investors in venture funds.</p>
      <p>
        <em>
          &quot;After proceeds are distributed to investors, many investors
          invest in new funds.&quot; (SEC staff report)
        </em>
      </p>
      <p>
        We read it this way: the report shows this as one step in how VC works.
      </p>
      <h2
        id={
          H[
            "Does how venture funds work set the pace for your growth plan?"
          ]
        }
      >
        Does how venture funds work set the pace for your growth plan?
      </h2>
      <p>
        No. The report describes how VC works. It does not set a pace for your
        company, and it does not say whether your next round will come.
      </p>
      <h2
        id={
          H[
            "What can you still choose if your growth plan does not follow the venture fund cycle?"
          ]
        }
      >
        What can you still choose if your growth plan does not follow the venture
        fund cycle?
      </h2>
      <p>
        You can still choose how to fund growth. The next venture round is not
        the only path.
      </p>
      <p>
        You can see those paths at a high level in{" "}
        <Link href="/blog/options-if-you-cant-raise-next-round">
          our overview of options when the next round is not coming
        </Link>
        .
      </p>
      <TableWrap caption="Table 1: A made up example of the venture fund cycle and your growth plan">
        <table>
          <caption>
            Table 1: A made up example of the venture fund cycle and your growth
            plan
          </caption>
          <thead>
            <tr>
              <th />
              <th>A venture fund</th>
              <th>Your company</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="">Does the report describe how it works?</td>
              <td data-label="A venture fund">Yes</td>
              <td data-label="Your company">No</td>
            </tr>
            <tr>
              <td data-label="">Who sets the growth plan?</td>
              <td data-label="A venture fund">Not the question</td>
              <td data-label="Your company">Your company</td>
            </tr>
            <tr>
              <td data-label="">Can you still choose how to fund growth?</td>
              <td data-label="A venture fund">Not the question</td>
              <td data-label="Your company">Yes</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        This example is made up. It shows what the report describes and what you
        can still choose, not your numbers.
      </p>
      <h2
        id={H["What should you work out first for your own growth plan?"]}
      >
        What should you work out first for your own growth plan?
      </h2>
      <p>Start with the growth you want to fund and your company papers.</p>
      <p>
        First, write down the growth you want to fund. Next, read your company
        papers with your lawyer and your board. Once that is done, list the
        places money for the company can come from.
      </p>
      <h2 id={H["What is the next step if you want capital to keep growing?"]}>
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        You can fund growth with your own cash, with another venture round, with
        other outside capital, or with a mix. One of these options is growth
        capital. Lambda Capital offers this type of financing, helping companies
        go from a venture style business to a profitable, cash flow style
        business.
      </p>
      <p>
        Growth capital is money from an investor to fund growth. It is for
        companies that are profitable or working toward profit. They do not plan
        on more venture rounds.
      </p>
      <p>
        Our view at Lambda Capital: The venture fund cycle does not decide your
        growth plan. You can still choose how to fund growth. Know your plan,
        then choose your path.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_FAQ} />
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or
          tax advice. Read your company papers with your lawyer.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_POST.slug}
      />
      <h2 id={H["About Lambda Capital"]}>About Lambda Capital</h2>
      <p>
        Lambda Capital provides growth capital to profitable software companies
        in GovTech and other vertical markets. We take a patient approach and
        invest for the long term.
      </p>
      <p>
        <Link href="/contact">Contact Lambda Capital</Link>
      </p>
      <p>We read every note and reply to founders directly.</p>
    </div>
  );
}