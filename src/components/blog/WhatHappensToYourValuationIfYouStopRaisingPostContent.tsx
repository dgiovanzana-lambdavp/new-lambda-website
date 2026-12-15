import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_FAQ,
  WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_HEADINGS,
  WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_HEADINGS.map((h) => [
    h.text,
    h.id,
  ]),
) as Record<string, string>;

export default function WhatHappensToYourValuationIfYouStopRaisingPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        A valuation is the worth of a company. It can be set by an analyst or agreed by
        the company and its investors. If you stop raising, no new round happens. So
        stopping raising does not, by itself, set a new round valuation. It is not a down
        round.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        The next round is not coming. You wonder what that does to your valuation. We
        explain the words. We show what stopping raising does and does not do. You may
        lead a venture backed software company. It may be in GovTech.
      </p>
      <p>
        We use an SEC staff glossary. It is an SEC staff document. It is not a Commission
        rule.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>A valuation is the worth of a company.</li>
          <li>
            It can be set by an analyst or agreed by the company and its investors.
          </li>
          <li>A round valuation is agreed in a funding round.</li>
          <li>
            If you stop raising, no new round happens. So no new round price is agreed.
          </li>
          <li>Stopping raising is not a down round.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        If you stop raising, no new funding round happens. A round valuation is agreed in
        a funding round. So stopping raising does not, by itself, set a new round valuation.
        A down round is a new round at a lower price per share. Stopping raising is not a
        down round.
      </p>
      <h2 id={H["What is a valuation?"]}>What is a valuation?</h2>
      <p>
        A valuation is the worth of a company. It can be set by an analyst or agreed by
        the company and its investors.
      </p>
      <p>The glossary says it this way.</p>
      <p>
        <em>
          &quot;A company&apos;s valuation, the worth of a company determined by an
          analyst or as agreed upon by the company and its investors, typically establishes
          how much the company and its investors value the company.&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        In plain words, a valuation is what a company is worth. An analyst can set it. Or
        the company and its investors can agree on it.
      </p>
      <p>
        A funding round is when a company raises money from investors on the same or
        similar terms.
      </p>
      <h2
        id={H["How is a valuation tied to a funding round?"]}
      >
        How is a valuation tied to a funding round?
      </h2>
      <p>
        In a funding round, the company and its investors agree on a valuation. It sets how
        much of the company the investor gets for the money.
      </p>
      <p>Equity means ownership. The glossary says this.</p>
      <p>
        <em>
          &quot;The valuation establishes how much equity the investor will receive in
          exchange for its investment.&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        In plain words, the valuation decides how much ownership the investor gets for the
        money it puts in. It is about an investment.
      </p>
      <p>
        We call this a round valuation. In our plain words, it is the valuation agreed in a
        funding round. It belongs to that round.
      </p>
      <h2
        id={
          H["What happens to your valuation if you stop raising?"]
        }
      >
        What happens to your valuation if you stop raising?
      </h2>
      <p>
        No new round happens. So no new round valuation is agreed. Stopping raising does
        not, by itself, set a new round valuation.
      </p>
      <p>
        Stopping raising means deciding not to pursue another priced venture round. That is
        our plain way to say it. It does not mean you cannot take any outside money.
      </p>
      <p>
        We read it this way: the last round&apos;s valuation was agreed for that round. It
        is a fact about that round.
      </p>
      <TableWrap caption="Table 1: A made up example of a new round and stopping raising">
        <table>
          <caption>
            Table 1: A made up example of a new round and stopping raising
          </caption>
          <thead>
            <tr>
              <th></th>
              <th>A new funding round</th>
              <th>You stop raising</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="">Is there a new round?</td>
              <td data-label="A new funding round">Yes</td>
              <td data-label="You stop raising">No</td>
            </tr>
            <tr>
              <td data-label="">Is a new round price agreed?</td>
              <td data-label="A new funding round">Yes, in that round</td>
              <td data-label="You stop raising">No</td>
            </tr>
            <tr>
              <td data-label="">Is it a down round?</td>
              <td data-label="A new funding round">
                Only if the new price is lower than the last round
              </td>
              <td data-label="You stop raising">No</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        This example is made up. It shows what does and does not happen, not your numbers.
      </p>
      <h2
        id={H["Is stopping raising the same as a down round?"]}
      >
        Is stopping raising the same as a down round?
      </h2>
      <p>
        No. A down round is a new funding round priced lower per share than the last one.
        If you stop raising, there is no new round. So there is no new lower price from a
        new round.
      </p>
      <p>
        Here is{" "}
        <Link href="/blog/what-does-a-down-round-do-to-your-ownership">
          our post on what a down round does to your ownership
        </Link>
        . That post explains how a down round changes each owner&apos;s share.
      </p>
      <h2
        id={
          H["What should you work out first if you stop raising?"]
        }
      >
        What should you work out first if you stop raising?
      </h2>
      <p>
        Start with facts. Write down when your last round closed. Read your company papers
        with your lawyer and your board.
      </p>
      <p>Three short steps:</p>
      <ul>
        <li>Write down when your last round closed.</li>
        <li>Read your company papers with your lawyer and your board.</li>
        <li>List the places money for growth can come from.</li>
      </ul>
      <h2
        id={
          H["What is the next step if you want capital to keep growing?"]
        }
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>If you stop raising, you can still choose how to fund growth.</p>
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
        Our view at Lambda Capital: Stopping raising does not, by itself, set a new round
        valuation. It is not a down round. Know your plan, then choose your path.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_FAQ} />
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax advice.
          Read your company papers with your lawyer.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_POST.slug}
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