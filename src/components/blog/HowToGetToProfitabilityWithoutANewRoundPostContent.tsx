import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST,
  HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_FAQ,
  HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_HEADINGS,
  HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST,
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST,
  WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_HEADINGS.map((h) => [
    h.text,
    h.id,
  ]),
) as Record<string, string>;

export default function HowToGetToProfitabilityWithoutANewRoundPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        A venture backed company can get to profitability without a new round. First
        work out your runway, the months of cash you have. Then work out how many months
        it takes to close the gap between cash going out and cash coming in. That is
        your path to break even. Growth often slows along the way, but it does not have
        to stop.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        The round is not coming. The founder asks whether the company can stand on its
        own. The first job is to count: the months you have, and the months you need.
      </p>
      <p>
        The reason those two numbers matter is simple. You cannot choose a path until you
        know the gap. Once you can close it on the cash you have, any new money can be
        for growth, not survival.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            Profitable means net income is above zero. Cash flow positive means more cash
            comes in than goes out in a month. They are not the same.
          </li>
          <li>
            A venture style business spends ahead of revenue. A profitable, cash flow
            style business pays its way. They are different shapes.
          </li>
          <li>
            Count two numbers: your runway, and the months it takes to reach break even.
          </li>
          <li>
            Closing the gap has two sides: cash coming in and cash going out. Growth often
            slows, but it does not have to stop.
          </li>
          <li>
            A company at break even has more choices about what capital it takes, and
            when. Growth capital is one of them.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        To get to profitability without a new round, work out your runway and your net
        burn. Then count the months it takes to close the gap between cash going out and
        cash coming in. That is your path to break even. Growth often slows, but it does
        not have to stop.
      </p>
      <h3>A few words you will hear</h3>
      <ul>
        <li>
          Profitable: the company earned more than it spent in a period, so net income is
          above zero (our reading of the SEC staff glossary).
        </li>
        <li>
          Net income, net loss: what is left after all expenses are subtracted from
          revenue and gains for a period; below zero is a net loss.
        </li>
        <li>
          Cash flow: cash coming in minus cash going out in a month (our term).
        </li>
        <li>
          Cash flow positive: more cash comes in than goes out in a month (our term).
        </li>
        <li>
          Net burn: cash going out each month minus cash coming in each month (our term).
        </li>
        <li>
          Runway: how many months the company can keep running on the cash it has now (our
          term).
        </li>
        <li>
          Break even: the point where cash coming in each month covers cash going out (our
          term).
        </li>
        <li>
          Venture style business: a company built to grow as fast as it can toward a very
          large outcome, with spending that often runs ahead of revenue and more rounds
          planned (our term).
        </li>
        <li>
          Profitable, cash flow style business: a company where cash coming in covers cash
          going out, and growth is paid for by the business, sometimes with outside
          capital (our term).
        </li>
        <li>
          Accounts receivable: money customers owe the company for goods or services
          already provided.
        </li>
        <li>
          Operating expenses: the overhead costs of running the business.
        </li>
        <li>
          Growth capital: money from an investor to fund growth in a company that is
          profitable or working toward profit, without planning on more venture rounds
          (our term).
        </li>
        <li>Equity: an ownership interest in a company.</li>
      </ul>
      <h2 id={H["What does it mean to get to profitability?"]}>
        What does it mean to get to profitability?
      </h2>
      <p>
        A company is profitable when it earns more than it spends in a period. It is cash
        flow positive when more cash comes in than goes out in a month. Break even is the
        point where cash coming in covers cash going out.
      </p>
      <p>
        The official quotes in this post come from an SEC staff glossary, not a Commission
        rule.
      </p>
      <p>
        <em>
          &quot;Net income (loss) reflects the amount of profit an entity made or loss it
          incurred after subtracting all its expenses from its revenues and gains during
          a specific period.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official net income line. Profitable means that
        number is above zero (our reading). Below zero is a net loss.
      </p>
      <p>
        Cash flow per month equals (cash coming in each month) minus (cash going out each
        month) (our term). If the result is above zero, you are cash flow positive. Net
        burn is the same pair of numbers in the other order, when cash going out is larger
        (our term).
      </p>
      <p>
        Profit and cash flow can differ in a period, for example when customers pay after
        you bill them (our reading).
      </p>
      <p>
        <em>
          &quot;Accounts receivable is a balance sheet account that reflects the amounts
          that customers owe an entity for their purchases of its goods or services on
          credit.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official receivable line. If your customers pay
        slowly, count the cash you expect to collect each month, not the amount you billed
        (our reading).
      </p>
      <h2
        id={
          H[
            "How is a venture style business different from a profitable, cash flow style business?"
          ]
        }
      >
        How is a venture style business different from a profitable, cash flow style
        business?
      </h2>
      <p>
        A venture style business is built to grow as fast as it can toward a very large
        outcome, and its spending often runs ahead of revenue, with more rounds planned. A
        profitable, cash flow style business pays its way: cash coming in covers cash
        going out, and growth is paid for by the business. They are different shapes, not
        a ranking.
      </p>
      <p>
        <em>
          &quot;Companies typically raise money from investors in a series of funding rounds
          in which investors, often including venture capital funds, provide money in
          exchange for preferred stock.&quot;
        </em>{" "}
        (SEC staff glossary) That is the usual venture path. Money comes in through a
        series of rounds, often in exchange for preferred stock.
      </p>
      <p>
        <em>
          &quot;Venture funds typically invest in businesses in exchange for equity and some
          firms specialize in particular industries or in companies at a certain stage (for
          example, early, mature, or later stage).&quot;
        </em>{" "}
        (SEC staff glossary) Venture funds are built for a certain kind of company at a
        certain stage (our reading). A steady, healthy software company can be a good
        business and still not fit a fund&apos;s shape (our reading).
      </p>
      <TableWrap caption="Question, venture style business, and profitable cash flow style business">
        <table>
          <caption>
            Question, venture style business, and profitable cash flow style business
          </caption>
          <thead>
            <tr>
              <th>Question</th>
              <th>Venture style business</th>
              <th>Profitable, cash flow style business</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Question">What is the main goal?</td>
              <td data-label="Venture style business">
                Grow as fast as possible toward a very large outcome
              </td>
              <td data-label="Profitable, cash flow style business">
                Grow steadily while cash coming in covers cash going out
              </td>
            </tr>
            <tr>
              <td data-label="Question">
                How does spending compare with revenue?
              </td>
              <td data-label="Venture style business">
                Often runs ahead of revenue
              </td>
              <td data-label="Profitable, cash flow style business">
                Paid for by revenue
              </td>
            </tr>
            <tr>
              <td data-label="Question">How is growth funded?</td>
              <td data-label="Venture style business">
                Rounds of venture money
              </td>
              <td data-label="Profitable, cash flow style business">
                Cash from customers, and sometimes growth capital
              </td>
            </tr>
            <tr>
              <td data-label="Question">What does the team watch most?</td>
              <td data-label="Venture style business">
                Growth and the next round
              </td>
              <td data-label="Profitable, cash flow style business">
                Profit and cash flow
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        These are two different shapes, not a ranking. Many companies start as one and
        become the other (our reading).
      </p>
      <p>
        Our view: moving from one shape to the other is a real path, not a failure.
      </p>
      <h2 id={H["How many months do you have to get there?"]}>
        How many months do you have to get there?
      </h2>
      <p>
        Count two numbers. Your runway is how many months your cash will last, and your
        months to break even is how long it takes to close the gap between cash going out
        and cash coming in. If the second number is smaller than the first, you can reach
        break even on the cash you have (our reading).
      </p>
      <p>
        <em>
          &quot;Burn rate is the rate at which a company spends its cash over time,
          frequently discussed as a monthly rate.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official burn rate line. People often talk about
        it as a monthly figure.
      </p>
      <p>Here are the steps, one at a time.</p>
      <p>
        Step 1: net burn per month equals (cash going out each month) minus (cash coming
        in each month) (our term). Work out that difference first.
      </p>
      <p>
        Step 2: runway in months equals cash on hand divided by net burn per month (our
        term). Then divide your cash by that number.
      </p>
      <p>
        Step 3, only in the straight line example below: cash used on the way to break
        even is the sum of the net burn in each month on the way down. Cash left at break
        even equals cash on hand minus cash used. Work out the sum first. Then subtract
        that sum from cash on hand.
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
              <td data-label="Line">Net burn per month today</td>
              <td data-label="Amount">$150,000</td>
              <td data-label="Step">$400,000 minus $250,000</td>
            </tr>
            <tr>
              <td data-label="Line">Runway today in months</td>
              <td data-label="Amount">12</td>
              <td data-label="Step">$1,800,000 divided by $150,000</td>
            </tr>
            <tr>
              <td data-label="Line">Net burn falls each month by</td>
              <td data-label="Amount">$25,000</td>
              <td data-label="Step">Our example</td>
            </tr>
            <tr>
              <td data-label="Line">Net burn in month 1</td>
              <td data-label="Amount">$125,000</td>
              <td data-label="Step">$150,000 minus $25,000</td>
            </tr>
            <tr>
              <td data-label="Line">Net burn in month 2</td>
              <td data-label="Amount">$100,000</td>
              <td data-label="Step">$125,000 minus $25,000</td>
            </tr>
            <tr>
              <td data-label="Line">Net burn in month 3</td>
              <td data-label="Amount">$75,000</td>
              <td data-label="Step">$100,000 minus $25,000</td>
            </tr>
            <tr>
              <td data-label="Line">Net burn in month 4</td>
              <td data-label="Amount">$50,000</td>
              <td data-label="Step">$75,000 minus $25,000</td>
            </tr>
            <tr>
              <td data-label="Line">Net burn in month 5</td>
              <td data-label="Amount">$25,000</td>
              <td data-label="Step">$50,000 minus $25,000</td>
            </tr>
            <tr>
              <td data-label="Line">Net burn in month 6</td>
              <td data-label="Amount">$0</td>
              <td data-label="Step">$25,000 minus $25,000</td>
            </tr>
            <tr>
              <td data-label="Line">Months to break even</td>
              <td data-label="Amount">6</td>
              <td data-label="Step">$150,000 divided by $25,000</td>
            </tr>
            <tr>
              <td data-label="Line">Cash used on the way</td>
              <td data-label="Amount">$375,000</td>
              <td data-label="Step">
                The sum of months 1 to 6: $125,000, $100,000, $75,000, $50,000, $25,000,
                and $0
              </td>
            </tr>
            <tr>
              <td data-label="Line">Cash left at break even</td>
              <td data-label="Amount">$1,425,000</td>
              <td data-label="Step">$1,800,000 minus $375,000</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        This is our example. It is a made up straight line, and it is not typical. Real
        companies do not move in a straight line. It is not a target or advice on how fast
        to cut.
      </p>
      <p>
        Work out net burn first ($400,000 minus $250,000, which is $150,000). Runway is
        cash on hand divided by net burn ($1,800,000 divided by $150,000, which is 12
        months). If net burn falls by $25,000 each month, it reaches zero in 6 months
        ($150,000 divided by $25,000). Add up the six months of net burn first ($125,000
        plus $100,000 plus $75,000 plus $50,000 plus $25,000 plus $0, which is
        $375,000). Then subtract that sum from cash on hand ($1,800,000 minus $375,000,
        which is $1,425,000).
      </p>
      <p>
        Tell your board and existing investors early, and bring the numbers (our reading).
      </p>
      <h2 id={H["What can you change to move toward break even?"]}>
        What can you change to move toward break even?
      </h2>
      <p>
        The gap has two sides. You can bring more cash in, or you can send less cash out,
        or both. Which changes make sense depends on your company.
      </p>
      <p>
        <em>
          &quot;Operating expenses, also called selling, general, and administrative
          expenses, are reflected on the income statement and are the overhead costs of
          running the business that are not associated with the direct costs to produce
          products or provide services.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official operating expense line. This is the
        overhead side of cash going out. It is one place a company looks (our reading).
      </p>
      <p>
        Spending that grows faster than revenue is one thing that keeps a company from
        reaching break even (our reading).
      </p>
      <p>
        If customers pay slowly, cash coming in lags revenue (our reading). Count the cash
        you expect to collect.
      </p>
      <h2 id={H["Do you have to stop growing to get profitable?"]}>
        Do you have to stop growing to get profitable?
      </h2>
      <p>
        Not always, but growth usually costs cash. Many companies grow more slowly while
        they close the gap (our reading). A company that grows at a steady pace and pays
        its own way is still growing.
      </p>
      <p>
        A company that grows at a steady pace can be profitable (our reading).
      </p>
      <p>
        The slower pace is a choice about how fast to grow on the cash you have, not a
        verdict on the company (our reading).
      </p>
      <h2
        id={
          H["Does getting profitable mean you can never raise money again?"]
        }
      >
        Does getting profitable mean you can never raise money again?
      </h2>
      <p>
        No. A company at break even has more choices about what capital it takes, and
        when, so any new money can be for growth, not for survival (our reading). We cannot
        say whether any investor will fund a company at any stage.
      </p>
      <p>
        <em>
          &quot;While &quot;equity&quot; can refer to multiple concepts in the world of
          investing, in the context of capital raising, &quot;equity&quot; typically
          refers to an ownership interest in a company.&quot;
        </em>{" "}
        (SEC staff glossary) Equity means ownership (our reading). Some capital is
        ownership, and some capital is repaid.
      </p>
      <p>
        The list of preferred stock rights includes{" "}
        <em>
          &quot;Limited voting rights, such as electing designated directors or approving
          major transactions.&quot;
        </em>{" "}
        (SEC staff glossary) If you have preferred stock, new financing of any kind may
        need approval from your board or your preferred holders, depending on your papers
        (our reading). Read your company papers with your lawyer and your board.
      </p>
      <h2
        id={
          H["What is the next step if you want capital to keep growing?"]
        }
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        Once you are near break even, you can choose how to fund growth, with your own
        cash, outside capital, or both. One of these options is growth capital. Lambda
        Capital offers this type of financing, helping companies go from a venture style
        business to a profitable, cash flow style business.
      </p>
      <p>
        Growth capital is money from an investor to fund growth in a company that is
        profitable or working toward profit, without planning on more venture rounds (our
        term).
      </p>
      <p>
        Work out your runway and net burn (our reading). Count the months to break even
        (our reading). Read your company papers with your lawyer and your board (our
        reading). Then decide how much growth you want to fund, and how.
      </p>
      <p>
        Count your months, then choose your path. If you want to talk through the capital
        you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST.slug}`}>
            Options if you can't raise your next round
          </Link>
        </li>
        <li>
          <Link href={`/blog/${HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST.slug}`}>
            Fund growth without another venture round
          </Link>
        </li>
        <li>
          <Link href={`/blog/${WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_POST.slug}`}>
            Why venture rounds take longer
          </Link>
        </li>
      </ul>
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax advice.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST.slug}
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