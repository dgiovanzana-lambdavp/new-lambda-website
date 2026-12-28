import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST,
  WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_POST,
  WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_FAQ,
  WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_HEADINGS,
  WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_POST,
  WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_HEADINGS.map((h) => [
    h.text,
    h.id,
  ]),
) as Record<string, string>;

export default function WhatHappensToPreferredStockIfYouStopRaisingPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        Nothing about your preferred stock changes on its own when you stop raising. The
        stock is still there, and its rights stay as written in your company papers. What
        changes is the plan, and who is likely to put in new money. Read your papers with
        your lawyer and your board.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        The round is not coming. The founder asks what that does to the investors, the
        preferred stock, and the common shares. The first need is a calm set of facts, not
        a list of terms to fight over.
      </p>
      <p>
        The reason those facts matter is simple. The stock stays as it is written. The
        plan is what changes. Once you can read your own papers, you can choose what
        comes next.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            Preferred stock is a kind of stock with extra rights over common stock.
            Venture investors usually hold it.
          </li>
          <li>
            Common holders vote for the board of directors. Preferred holders in venture
            deals often have limited votes, such as electing certain directors.
          </li>
          <li>
            When a company is sold, preferred holders are usually paid before common
            holders.
          </li>
          <li>
            Stopping raising does not change the stock by itself. The rights stay as
            written in your papers.
          </li>
          <li>
            Existing investors have a fund with its own timeline. New financing of any
            kind may need approval from the board or preferred holders.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        If you stop raising, your preferred stock is still there and its rights stay as
        written in your company papers. Nothing changes on its own. What changes is the
        plan, and who is likely to put in new money. Read your papers with your lawyer and
        your board.
      </p>
      <h3>A few words you will hear</h3>
      <ul>
        <li>Stock, equity: a share of ownership in a company.</li>
        <li>
          Common stock: the basic kind of stock; holders usually vote for the board of
          directors and may get dividends.
        </li>
        <li>
          Preferred stock: a kind of stock with extra rights over common stock, usually
          held by venture investors.
        </li>
        <li>
          Dividend: a payment to stockholders out of company profits.
        </li>
        <li>
          Liquidation preference: a right some investors have to be paid before others
          when the company is sold.
        </li>
        <li>
          Board of directors: the group that oversees the company for its owners.
        </li>
        <li>Portfolio company: a company a fund has invested in.</li>
        <li>
          Venture fund: a fund that invests in companies in exchange for ownership.
        </li>
        <li>
          Stop raising (our term): deciding not to chase another priced venture round.
        </li>
        <li>
          Growth capital: money from an investor to fund growth in a company that is
          profitable or working toward profit, without planning on more venture rounds
          (our term).
        </li>
      </ul>
      <h2
        id={
          H["What is preferred stock, and who usually holds it?"]
        }
      >
        What is preferred stock, and who usually holds it?
      </h2>
      <p>
        Preferred stock is a kind of stock with extra rights over common stock. Venture
        investors usually hold it, because it is what they get when they put money into
        a round. Founders and employees usually hold common stock.
      </p>
      <p>
        These plain definitions come from an SEC staff glossary, not a Commission rule.
        Investor.gov is general investor education. It is not company specific.
      </p>
      <p>
        <em>
          &quot;Stocks are a type of security that gives stockholders a share of ownership
          in a company.&quot;
        </em>{" "}
        (SEC, Stocks, Investor.gov) That is what stock is. Stock means a share of
        ownership. Another word for it is equity.
      </p>
      <p>
        <em>
          &quot;Different classes of stock, such as common stock and preferred stock,
          have different voting and economic rights.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official classes line. Common stock and preferred
        stock are different classes. They do not carry the same rights.
      </p>
      <TableWrap caption="Question, common stock, and preferred stock">
        <table>
          <caption>Question, common stock, and preferred stock</caption>
          <thead>
            <tr>
              <th>Question</th>
              <th>Common stock</th>
              <th>Preferred stock</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Question">Who usually holds it?</td>
              <td data-label="Common stock">Founders and employees</td>
              <td data-label="Preferred stock">Venture investors</td>
            </tr>
            <tr>
              <td data-label="Question">How does it vote?</td>
              <td data-label="Common stock">
                Usually votes for the board of directors
              </td>
              <td data-label="Preferred stock">
                Often limited votes, such as electing certain directors
              </td>
            </tr>
            <tr>
              <td data-label="Question">
                Who is paid first when the company is sold?
              </td>
              <td data-label="Common stock">Usually paid after preferred</td>
              <td data-label="Preferred stock">Usually paid before common</td>
            </tr>
            <tr>
              <td data-label="Question">Where are the exact rights written?</td>
              <td data-label="Common stock">In your company papers</td>
              <td data-label="Preferred stock">In your company papers</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>These are usual patterns (our reading). Your own papers decide what your stock carries.</p>
      <p>Which class a person holds tells you their rights (our reading).</p>
      <h2 id={H["What rights does preferred stock usually carry?"]}>
        What rights does preferred stock usually carry?
      </h2>
      <p>
        Preferred stock often carries a right to be paid before common stock when the
        company is sold. It often carries dividend rights, and in venture deals it often
        carries limited votes, such as electing certain directors or approving big deals.
        How each right is written is in your papers, not here.
      </p>
      <p>
        <em>
          &quot;Preferred stockholders typically receive a liquidation preference over
          common stockholders.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official line. A liquidation preference is a right
        some investors have to be paid before others when the company is sold.
      </p>
      <p>
        <em>
          &quot;Limited voting rights, such as electing designated directors or approving
          major transactions.&quot;
        </em>{" "}
        (SEC staff glossary) That is a limited vote. It covers certain big choices, not
        every choice.
      </p>
      <p>
        <em>
          &quot;Preferred stockholders usually don&apos;t have voting rights but they
          receive dividend payments before common stockholders do, and have priority over
          common stockholders if the company goes bankrupt and its assets are
          liquidated.&quot;
        </em>{" "}
        (SEC, Stocks, Investor.gov) That is the general line. It describes preferred
        stock for the investing public (our reading). The glossary line describes what
        venture preferred often carries (our reading). Your own papers say what yours
        carries (our reading).
      </p>
      <h2 id={H["What changes the day you decide to stop raising?"]}>
        What changes the day you decide to stop raising?
      </h2>
      <p>
        Nothing changes in the stock on its own. The preferred stock is still there, and
        its rights stay as written in your company papers (our reading). What changes is
        the plan, and who is likely to put in new money.
      </p>
      <TableWrap caption="Question, does it change on its own, and what it means">
        <table>
          <caption>Question, does it change on its own, and what it means</caption>
          <thead>
            <tr>
              <th>Question</th>
              <th>Does it change on its own?</th>
              <th>What it means</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Question">Does the preferred stock go away?</td>
              <td data-label="Does it change on its own?">No</td>
              <td data-label="What it means">It is still there</td>
            </tr>
            <tr>
              <td data-label="Question">Do the rights change?</td>
              <td data-label="Does it change on its own?">No</td>
              <td data-label="What it means">
                They stay as written in your papers
              </td>
            </tr>
            <tr>
              <td data-label="Question">Does the plan change?</td>
              <td data-label="Does it change on its own?">Yes</td>
              <td data-label="What it means">
                You are not pursuing another priced venture round
              </td>
            </tr>
            <tr>
              <td data-label="Question">Who is likely to put in new money?</td>
              <td data-label="Does it change on its own?">Likely yes</td>
              <td data-label="What it means">
                Not new venture rounds; other sources may fit (our reading)
              </td>
            </tr>
            <tr>
              <td data-label="Question">Does new financing need approval?</td>
              <td data-label="Does it change on its own?">
                Depends on your papers
              </td>
              <td data-label="What it means">
                Maybe from the board or preferred holders
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        This is our reading, not a rule. Read your company papers with your lawyer and
        your board.
      </p>
      <p>
        Stopping raising means you are not pursuing another priced venture round (our
        term). It does not mean you cannot take any outside money (our reading). The stock
        is still there.
      </p>
      <p>
        Read your papers with your lawyer and your board to see exactly what your
        preferred stock carries.
      </p>
      <h2
        id={
          H["Why do your existing investors care whether you keep raising?"]
        }
      >
        Why do your existing investors care whether you keep raising?
      </h2>
      <p>
        Your investors are usually venture funds, and a fund has its own timeline. Many
        funds plan on exiting their companies over a set number of years. A company that
        stops raising may not match that plan, which is about the fund, not about your
        company (our reading).
      </p>
      <p>
        <em>
          &quot;A portfolio company is an operating company that has received an
          investment from a fund.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official line. You are a portfolio company of
        the fund.
      </p>
      <p>
        <em>
          &quot;For example, venture capital funds are typically structured to last at
          least ten years and may operate longer as they work to exit all of their
          portfolio companies.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official line. A fund is built to last about a
        decade. It works to exit each company in that time (our reading). A steady,
        profitable company can be a good business. It may still not fit one fund&apos;s
        timeline (our reading).
      </p>
      <p>
        Talk to your existing investors early. Tell them your plan (our reading).
      </p>
      <h2
        id={
          H[
            "What does this mean for common stockholders, like founders and employees?"
          ]
        }
      >
        What does this mean for common stockholders, like founders and employees?
      </h2>
      <p>
        Common stockholders hold the basic kind of ownership. They usually vote for the
        board of directors, and they sit behind preferred holders when a company is sold.
        Stopping raising does not change that order on its own (our reading).
      </p>
      <p>
        <em>
          &quot;Holders of common stock have rights that typically include the right to
          vote to elect members to a company&apos;s board of directors and to vote on
          certain corporate actions (such as takeover bids), and may have rights to
          dividend payments based on the company&apos;s profits.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official line. Common holders usually vote for
        the board of directors. They may also have a right to dividends.
      </p>
      <p>
        <em>
          &quot;While common stockholders may have authority to exercise some control over
          the company through voting, they are typically last in the liquidation
          preference.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official line. When a company is sold, preferred
        holders are usually paid first. Common holders come after them (our reading).
      </p>
      <p>
        What your own shares carry is in your papers. Read them with your lawyer. The
        order does not change on its own.
      </p>
      <h2 id={H["Who has to agree before you take new financing?"]}>
        Who has to agree before you take new financing?
      </h2>
      <p>
        It depends on your company papers. New financing of any kind may need approval
        from your board of directors or from your preferred holders. Read your papers
        early, with your lawyer and your board.
      </p>
      <p>
        Some big choices may need a vote (our reading). The vote may sit with the board or
        with a class of stockholders (our reading). The papers say which (our reading).
        The limited voting line earlier in this post is why a vote may be needed (our
        reading).
      </p>
      <h2
        id={
          H["What is the next step if you want capital to keep growing?"]
        }
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        Once you stop raising venture rounds, you can choose how to fund growth, with your
        own cash, outside capital, or both. One of these options is growth capital. Lambda
        Capital offers this type of financing, helping companies go from a venture style
        business to a profitable, cash flow style business.
      </p>
      <p>
        Growth capital is money from an investor to fund growth in a company that is
        profitable or working toward profit, without planning on more venture rounds (our
        term).
      </p>
      <p>
        Read your company papers with your lawyer and your board (our reading). Tell your
        existing investors your plan (our reading). Then decide how much growth you want
        to fund, and how.
      </p>
      <p>
        Our view: stopping raising is a decision about the plan, not a verdict on the
        company.
      </p>
      <p>
        Read your company papers, then choose your path. If you want to talk through the
        capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_POST.slug}`}>
            SAFE if you never raise another round
          </Link>
        </li>
        <li>
          <Link href={`/blog/${WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_POST.slug}`}>
            Existing investors don't follow on
          </Link>
        </li>
        <li>
          <Link href={`/blog/${HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST.slug}`}>
            Get to profitability without a new round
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
        postSlug={WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_POST.slug}
      />
      <h2 id={H["About Lambda Capital"]}>About Lambda Capital</h2>
      <p>
        Lambda Capital provides growth capital to profitable software companies in
        GovTech and other vertical markets. We take a patient approach and invest for the
        long term.
      </p>
      <p>
        <Link href="/contact">Contact Lambda Capital</Link>
      </p>
      <p>We read every note and reply to founders directly.</p>
    </div>
  );
}