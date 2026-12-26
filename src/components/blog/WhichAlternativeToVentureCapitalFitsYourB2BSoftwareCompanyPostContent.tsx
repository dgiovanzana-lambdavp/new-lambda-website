import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_FAQ,
  WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_HEADINGS,
  WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function WhichAlternativeToVentureCapitalFitsYourB2BSoftwareCompanyPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        When your next venture round may not be coming, the main alternatives to
        venture capital are revenue based financing, venture debt, and growth
        capital. Each one fits a different problem. Start with the problem you
        need to solve, then look at the fit.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        You may lead a venture backed software company, perhaps in GovTech, with
        steady customers and growth that does not need a venture pace. Your next
        venture round may not be coming. You may now be comparing the
        alternatives to venture capital and wondering which one fits your
        company.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            Revenue based financing is repaid as a share of sales or revenue, not
            in fixed amounts.
          </li>
          <li>
            Venture debt is borrowed money offered to venture backed companies,
            repaid over time.
          </li>
          <li>
            Growth capital is money from an investor to fund growth in a company
            that is profitable or working toward profit.
          </li>
          <li>The right fit depends on the problem you need to solve.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        No single alternative to venture capital fits every B2B software company.
        Revenue based financing, venture debt, and growth capital each fit a
        different problem, so start with the problem you need to solve.
      </p>
      <h2
        id={
          H[
            "Which alternative to venture capital fits your B2B software company?"
          ]
        }
      >
        Which alternative to venture capital fits your B2B software company?
      </h2>
      <p>
        The one that fits the problem you need to solve. If your revenue rises
        and falls and you want payments that move with it, revenue based
        financing may fit. If your company can plan steady repayments over time,
        venture debt may fit. If you want to fund growth and move toward profit
        without planning on more venture rounds, growth capital may fit.
      </p>
      <h2 id={H["What is revenue based financing?"]}>
        What is revenue based financing?
      </h2>
      <p>
        Revenue based financing is money a company repays as a share of its sales
        or revenue.
      </p>
      <p>The Federal Reserve Board describes products known as revenue based financing as:</p>
      <p>
        <em>
          &quot;repaid as a percentage of sales or revenue rather than in fixed
          payment amounts&quot; (Federal Reserve Board)
        </em>
      </p>
      <p>
        The Federal Reserve Board groups these products with merchant cash
        advances, which can work differently.
      </p>
      <p>
        A Drexel University research lab notes that payments tied to revenue can
        rise and fall with cash flow.
      </p>
      <h2 id={H["What is venture debt?"]}>What is venture debt?</h2>
      <p>
        Venture debt is borrowed money offered to venture backed companies, and
        the company repays it over time.
      </p>
      <p>
        Whether it is open to a company depends on the provider and the company.
      </p>
      <h2 id={H["What is growth capital?"]}>What is growth capital?</h2>
      <p>
        Growth capital is money from an investor to fund growth. It is for
        companies that are profitable or working toward profit. They do not plan
        on more venture rounds.
      </p>
      <p>
        Growth capital fits a company that wants to keep growing and move toward
        a profitable, cash flow style business.
      </p>
      <h2
        id={
          H[
            "How do revenue based financing, venture debt, and growth capital compare?"
          ]
        }
      >
        How do revenue based financing, venture debt, and growth capital compare?
      </h2>
      <p>
        They differ in how the money is repaid or returned, and in the problem
        each tends to fit.
      </p>
      <TableWrap caption="Table 1: Alternatives to venture capital and the problem each tends to fit">
        <table>
          <caption>
            Table 1: Alternatives to venture capital and the problem each tends
            to fit
          </caption>
          <thead>
            <tr>
              <th>Option</th>
              <th>How it works</th>
              <th>Tends to fit if</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Option">Revenue based financing</td>
              <td data-label="How it works">
                Repaid as a share of sales or revenue
              </td>
              <td data-label="Tends to fit if">
                Your revenue rises and falls, and you want payments that move
                with it
              </td>
            </tr>
            <tr>
              <td data-label="Option">Venture debt</td>
              <td data-label="How it works">
                Borrowed money repaid over time
              </td>
              <td data-label="Tends to fit if">
                Your company can plan steady repayments over time
              </td>
            </tr>
            <tr>
              <td data-label="Option">Growth capital</td>
              <td data-label="How it works">
                Money from an investor to fund growth
              </td>
              <td data-label="Tends to fit if">
                You want to fund growth and move toward profit without planning
                on more venture rounds
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        This table is a general guide. It shows how each option tends to work,
        not an offer or your terms.
      </p>
      <p>
        If your customers are governments, you can read more in{" "}
        <Link href="/blog/revenue-based-financing-government-contractors">
          revenue based financing for government contractors
        </Link>
        . For the full list of paths when a round stalls, see{" "}
        <Link href="/blog/options-if-you-cant-raise-next-round">
          our overview of options when the next round is not coming
        </Link>
        .
      </p>
      <h2
        id={
          H["What should you work out first before you compare alternatives?"]
        }
      >
        What should you work out first before you compare alternatives?
      </h2>
      <p>
        Start with the problem you need to solve and the growth you want to
        fund.
      </p>
      <p>
        Write down the growth you want to fund. Then look at how steady your
        revenue and customer payments are. After that, read your company papers
        with your lawyer and your board.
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
        Our view at Lambda Capital: No single alternative to venture capital
        fits every company. Start with the problem you need to solve, then
        choose the path that fits.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq
        items={
          WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_FAQ
        }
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
          WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_POST.slug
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