import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ,
  HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS,
  HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function HowDoesSsbciFundingCompareWithGrowthCapitalForB2BSoftwareCompaniesPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        When your next venture round may not be coming, funding through the
        State Small Business Credit Initiative (SSBCI) and growth capital are two
        alternatives to venture capital for a B2B software company. SSBCI
        supports programs that participating governments design for small
        businesses. Growth capital describes money from an investor to fund
        growth.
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
        to venture capital and come across SSBCI funding and growth capital.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            SSBCI is a program of the U.S. Department of the Treasury that
            supports small businesses with capital and technical assistance.
          </li>
          <li>
            Each participating state, territory, or Tribal government designs its
            own mix of SSBCI programs.
          </li>
          <li>
            Growth capital is money from an investor to fund growth in a company
            that is profitable or working toward profit.
          </li>
          <li>
            The SSBCI programs you can look at depend on where your company is
            based.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        SSBCI funding and growth capital are both alternatives to venture
        capital for a B2B software company. SSBCI funding comes through programs
        designed by participating governments, while growth capital is money
        from an investor to fund growth.
      </p>
      <h2
        id={
          H[
            "How does SSBCI funding compare with growth capital for B2B software companies?"
          ]
        }
      >
        How does SSBCI funding compare with growth capital for B2B software
        companies?
      </h2>
      <p>
        SSBCI funding comes through programs that each participating government
        designs, while growth capital comes from an investor to fund growth. We
        read it this way: with SSBCI, a founder starts by looking at what the
        programs in their area offer, and with growth capital, a founder starts
        with the growth they want to fund.
      </p>
      <h2 id={H["What is SSBCI?"]}>What is SSBCI?</h2>
      <p>
        SSBCI is the State Small Business Credit Initiative, a program of the
        U.S. Department of the Treasury. The Treasury describes SSBCI as a
        program:
      </p>
      <p>
        <em>
          &quot;to support small businesses and entrepreneurship in communities
          across the United States by providing capital and technical
          assistance&quot; (U.S. Department of the Treasury)
        </em>
      </p>
      <p>
        The Treasury gives funds to states, the District of Columbia,
        territories, and Tribal governments. Those governments create programs
        for small businesses and entrepreneurs.
      </p>
      <p>
        For other paths, see{" "}
        <Link href="/blog/which-alternative-to-venture-capital-fits-your-b2b-software-company">
          which alternative to venture capital fits your B2B software company
        </Link>
        .
      </p>
      <h2 id={H["What forms can SSBCI funding take?"]}>
        What forms can SSBCI funding take?
      </h2>
      <p>
        SSBCI programs can offer equity or venture capital, and other SSBCI
        programs help small businesses get debt financing.
      </p>
      <p>
        Those debt programs share in providing the debt, guarantee it, support
        collateral, or help businesses get access to capital.
      </p>
      <h2
        id={
          H[
            "How do you find the SSBCI programs where your company is based?"
          ]
        }
      >
        How do you find the SSBCI programs where your company is based?
      </h2>
      <p>
        Look at the programs for your state, territory, or Tribal government.
        The Treasury publishes a list of SSBCI capital programs and their
        contacts, along with summaries of each participating government&apos;s
        programs.
      </p>
      <p>
        Each participating government designs its own mix of programs, and the
        Treasury notes that its list of programs is subject to change.
      </p>
      <p>
        Applications may be available through the government&apos;s economic
        development agency or a Small Business Development Center. In other
        cases, participating investors or financial institutions take the
        applications.
      </p>
      <h2
        id={
          H["When does each option fit your B2B software company?"]
        }
      >
        When does each option fit your B2B software company?
      </h2>
      <p>
        Use SSBCI funding if a program where your company is based offers the
        kind of funding you want and your company meets its requirements. Use
        growth capital if you want to fund growth and move toward profit
        without planning on more venture rounds.
      </p>
      <p>
        Growth capital is money from an investor to fund growth. It is for
        companies that are profitable or working toward profit. They do not plan
        on more venture rounds.
      </p>
      <TableWrap caption="Table 1: SSBCI funding and growth capital">
        <table>
          <caption>Table 1: SSBCI funding and growth capital</caption>
          <thead>
            <tr>
              <th>Option</th>
              <th>Where the funding comes from</th>
              <th>Tends to fit if</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Option">SSBCI funding</td>
              <td data-label="Where the funding comes from">
                Federal funds given to participating governments, which create
                their own programs for small businesses
              </td>
              <td data-label="Tends to fit if">
                A program where your company is based offers the kind of funding
                you want, and your company meets its requirements
              </td>
            </tr>
            <tr>
              <td data-label="Option">Growth capital</td>
              <td data-label="Where the funding comes from">
                An investor that provides money to fund growth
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
            "What should you work out first before you compare SSBCI funding and growth capital?"
          ]
        }
      >
        What should you work out first before you compare SSBCI funding and
        growth capital?
      </h2>
      <p>
        Start with the growth you want to fund and the SSBCI programs where your
        company is based.
      </p>
      <p>
        Write down the growth you want to fund, check whether those programs are
        taking applications, and then read your company papers with your lawyer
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
        Our view at Lambda Capital: SSBCI funding depends on the programs where
        your company is based, and growth capital starts with the growth you
        want to fund. Write down that growth plan, then see which path fits it.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq
        items={
          HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ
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
          HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST.slug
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