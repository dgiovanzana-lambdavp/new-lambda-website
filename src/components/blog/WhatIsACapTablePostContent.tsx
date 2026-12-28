import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  COMMON_STOCK_FINANCING_POST,
  OPTIONS_VS_WARRANTS_POST,
  WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_POST,
  WHAT_IS_A_CAP_TABLE_FAQ,
  WHAT_IS_A_CAP_TABLE_HEADINGS,
  WHAT_IS_A_CAP_TABLE_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_IS_A_CAP_TABLE_HEADINGS.map((h) => [h.text, h.id]),
) as Record<string, string>;

export default function WhatIsACapTablePostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        A cap table is the company&apos;s ownership list. The long name is
        capitalization table. It names who owns the shares and how many each
        person holds. It shows ownership on a set date. It is not the same thing
        as market cap. Learn the words. Then read the list with your counsel.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        A founder is asked for the cap table. Or the founder sees the phrase in a
        board pack. Or the founder sees it in a financing paper. The founder wants
        the words explained.
      </p>
      <p>
        The reason that question matters is simple. A cap table is the
        company&apos;s ownership list. It names who holds the equity. It names what
        kind they hold. It names how many they hold. It is a snapshot on a date. It
        is not the same thing as market cap. We explain the words so you can read
        the list.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            A cap table is the company&apos;s ownership list. It names who holds
            the shares, what kind, and how many.
          </li>
          <li>
            Authorized, issued, and outstanding are three different counts.
            Outstanding shares are the ones owners still hold.
          </li>
          <li>
            Your share is the shares you own divided by the shares outstanding.
          </li>
          <li>
            Dilution means new shares make each old slice smaller.
          </li>
          <li>
            A cap table is not market cap. Market cap is a public company&apos;s
            share price times its shares outstanding.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        A cap table is the list of who owns a company&apos;s shares and how many
        each person holds. It shows ownership on a set date. It is not market cap.
        Learn the words, then read the list with your counsel.
      </p>
      <h3>A few words you will hear</h3>
      <ul>
        <li>
          Cap table: the company&apos;s list of who owns its shares, what kind, and
          how many.
        </li>
        <li>Equity: an ownership interest in a company.</li>
        <li>Share of stock: one unit of ownership in a company.</li>
      </ul>
      <h2 id={H["What is a cap table?"]}>What is a cap table?</h2>
      <p>
        A cap table is the company&apos;s ownership list. It names who owns the
        shares. It also names what kind and how many. The official short name is
        capitalization table, or cap table. It tends to show ownership as of a set
        date.
      </p>
      <p>
        This official definition comes from an SEC staff glossary. It is not a
        Commission rule.{" "}
        <em>
          &quot;A capitalization (or cap) table names the holders of a
          company&apos;s equity securities (such as common stock, preferred stock,
          and convertible notes and warrants) and includes other related
          information (such as class of securities, number of shares or units held,
          purchase price and date of purchase or disposition).&quot;
        </em>{" "}
        (SEC staff glossary) That is a long official sentence. The words are
        official. The idea is plain. The plain point is this. The list names the
        holders. It also names related facts. Those facts can include the class of
        securities and how many shares each person holds. Those other securities
        can appear on the list. This post does not explain those instruments.
      </p>
      <p>
        Equity is the ownership idea behind those securities. Here is the official
        line. It uses more words than we need.{" "}
        <em>
          &quot;While &quot;equity&quot; can refer to multiple concepts in the world
          of investing, in the context of capital raising, &quot;equity&quot;
          typically refers to an ownership interest in a company.&quot;
        </em>{" "}
        (SEC staff glossary) That official line is about the word equity. And{" "}
        <em>
          &quot;For example, common stock is a form of equity interest in a
          corporation, a membership interest is a form of equity interest in a
          limited liability company, and a partnership interest is a form of equity
          interest in a partnership.&quot;
        </em>{" "}
        (SEC staff glossary) The idea is simple. Equity is an ownership interest.
        That is the sense we use here. A share of stock is one form of it.
      </p>
      <p>
        A share has a plain official meaning too. Here it is. This is official
        language.{" "}
        <em>
          &quot;A share of stock is an instrument that signifies an ownership
          position (called equity) in a corporation, and a claim on its
          proportional share in the corporation&apos;s assets and profits.&quot;
        </em>{" "}
        (SEC, Stock glossary, Investor.gov) A share is a slice of the company. The
        SEC also says{" "}
        <em>
          &quot;Stocks are a type of security that gives stockholders a share of
          ownership in a company.&quot;
        </em>{" "}
        (SEC, Stocks, Investor.gov) Stock means a share of ownership. And{" "}
        <em>&quot;Stocks also are called &quot;equities.&quot;&quot;</em> (SEC,
        Stocks, Investor.gov) Equities is another word for stocks.
      </p>
      <p>
        A cap table is not the same document as the statement of shareholders&apos;
        equity. The glossary draws that line. Here are the official sentences.{" "}
        <em>
          &quot;Statements of shareholders&apos; equity show changes in the
          interests of a company&apos;s shareholders over time.&quot;
        </em>{" "}
        (SEC staff glossary) That statement tracks change. And{" "}
        <em>
          &quot;This differs from a company&apos;s capitalization table, which
          tends to show the ownership as of a set date.&quot;
        </em>{" "}
        (SEC staff glossary) The financial statement tracks change over time. The
        cap table is a snapshot. One shows a period. One shows a date. They are
        related. They are not the same list.
      </p>
      <h2
        id={
          H[
            "What is the difference between authorized, issued, and outstanding shares?"
          ]
        }
      >
        What is the difference between authorized, issued, and outstanding shares?
      </h2>
      <p>
        Authorized shares are the most the company may issue. That limit is in its
        founding papers, called organizational documents. Issued shares have been
        issued or sold to shareholders. Outstanding shares are the issued shares
        that shareholders still own.
      </p>
      <p>
        <em>
          &quot;Authorized shares are the number of shares an entity is permitted
          to issue under its organizational documents and represents the total
          number of shares the entity can sell.&quot;
        </em>{" "}
        (SEC staff glossary) That official line is the permitted total. It is a cap
        on how many shares the company can sell under those documents. Authorized
        is the room to issue. It is not the same as shares already out.
      </p>
      <p>
        <em>
          &quot;Issued shares are those shares that an entity has issued or sold to
          its shareholders.&quot;
        </em>{" "}
        (SEC staff glossary) Issued means sold or given out. And{" "}
        <em>
          &quot;Issued and outstanding shares are those shares that the entity has
          issued or sold to its shareholders and that are still owned by its
          shareholders.&quot;
        </em>{" "}
        (SEC staff glossary) Outstanding shares are the issued shares that
        shareholders still own.
      </p>
      <p>
        The company can also take shares back. Here is the official wording. These
        lines are short and clear.{" "}
        <em>
          &quot;An entity may repurchase shares from its shareholders and bring them
          back into its &quot;treasury.&quot;&quot;
        </em>{" "}
        (SEC staff glossary) The company can buy shares back. And{" "}
        <em>&quot;These shares are called treasury stock.&quot;</em> (SEC staff
        glossary) Issued shares can be larger than outstanding shares. That happens
        when some issued shares are in the treasury. That last point is our reading
        of those official lines.
      </p>
      <p>
        Many private companies have issued and outstanding as the same number. That
        is likely if they have not taken shares back. The authorized number is a
        fact in the company&apos;s organizational documents.
      </p>
      <TableWrap caption="Word and plain meaning">
        <table>
          <caption>Word and plain meaning</caption>
          <thead>
            <tr>
              <th>Word</th>
              <th>Plain meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Word">Authorized shares</td>
              <td data-label="Plain meaning">
                The number of shares the company is permitted to issue under its
                organizational documents
              </td>
            </tr>
            <tr>
              <td data-label="Word">Issued shares</td>
              <td data-label="Plain meaning">
                Shares the company has issued or sold to its shareholders
              </td>
            </tr>
            <tr>
              <td data-label="Word">Outstanding shares</td>
              <td data-label="Plain meaning">
                Issued shares that shareholders still own
              </td>
            </tr>
            <tr>
              <td data-label="Word">Treasury stock</td>
              <td data-label="Plain meaning">
                Issued shares the company has taken back into its treasury
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <h2 id={H["What kinds of shares show up on a cap table?"]}>
        What kinds of shares show up on a cap table?
      </h2>
      <p>
        The two main kinds of stock are common stock and preferred stock. A cap
        table names the holders. It also names the class of securities they hold.
        Both are equity. Equity means an ownership interest.
      </p>
      <p>
        <em>
          &quot;There are two main kinds of stocks, common stock and preferred
          stock.&quot;
        </em>{" "}
        (SEC, Stocks, Investor.gov) That is the official split.
      </p>
      <p>
        <em>
          &quot;Common stock entitles owners to vote at shareholder meetings and
          receive dividends.&quot;
        </em>{" "}
        (SEC, Stocks, Investor.gov) Common stock usually comes with a vote. And{" "}
        <em>
          &quot;Most stocks also provide voting rights, which give shareholders a
          proportional vote in certain corporate decisions, such as the election
          of corporate directors.&quot;
        </em>{" "}
        (SEC, Stock glossary, Investor.gov) Owners often get a say in big
        decisions.
      </p>
      <p>
        <em>
          &quot;Preferred stockholders usually don&apos;t have voting rights but
          they receive dividend payments before common stockholders do, and have
          priority over common stockholders if the company goes bankrupt and its
          assets are liquidated.&quot;
        </em>{" "}
        (SEC, Stocks, Investor.gov) That is a long official description. The words
        are formal. It is a general picture of preferred stock. Read it as a
        general rule, not as every company&apos;s papers.
      </p>
      <p>
        <em>
          &quot;If a company goes bankrupt and its assets are liquidated, common
          stockholders are the last in line to share in the proceeds.&quot;
        </em>{" "}
        (SEC, Stocks, Investor.gov) Common stock stands last in that line. And{" "}
        <em>
          &quot;For example, if the company is sold, common stockholders usually
          have rights to the company&apos;s assets only after debtholders and
          preferred stockholders have been paid in full.&quot;
        </em>{" "}
        (SEC staff glossary) Those lines describe priority if the company is wound
        up or sold.
      </p>
      <p>
        The official preferred description is general. Preferred stock at a private
        company may have different rights (likely). The exact rights are in the
        company&apos;s papers. Read those papers for the details.
      </p>
      <p>
        Rights to buy shares later can also appear on the list. That is especially
        so on a fully diluted view (our reading).
      </p>
      <h2
        id={H["How do you read your share of the company on a cap table?"]}
      >
        How do you read your share of the company on a cap table?
      </h2>
      <p>
        Officially, ownership is a simple divide. Take the number of shares a person
        owns. Divide by the total number of shares outstanding. That is your
        outstanding share of the company. People also talk about a fully diluted
        view. That view counts shares as if outstanding options and other rights to
        buy shares later had already been used. Fully diluted is our reading. It is
        not a quoted official formula.
      </p>
      <p>
        <em>
          &quot;Ownership in the company is determined by the number of shares a
          person owns divided by the total number of shares outstanding.&quot;
        </em>{" "}
        (SEC, Saving and Investing for Students) That official line is the formula.
        Shares you own, over shares outstanding.
      </p>
      <p>
        Here is our example, using that official formula. Suppose you own 200
        shares. The company has 1,000 shares outstanding. Divide 200 by 1,000.
        Your share is 20 percent on an outstanding basis. Those figures are our
        example. They are not a target. They are not a usual split.
      </p>
      <p>
        A fully diluted view counts more shares. So each owner&apos;s percentage is
        smaller (our reading). The two views answer different questions.
      </p>
      <h2
        id={H["What is dilution, and how does a cap table change?"]}
      >
        What is dilution, and how does a cap table change?
      </h2>
      <p>
        Dilution occurs when a company issues new shares of stock. Existing
        stockholders then have a smaller percentage ownership. The cap table is a
        snapshot on a date. After new shares are issued, the list changes. The
        percentages change too.
      </p>
      <p>
        <em>
          &quot;Dilution occurs when a company issues new shares of stock, leaving
          the existing stockholders with a smaller percentage ownership interest in
          the company.&quot;
        </em>{" "}
        (SEC staff glossary) That official line is the meaning of dilution. The
        company adds new shares. Each old slice gets smaller.
      </p>
      <p>
        A statement of shareholders&apos; equity shows changes over time. A cap
        table tends to show ownership as of a set date. If options or other rights
        to buy shares are exercised, new shares may be issued. That can dilute
        existing owners (likely, our reading).
      </p>
      <TableWrap caption="Word and plain meaning">
        <table>
          <caption>Word and plain meaning</caption>
          <thead>
            <tr>
              <th>Word</th>
              <th>Plain meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Word">Cap table</td>
              <td data-label="Plain meaning">
                The list of who holds the company&apos;s equity securities and
                related facts, as of a set date
              </td>
            </tr>
            <tr>
              <td data-label="Word">Equity</td>
              <td data-label="Plain meaning">
                An ownership interest in a company
              </td>
            </tr>
            <tr>
              <td data-label="Word">Common stock</td>
              <td data-label="Plain meaning">
                A kind of stock that typically includes voting rights and usually
                stands behind preferred stock if the company is wound up
              </td>
            </tr>
            <tr>
              <td data-label="Word">Preferred stock</td>
              <td data-label="Plain meaning">
                A kind of stock that, in the general official description, usually
                has priority over common stock for dividends and if the company is
                wound up
              </td>
            </tr>
            <tr>
              <td data-label="Word">Dilution</td>
              <td data-label="Plain meaning">
                A smaller percentage ownership for existing stockholders when the
                company issues new shares
              </td>
            </tr>
            <tr>
              <td data-label="Word">Fully diluted</td>
              <td data-label="Plain meaning">
                Counting shares as if outstanding rights to buy shares later had
                already been used (our reading)
              </td>
            </tr>
            <tr>
              <td data-label="Word">Market cap</td>
              <td data-label="Plain meaning">
                The total value of a public company&apos;s shares: share price times
                outstanding shares
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <h2 id={H["Is a cap table the same thing as market cap?"]}>
        Is a cap table the same thing as market cap?
      </h2>
      <p>
        No. A cap table is the list of who owns the shares. Market cap, or market
        capitalization, is a different idea. It is a measure of the total value of a
        public company&apos;s shares. It is the share price times the number of
        shares outstanding.
      </p>
      <p>
        <em>
          &quot;Market capitalization (or &quot;market cap&quot;) is a measure of the
          total value of the company&apos;s shares.&quot;
        </em>{" "}
        (SEC, Index Funds, Investor.gov) That official line is about value, not the
        ownership list. And{" "}
        <em>
          &quot;The total value is equal to the share price times the number of
          shares outstanding.&quot;
        </em>{" "}
        (SEC, Index Funds, Investor.gov) Price times shares outstanding gives that
        value.
      </p>
      <p>
        A private company usually has no public share price. So it usually has no
        market cap in that official sense (likely). The ownership list still
        matters.
      </p>
      <p>
        Public companies also disclose certain holdings. Here is the official line.
        It is about public filings.{" "}
        <em>
          &quot;Item 12 &quot;Security Ownership of Certain Beneficial Owners and
          Management and Related Stockholder Matters&quot; requires information about
          the shares owned by the company&apos;s directors, officers and certain
          large shareholders, and about shares covered by equity compensation
          plans.&quot;
        </em>{" "}
        (SEC Investor Bulletin) That is a public disclosure. It sits in the
        company&apos;s annual report filed with the SEC. A private company&apos;s cap
        table is the company&apos;s own list (our reading). They are related ideas.
        They are not the same document.
      </p>
      <p>
        If you need to understand your cap table, read the list. Use the words in
        this post. Talk to your counsel. If the question is the capital itself, that
        is a financing step. It is not a vocabulary step. The list and the capital
        plan are different jobs.
      </p>
      <p>
        Our view: explain those differences in plain words. Then you can read the
        list without mixing up the tools. Learn the words, then read the cap table
        with your counsel.
      </p>
      <p>
        Learn the words, then read the cap table with your counsel. If you want to
        talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHAT_IS_A_CAP_TABLE_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_POST.slug}`}>
            Down round and your ownership
          </Link>
        </li>
        <li>
          <Link href={`/blog/${COMMON_STOCK_FINANCING_POST.slug}`}>
            Common stock financing for GovTech software
          </Link>
        </li>
        <li>
          <Link href={`/blog/${OPTIONS_VS_WARRANTS_POST.slug}`}>
            Options vs warrants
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
        postSlug={WHAT_IS_A_CAP_TABLE_POST.slug}
      />
      <h2 id={H["About Lambda Capital"]}>About Lambda Capital</h2>
      <p>
        Lambda Capital provides growth capital to profitable software companies in
        GovTech and other vertical markets. We take a patient approach and invest
        for the long term.
      </p>
      <p>
        <Link href="/contact">Contact Lambda Capital</Link>
      </p>
      <p>We read every note and reply to founders directly.</p>
    </div>
  );
}