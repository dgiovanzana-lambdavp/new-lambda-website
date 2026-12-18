import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_FAQ,
  WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_HEADINGS,
  WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function WhatIfYouAreStillGrowingAndTheNextVentureRoundIsNotComingPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        An SEC staff report says mature and later stage businesses are generally growing.
        Your company can still be growing when the next venture round is not coming. You
        can still choose how to fund that growth.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        Your company is still growing. The next venture round is not coming. We explain
        what that means, what the official words say, and what you can still choose. You
        may lead a venture backed software company. It may be in GovTech.
      </p>
      <p>
        We use two SEC staff documents. One is a report for fiscal year 2025. The other is
        a glossary. They are not Commission views or rules. The report&apos;s figures come
        from public filings and third party data. Newer data may differ.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            Your company can still be growing when the next venture round is not coming.
          </li>
          <li>
            An SEC staff report says mature and later stage businesses are generally
            growing. They are looking for larger amounts of capital.
          </li>
          <li>
            The report names uses such as running at a larger size and new product lines.
          </li>
          <li>
            An SEC staff glossary says Series C often supports companies optimizing
            operations before a future public offering.
          </li>
          <li>You can still choose how to fund growth.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        Your company can still be growing when the next venture round is not coming. Still
        growing is not the same as waiting on the next venture round. You can still choose
        how to fund that growth.
      </p>
      <h2
        id={
          H[
            "What does it mean if you are still growing and the next venture round is not coming?"
          ]
        }
      >
        What does it mean if you are still growing and the next venture round is not
        coming?
      </h2>
      <p>
        It means the business keeps growing. But the next venture round you expected is not
        coming. Growth and that round are not the same thing.
      </p>
      <p>Still growing means your revenue, customers, or product keep growing.</p>
      <p>
        A venture round is a funding round. In it, venture funds put money into a company.
      </p>
      <p>We read it this way: the company can keep selling and building product.</p>
      <h2
        id={
          H["What does the SEC staff report say about mature businesses and growth?"]
        }
      >
        What does the SEC staff report say about mature businesses and growth?
      </h2>
      <p>
        The report says mature and later stage businesses are generally growing. They are
        looking for larger amounts of capital. It says what the capital is for.
      </p>
      <p>
        The report has a life cycle table. One column is for mature and later stage
        businesses. These are companies past their early years. The next sentence sits in
        that column. In it, these businesses means those companies.
      </p>
      <p>
        <em>
          &quot;These businesses are generally growing and looking for larger amounts of
          capital to fund operations of scale, ventures into new product lines, and
          preparation for public markets.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>
        In plain words, it names uses such as new product lines and getting ready for
        public markets. It also names operations of scale. That means running the business
        at a larger size.
      </p>
      <h2 id={H["What does a later venture round often support?"]}>
        What does a later venture round often support?
      </h2>
      <p>
        An SEC staff glossary says Series C often supports companies optimizing operations
        before a future public offering. It says the use of the money varies. You may not
        plan a public offering.
      </p>
      <p>The glossary lists common uses of a Series C. It says this.</p>
      <p>
        <em>
          &quot;Series C often supports companies optimizing operations in preparation of a
          future initial public offering.&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        In plain words, the aim is getting ready for a future public offering. It says
        often, not always.
      </p>
      <p>
        We read it this way: a common use of a later round does not decide your growth.
      </p>
      <h2
        id={
          H[
            "What can you still choose if you are still growing and the next round is not coming?"
          ]
        }
      >
        What can you still choose if you are still growing and the next round is not
        coming?
      </h2>
      <p>
        You can still choose how to fund that growth. The next venture round is not the
        only path.
      </p>
      <p>
        See{" "}
        <Link href="/blog/options-if-you-cant-raise-next-round">
          our overview of options when the next round is not coming
        </Link>
        . That post lists the options at a high level.
      </p>
      <TableWrap caption="Table 1: A made up example of still growing with and without the next venture round">
        <table>
          <caption>
            Table 1: A made up example of still growing with and without the next venture
            round
          </caption>
          <thead>
            <tr>
              <th />
              <th>Still growing, next venture round coming</th>
              <th>Still growing, next venture round not coming</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="">Is the company still growing?</td>
              <td data-label="Still growing, next venture round coming">Yes</td>
              <td data-label="Still growing, next venture round not coming">Yes</td>
            </tr>
            <tr>
              <td data-label="">Is the next venture round coming?</td>
              <td data-label="Still growing, next venture round coming">Yes</td>
              <td data-label="Still growing, next venture round not coming">No</td>
            </tr>
            <tr>
              <td data-label="">Can you still choose how to fund growth?</td>
              <td data-label="Still growing, next venture round coming">Yes</td>
              <td data-label="Still growing, next venture round not coming">Yes</td>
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
            "What should you work out first if you are still growing and the next round is not coming?"
          ]
        }
      >
        What should you work out first if you are still growing and the next round is not
        coming?
      </h2>
      <p>
        Start with facts about the growth you want to fund and your company papers.
      </p>
      <p>Three short steps:</p>
      <ul>
        <li>Write down the growth you want to fund, in plain words.</li>
        <li>Read your company papers with your lawyer and your board.</li>
        <li>List the places money for the company can come from.</li>
      </ul>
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
        Our view at Lambda Capital: Still growing is not the same as waiting on the next
        venture round. You can still choose how to fund growth. Know your plan, then choose
        your path.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq
        items={
          WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_FAQ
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
          WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_POST.slug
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