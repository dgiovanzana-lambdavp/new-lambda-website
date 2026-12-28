import type { ReactNode } from "react";
import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_FAQ,
  WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_HEADINGS,
  WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_POST,
  WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_POST,
  WHAT_IS_A_CAP_TABLE_POST,
  WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function WhatHappensToYourCompanyIfAnInvestorSellsItsSharesPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        The shares change owners. Your company stays the same. An investor may sell its
        shares to another investor. Your company gets no money and makes no new shares.
        We read it this way: your percentage does not change from the sale itself. Your
        cap table gets a new name.
      </p>
      <p>
        <em>
          By Domenic Giovanzana, Founder and General Partner, Lambda Capital
        </em>
      </p>
      <p>
        An investor says it wants to sell. You wonder what that means for your company.
        Here is the plain version.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>When an investor sells, it sells shares it already owns to someone else.</li>
          <li>Your company gets no money and makes no new shares.</li>
          <li>Likely, other owners keep the same percentages.</li>
          <li>Private company shares are not freely traded, so a sale has limits.</li>
          <li>Read your company papers with your lawyer and your board.</li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        The shares change owners, and the company stays the same. Your company gets no
        money and makes no new shares. We read it this way: your percentage and everyone
        else&apos;s stay the same. Your cap table gets a new name. Your papers and the law
        may limit when a sale can happen.
      </p>
      <h3>A few words you will hear</h3>
      <p>These are our plain words.</p>
      <ul>
        <li>Share: one unit of ownership in a company.</li>
        <li>Cap table: the list of who owns how many shares.</li>
      </ul>
      <h2
        id={
          H["What happens to your company if an investor sells its shares?"]
        }
      >
        What happens to your company if an investor sells its shares?
      </h2>
      <p>
        The shares change owners. The investor sells shares it already owns to a new owner.
        The company is not the seller.
      </p>
      <p>
        We quote three SEC staff documents in this post. They are not Commission rules. One
        is a report. Its data mostly run through the first half of 2025. Newer data may
        differ.
      </p>
      <p>The SEC staff glossary describes where these sales happen.</p>
      <p>
        <em>
          &quot;A secondary market is a market where existing securities are bought and sold
          in transactions between investors, rather than from the company.&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        In plain words, shares that already exist are sold between investors. The company is
        not the seller.
      </p>
      <p>
        We read it this way: the company gets no money from the sale. The cap table will
        show a new name. The company keeps the same customers, staff, and work.
      </p>
      <h2
        id={H["Does your ownership change if an investor sells its shares?"]}
      >
        Does your ownership change if an investor sells its shares?
      </h2>
      <p>
        Not from the sale itself. We read it this way: the sale moves shares that already
        exist. The total number of shares stays the same, so everyone else&apos;s percentage
        does too.
      </p>
      <TableWrap caption="Table 1: A made up example of a share sale between two investors">
        <table>
          <caption>Table 1: A made up example of a share sale between two investors</caption>
          <thead>
            <tr>
              <th>Who</th>
              <th>Before the sale</th>
              <th>After the sale</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Who">Investor A</td>
              <td data-label="Before the sale">20 shares</td>
              <td data-label="After the sale">0 shares</td>
            </tr>
            <tr>
              <td data-label="Who">Investor B</td>
              <td data-label="Before the sale">0 shares</td>
              <td data-label="After the sale">20 shares</td>
            </tr>
            <tr>
              <td data-label="Who">You and everyone else</td>
              <td data-label="Before the sale">80 shares</td>
              <td data-label="After the sale">80 shares</td>
            </tr>
            <tr>
              <td data-label="Who">All shares in the company</td>
              <td data-label="Before the sale">100 shares</td>
              <td data-label="After the sale">100 shares</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>This example is made up. It uses small numbers to show the idea.</p>
      <p>
        The company has 100 shares before and after. The sale moved 20 shares from Investor
        A to Investor B. Nothing else changed.
      </p>
      <p>
        A down round is different. In a down round, the company sells new shares. New shares
        are what change the percentages. Here is{" "}
        <Link href="/blog/what-does-a-down-round-do-to-your-ownership">
          our post on what a down round does to your ownership
        </Link>
        .
      </p>
      <h2
        id={H["Can an investor sell its shares whenever it wants?"]}
      >
        Can an investor sell its shares whenever it wants?
      </h2>
      <p>
        Not always. Private company shares are not freely traded, and your company papers may
        shape a sale. Read them with your lawyer and your board.
      </p>
      <p>
        An{" "}
        <ExtLink href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/private-secondary-markets">
          SEC staff resource on private secondary markets
        </ExtLink>{" "}
        explains the first part. It is a staff page, not a rule. It puts it this way.
      </p>
      <p>
        <em>
          &quot;Unlike securities of publicly traded companies, securities of privately held
          companies may not be freely traded by investors.&quot;
        </em>{" "}
        (SEC staff resource)
      </p>
      <p>
        In plain words, you cannot sell a private company share as easily as a public company
        share.
      </p>
      <p>
        Some private company shares are called restricted. That means they are not freely
        tradeable. They usually carry a note that lists the limits on resale. Read{" "}
        <Link href="/blog/what-are-restricted-securities">
          our guide to restricted securities
        </Link>{" "}
        for the rules.
      </p>
      <p>
        We read it this way: your own papers may also say how and when shares can be sold. We
        do not know what yours say.
      </p>
      <h2 id={H["Why would an investor sell its shares?"]}>
        Why would an investor sell its shares?
      </h2>
      <p>
        We cannot say why any one investor sells. The SEC staff report says selling to other
        investors has become more common. It also says investors have looked for liquidity.
      </p>
      <p>
        Liquidity means how easily a share can be turned into cash.
      </p>
      <p>
        The report is for fiscal year 2025. It is a staff document, and the Commission has
        expressed no view on it. Its figures come from public filings and third party data.
        These lines come from the report&apos;s section on how exits are changing.
      </p>
      <p>The report says this.</p>
      <p>
        <em>&quot;The private secondary market has gained traction.&quot;</em> (SEC staff
        report)
      </p>
      <p>In plain words, more investors sell to other investors than before.</p>
      <p>VC means venture capital. Here is the next line.</p>
      <p>
        <em>
          &quot;VC investors increasingly sought opportunities for liquidity.&quot;
        </em>{" "}
        (SEC staff report)
      </p>
      <p>
        In plain words, more investors looked for ways to turn shares into cash. This is
        about the market. It is not about any one investor or company.
      </p>
      <p>
        The report also gives a number. More than 25 percent of venture investors took part
        in the secondary market. That was over the last three years.
      </p>
      <p>
        We read it this way: when new rounds are slow, an investor may seek cash another way.
      </p>
      <h2
        id={
          H["What should you do first if an investor says it wants to sell?"]
        }
      >
        What should you do first if an investor says it wants to sell?
      </h2>
      <p>
        Start with facts. Write down who owns what in your company. Read what your company
        papers say about selling shares, with your lawyer and your board.
      </p>
      <p>Here are three short steps:</p>
      <ul>
        <li>Check that your cap table is current.</li>
        <li>Read the papers on selling shares with your lawyer and your board.</li>
        <li>Write down your questions for your lawyer.</li>
      </ul>
      <p>A sale between investors is not a new round.</p>
      <h2
        id={
          H["What is the next step if you want capital to keep growing?"]
        }
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        A sale between investors does not put money into your company. It does not fund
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
        are profitable or working toward profit. They do not plan on more venture rounds (our
        term).
      </p>
      <p>
        Our view at Lambda Capital: When an investor sells, the owner&apos;s name changes.
        The company still has the same work to do. Know your papers, then choose your path.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_POST.slug}`}>
            Existing investors don't follow on
          </Link>
        </li>
        <li>
          <Link href={`/blog/${WHAT_IS_A_CAP_TABLE_POST.slug}`}>
            What is a cap table
          </Link>
        </li>
        <li>
          <Link href={`/blog/${WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST.slug}`}>
            Investors if venture funds won't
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
        postSlug={
          WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_POST.slug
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