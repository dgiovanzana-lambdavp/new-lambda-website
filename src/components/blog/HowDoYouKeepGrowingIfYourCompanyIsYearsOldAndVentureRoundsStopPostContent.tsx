import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_FAQ,
  HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_HEADINGS,
  HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function HowDoYouKeepGrowingIfYourCompanyIsYearsOldAndVentureRoundsStopPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        An SEC staff report says that in 2024, the median age of a company raising Series
        D+ reached 9.7 years. A company&apos;s age and the next venture round are separate
        questions. You can still choose how to fund growth.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        Your company is years old, and venture rounds have stopped. You may lead a venture
        backed software company, perhaps in GovTech. Two SEC staff documents speak to the
        age of companies raising a later round and to where VC funds invest. Neither is a
        Commission view or rule.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            A company that is years old can keep growing when venture rounds stop.
          </li>
          <li>
            An SEC staff report says that in 2024, the median age of a company raising
            Series D+ reached 9.7 years.
          </li>
          <li>
            A company&apos;s age and the next venture round are separate questions.
          </li>
          <li>
            An SEC staff resource says VC funds invest in companies across their growth
            life cycle, from Series A through their public offering.
          </li>
          <li>You can still choose how to fund growth.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        A company that is years old can keep growing when venture rounds stop. A
        company&apos;s age and the next venture round are separate questions. You can still
        choose how to fund growth.
      </p>
      <h2
        id={
          H[
            "What does it mean if your company is years old and venture rounds stop?"
          ]
        }
      >
        What does it mean if your company is years old and venture rounds stop?
      </h2>
      <p>
        It means your company has been in business for a number of years, and venture
        rounds have stopped. How long you have been in business and the next venture round
        are two different things.
      </p>
      <h2
        id={
          H[
            "What does an SEC staff report say about the age of companies raising a later venture round?"
          ]
        }
      >
        What does an SEC staff report say about the age of companies raising a later
        venture round?
      </h2>
      <p>
        An SEC staff report says that in 2024, the median age of a company raising Series
        D+ reached 9.7 years. It gives one year, 2024.
      </p>
      <p>
        The report&apos;s section on mature and later stage businesses says it this way,
        and its figures come from public filings and third party data, so newer data may
        differ.
      </p>
      <p>
        <em>
          &quot;In 2024, the median age of a company raising Series D+ reached 9.7
          years.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>We read it this way: the report does not say your company needs a later round.</p>
      <h2
        id={
          H[
            "What does an SEC staff resource say about VC funds and a company's growth life cycle?"
          ]
        }
      >
        What does an SEC staff resource say about VC funds and a company&apos;s growth life
        cycle?
      </h2>
      <p>
        An SEC staff resource says VC funds invest in companies across their growth life
        cycle, from Series A through their public offering. That line describes where VC
        funds invest, not a path every company must take.
      </p>
      <p>The line comes from the resource&apos;s section on venture capital funds.</p>
      <p>
        <em>
          &quot;VC funds invest in companies across their growth life cycle, from Series A
          through their public offering.&quot;
        </em>{" "}
        (SEC staff resource)
      </p>
      <p>
        Both documents describe venture funding. What you can choose is a separate matter.
      </p>
      <h2
        id={
          H[
            "What can you still choose if your company is years old and venture rounds stop?"
          ]
        }
      >
        What can you still choose if your company is years old and venture rounds stop?
      </h2>
      <p>
        You can still choose how to fund growth. The next venture round is not the only
        path.
      </p>
      <p>
        For the options at a high level, see{" "}
        <Link href="/blog/options-if-you-cant-raise-next-round">
          our overview of options when the next round is not coming
        </Link>
        .
      </p>
      <TableWrap caption="Table 1: A made up example of a company that is years old, with and without the next venture round">
        <table>
          <caption>
            Table 1: A made up example of a company that is years old, with and without
            the next venture round
          </caption>
          <thead>
            <tr>
              <th />
              <th>Years old, next venture round coming</th>
              <th>Years old, next venture round not coming</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="">Has the company been in business for years?</td>
              <td data-label="Years old, next venture round coming">Yes</td>
              <td data-label="Years old, next venture round not coming">Yes</td>
            </tr>
            <tr>
              <td data-label="">Is the next venture round coming?</td>
              <td data-label="Years old, next venture round coming">Yes</td>
              <td data-label="Years old, next venture round not coming">No</td>
            </tr>
            <tr>
              <td data-label="">Can you still choose how to fund growth?</td>
              <td data-label="Years old, next venture round coming">Yes</td>
              <td data-label="Years old, next venture round not coming">Yes</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        This example is made up. It shows what does and does not change, not your numbers.
      </p>
      <h2
        id={
          H[
            "What should you work out first if your company is years old and venture rounds stop?"
          ]
        }
      >
        What should you work out first if your company is years old and venture rounds
        stop?
      </h2>
      <p>Start with facts about the growth you want and your company papers.</p>
      <p>
        Write down the growth you want to fund, in plain words. Then read your company
        papers with your lawyer and your board. Last, list the places money for the company
        can come from.
      </p>
      <h2
        id={H["What is the next step if you want capital to keep growing?"]}
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        You can fund growth with your own cash, with another venture round, with other
        outside capital, or with a mix. One of these options is growth capital. Lambda
        Capital offers this type of financing, helping companies go from a venture style
        business to a profitable, cash flow style business.
      </p>
      <p>
        Growth capital is money from an investor to fund growth. It is for companies that
        are profitable or working toward profit. They do not plan on more venture rounds.
      </p>
      <p>
        Our view at Lambda Capital: A company&apos;s age and the next venture round are
        separate questions. You can still choose how to fund growth. Know your plan, then
        choose your path.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq
        items={
          HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_FAQ
        }
      />
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax advice.
          Read your company papers with your lawyer.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={
          HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_POST.slug
        }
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