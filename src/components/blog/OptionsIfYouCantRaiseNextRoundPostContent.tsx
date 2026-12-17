import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST,
  HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST,
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_FAQ,
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_HEADINGS,
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST,
  WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_HEADINGS.map((h) => [h.text, h.id]),
) as Record<string, string>;

export default function OptionsIfYouCantRaiseNextRoundPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        If your next round is not coming, you still have options. You can make your
        cash last and reach break even, raise a bridge from existing investors, take a
        lower priced round, use debt based options, or raise growth capital from an
        investor who does not need a venture outcome. Start by working out your runway,
        then talk to your board early.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        The lead investor passes. Or the existing investors will not extend. Or the
        bridge falls through. The founder needs a calm list, not panic.
      </p>
      <p>
        The reason that moment matters is simple. You still have options. The first step
        is the same for all of them: know your runway. Then learn how each path works,
        and choose while you still have time.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>First, work out your runway: how many months your cash will last.</li>
          <li>
            Reaching break even on the cash you have removes the need for a new round.
          </li>
          <li>
            A bridge from existing investors buys time, often with a convertible note or
            a SAFE.
          </li>
          <li>
            A down round, venture debt, revenue based financing, and growth capital each
            work differently. Learn how before you choose.
          </li>
          <li>
            Talk to your board early, and read your company papers with your lawyer.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        If you can&apos;t raise your next round, your main options are to reach break
        even on the cash you have, raise a bridge from existing investors, take a down
        round, use venture debt or revenue based financing, or raise growth capital. Work
        out your runway first.
      </p>
      <h3>A few words you will hear</h3>
      <ul>
        <li>
          Funding round: a set of investments made on the same or similar terms at about
          the same time.
        </li>
        <li>
          Series A, Series B: the lettered venture rounds that come after the first, or
          seed, round.
        </li>
        <li>
          Burn rate: how fast the company spends its cash, usually per month.
        </li>
        <li>
          Net burn: cash going out each month minus cash coming in each month (our term).
        </li>
        <li>
          Runway: how many months the company can keep running on the cash it has now
          (our term).
        </li>
        <li>
          Break even: the point where cash coming in each month covers cash going out
          (our term).
        </li>
        <li>
          Bridge round: a smaller raise meant to carry the company to a later round or
          milestone, often from existing investors (our term).
        </li>
        <li>Convertible note: a note from an investor that can turn into shares later.</li>
        <li>
          SAFE: a promise to give an investor shares later, if certain events happen.
        </li>
        <li>
          Down round: a round priced lower per share than the last one (our term).
        </li>
        <li>
          Dilution: when new shares are sold, each existing owner holds a smaller slice.
        </li>
        <li>
          Preferred stock: shares with extra rights over common stock, usually held by
          venture investors.
        </li>
        <li>
          Venture debt: borrowed money offered to venture backed companies, which the
          company repays over time (our term).
        </li>
        <li>
          Revenue based financing: money the company repays as a share of future revenue
          (our term).
        </li>
        <li>
          Growth capital: money from an investor to fund growth in a company that is
          profitable or working toward profit, without planning on more venture rounds
          (our term).
        </li>
      </ul>
      <h2
        id={H["What does it mean when your next round is not coming?"]}
      >
        What does it mean when your next round is not coming?
      </h2>
      <p>
        It means the investors you expected to fund the next stage have said no, or will
        not lead. It does not have to mean the company is failing. It means venture money
        is no longer the path, at least for now.
      </p>
      <p>
        These plain definitions come from an SEC staff glossary, not a Commission rule.
      </p>
      <p>
        <em>
          &quot;A funding round is when a company raises money from investors on the same
          or similar terms within a specific time period.&quot;
        </em>{" "}
        (SEC staff glossary) That is what a funding round is. Money comes in on the same
        or similar terms, in a set window of time. That is one raise, in one window.
      </p>
      <p>
        <em>
          &quot;Rounds are often referred to by stage, starting with a seed round,
          followed by Series A and successively lettered Series rounds.&quot;
        </em>{" "}
        (SEC staff glossary) Rounds often have names by stage. A seed round comes first.
        Then come Series A and the later lettered rounds. The name marks the stage.
      </p>
      <p>
        <em>
          &quot;Companies typically raise money from investors in a series of funding
          rounds in which investors, often including venture capital funds, provide money
          in exchange for preferred stock.&quot;
        </em>{" "}
        (SEC staff glossary) That is the usual venture path. Investors, often including
        venture capital funds, put in money and receive preferred stock. The money is
        exchanged for preferred stock.
      </p>
      <p>
        <em>
          &quot;Venture capital investments have a long time horizon and are generally
          locked in until a liquidity event (for example, acquisition or initial public
          offering) when the venture capital firm and its fund investors hope to realize
          profits from their investment.&quot;
        </em>{" "}
        (SEC staff glossary) That line is about the long time horizon. The money is often
        locked in for a long time. Venture funds aim for a very large sale or a public
        offering (our reading). A company that grows steadily can be healthy and still not
        fit that shape (our reading). A steady company can still be a good company.
      </p>
      <h2 id={H["How long is your runway?"]}>How long is your runway?</h2>
      <p>
        Runway is how many months your company can keep running on the cash it has now.
        Work out your net burn first. Then divide your cash by it.
      </p>
      <p>
        <em>
          &quot;Burn rate is the rate at which a company spends its cash over time,
          frequently discussed as a monthly rate.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official burn rate line. People often talk about
        it as a monthly figure. It is how fast cash is spent. Net burn is a related number
        (our term). It is cash going out each month minus cash coming in each month. That
        is the monthly gap you must cover.
      </p>
      <p>Here are the steps, one at a time.</p>
      <p>
        Step 1: net burn per month equals (cash going out each month) minus (cash coming
        in each month) (our term). Work out that difference first. Get that number before
        you do anything else.
      </p>
      <p>
        Step 2: runway in months equals cash on hand divided by net burn per month (our
        term). Then divide your cash by that number. That second step is your runway.
      </p>
      <p>
        If cash coming in is larger than cash going out, you have no net burn, and runway
        is not your limit.
      </p>
      <TableWrap caption="Line, Amount, and Step">
        <table>
          <caption>Line, Amount, and Step</caption>
          <thead>
            <tr>
              <th>Line</th>
              <th>Amount</th>
              <th>Step</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Line">Cash on hand</td>
              <td data-label="Amount">$1,800,000</td>
              <td data-label="Step">Start</td>
            </tr>
            <tr>
              <td data-label="Line">Cash going out each month</td>
              <td data-label="Amount">$400,000</td>
              <td data-label="Step">Add up all monthly spending</td>
            </tr>
            <tr>
              <td data-label="Line">Cash coming in each month</td>
              <td data-label="Amount">$250,000</td>
              <td data-label="Step">Cash you expect to collect</td>
            </tr>
            <tr>
              <td data-label="Line">Net burn per month</td>
              <td data-label="Amount">$150,000</td>
              <td data-label="Step">$400,000 minus $250,000</td>
            </tr>
            <tr>
              <td data-label="Line">Runway in months</td>
              <td data-label="Amount">12</td>
              <td data-label="Step">$1,800,000 divided by $150,000</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        This is our example. It is made up and not typical. These numbers are not a norm.
        Do not treat them as a typical firm.
      </p>
      <p>
        Work out net burn first ($400,000 minus $250,000, which is $150,000). Then divide
        cash on hand by it ($1,800,000 divided by $150,000, which is 12 months).
      </p>
      <p>
        If your customers pay slowly, use the cash you actually expect to collect each
        month, not the amount you billed (our reading).
      </p>
      <h2
        id={
          H["What are your options if you can't raise your next round?"]
        }
      >
        What are your options if you can&apos;t raise your next round?
      </h2>
      <p>
        Most founders choose from the same short list. Make the cash last and reach break
        even, raise a bridge, take a down round, use debt based options, or raise growth
        capital. Some companies end up selling or winding down.
      </p>
      <TableWrap caption="Option, what it is, and how it works">
        <table>
          <caption>Option, what it is, and how it works</caption>
          <thead>
            <tr>
              <th>Option</th>
              <th>What it is</th>
              <th>How it works</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Option">Reach break even</td>
              <td data-label="What it is">
                Make cash coming in cover cash going out
              </td>
              <td data-label="How it works">
                Cut net burn until the company no longer needs a round to keep running
              </td>
            </tr>
            <tr>
              <td data-label="Option">Bridge round</td>
              <td data-label="What it is">
                A smaller raise, often from existing investors
              </td>
              <td data-label="How it works">
                Often a convertible note or a SAFE that turns into shares later
              </td>
            </tr>
            <tr>
              <td data-label="Option">Down round</td>
              <td data-label="What it is">
                A new round at a lower price per share
              </td>
              <td data-label="How it works">
                New shares are sold, and existing owners are diluted
              </td>
            </tr>
            <tr>
              <td data-label="Option">Venture debt</td>
              <td data-label="What it is">
                Borrowed money for venture backed companies
              </td>
              <td data-label="How it works">The company repays it over time</td>
            </tr>
            <tr>
              <td data-label="Option">Revenue based financing</td>
              <td data-label="What it is">Money tied to future revenue</td>
              <td data-label="How it works">
                The company repays it as a share of revenue
              </td>
            </tr>
            <tr>
              <td data-label="Option">Growth capital</td>
              <td data-label="What it is">
                Investment for a profitable or nearly profitable company
              </td>
              <td data-label="How it works">
                Funds steady growth without planning on more venture rounds
              </td>
            </tr>
            <tr>
              <td data-label="Option">Sell or wind down</td>
              <td data-label="What it is">The far end of the list</td>
              <td data-label="How it works">
                The company is sold, or it closes in an orderly way
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>You can combine options. Read your company papers before you choose.</p>
      <p>
        You can combine options, for example cutting burn while raising a bridge (our
        reading). You do not have to pick only one path.
      </p>
      <p>
        Selling the company is one far end outcome some companies reach (our reading).
        Winding down in an orderly way is another (our reading).
      </p>
      <h2
        id={H["Can you reach profitability on the cash you already have?"]}
      >
        Can you reach profitability on the cash you already have?
      </h2>
      <p>
        Sometimes, yes. If your runway is long enough to reach break even, you no longer
        need a new round to keep running. Then any new money is for growth, not survival.
      </p>
      <p>
        Break even is the point where cash coming in each month covers cash going out
        (our term).
      </p>
      <p>
        Compare your runway with the months it would take to reach break even (our
        reading). Look at spending that is not tied to revenue you have now (our reading).
        Growth may slow for a while (our reading).
      </p>
      <p>
        A company that reaches break even has more choices about what capital it takes
        next, and when (our reading).
      </p>
      <h2
        id={
          H[
            "What is a bridge round, and what happens if existing investors say no?"
          ]
        }
      >
        What is a bridge round, and what happens if existing investors say no?
      </h2>
      <p>
        A bridge round is a smaller raise, often from existing investors, meant to carry
        the company to a later round or milestone (our term). It often uses a convertible
        note or a SAFE (likely, our reading). If existing investors say no, the bridge is
        off the table, and the other options in this post remain.
      </p>
      <p>
        A convertible note is a note from an investor that can turn into shares later (a
        paraphrase of the SEC staff glossary).{" "}
        <em>
          &quot;Typically, the note will automatically convert from debt into preferred
          stock of the company upon the closing of the next funding round or other agreed
          upon conditions.&quot;
        </em>{" "}
        (SEC staff glossary) That is the usual conversion line. The note often turns into
        preferred stock when the next round closes, or when other agreed conditions are
        met. The next round is the usual trigger.
      </p>
      <p>
        <em>
          &quot;A simple agreement for future equity (SAFE) is an agreement between a
          company and an investor in which the company promises to give the investor a
          future ownership interest in the company if certain triggering events occur,
          such as a future equity financing or an acquisition of the company.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official SAFE line. It is a promise of later
        ownership if certain events happen, such as a later share sale. It is not the
        same paper as a note, but it also looks ahead to a later event.
      </p>
      <p>
        <em>
          &quot;Depending on the type of debt, it may be repaid or converted into
          equity.&quot;
        </em>{" "}
        (SEC staff glossary) Notes and SAFEs were built to convert at the next round (our
        reading). If that round does not come, what happens depends on your company papers
        (our reading). The outcome is in those papers. Read them with your lawyer and your
        board.
      </p>
      <p>
        Existing investors may say no for reasons about their own fund, not your company
        (our reading).
      </p>
      <h2
        id={
          H["What is a down round, and what happens to preferred stock?"]
        }
      >
        What is a down round, and what happens to preferred stock?
      </h2>
      <p>
        A down round is a new round priced lower per share than the last one (our term).
        It can bring in money, but it usually means more dilution. Preferred stock often
        carries rights that matter in that moment.
      </p>
      <p>
        <em>
          &quot;A company&apos;s valuation generally increases with each successive
          funding round, and the purchase price per share increases accordingly.&quot;
        </em>{" "}
        (SEC staff glossary) That is the usual pattern. The price per share often goes up
        in later rounds. A down round is when that does not happen (our reading). The new
        price per share is lower than the last one.
      </p>
      <p>
        <em>
          &quot;Dilution occurs when a company issues new shares of stock, leaving the
          existing stockholders with a smaller percentage ownership interest in the
          company.&quot;
        </em>{" "}
        (SEC staff glossary) That is what dilution is. New shares are sold. Each existing
        owner then holds a smaller slice. The slice gets smaller. The share count math is a
        later, separate topic.
      </p>
      <p>
        <em>
          &quot;A liquidation preference is a right that an investor may have to be paid
          before other investors upon a liquidation event, such as the sale of the
          company.&quot;
        </em>{" "}
        (SEC staff glossary) That is one right a preferred holder may have. It can apply
        when the company is sold.{" "}
        <em>
          &quot;Preferred stockholders typically receive a liquidation preference over
          common stockholders.&quot;
        </em>{" "}
        (SEC staff glossary) Those lines name a right some preferred holders may have if
        the company is sold. How that right is written is in your papers, not in this map.
      </p>
      <p>
        The list of preferred stock rights includes{" "}
        <em>
          &quot;Limited voting rights, such as electing designated directors or approving
          major transactions.&quot;
        </em>{" "}
        (SEC staff glossary) New financing of any kind may need approval from your board
        or your preferred holders, depending on your papers (our reading). Some votes sit
        with preferred holders. Read them early.
      </p>
      <h2
        id={
          H["How is growth capital different from another venture round?"]
        }
      >
        How is growth capital different from another venture round?
      </h2>
      <p>
        A venture round funds a company aiming for a very large outcome, often with more
        rounds to come. Growth capital funds a company that is profitable or working
        toward profit, without planning on more venture rounds (our term). It fits a
        company that wants to grow steadily as a cash flow business.
      </p>
      <p>
        Venture debt is borrowed money offered to venture backed companies, which the
        company repays over time (our term). The company repays that money over time.
        Revenue based financing is money the company repays as a share of future revenue
        (our term). The company repays that money from later sales.
      </p>
      <p>
        Which option fits depends on your runway, your path to break even, and the kind
        of company you want to run (our reading).
      </p>
      <h2
        id={H["What should you do first when the round is not coming?"]}
      >
        What should you do first when the round is not coming?
      </h2>
      <p>
        Work out your runway this week. Tell your board early, with the number. Then learn
        the options and choose while you still have time.
      </p>
      <p>
        First, work out your runway and your net burn (our reading). Next, make a plan to
        reach break even, even if you also raise (our reading). Then read your company
        papers with your lawyer and your board (our reading).
      </p>
      <p>
        Our view: a missed round is a financing event, not a verdict on the company.
      </p>
      <p>
        One of these options is growth capital. Lambda Capital offers this type of
        financing, helping companies go from a venture style business to a profitable,
        cash flow style business.
      </p>
      <p>
        Know your runway, then choose your path. If you want to talk through the capital
        you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST.slug}`}>
            Get to profitability without a new round
          </Link>
        </li>
        <li>
          <Link href={`/blog/${WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_POST.slug}`}>
            Preferred stock if you stop raising
          </Link>
        </li>
        <li>
          <Link href={`/blog/${HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST.slug}`}>
            Fund growth without another venture round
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
        postSlug={OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST.slug}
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