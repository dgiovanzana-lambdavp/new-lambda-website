import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ,
  HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS,
  HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function HowDoesSbicFinancingCompareWithGrowthCapitalForB2BSoftwareCompaniesPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        When your next venture round may not be coming, SBIC financing and
        growth capital are two alternatives to venture capital for a B2B
        software company. SBIC describes a kind of fund licensed by the Small
        Business Administration. Growth capital describes money from an investor
        to fund growth.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        You may lead a venture backed software company, perhaps in GovTech, with
        steady customers and growth that does not need a venture pace. Your next
        venture round may not be coming. You may now be looking at alternatives
        to venture capital and come across SBIC financing and growth capital.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            An SBIC is a private company licensed and regulated by the U.S.
            Small Business Administration.
          </li>
          <li>
            SBICs invest through debt, equity, or a combination of both.
          </li>
          <li>
            Growth capital is money from an investor to fund growth in a company
            that is profitable or working toward profit.
          </li>
          <li>
            SBIC names the kind of fund, and growth capital names what the money
            is for.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        SBIC financing and growth capital are both alternatives to venture
        capital for a B2B software company. SBIC financing comes from private
        companies licensed by the Small Business Administration, while growth
        capital is money from an investor to fund growth.
      </p>
      <h2
        id={
          H[
            "How does SBIC financing compare with growth capital for B2B software companies?"
          ]
        }
      >
        How does SBIC financing compare with growth capital for B2B software
        companies?
      </h2>
      <p>
        They answer different questions. We read it this way: SBIC names the kind
        of fund that invests, and growth capital names what the money is for.
      </p>
      <p>
        Because the labels answer different questions, they are not exact
        opposites. An SBIC can invest to help a business expand.
      </p>
      <h2 id={H["What is an SBIC?"]}>What is an SBIC?</h2>
      <p>
        An SBIC is a Small Business Investment Company, a private company
        licensed and regulated by the U.S. Small Business Administration.
      </p>
      <p>
        The agency funds these companies rather than investing directly in small
        businesses. The program aims to help small businesses get private capital
        to run, expand, and update their businesses.
      </p>
      <p>
        If you are weighing other kinds of investors as well, see{" "}
        <Link href="/blog/who-can-invest-in-your-company-if-venture-funds-wont">
          who can invest in your company if venture funds won&apos;t
        </Link>
        .
      </p>
      <h2 id={H["What forms can SBIC financing take?"]}>
        What forms can SBIC financing take?
      </h2>
      <p>SBIC financing can be debt, equity, or a combination of both. The Small Business Administration describes it this way:</p>
      <p>
        <em>
          &quot;SBICs invest in small businesses through debt, equity, or a
          combination of both.&quot; (Small Business Administration)
        </em>
      </p>
      <h2 id={H["Which companies do SBICs invest in?"]}>
        Which companies do SBICs invest in?
      </h2>
      <p>
        SBICs typically look for established, profitable businesses. The Small
        Business Administration describes SBICs in general, and each SBIC has its own
        investment focus.
      </p>
      <p>
        Across the program, the business must be based in the U.S., count as a
        small business under the agency&apos;s rules, and work in an industry the
        program allows.
      </p>
      <h2
        id={
          H["When does each option fit your B2B software company?"]
        }
      >
        When does each option fit your B2B software company?
      </h2>
      <p>
        Use SBIC financing if your company meets the program&apos;s requirements
        and you want to consider a private fund licensed by the Small Business
        Administration. Use growth capital if you want to fund growth and move
        toward profit without planning on more venture rounds.
      </p>
      <p>
        Growth capital is money from an investor to fund growth. It is for
        companies that are profitable or working toward profit. They do not plan
        on more venture rounds.
      </p>
      <TableWrap caption="Table 1: SBIC financing and growth capital">
        <table>
          <caption>Table 1: SBIC financing and growth capital</caption>
          <thead>
            <tr>
              <th>Option</th>
              <th>What the name describes</th>
              <th>Tends to fit if</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Option">SBIC financing</td>
              <td data-label="What the name describes">
                A private fund licensed by the Small Business Administration,
                investing through debt, equity, or both
              </td>
              <td data-label="Tends to fit if">
                Your company meets the program&apos;s requirements and you want
                to consider this kind of fund
              </td>
            </tr>
            <tr>
              <td data-label="Option">Growth capital</td>
              <td data-label="What the name describes">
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
      <h2
        id={
          H[
            "What should you work out first before you compare SBIC financing and growth capital?"
          ]
        }
      >
        What should you work out first before you compare SBIC financing and
        growth capital?
      </h2>
      <p>
        Start with the growth you want to fund and who would provide the money.
      </p>
      <p>
        Write down the growth you want to fund, note whether the money would be
        debt, equity, or both, and then read your company papers with your lawyer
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
        Our view at Lambda Capital: SBIC tells you what kind of fund is
        investing, and growth capital tells you what the money is for. Start with
        the growth you want to fund, then choose the path that fits.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq
        items={
          HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ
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
          HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST.slug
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