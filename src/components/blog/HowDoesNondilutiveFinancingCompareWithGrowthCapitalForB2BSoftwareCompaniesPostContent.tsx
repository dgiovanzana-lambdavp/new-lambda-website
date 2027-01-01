import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ,
  HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS,
  HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function HowDoesNondilutiveFinancingCompareWithGrowthCapitalForB2BSoftwareCompaniesPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        When your next venture round may not be coming, nondilutive financing
        and growth capital are two alternatives to venture capital for a B2B
        software company. With nondilutive financing, the company receives money
        without issuing new shares to the provider. Growth capital is money from
        an investor to fund growth.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        You may lead a venture backed software company, perhaps in GovTech, with
        steady customers and growth that does not need a venture pace. Your next
        venture round may not be coming. You may now be comparing nondilutive
        financing with growth capital and wondering how the two differ.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            With nondilutive financing, the company receives money without
            issuing new shares to the provider.
          </li>
          <li>
            Nondilutive financing can take the form of debt the company repays
            or grants that take no equity.
          </li>
          <li>
            Growth capital is money from an investor to fund growth in a company
            that is profitable or working toward profit.
          </li>
          <li>
            Nondilutive financing describes how funding affects ownership, while
            growth capital describes what the money is for.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        Nondilutive financing and growth capital are both alternatives to venture
        capital for a B2B software company. Nondilutive financing brings in money
        without issuing new shares to the provider, while growth capital is money
        from an investor to fund growth.
      </p>
      <h2
        id={
          H[
            "How does nondilutive financing compare with growth capital for B2B software companies?"
          ]
        }
      >
        How does nondilutive financing compare with growth capital for B2B
        software companies?
      </h2>
      <p>
        Nondilutive financing describes how funding affects ownership, and growth
        capital describes what the money is for. We read it this way: with
        nondilutive financing, the founder starts by checking whether the funding
        leaves ownership unchanged, and with growth capital, the founder starts
        with the growth they want to fund.
      </p>
      <h2 id={H["What is nondilutive financing?"]}>
        What is nondilutive financing?
      </h2>
      <p>
        Nondilutive financing is money a company receives without issuing new
        shares to the provider, so the existing owners keep their share of the
        company.
      </p>
      <p>
        The SEC staff glossary describes dilution as a reduction in the percentage
        ownership of existing stockholders when a company issues new shares of
        stock. This glossary is staff material, not a rule of the Securities and
        Exchange Commission.
      </p>
      <h2 id={H["What forms can nondilutive financing take?"]}>
        What forms can nondilutive financing take?
      </h2>
      <p>
        Two forms are debt that the company repays and grants that take no equity
        from the company.
      </p>
      <p>The SEC staff glossary defines debt as:</p>
      <p>
        <em>
          &quot;an amount owed to an individual or entity for borrowed money to
          be repaid on an agreed upon maturity date, typically with interest&quot;
          (SEC staff glossary)
        </em>
      </p>
      <p>
        The same glossary notes that some debt can convert into equity, so not
        every debt instrument is nondilutive.
      </p>
      <p>
        The SEC staff glossary describes a grant as a financial award from an
        individual or an entity to fund an idea or a project. SBIR.gov, for
        example, calls the funding from the Small Business Innovation Research
        (SBIR) program equity free and describes it as nondilutive funding to
        develop technology and chart a path toward commercialization.
      </p>
      <p>
        For another alternative to venture capital, read{" "}
        <Link href="/blog/how-does-revenue-based-financing-compare-with-growth-capital-for-b2b-software-companies">
          how revenue based financing compares with growth capital
        </Link>
        . For the SBIR program, see{" "}
        <Link href="/blog/can-a-venture-backed-software-company-get-sbir-funding">
          whether a venture backed software company can get SBIR funding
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
        id={H["When does each option fit your B2B software company?"]}
      >
        When does each option fit your B2B software company?
      </h2>
      <p>
        Use nondilutive financing if you want to take on debt or receive a grant
        without issuing new shares to the provider. Use growth capital if you want
        to fund growth and move toward profit without planning on more venture
        rounds.
      </p>
      <TableWrap caption="Table 1: Nondilutive financing and growth capital">
        <table>
          <caption>Table 1: Nondilutive financing and growth capital</caption>
          <thead>
            <tr>
              <th>Option</th>
              <th>How it works</th>
              <th>Tends to fit if</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Option">Nondilutive financing</td>
              <td data-label="How it works">
                The company receives money without issuing new shares to the
                provider
              </td>
              <td data-label="Tends to fit if">
                You want to take on debt or receive a grant without issuing new
                shares to the provider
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
      <h2
        id={
          H[
            "What should you work out first before you compare nondilutive financing and growth capital?"
          ]
        }
      >
        What should you work out first before you compare nondilutive financing
        and growth capital?
      </h2>
      <p>
        Start with the growth you want to fund and whether you want to issue new
        shares to pay for it.
      </p>
      <p>
        Write down the growth you want to fund. Then list the kinds of financing
        you are considering and note whether each one adds new owners. After that,
        read your company papers with your lawyer and your board.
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
        Our view at Lambda Capital: nondilutive financing leaves the existing
        owners&apos; share of the company unchanged, and growth capital starts with
        the growth you want to fund. Write down that growth plan, then see which
        path fits it.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq
        items={
          HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ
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
          HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST.slug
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