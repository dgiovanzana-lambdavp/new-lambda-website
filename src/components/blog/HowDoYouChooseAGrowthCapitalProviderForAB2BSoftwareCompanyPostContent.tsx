import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_FAQ,
  HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_HEADINGS,
  HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function HowDoYouChooseAGrowthCapitalProviderForAB2BSoftwareCompanyPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        When your next venture round may not be coming, growth capital is one
        alternative to venture capital for a B2B software company. Growth capital
        is money from an investor to fund growth. Choose a provider by fit:
        whether it invests in your industry, at your stage, and at the size you
        need, and whether you would be comfortable working with it.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        You may lead a venture backed software company, perhaps in GovTech, with
        steady customers and growth that does not need a venture pace. Your next
        venture round may not be coming. You may now be looking at growth capital
        and wondering how to choose a provider.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            Growth capital is money from an investor to fund growth in a company
            that is profitable or working toward profit.
          </li>
          <li>
            Start with fit: check whether the provider invests in your industry,
            at your stage, and at the size you need.
          </li>
          <li>
            Investors at later stages may expect some oversight of how the
            business runs, so choose a provider you are comfortable working with.
          </li>
          <li>
            A provider typically studies your company before it invests, and you
            can learn how it works with founders before you decide.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        Choose a growth capital provider by fit. Check whether it invests in your
        industry, at your stage, and at the size you need, and whether you would
        be comfortable working with it.
      </p>
      <h2
        id={
          H[
            "How do you choose a growth capital provider for a B2B software company?"
          ]
        }
      >
        How do you choose a growth capital provider for a B2B software company?
      </h2>
      <p>
        Start with fit, not with a list of names. We read it this way: the right
        provider funds companies like yours, for the growth you plan, and is one
        you would be comfortable working with after the money is in.
      </p>
      <h2 id={H["What is growth capital?"]}>What is growth capital?</h2>
      <p>
        Growth capital is money from an investor to fund growth. It is for
        companies that are profitable or working toward profit. They do not plan
        on more venture rounds.
      </p>
      <p>
        Growth capital fits a company that wants to keep growing and move toward
        a profitable, cash flow style business. For how it compares with other
        options, read{" "}
        <Link href="/blog/which-alternative-to-venture-capital-fits-your-b2b-software-company">
          which alternative to venture capital fits your B2B software company
        </Link>
        .
      </p>
      <h2 id={H["Does the provider invest in companies like yours?"]}>
        Does the provider invest in companies like yours?
      </h2>
      <p>
        Check three things: your industry, your stage, and the size of investment
        you need.
      </p>
      <p>
        The SEC staff building block on raising later stage capital lists
        questions for founders to consider. They include whether potential
        investors specialize in your industry, whether they typically invest at
        your stage, and whether the amount you are seeking is in line with what
        the investor typically invests. The same page notes that many funds have
        policies on minimum investment size and on the growth stage of the
        companies they invest in. The SEC staff glossary adds that some venture
        capital firms specialize in particular industries or in companies at a
        certain stage. Both are staff materials, not rules of the Securities and
        Exchange Commission.
      </p>
      <p>
        For a GovTech company, industry fit can include how well the provider
        understands government customers and long payment cycles.
      </p>
      <h2 id={H["Will you be comfortable working with the provider?"]}>
        Will you be comfortable working with the provider?
      </h2>
      <p>Choose a provider you are comfortable working with.</p>
      <p>
        The SEC staff building block notes that investors at later fundraising
        stages may expect some degree of operational oversight, and it points
        to:
      </p>
      <p>
        <em>
          &quot;the importance of working with investors with whom you feel
          comfortable&quot; (SEC staff building block)
        </em>
      </p>
      <h2
        id={
          H[
            "What will a growth capital provider want to see from your company?"
          ]
        }
      >
        What will a growth capital provider want to see from your company?
      </h2>
      <p>Expect the provider to study your company before it invests.</p>
      <p>
        The SEC staff glossary says prospective investors typically evaluate an
        investment opportunity through a due diligence review of legal and
        financial disclosures. It adds that investors may use a standard
        checklist, ask for access to information, and meet with management to
        ask questions. Have your financial statements, customer contracts, and
        company papers ready.
      </p>
      <h2
        id={H["How can you learn how a provider works with founders?"]}
      >
        How can you learn how a provider works with founders?
      </h2>
      <p>Ask to speak with founders of companies the provider has backed.</p>
      <p>
        The SEC staff glossary calls an operating company that has received an
        investment from a fund a portfolio company. The founders who lead a
        provider&apos;s portfolio companies can tell you how it works with them
        after it invests.
      </p>
      <TableWrap caption="Table 1: Questions to ask when choosing a growth capital provider">
        <table>
          <caption>
            Table 1: Questions to ask when choosing a growth capital provider
          </caption>
          <thead>
            <tr>
              <th>Question</th>
              <th>What it tells you</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Question">
                Does the provider invest in your industry?
              </td>
              <td data-label="What it tells you">
                Whether it knows companies like yours
              </td>
            </tr>
            <tr>
              <td data-label="Question">Does it invest at your stage?</td>
              <td data-label="What it tells you">
                Whether your company fits its focus
              </td>
            </tr>
            <tr>
              <td data-label="Question">
                Is the amount you need in line with what it usually invests?
              </td>
              <td data-label="What it tells you">
                Whether your plan fits its typical investment
              </td>
            </tr>
            <tr>
              <td data-label="Question">
                Would you be comfortable working with it?
              </td>
              <td data-label="What it tells you">
                How working together may feel after the money is in
              </td>
            </tr>
            <tr>
              <td data-label="Question">
                Can you speak with founders it has backed?
              </td>
              <td data-label="What it tells you">
                How it works with founders after it invests
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        This table is a general guide. It lists questions to consider, not an
        offer or your terms.
      </p>
      <h2
        id={
          H[
            "What should you work out first before you talk with growth capital providers?"
          ]
        }
      >
        What should you work out first before you talk with growth capital
        providers?
      </h2>
      <p>
        Start with the growth you want to fund and how much capital it needs.
      </p>
      <p>
        Write down the growth plan and what the money would pay for. Then list
        the providers you are considering and check each one against the
        questions in Table 1. After that, read your company papers with your
        lawyer and your board.
      </p>
      <p>
        For a look at how to read the contracts and promises behind a financing,
        read{" "}
        <Link href="/blog/google-backstop-terawulf-fluidstack-data-center-notes">
          our notes on a data center deal where each promise starts on its own
          date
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
        Our view at Lambda Capital: the right growth capital provider fits your
        industry, your stage, and the growth you plan to fund. Check that fit
        first, then see which provider suits you.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq
        items={
          HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_FAQ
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
          HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_POST.slug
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