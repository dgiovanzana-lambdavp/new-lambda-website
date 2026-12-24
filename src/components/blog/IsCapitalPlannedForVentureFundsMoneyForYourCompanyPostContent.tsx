import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_FAQ,
  IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_HEADINGS,
  IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function IsCapitalPlannedForVentureFundsMoneyForYourCompanyPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        An SEC staff report says a larger share of investors reported that they
        planned to invest more capital into VC funds in 2025. Capital planned for
        venture funds is not money for your company. You can still choose how to
        fund growth.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        You may lead a venture backed software company, perhaps in GovTech. Your
        next venture round may not be coming. You may also hear that investors
        plan to put more capital into venture funds. The SEC staff report we cite
        is not a Commission view or rule.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            An SEC staff report says a larger share of investors reported that
            they planned to invest more capital into VC funds in 2025.
          </li>
          <li>
            That line is about investors in venture funds and their plans for
            those funds.
          </li>
          <li>
            Capital planned for venture funds is not money for your company.
          </li>
          <li>You can still choose how to fund growth.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        Capital planned for venture funds is not money for your company. You can
        still choose how to fund growth.
      </p>
      <h2
        id={
          H[
            "Is capital planned for venture funds money for your company?"
          ]
        }
      >
        Is capital planned for venture funds money for your company?
      </h2>
      <p>
        No. Capital that investors plan to put into venture funds and money for
        your company are separate things.
      </p>
      <h2
        id={
          H[
            "What does an SEC staff report say about capital planned for venture funds?"
          ]
        }
      >
        What does an SEC staff report say about capital planned for venture
        funds?
      </h2>
      <p>
        An SEC staff report says a larger share of investors reported that they
        planned to invest more capital into VC funds in 2025.
      </p>
      <p>The line is about investors in venture funds.</p>
      <p>
        <em>
          &quot;A larger share of investors reported that they planned to invest
          more capital into VC funds in 2025.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>
        We read it this way: the line describes a plan, not a result, and it
        gives no number.
      </p>
      <h2
        id={
          H[
            "Do plans to invest more capital into venture funds say anything about your company?"
          ]
        }
      >
        Do plans to invest more capital into venture funds say anything about
        your company?
      </h2>
      <p>
        The report describes plans by investors in venture funds. It does not
        describe your company, and it does not say whether your next round will
        come.
      </p>
      <h2
        id={
          H[
            "What can you still choose if investors plan to put more capital into venture funds?"
          ]
        }
      >
        What can you still choose if investors plan to put more capital into
        venture funds?
      </h2>
      <p>
        You can still choose how to fund growth. The next venture round is not
        the only path.
      </p>
      <p>
        For the options at a high level, see{" "}
        <Link href="/blog/options-if-you-cant-raise-next-round">
          our overview of options when the next round is not coming
        </Link>
        .
      </p>
      <TableWrap caption="Table 1: A made up example of venture fund plans and your company">
        <table>
          <caption>
            Table 1: A made up example of venture fund plans and your company
          </caption>
          <thead>
            <tr>
              <th />
              <th>Venture funds</th>
              <th>Your company</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="">
                Does the report describe plans to put capital here?
              </td>
              <td data-label="Venture funds">Yes</td>
              <td data-label="Your company">No</td>
            </tr>
            <tr>
              <td data-label="">Can you still choose how to fund growth?</td>
              <td data-label="Venture funds">Not the question</td>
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
        id={
          H[
            "What should you work out first if investors plan to put more capital into venture funds?"
          ]
        }
      >
        What should you work out first if investors plan to put more capital into
        venture funds?
      </h2>
      <p>Start with the growth you want to fund and your company papers.</p>
      <p>
        Begin by writing down the growth you want to fund. Then read your company
        papers with your lawyer and your board. Last, list the places money for
        the company can come from.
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
        Our view at Lambda Capital: Capital planned for venture funds is not
        money for your company. You can still choose how to fund growth. Know
        your plan, then choose your path.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq
        items={IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_FAQ}
      />
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or
          tax advice. Read your company papers with your lawyer.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={
          IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_POST.slug
        }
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