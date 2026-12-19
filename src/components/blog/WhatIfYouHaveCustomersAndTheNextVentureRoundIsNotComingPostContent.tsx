import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_FAQ,
  WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_HEADINGS,
  WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function WhatIfYouHaveCustomersAndTheNextVentureRoundIsNotComingPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        An SEC staff glossary says Series A often supports a company with an initial
        customer base and proof of concept. Having customers is not the same as having
        the next venture round. You can still choose how to fund growth.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        Your company has customers. The next venture round is not coming. We explain what
        that means, what the official words say, and what you can still choose. You may
        lead a venture backed software company. It may be in GovTech.
      </p>
      <p>
        We use an SEC staff glossary. It is not a Commission view or rule.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            You can have customers when the next venture round is not coming.
          </li>
          <li>
            An SEC staff glossary says Series A often supports a company with an initial
            customer base and proof of concept.
          </li>
          <li>
            Having customers is not the same as having the next venture round.
          </li>
          <li>
            The same glossary says capital in a seed round may be used for product
            development and market research.
          </li>
          <li>You can still choose how to fund growth.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        You can have customers when the next venture round is not coming. Having customers
        is not the same as having the next venture round. You can still choose how to fund
        growth.
      </p>
      <h2
        id={
          H[
            "What does it mean if you have customers and the next venture round is not coming?"
          ]
        }
      >
        What does it mean if you have customers and the next venture round is not coming?
      </h2>
      <p>
        It means people or organizations buy your product or service, but the next venture
        round you expected is not coming. Your customers and that round are two different
        things.
      </p>
      <p>
        A venture round is a funding round. In it, venture funds put money into a
        company.
      </p>
      <p>
        We read it this way: the customers are part of the business. Whether the next
        venture round comes is a separate question.
      </p>
      <h2
        id={
          H["What does an SEC staff glossary say Series A often supports?"]
        }
      >
        What does an SEC staff glossary say Series A often supports?
      </h2>
      <p>
        An SEC staff glossary says Series A often supports a company with an initial
        customer base and proof of concept. The glossary also says the use of proceeds
        varies. It says often, not always.
      </p>
      <p>
        An initial customer base is a company&apos;s first customers. Proof of concept is
        early proof that the product works and that customers want it.
      </p>
      <p>The glossary lists common uses of Series rounds. Here is its line on Series A.</p>
      <p>
        <em>
          &quot;Series A often supports a company with an initial customer base and proof of
          concept.&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        In plain words, Series A money often supports a company with its first customers
        and proof of concept.
      </p>
      <p>
        We read it this way: this line is about what Series A money often supports. It
        does not say your company needs a Series A.
      </p>
      <h2 id={H["What may capital in a seed round be used for?"]}>
        What may capital in a seed round be used for?
      </h2>
      <p>
        The same glossary says capital in a seed round may be used for product development
        and market research. It says may, not always.
      </p>
      <p>
        The glossary&apos;s seed round entry says the seed round is typically a
        company&apos;s first funding round. Then it says this.
      </p>
      <p>
        <em>
          &quot;Capital at this stage may be used for product development and market
          research.&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        In plain words, seed money may pay for building the product and learning about the
        market.
      </p>
      <h2
        id={
          H[
            "What can you still choose if you have customers and the next round is not coming?"
          ]
        }
      >
        What can you still choose if you have customers and the next round is not coming?
      </h2>
      <p>
        You can still choose how to fund growth. The next venture round is not the only
        path.
      </p>
      <p>
        See{" "}
        <Link href="/blog/options-if-you-cant-raise-next-round">
          our overview of options when the next round is not coming
        </Link>
        . That post lists the options at a high level.
      </p>
      <TableWrap caption="Table 1: A made up example of having customers with and without the next venture round">
        <table>
          <caption>
            Table 1: A made up example of having customers with and without the next venture
            round
          </caption>
          <thead>
            <tr>
              <th />
              <th>Has customers, next venture round coming</th>
              <th>Has customers, next venture round not coming</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="">Does the company have customers?</td>
              <td data-label="Has customers, next venture round coming">Yes</td>
              <td data-label="Has customers, next venture round not coming">Yes</td>
            </tr>
            <tr>
              <td data-label="">Is the next venture round coming?</td>
              <td data-label="Has customers, next venture round coming">Yes</td>
              <td data-label="Has customers, next venture round not coming">No</td>
            </tr>
            <tr>
              <td data-label="">Can you still choose how to fund growth?</td>
              <td data-label="Has customers, next venture round coming">Yes</td>
              <td data-label="Has customers, next venture round not coming">Yes</td>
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
            "What should you work out first if you have customers and the next round is not coming?"
          ]
        }
      >
        What should you work out first if you have customers and the next round is not
        coming?
      </h2>
      <p>
        Start with facts about your customers and your company papers.
      </p>
      <p>Three short steps:</p>
      <ul>
        <li>Write down who your customers are and what they buy.</li>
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
        Our view at Lambda Capital: Having customers is not the same as having the next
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
          WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_FAQ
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
          WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_POST.slug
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