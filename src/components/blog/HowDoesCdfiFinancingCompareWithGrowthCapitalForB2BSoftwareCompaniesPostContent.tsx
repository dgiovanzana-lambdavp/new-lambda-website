import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ,
  HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS,
  HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function HowDoesCdfiFinancingCompareWithGrowthCapitalForB2BSoftwareCompaniesPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        When your next venture round may not be coming, financing from a
        community development financial institution (CDFI) and growth capital are
        two alternatives to venture capital for a B2B software company. CDFIs
        serve low income communities and people who lack access to financing.
        Growth capital describes money from an investor to fund growth.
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
        to venture capital and come across CDFI financing and growth capital.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            CDFIs are financial institutions whose primary mission is promoting
            community development.
          </li>
          <li>
            CDFIs provide debt financing and investments, along with financial
            services and technical assistance.
          </li>
          <li>
            Growth capital is money from an investor to fund growth in a company
            that is profitable or working toward profit.
          </li>
          <li>
            The Treasury&apos;s CDFI Fund publishes a list of certified CDFIs
            with contact information.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        CDFI financing and growth capital are both alternatives to venture
        capital for a B2B software company. CDFI financing comes from
        institutions whose primary mission is community development, while
        growth capital is money from an investor to fund growth.
      </p>
      <h2
        id={
          H[
            "How does CDFI financing compare with growth capital for B2B software companies?"
          ]
        }
      >
        How does CDFI financing compare with growth capital for B2B software
        companies?
      </h2>
      <p>
        CDFI financing is defined by the mission and the communities of the
        institution providing it, while growth capital is defined by its purpose
        of funding growth. We read it this way: with CDFI financing, a founder
        starts by checking which communities and areas an institution serves,
        and with growth capital, a founder starts with the growth they want to
        fund.
      </p>
      <h2 id={H["What is a CDFI?"]}>What is a CDFI?</h2>
      <p>
        A CDFI is a community development financial institution, a financing
        organization whose primary mission is promoting community development.
      </p>
      <p>
        The CDFI Fund, part of the U.S. Department of the Treasury, certifies
        these institutions. They mainly serve target markets such as low income
        communities or people who lack access to financing, and they include
        credit unions and funds that provide debt financing or venture capital.
      </p>
      <p>
        For other paths, see{" "}
        <Link href="/blog/which-alternative-to-venture-capital-fits-your-b2b-software-company">
          which alternative to venture capital fits your B2B software company
        </Link>
        .
      </p>
      <h2 id={H["What does a CDFI provide to businesses?"]}>
        What does a CDFI provide to businesses?
      </h2>
      <p>
        Depending on the institution, a CDFI provides debt financing or
        investments, and it may offer financial services, financial education,
        and technical assistance.
      </p>
      <p>
        A certified CDFI must provide development services along with its
        financing.
      </p>
      <p>
        The CDFI Fund supports CDFIs themselves. It does not directly finance
        specific projects, so a business looking for this kind of financing
        turns to the CDFIs.
      </p>
      <h2 id={H["How do you find a CDFI that serves your area?"]}>
        How do you find a CDFI that serves your area?
      </h2>
      <p>
        Use the CDFI Fund&apos;s list of certified CDFIs or its searchable
        awards database. The CDFI Fund describes the areas some of these
        organizations serve:
      </p>
      <p>
        <em>
          &quot;Some organizations may only serve their local cities or towns,
          while others may also serve adjacent counties or entire states.&quot;
          (CDFI Fund, U.S. Department of the Treasury)
        </em>
      </p>
      <p>
        The list of certified CDFIs includes contact information, so you can
        ask each one what kinds of assistance it provides. The awards database
        lets you search by state and narrow the results to the CDFI Program.
      </p>
      <h2
        id={
          H["When does each option fit your B2B software company?"]
        }
      >
        When does each option fit your B2B software company?
      </h2>
      <p>
        Use CDFI financing if a CDFI serves your area and offers the kind of
        financing you want, and your company meets its requirements. Use growth
        capital if you want to fund growth and move toward profit without
        planning on more venture rounds.
      </p>
      <p>
        Growth capital is money from an investor to fund growth. It is for
        companies that are profitable or working toward profit. They do not plan
        on more venture rounds.
      </p>
      <TableWrap caption="Table 1: CDFI financing and growth capital">
        <table>
          <caption>Table 1: CDFI financing and growth capital</caption>
          <thead>
            <tr>
              <th>Option</th>
              <th>Where the funding comes from</th>
              <th>Tends to fit if</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Option">CDFI financing</td>
              <td data-label="Where the funding comes from">
                An institution certified by the Treasury&apos;s CDFI Fund, with
                a primary mission of promoting community development
              </td>
              <td data-label="Tends to fit if">
                A CDFI serves your area and offers the kind of financing you
                want, and your company meets its requirements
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
            "What should you work out first before you compare CDFI financing and growth capital?"
          ]
        }
      >
        What should you work out first before you compare CDFI financing and
        growth capital?
      </h2>
      <p>
        Start with the growth you want to fund and the CDFIs that serve your
        area.
      </p>
      <p>
        Write down the growth you want to fund, check which communities those
        CDFIs serve, and then read your company papers with your lawyer and your
        board.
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
        Our view at Lambda Capital: CDFI financing depends on the communities and
        areas each institution serves, and growth capital starts with the growth
        you want to fund. Write down that growth plan, then see which path fits
        it.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq
        items={
          HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ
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
          HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST.slug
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