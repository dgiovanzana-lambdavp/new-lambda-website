import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ,
  HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS,
  HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function HowDoesRevenueBasedFinancingCompareWithGrowthCapitalForB2BSoftwareCompaniesPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        When your next venture round may not be coming, revenue based financing
        and growth capital are two alternatives to venture capital for a B2B
        software company. Revenue based financing is repaid as a share of sales
        or revenue. Growth capital is money from an investor to fund growth.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        You may lead a venture backed software company, perhaps in GovTech, with
        steady customers and growth that does not need a venture pace. Your next
        venture round may not be coming. You may now be comparing revenue based
        financing with growth capital and wondering how the two differ.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            Revenue based financing is repaid as a share of sales or revenue,
            not in fixed amounts.
          </li>
          <li>
            Revenue based financing can be set up as an investment the company
            buys back over time or as borrowed money, and either way the company
            pays back a share of its revenue.
          </li>
          <li>
            Growth capital is money from an investor to fund growth in a company
            that is profitable or working toward profit.
          </li>
          <li>
            Revenue based financing is defined by how the company pays it back,
            while growth capital is defined by what the money is for.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        Revenue based financing and growth capital are both alternatives to
        venture capital for a B2B software company. Revenue based financing is
        paid back as a share of the company&apos;s revenue, while growth capital
        is money from an investor to fund growth.
      </p>
      <h2
        id={
          H[
            "How does revenue based financing compare with growth capital for B2B software companies?"
          ]
        }
      >
        How does revenue based financing compare with growth capital for B2B
        software companies?
      </h2>
      <p>
        Revenue based financing is defined by how the company pays it back, and
        growth capital is defined by what the money is for. We read it this way:
        with revenue based financing, the founder starts by looking at how steady
        the company&apos;s revenue is, and with growth capital, the founder
        starts with the growth they want to fund.
      </p>
      <h2 id={H["What is revenue based financing?"]}>
        What is revenue based financing?
      </h2>
      <p>
        Revenue based financing is money a company pays back as a share of its
        sales or revenue.
      </p>
      <p>
        The Federal Reserve Board describes merchant cash advances and similar
        products known as revenue based financing as:
      </p>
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
      <h2 id={H["How does a company pay back revenue based financing?"]}>
        How does a company pay back revenue based financing?
      </h2>
      <p>
        The company pays back a share of its revenue as revenue comes in, so the
        payments move with that revenue.
      </p>
      <p>
        A Drexel University research lab explains that revenue based financing
        can be set up as an investment in which the company buys back the
        investor&apos;s equity as revenue grows over time, or as borrowed money.
        Either way, the company pays back the investment as a share of its
        revenue. The same lab describes revenue based financing as capital that
        is typically longer term, meant to fuel growth over three to five years,
        with monthly payments.
      </p>
      <p>
        If your customers are governments, you can read more in{" "}
        <Link href="/blog/revenue-based-financing-government-contractors">
          revenue based financing for government contractors
        </Link>
        .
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
          H["When does each option fit your B2B software company?"]
        }
      >
        When does each option fit your B2B software company?
      </h2>
      <p>
        Use revenue based financing if your company already collects revenue and
        you want payments that move with it. Use growth capital if you want to
        fund growth and move toward profit without planning on more venture
        rounds.
      </p>
      <TableWrap caption="Table 1: Revenue based financing and growth capital">
        <table>
          <caption>Table 1: Revenue based financing and growth capital</caption>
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
                Paid back as a share of sales or revenue
              </td>
              <td data-label="Tends to fit if">
                Your company already collects revenue, and you want payments
                that move with it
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
        For a wider comparison that also covers venture debt, see{" "}
        <Link href="/blog/which-alternative-to-venture-capital-fits-your-b2b-software-company">
          which alternative to venture capital fits your B2B software company
        </Link>
        .
      </p>
      <h2
        id={
          H[
            "What should you work out first before you compare revenue based financing and growth capital?"
          ]
        }
      >
        What should you work out first before you compare revenue based
        financing and growth capital?
      </h2>
      <p>
        Start with how steady your collected revenue is and the growth you want
        to fund.
      </p>
      <p>
        Write down the growth you want to fund. Then look at how steadily your
        customers pay you. After that, read your company papers with your lawyer
        and your board.
      </p>
      <p>
        For a look at how the form of financing shapes what a company owns, read{" "}
        <Link href="/blog/nvidia-revenue-sharing-cloud-providers-ai-financing">
          our post on Nvidia revenue sharing with cloud providers
        </Link>
        .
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
        Our view at Lambda Capital: revenue based financing follows the revenue
        a company collects, and growth capital starts with the growth you want
        to fund. Look at both, then see which path fits your plan.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq
        items={
          HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ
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
          HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST.slug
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