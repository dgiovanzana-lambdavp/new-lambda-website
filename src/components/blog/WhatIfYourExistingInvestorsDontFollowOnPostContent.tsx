import type { ReactNode } from "react";
import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST,
  WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_FAQ,
  WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_HEADINGS,
  WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_POST,
  WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST,
  WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_HEADINGS.map((h) => [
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

export default function WhatIfYourExistingInvestorsDontFollowOnPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        A follow on is when an investor who already invested in your company puts in more
        money. That happens in a later round. Your existing investors are not following on.
        Your company still has its customers, staff, product, and owners. The investor may
        have its own reasons. It is not a verdict on your company.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        Your existing investors are not following on. We explain the words. We also show
        what does and does not change. You may lead a venture backed software company. It
        may be in GovTech.
      </p>
      <p>
        We use two SEC staff documents. They are not Commission rules. Newer data may
        differ. One is{" "}
        <ExtLink href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/early-stage-investors">
          an SEC staff resource on early stage investors
        </ExtLink>
        . The other is an SEC staff report for fiscal year 2025. Its figures come from
        public filings and third party data. The Commission has expressed no view on the
        report.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            A follow on is when an existing investor puts in more money later.
          </li>
          <li>Many venture funds invest again in companies they back.</li>
          <li>
            If your existing investors do not follow on, your company still has its
            customers, staff, product, and owners.
          </li>
          <li>
            The investor may have its own reasons, such as its fund&apos;s plans.
          </li>
          <li>Know your plan, then choose your path.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        If your existing investors do not follow on, your company keeps running. It still
        has its customers, staff, product, and owners. The investor may have its own
        reasons, such as its fund&apos;s plans. We read it this way: that choice is about
        the investor. It is not a verdict on your company.
      </p>
      <h2 id={H["What is a follow on?"]}>What is a follow on?</h2>
      <p>
        A follow on is when an investor who already invested in your company puts in more
        money. That happens in a later round. It is sometimes called a follow on round.
        These are our plain words.
      </p>
      <p>Existing investors own part of your company. These are our plain words too.</p>
      <p>
        A bridge round is a small raise to carry the company to a later round. It often
        comes from existing investors. So a bridge is often a kind of follow on.
      </p>
      <h2
        id={
          H["Do venture funds invest again in companies they already back?"]
        }
      >
        Do venture funds invest again in companies they already back?
      </h2>
      <p>
        Many do. An SEC staff resource says many venture funds invest again in companies
        they back. A portfolio company is one a fund has backed.
      </p>
      <p>
        VC means venture capital. The resource says VC funds invest in companies at many
        stages. Then it says this.
      </p>
      <p>
        <em>
          &quot;Many invest repeatedly in their portfolio companies when these companies
          seek to raise subsequent rounds of capital.&quot;
        </em>{" "}
        (SEC staff resource)
      </p>
      <p>
        In plain words, many venture funds add money when a firm they back raises again.
        Many does not mean all.
      </p>
      <h2 id={H["What if your existing investors don't follow on?"]}>
        What if your existing investors don&apos;t follow on?
      </h2>
      <p>
        Your company keeps running. It still has its customers, staff, product, and owners.
        We read it this way: no new shares are sold in a round that does not happen. So
        owners stay the same from that alone. What does change is that the new money from
        that investor does not come in.
      </p>
      <TableWrap caption="Table 1: A made up example of what changes if existing investors do not follow on">
        <table>
          <caption>
            Table 1: A made up example of what changes if existing investors do not follow
            on
          </caption>
          <thead>
            <tr>
              <th />
              <th>If existing investors follow on</th>
              <th>If they do not follow on</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="">The company&apos;s customers, staff, and product</td>
              <td data-label="If existing investors follow on">Stay the same</td>
              <td data-label="If they do not follow on">Stay the same</td>
            </tr>
            <tr>
              <td data-label="">The owners</td>
              <td data-label="If existing investors follow on">
                May change if new shares are sold
              </td>
              <td data-label="If they do not follow on">Stay the same</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        This example is made up. It shows what does and does not change, not your numbers.
      </p>
      <h2 id={H["Does that mean your company is the problem?"]}>
        Does that mean your company is the problem?
      </h2>
      <p>
        Not by itself. We read it this way: the investor may have its own reasons, such as
        its fund&apos;s plans. That choice is about the investor. It is not a verdict on
        your company.
      </p>
      <p>
        Here is{" "}
        <Link href="/blog/what-happens-to-preferred-stock-if-you-stop-raising">
          our post on what happens to preferred stock if you stop raising
        </Link>
        . It explains why existing investors care whether you keep raising.
      </p>
      <h2
        id={
          H[
            "What does the SEC data show about money for existing portfolio companies?"
          ]
        }
      >
        What does the SEC data show about money for existing portfolio companies?
      </h2>
      <p>
        In the first quarter of 2025, more venture money went to companies that funds
        backed. New investments fell. That is about the market. It is not about any one
        investor or company.
      </p>
      <p>
        The line comes from the SEC staff report. It is in the report&apos;s section on
        how venture investment is changing. VC means venture capital. Here is the line.
      </p>
      <p>
        <em>
          &quot;During the first quarter of 2025, VC investments into existing portfolio
          companies increased, while new investments fell.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>
        In plain words, early in 2025, more venture money went to firms that funds backed.
        Less went to new ones. It says nothing about one investor or one company.
      </p>
      <h2
        id={
          H[
            "What should you work out first if your existing investors are not following on?"
          ]
        }
      >
        What should you work out first if your existing investors are not following on?
      </h2>
      <p>
        Start with facts. Write down what changed and when. Then read your company papers.
        See what they say about later rounds.
      </p>
      <p>Here are three short steps:</p>
      <ul>
        <li>Write down what changed and when.</li>
        <li>
          Check your company papers on later rounds, with your lawyer and your board.
        </li>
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
        If your existing investors are not following on, you can still choose how to fund
        growth.
      </p>
      <p>
        You can fund growth with your own cash, with another venture round, with other
        outside capital, or with a mix. One of these options is growth capital. Lambda
        Capital offers this type of financing, helping companies go from a venture style
        business to a profitable, cash flow style business.
      </p>
      <p>
        Growth capital is money from an investor to fund growth. It is for companies that
        are profitable or working toward profit. They do not plan on more venture rounds
        (our term).
      </p>
      <p>
        Our view at Lambda Capital: An investor&apos;s choice to follow on is about that
        investor. It is not a verdict on your company. Know your plan, then choose your
        path.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_POST.slug}`}>
            Why venture rounds take longer
          </Link>
        </li>
        <li>
          <Link href={`/blog/${WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST.slug}`}>
            Investors if venture funds won't
          </Link>
        </li>
        <li>
          <Link href={`/blog/${OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST.slug}`}>
            Options if you can't raise your next round
          </Link>
        </li>
      </ul>
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax advice.
          Read your company papers with your lawyer.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_POST.slug}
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