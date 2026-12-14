import type { ReactNode } from "react";
import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_FAQ,
  CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_HEADINGS,
  CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_POST,
  HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST,
  SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_POST,
  WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_HEADINGS.map((h) => [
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

export default function CanAVentureBackedSoftwareCompanyGetSbirFundingPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        Maybe. SBIR is a federal program. It funds research and development at small
        businesses. The funding does not take shares in your company. A venture fund can own
        part of a company that gets it. Who owns how much matters. So do company size and
        the agency that is paying.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        The next venture round is not coming. You wonder if federal research funding is
        open to a company with venture investors. Here is how SBIR works.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            SBIR is a federal program that funds research and development at small
            businesses.
          </li>
          <li>
            SBIR.gov calls it equity free funding. That means it does not take shares in
            your company.
          </li>
          <li>
            SBIR.gov says some investors can own part of a company that gets SBIR funding,
            if they do not control it.
          </li>
          <li>
            If venture funds own more than half, only some agencies may make awards. Size
            limits apply too.
          </li>
          <li>
            It is a legal test. Read the rule and a current solicitation with your lawyer.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        Maybe. SBIR is a federal program that funds research and development at small
        businesses. It does not take shares in the company. Venture funds can own part of a
        company that gets it. But who owns how much, company size, and the agency all
        matter. It is a legal test, so read the rule with your lawyer.
      </p>
      <h3>A few words you will hear</h3>
      <p>These are our plain words.</p>
      <ul>
        <li>
          SBIR: short for Small Business Innovation Research. Agencies fund research and
          development at small businesses.
        </li>
        <li>
          R&D: research and development. It is the work of making new things or improving
          old ones.
        </li>
        <li>
          Equity free: funding that does not take shares in your company. SBIR.gov uses this
          term.
        </li>
        <li>Federal agency: a part of the U.S. government.</li>
        <li>Solicitation: a call from an agency for companies to apply.</li>
        <li>Awardee: the company that wins an award.</li>
        <li>
          Affiliate: a business or person tied to your company by control. The rule counts
          them with you.
        </li>
      </ul>
      <h2
        id={
          H["Can a venture backed software company get SBIR funding?"]
        }
      >
        Can a venture backed software company get SBIR funding?
      </h2>
      <p>
        Maybe. It depends on who owns how much of your company. It also depends on company
        size. It also depends on which agency is paying. SBIR is a federal program, and
        each agency runs its own.
      </p>
      <p>
        SBIR.gov is the program site of the Small Business Administration (SBA). You can
        read its{" "}
        <ExtLink href="https://www.sbir.gov/about">SBIR.gov About page</ExtLink>. We also
        use a Congressional Research Service (CRS) Insight. It is dated July 13, 2026. It
        is a Library of Congress staff product for Congress. It is not law.
      </p>
      <p>
        <em>
          &quot;SBIR provides equity free funding through federal agencies to American
          small businesses&quot;
        </em>{" "}
        (SBIR.gov).
      </p>
      <p>That is the official line. So it does not take shares in your company.</p>
      <p>
        A federal law was signed on April 13, 2026. It{" "}
        <em>
          &quot;reauthorized the Small Business Innovation Research (SBIR) program, the
          Small Business Technology Transfer (STTR) program, and related pilot efforts
          (e.g., commercialization assistance pilot program and phase flexibility) through
          September 30, 2031&quot;
        </em>{" "}
        (CRS Insight).
      </p>
      <p>
        So Congress has extended the program through September 30, 2031. This came after
        a six month lapse. That says nothing about any agency&apos;s schedule.
      </p>
      <h2 id={H["What is SBIR, and who pays for it?"]}>
        What is SBIR, and who pays for it?
      </h2>
      <p>
        SBIR is a program run by federal agencies. They set aside part of their research
        money for small businesses. The SBA coordinates it, and each agency runs its own
        program.
      </p>
      <p>
        The CRS Insight says:{" "}
        <em>&quot;Currently, 11 federal agencies operate SBIR programs&quot;</em> (CRS
        Insight).
      </p>
      <p>
        That is eleven agencies. Each has its own program. The program has three phases
        (CRS Insight, paraphrased).
      </p>
      <p>
        One of the program&apos;s four stated goals is to{" "}
        <em>
          &quot;increase the use of small businesses in addressing federal research and
          development (R&D) needs&quot;
        </em>{" "}
        (CRS Insight).
      </p>
      <p>
        So the government wants small companies to help with its research needs.
      </p>
      <TableWrap caption="Question, short answer, and source">
        <table>
          <caption>Question, short answer, and source</caption>
          <thead>
            <tr>
              <th>Question</th>
              <th>Short answer</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Question">Who runs it?</td>
              <td data-label="Short answer">
                Federal agencies, each with its own program. The SBA coordinates it.
              </td>
              <td data-label="Source">CRS Insight; SBIR.gov</td>
            </tr>
            <tr>
              <td data-label="Question">What does it fund?</td>
              <td data-label="Short answer">
                Research and development at small businesses
              </td>
              <td data-label="Source">CRS Insight; SBIR.gov</td>
            </tr>
            <tr>
              <td data-label="Question">
                Does it take shares in your company?
              </td>
              <td data-label="Short answer">
                No. SBIR.gov calls it equity free funding.
              </td>
              <td data-label="Source">SBIR.gov</td>
            </tr>
            <tr>
              <td data-label="Question">Is the program still running?</td>
              <td data-label="Short answer">
                Congress reauthorized it through September 30, 2031.
              </td>
              <td data-label="Source">CRS Insight</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        Each agency sets its own schedule and rules inside the program. Read a current
        solicitation.
      </p>
      <p>
        Our reading: SBIR is money for research work, paid through federal agencies.
      </p>
      <h2
        id={
          H[
            "Can a venture fund own part of a company that gets SBIR funding?"
          ]
        }
      >
        Can a venture fund own part of a company that gets SBIR funding?
      </h2>
      <p>
        Some venture ownership is allowed, with conditions. SBIR.gov says venture capital
        operating companies, hedge funds, and private equity firms can hold minority shares
        so long as they do not control the company. Size limits also apply. Check the rule
        for your own case.
      </p>
      <p>
        The check is made when the award is made. Minority means less than half. These
        three kinds are the program&apos;s own terms. They may not cover every venture fund
        (our reading).
      </p>
      <p>
        The SBIR.gov FAQ says:{" "}
        <em>
          &quot;Venture capital operating companies, hedge funds and private equity firms
          are allowed to hold minority shares of SBIR/STTR awardee so long as they do not
          have control of the awardee company&quot;
        </em>{" "}
        (SBIR.gov).
      </p>
      <p>
        The FAQ adds that the investor&apos;s tie to the company must not put the company
        over the size limit.
      </p>
      <p>
        The federal rule is 13 CFR 121.702. Its text is on eCFR, an unofficial copy. You
        can read the{" "}
        <ExtLink href="https://www.ecfr.gov/current/title-13/chapter-I/part-121/subpart-A/subject-group-ECFRb7921b3fcf04228/section-121.702">
          federal rule on eCFR
        </ExtLink>
        .
      </p>
      <p>
        Here is how the rule starts.{" "}
        <em>
          &quot;To be eligible for award of funding agreements in SBA&apos;s SBIR and STTR
          programs, a business concern must meet the requirements below at the time of
          award of an SBIR or STTR Phase I or Phase II funding agreement&quot;
        </em>{" "}
        (federal rule, 13 CFR 121.702).
      </p>
      <p>So the test is checked at the time of award.</p>
      <p>
        <em>
          &quot;An SBIR or STTR awardee, together with its affiliates, must not have more
          than 500 employees.&quot;
        </em>{" "}
        (federal rule, 13 CFR 121.702)
      </p>
      <p>So the 500 employee count includes affiliates.</p>
      <p>
        Our reading: ownership is a legal test. Read the rule and the solicitation with
        your lawyer.
      </p>
      <h2 id={H["What if venture funds own most of your company?"]}>
        What if venture funds own most of your company?
      </h2>
      <p>
        It is a different test. One main test in the rule is this. More than half of the
        company must be owned and controlled by U.S. citizens or permanent residents, or by
        certain other small businesses (paraphrased from the federal rule). For SBIR only,
        some agencies make awards to companies owned more than half by several of those
        three kinds of investors. Each agency chooses this for itself.
      </p>
      <p>
        SBIR.gov lists which agencies do. In that case, the rule says no single such
        investor may own more than half. One exception is an investor that is itself a
        small business owned and controlled by U.S. citizens or permanent residents
        (paraphrased from the federal rule).
      </p>
      <p>
        The SBIR.gov FAQ adds one more point. These investors must be organized in the
        United States. They must also have a place of business there (paraphrased).
      </p>
      <p>
        Whether your company is in this group is a question for your lawyer. The answer can
        differ by agency.
      </p>
      <h2
        id={
          H["What does SBIR pay for, and what changed in 2026?"]
        }
      >
        What does SBIR pay for, and what changed in 2026?
      </h2>
      <p>
        SBIR pays for R&D projects. Our reading: it may not cover every cost of growing a
        company. The 2026 law also added new checks and proposal limits.
      </p>
      <p>
        The CRS Insight describes two changes in the law (paraphrased). First, the law
        directs agencies to look at security risk. That includes required disclosures. They
        cover a company&apos;s past and current funding sources and affiliations.
      </p>
      <p>
        Second, beginning in fiscal year 2027, each agency must set a limit. It covers how
        many Phase I and Phase II proposals a company can submit in a fiscal year. These
        are two of the three phases.
      </p>
      <p>
        Our reading: an award is federal money, and getting paid has its own steps. Here
        is{" "}
        <Link href="/blog/sam-registration-expired-government-payment">
          our post on SAM registration and payment
        </Link>
        .
      </p>
      <p>
        Our reading: SBIR is one way to fund research work. Some companies use more than
        one source of funding.
      </p>
      <h2
        id={
          H[
            "What should you work out first before you look at SBIR?"
          ]
        }
      >
        What should you work out first before you look at SBIR?
      </h2>
      <p>
        Our reading: start with three short steps. Write down who owns what in your
        company, and read the rule and a current agency solicitation. Read your company
        papers with your lawyer and your board.
      </p>
      <p>
        Count your people too, and include any affiliate. Do this before you decide
        anything. Then see all your options side by side:{" "}
        <Link href="/blog/options-if-you-cant-raise-next-round">
          our overview of options when the next round is not coming
        </Link>
        .
      </p>
      <h2
        id={
          H["What is the next step if you want capital to keep growing?"]
        }
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        You can fund growth with your own cash, with another venture round, with SBIR
        funding if you qualify, with other outside capital, or with a mix. One of these
        options is growth capital. Lambda Capital offers this type of financing, helping
        companies go from a venture style business to a profitable, cash flow style
        business.
      </p>
      <p>
        Growth capital is money from an investor to fund growth in a company that is
        profitable or working toward profit, without planning on more venture rounds (our
        term).
      </p>
      <p>Our view at Lambda Capital: know the rule, then choose your path.</p>
      <p>
        Write down who owns what (our reading). Read the rule (our reading). Read your
        papers with your lawyer and your board (our reading).
      </p>
      <p>
        Know the rule, then choose your path. If you want to talk through the capital you
        need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST.slug}`}>
            Investors if venture funds won't
          </Link>
        </li>
        <li>
          <Link href={`/blog/${HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST.slug}`}>
            Fund growth without another venture round
          </Link>
        </li>
        <li>
          <Link href={`/blog/${SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_POST.slug}`}>
            Self funded growth for government contractors
          </Link>
        </li>
      </ul>
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax advice.
          SBIR eligibility is a legal test. Read the federal rule and the agency
          solicitation with your lawyer.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_POST.slug}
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