import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_FAQ,
  WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_HEADINGS,
  WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function WhatHappensIfYouDontGetAllTheFundingYouAskedForPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        An SEC staff report looks at small businesses that sought funding in 2024. It says
        many did not receive all of the funding they asked for. That is about small
        businesses in general. It is not a verdict on your company. You can still choose how
        to fund growth.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        You set out to raise money. Not all of it came in. We explain what that means, what
        the official data says, and what you can still choose. You may lead a venture backed
        software company. It may be in GovTech.
      </p>
      <p>
        We use an SEC staff report. It is not a Commission view or rule. Its figures come
        from public filings and third party data. Newer data may differ.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>Many small businesses did not get all the funding they asked for in 2024.</li>
          <li>&quot;Not all&quot; can mean part of the money, or none of it.</li>
          <li>The report is about small businesses in general.</li>
          <li>It does not say why any one company fell short.</li>
          <li>You can still choose how to fund growth.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        If you don&apos;t get all the funding you asked for, part of the money came in. Or
        none of it did. An SEC staff report says this happened to many small businesses in
        2024. The report does not say why any one company fell short. You can still choose
        how to fund the company and its growth.
      </p>
      <h2
        id={
          H["What does it mean if you don't get all the funding you asked for?"]
        }
      >
        What does it mean if you don&apos;t get all the funding you asked for?
      </h2>
      <p>
        It means the money you set out to raise did not all come in. That can be part of
        it, or none of it.
      </p>
      <p>
        The funding you asked for is the money you set out to raise. For example, that
        could be a venture round. A venture round is a funding round in which venture funds
        put money into a company.
      </p>
      <p>Not all of the funding means part of that money, or none of it.</p>
      <p>
        We read it this way: the company keeps its customers, staff, and product.
      </p>
      <h2 id={H["Is it common not to get all the funding you asked for?"]}>
        Is it common not to get all the funding you asked for?
      </h2>
      <p>
        An SEC staff report looks at small businesses that sought funding in 2024. It says
        many did not receive all of the funding they requested. The report is about small
        businesses in general.
      </p>
      <p>The report says this.</p>
      <p>
        <em>
          &quot;For all pathways, many of the small businesses that sought funding in 2024
          did not receive all of the funding they requested.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>
        In plain words, many small businesses did not get all the money they asked for in
        2024. This was across the ways they seek funding.
      </p>
      <p>The report also says this about entrepreneurs in general.</p>
      <p>
        <em>
          &quot;Ongoing access to capital remains a barrier for entrepreneurs.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>In plain words, getting capital is still hard for many entrepreneurs.</p>
      <h2
        id={
          H[
            "Is not getting all the funding you asked for a verdict on your company?"
          ]
        }
      >
        Is not getting all the funding you asked for a verdict on your company?
      </h2>
      <p>
        No. The report describes many small businesses. It says nothing about why any one
        company did not get all the funding it asked for.
      </p>
      <h2
        id={
          H[
            "What can you still choose if the funding you asked for is not all coming?"
          ]
        }
      >
        What can you still choose if the funding you asked for is not all coming?
      </h2>
      <p>
        You can still choose how to fund the company and its growth. The money you asked
        for is not the only option.
      </p>
      <p>
        See{" "}
        <Link href="/blog/options-if-you-cant-raise-next-round">
          our overview of options when the next round is not coming
        </Link>
        . That post lists the options at a high level.
      </p>
      <TableWrap caption="Table 1: A made up example of funding asked for and funding received">
        <table>
          <caption>
            Table 1: A made up example of funding asked for and funding received
          </caption>
          <thead>
            <tr>
              <th />
              <th>All of the funding you asked for</th>
              <th>Not all of the funding you asked for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="">Did the money you asked for all come in?</td>
              <td data-label="All of the funding you asked for">Yes</td>
              <td data-label="Not all of the funding you asked for">
                No. Part came in, or none did
              </td>
            </tr>
            <tr>
              <td data-label="">
                Do your customers, staff, and product change on their own?
              </td>
              <td data-label="All of the funding you asked for">No</td>
              <td data-label="Not all of the funding you asked for">No</td>
            </tr>
            <tr>
              <td data-label="">Can you still choose how to fund growth?</td>
              <td data-label="All of the funding you asked for">Yes</td>
              <td data-label="Not all of the funding you asked for">Yes</td>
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
            "What should you work out first if you don't get all the funding you asked for?"
          ]
        }
      >
        What should you work out first if you don&apos;t get all the funding you asked
        for?
      </h2>
      <p>Start with facts about the money and your company papers.</p>
      <p>Three short steps:</p>
      <ul>
        <li>Write down how much funding you asked for and how much came in.</li>
        <li>Read your company papers with your lawyer and your board.</li>
        <li>List the places money for the company can come from.</li>
      </ul>
      <h2
        id={
          H["What is the next step if you want capital to keep growing?"]
        }
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        If you don&apos;t get all the funding you asked for, you can still choose how to
        fund growth.
      </p>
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
        Our view at Lambda Capital: Not getting all the funding you asked for is not a
        verdict on your company. You can still choose how to fund growth. Know your plan,
        then choose your path.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_FAQ} />
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax advice.
          Read your company papers with your lawyer.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={
          WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_POST.slug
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