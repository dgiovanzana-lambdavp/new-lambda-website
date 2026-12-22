import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_FAQ,
  ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_HEADINGS,
  ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function AreDownRoundsAtRecordHighLevelsASignAboutYourCompanyPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        An SEC staff report says down rounds reached record high levels. Record
        high down rounds in the market are not a sign about your company. You can
        still choose how to fund growth.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        You may lead a venture backed software company, perhaps in GovTech. Your
        next venture round may not be coming. You may also hear that down rounds
        are at record high levels. The SEC staff report we cite is not a
        Commission view or rule.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>An SEC staff report says down rounds reached record high levels.</li>
          <li>That line describes the venture market, not your company.</li>
          <li>
            Record high down rounds in the market are not a sign about your
            company.
          </li>
          <li>You can still choose how to fund growth.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        Record high down rounds in the market are not a sign about your company.
        You can still choose how to fund growth.
      </p>
      <h2
        id={
          H["Are down rounds at record high levels a sign about your company?"]
        }
      >
        Are down rounds at record high levels a sign about your company?
      </h2>
      <p>
        No. How common down rounds are across the market and what your company
        does next are separate questions.
      </p>
      <h2 id={H["What does an SEC staff report say about down rounds?"]}>
        What does an SEC staff report say about down rounds?
      </h2>
      <p>An SEC staff report says down rounds reached record high levels.</p>
      <p>
        <em>&quot;Down rounds reached record high levels.&quot;</em> (SEC staff
        report)
      </p>
      <p>
        We read it this way: the line gives no date range and no number.
      </p>
      <h2
        id={
          H[
            "Does a market of record high down rounds say anything about your company?"
          ]
        }
      >
        Does a market of record high down rounds say anything about your company?
      </h2>
      <p>
        The report describes the venture market. It does not describe your
        company, and it does not say whether your next round will come.
      </p>
      <h2
        id={
          H[
            "What can you still choose if down rounds are at record high levels?"
          ]
        }
      >
        What can you still choose if down rounds are at record high levels?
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
      <TableWrap caption="Table 1: A made up example of the venture market and your company">
        <table>
          <caption>
            Table 1: A made up example of the venture market and your company
          </caption>
          <thead>
            <tr>
              <th />
              <th>The venture market</th>
              <th>Your company</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="">
                Does the report describe down round levels here?
              </td>
              <td data-label="The venture market">Yes</td>
              <td data-label="Your company">No</td>
            </tr>
            <tr>
              <td data-label="">Can you still choose how to fund growth?</td>
              <td data-label="The venture market">Not the question</td>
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
            "What should you work out first if down rounds are at record high levels?"
          ]
        }
      >
        What should you work out first if down rounds are at record high levels?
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
        Our view at Lambda Capital: Record high down rounds in the market are
        not a sign about your company. You can still choose how to fund growth.
        Know your plan, then choose your path.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq
        items={
          ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_FAQ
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
          ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_POST.slug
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