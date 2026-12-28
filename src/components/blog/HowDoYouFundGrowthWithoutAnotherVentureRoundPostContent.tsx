import type { ReactNode } from "react";
import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_FAQ,
  HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_HEADINGS,
  HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST,
  HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST,
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST,
  SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_HEADINGS.map((h) => [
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

export default function HowDoYouFundGrowthWithoutAnotherVentureRoundPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        Growth has more than one source. Another venture round may not be coming. Growth
        can still be paid for. Growth money can come from profit you keep in the business.
        It can come from customers. It can come from outside capital that is not a venture
        round. Or it can come from a mix. None of these is the one right answer.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        The next venture round is not coming. You still want to grow. Here is where growth
        money can come from.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>Another venture round is not the only way to pay for growth.</li>
          <li>
            Growth money can come from profit kept in the business, from customers, or from
            outside capital.
          </li>
          <li>You can use a mix.</li>
          <li>
            Paying for growth is not the same job as keeping the company running.
          </li>
          <li>
            Know where your growth money comes from, then choose your path.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        You can fund growth without another venture round. Growth money can come from
        profit you keep in the business. It can come from money customers pay you. It can
        come from outside capital that is not a venture round. Or it can come from a mix.
        Which mix fits depends on your company. Start by knowing where your growth money
        comes from.
      </p>
      <h2
        id={
          H["How do you fund growth without another venture round?"]
        }
      >
        How do you fund growth without another venture round?
      </h2>
      <p>
        Growth money can come from more than one place. It can come from profit, from
        customers, or from outside capital. Or it can come from a mix.
      </p>
      <p>
        Growth means adding customers or adding to your product. It can also mean building
        the team and systems to serve more customers. A venture round is a funding round in
        which venture funds put money into a company. Outside capital is money from an
        investor outside your company. These are our plain words.
      </p>
      <p>
        None of these places is ranked here. Here is{" "}
        <Link href="/blog/options-if-you-cant-raise-next-round">
          our overview of options when the next round is not coming
        </Link>
        . That post lists the options at a high level. This post looks at growth money.
      </p>
      <p>
        We quote two SEC staff documents here. They are not Commission rules. The first is
        the{" "}
        <ExtLink href="https://www.sec.gov/files/2025-oasb-staff-report.pdf">
          SEC staff report
        </ExtLink>{" "}
        for fiscal year 2025. The Commission has expressed no view on it. Its figures come
        from public filings and third party data. Newer data may differ.
      </p>
      <p>The report talks about small businesses in general.</p>
      <p>
        <em>
          &quot;For small businesses that seek external funding, there are a variety of
          pathways, and entrepreneurs often combine multiple capital strategies to fund
          their business.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>
        In plain words, small businesses have many ways to get outside money. Many use more
        than one.
      </p>
      <h2
        id={
          H["Is paying for growth the same as keeping the company running?"]
        }
      >
        Is paying for growth the same as keeping the company running?
      </h2>
      <p>
        We read it this way: no. They are two jobs. Keeping the company running pays for
        today&apos;s business.
      </p>
      <p>
        Paying for growth pays for the next step. That could be more customers or a better
        product.
      </p>
      <TableWrap caption="Table 1: A made up example of two jobs for money">
        <table>
          <caption>Table 1: A made up example of two jobs for money</caption>
          <thead>
            <tr>
              <th>Job</th>
              <th>What the money pays for</th>
              <th>Made up example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Job">Keep the company running</td>
              <td data-label="What the money pays for">
                Today&apos;s staff, product, and bills
              </td>
              <td data-label="Made up example">Keeping the team you have now</td>
            </tr>
            <tr>
              <td data-label="Job">Fund growth</td>
              <td data-label="What the money pays for">The next step</td>
              <td data-label="Made up example">Adding a new customer group</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        This example is made up. It shows the two jobs, not your numbers.
      </p>
      <p>The SEC staff glossary shows one use of money.</p>
      <p>
        <em>
          &quot;Series B often supports a company scaling production and expanding customer
          base.&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        One common use of money in a later round is to scale up and add customers. The
        glossary says often, not always.
      </p>
      <h2 id={H["Can profit fund your growth?"]}>Can profit fund your growth?</h2>
      <p>
        It can, if your company makes a profit and keeps some of it in the business.
        Profit kept in the business is profit your company does not pay out to its owners.
        That money can pay for growth.
      </p>
      <p>
        This only works if there is profit to keep. If your company is not yet profitable,
        getting there is its own step. Here is{" "}
        <Link href="/blog/how-to-get-to-profitability-without-a-new-round">
          our post on getting to profitability without a new round
        </Link>
        .
      </p>
      <p>
        We read it this way: money from customers pays for the business first. What is left
        after costs is profit.
      </p>
      <h2 id={H["What if companies stay private longer?"]}>
        What if companies stay private longer?
      </h2>
      <p>
        The SEC staff report says companies are staying private longer. That is about the
        market, not about your company. We read it this way: a company can stay private for
        years and still grow.
      </p>
      <p>
        These lines come from the report&apos;s section on how exits are changing. Here is
        the first line.
      </p>
      <p>
        <em>&quot;Companies are remaining private longer.&quot;</em> (SEC staff report)
      </p>
      <p>In plain words, more companies stay private for a long time.</p>
      <p>VC means venture capital. Here is the next line.</p>
      <p>
        <em>
          &quot;From 2014 to 2024, the number of companies remaining private eight years or
          more after receiving their first VC round had quadrupled.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>
        In plain words, more companies stayed private for eight years or more after their
        first venture round. The number grew four times over from 2014 to 2024. This is
        about the market. It is not about one company.
      </p>
      <p>A company can pay for growth in more than one way.</p>
      <h2
        id={
          H[
            "What should you work out first if you want to grow without another venture round?"
          ]
        }
      >
        What should you work out first if you want to grow without another venture round?
      </h2>
      <p>
        Start with facts. Write down the growth you want to fund. Then see how much profit
        you keep in the business.
      </p>
      <p>Here are four short steps:</p>
      <ul>
        <li>Write down the growth you want to fund, in plain words.</li>
        <li>See how much profit you keep in the business.</li>
        <li>List the places growth money can come from.</li>
        <li>Read your company papers with your lawyer and your board.</li>
      </ul>
      <h2
        id={
          H["What is the next step if you want capital to keep growing?"]
        }
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        Growth does not have to wait for another venture round.
      </p>
      <p>
        You can fund growth with profit you keep in the business, with money from customers,
        with outside capital, or with a mix. One of these options is growth capital. Lambda
        Capital offers this type of financing, helping companies go from a venture style
        business to a profitable, cash flow style business.
      </p>
      <p>
        Growth capital is money from an investor to fund growth. It is for companies that
        are profitable or working toward profit. They do not plan on more venture rounds
        (our term).
      </p>
      <p>
        Our view at Lambda Capital: Growth does not have to wait for another venture round.
        Know where your growth money comes from, then choose your path.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST.slug}`}>
            Get to profitability without a new round
          </Link>
        </li>
        <li>
          <Link href={`/blog/${OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST.slug}`}>
            Options if you can't raise your next round
          </Link>
        </li>
        <li>
          <Link href={`/blog/${SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_POST.slug}`}>
            Self funded growth for government contractors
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
        postSlug={HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST.slug}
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