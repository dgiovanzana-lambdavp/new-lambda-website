import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_FAQ,
  WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_HEADINGS,
  WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_POST,
  WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_POST,
  WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_POST,
  WHAT_IS_A_CAP_TABLE_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_HEADINGS.map((h) => [h.text, h.id]),
) as Record<string, string>;

export default function WhatDoesADownRoundDoToYourOwnershipPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        A down round sells new shares at a lower price per share than your last round. The
        same money then buys more new shares, so every existing owner holds a smaller
        percentage. You usually keep the same number of shares. Your slice gets smaller.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        The round is not coming the way you planned. Someone offers a round at a lower
        price per share than the last one. You ask what it does to the people who already
        own the company. Here is the plain math.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            A down round is a new round priced lower per share than the last one.
          </li>
          <li>New shares equal the money raised divided by the price per share.</li>
          <li>
            A lower price per share means more new shares for the same money.
          </li>
          <li>
            More shares in all means a smaller percentage for every existing owner. You
            usually keep the same number of shares.
          </li>
          <li>
            Run the math on your own cap table. Read your papers with your lawyer and your
            board.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        A down round is a new round priced lower per share than the last one. The same
        money buys more new shares, so each existing owner holds a smaller percentage. You
        usually keep your shares. Your slice gets smaller.
      </p>
      <h3>A few words you will hear</h3>
      <ul>
        <li>Share: one unit of ownership in a company. Stock is made of shares.</li>
        <li>Price per share: what an investor pays for one share.</li>
        <li>
          Funding round: a time when a company raises money from investors on similar
          terms.
        </li>
        <li>
          Down round: a new round priced lower per share than the last one (our term).
        </li>
        <li>
          Flat round: a new round priced the same per share as the last one (our term).
        </li>
        <li>
          Up round: a new round priced higher per share than the last one (our term).
        </li>
        <li>
          Dilution: a smaller percentage ownership for existing owners when a company
          issues new shares.
        </li>
        <li>
          Cap table: a list of who owns the company&apos;s shares and how many each person
          holds, as of a set date.
        </li>
        <li>
          Growth capital: money from an investor to fund growth in a company that is
          profitable or working toward profit, without planning on more venture rounds
          (our term).
        </li>
      </ul>
      <h2 id={H["What is a down round?"]}>What is a down round?</h2>
      <p>
        A down round is a new funding round priced lower per share than the last one (our
        term). Price per share is what an investor pays for one share. A share is one unit
        of ownership.
      </p>
      <p>
        The glossary is SEC staff material, not a Commission rule. It names no down round.
        The line below is its plain account of the usual pattern.
      </p>
      <p>
        <em>
          &quot;A company&apos;s valuation generally increases with each successive funding
          round, and the purchase price per share increases accordingly.&quot;
        </em>{" "}
        (SEC staff glossary) Valuation is what the company and its investors agree the
        company is worth. That is the usual pattern (our reading). A down round is when the
        price per share goes the other way (our reading).
      </p>
      <h2
        id={
          H[
            "How is a down round different from a flat round or an up round?"
          ]
        }
      >
        How is a down round different from a flat round or an up round?
      </h2>
      <p>
        Compare the new price per share with the last round&apos;s price per share. Lower is
        a down round, the same is a flat round, and higher is an up round. All three are
        our terms.
      </p>
      <TableWrap caption="Kind of round, new price per share, and what the same money buys">
        <table>
          <caption>
            Kind of round, new price per share, and what the same money buys
          </caption>
          <thead>
            <tr>
              <th>Kind of round</th>
              <th>New price per share compared with the last round</th>
              <th>What the same money buys</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Kind of round">Up round</td>
              <td data-label="New price per share compared with the last round">
                Higher
              </td>
              <td data-label="What the same money buys">
                Fewer new shares than last time
              </td>
            </tr>
            <tr>
              <td data-label="Kind of round">Flat round</td>
              <td data-label="New price per share compared with the last round">
                The same
              </td>
              <td data-label="What the same money buys">
                The same number of new shares
              </td>
            </tr>
            <tr>
              <td data-label="Kind of round">Down round</td>
              <td data-label="New price per share compared with the last round">
                Lower
              </td>
              <td data-label="What the same money buys">
                More new shares than last time
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        These are our terms. Every round that sells new shares dilutes existing owners
        (our reading). The size of the change is what differs.
      </p>
      <h2
        id={
          H["Why does a lower price per share mean more new shares?"]
        }
      >
        Why does a lower price per share mean more new shares?
      </h2>
      <p>
        The shares you sell come from the money you raise and the price per share. New
        shares equal the money raised divided by the price per share. The lower the price
        per share, the more new shares the same money buys.
      </p>
      <p>
        Here is our example. The last round was $2.00 per share. Say the company raises
        $1,000,000. At $2.00 per share, $1,000,000 buys 500,000 new shares. At $1.00 per
        share, the same $1,000,000 buys 1,000,000 new shares. This is our example, not a
        target, not a usual split, and not what any investor pays.
      </p>
      <p>
        That is why a lower price per share means more dilution for the same money (our
        reading).
      </p>
      <h2
        id={
          H["What does a down round do to your share of the company?"]
        }
      >
        What does a down round do to your share of the company?
      </h2>
      <p>
        Your share gets smaller. Your share is the shares you own divided by all the shares
        after the round. More new shares means a bigger total, so the same shares are a
        smaller percentage.
      </p>
      <p>
        <em>
          &quot;Ownership in the company is determined by the number of shares a person
          owns divided by the total number of shares outstanding.&quot;
        </em>{" "}
        (SEC, Saving and Investing for Students) That is the official formula. Outstanding
        means sold and still held by owners. So &quot;total number of shares
        outstanding&quot; means all the shares.
      </p>
      <p>
        <em>
          &quot;Dilution occurs when a company issues new shares of stock, leaving the
          existing stockholders with a smaller percentage ownership interest in the
          company.&quot;
        </em>{" "}
        (SEC staff glossary) That is dilution. It is a smaller percentage for existing
        owners.
      </p>
      <p>
        Now our example, in full. Existing owners together hold all 5,000,000 shares. The
        last round was $2.00 per share. The company raises $1,000,000. We show three cases:
        $4.00 per share (an up round), $2.00 per share (a flat round), and $1.00 per share
        (a down round).
      </p>
      <p>
        Here are the steps for the down round case. First add 5,000,000 and 1,000,000 to
        get 6,000,000 total shares. Then divide 5,000,000 by 6,000,000. That is about 83.3
        percent.
      </p>
      <p>
        Before the round, existing owners held all of the shares. After it, they hold about
        83.3 percent. The new investors hold about 16.7 percent.
      </p>
      <TableWrap caption="Our example across an up round, flat round, and down round">
        <table>
          <caption>Our example across an up round, flat round, and down round</caption>
          <thead>
            <tr>
              <th>Our example</th>
              <th>Up round</th>
              <th>Flat round</th>
              <th>Down round</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Our example">Price per share</td>
              <td data-label="Up round">$4.00</td>
              <td data-label="Flat round">$2.00</td>
              <td data-label="Down round">$1.00</td>
            </tr>
            <tr>
              <td data-label="Our example">Money raised</td>
              <td data-label="Up round">$1,000,000</td>
              <td data-label="Flat round">$1,000,000</td>
              <td data-label="Down round">$1,000,000</td>
            </tr>
            <tr>
              <td data-label="Our example">New shares sold</td>
              <td data-label="Up round">250,000</td>
              <td data-label="Flat round">500,000</td>
              <td data-label="Down round">1,000,000</td>
            </tr>
            <tr>
              <td data-label="Our example">Total shares after the round</td>
              <td data-label="Up round">5,250,000</td>
              <td data-label="Flat round">5,500,000</td>
              <td data-label="Down round">6,000,000</td>
            </tr>
            <tr>
              <td data-label="Our example">Existing owners hold</td>
              <td data-label="Up round">95.2 percent</td>
              <td data-label="Flat round">90.9 percent</td>
              <td data-label="Down round">83.3 percent</td>
            </tr>
            <tr>
              <td data-label="Our example">New investors hold</td>
              <td data-label="Up round">4.8 percent</td>
              <td data-label="Flat round">9.1 percent</td>
              <td data-label="Down round">16.7 percent</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        These figures are our example, not a target, not a usual split, and not what any
        investor pays. Real rounds can have other moving parts in the papers (our reading).
        Read yours with your lawyer and your board.
      </p>
      <h2 id={H["Do you lose any shares in a down round?"]}>
        Do you lose any shares in a down round?
      </h2>
      <p>
        Usually no (our reading). You keep the shares you have, but the total grows, so your
        percentage is smaller. The number and the percentage are two different things.
      </p>
      <p>
        <em>
          &quot;A stockholder&apos;s ownership interest is often reflected as either a
          percentage of stock or a number of shares on the company&apos;s capitalization
          table.&quot;
        </em>{" "}
        (SEC staff glossary) That is the cap table. Ownership can be shown as a percentage
        or as a number of shares. A down round changes the percentage. It does not usually
        change the number (our reading).
      </p>
      <p>
        If your papers say anything different about your own share count, it is in your
        papers. Read them with your lawyer and your board.
      </p>
      <h2
        id={
          H["What should you do first if a down round is on the table?"]
        }
      >
        What should you do first if a down round is on the table?
      </h2>
      <p>
        Run the share math on your own cap table, using the numbers in the offer. Read your
        company papers with your lawyer and your board. Tell your existing investors early.
      </p>
      <p>
        Write down your shares and everyone&apos;s shares today. Work out the new shares and
        your new percentage with the formula above. Ask your lawyer to check your read (our
        reading). Then see all your options side by side before you decide.
      </p>
      <h2
        id={
          H["What is the next step if you want capital to keep growing?"]
        }
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        You can fund growth with a down round, with your own cash, with other outside
        capital, or with a mix. One of these options is growth capital. Lambda Capital
        offers this type of financing, helping companies go from a venture style business to
        a profitable, cash flow style business.
      </p>
      <p>
        Growth capital is money from an investor to fund growth in a company that is
        profitable or working toward profit, without planning on more venture rounds (our
        term).
      </p>
      <p>
        Run the share math on any round you are offered (our reading). Read your papers with
        your lawyer and your board (our reading). Then decide how much growth you want to
        fund, and how.
      </p>
      <p>Our view: a stalled round is a financing event, not a verdict on the company.</p>
      <p>
        Run the math, then choose your path. If you want to talk through the capital you
        need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${WHAT_IS_A_CAP_TABLE_POST.slug}`}>
            What is a cap table
          </Link>
        </li>
        <li>
          <Link href={`/blog/${WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_POST.slug}`}>
            Preferred stock if you stop raising
          </Link>
        </li>
        <li>
          <Link href={`/blog/${WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_POST.slug}`}>
            SAFE if you never raise another round
          </Link>
        </li>
      </ul>
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax
          advice.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_POST.slug}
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