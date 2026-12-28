import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  FINANCING_STRATEGY_POST,
  HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST,
  WHAT_IS_A_BALANCE_SHEET_FAQ,
  WHAT_IS_A_BALANCE_SHEET_HEADINGS,
  WHAT_IS_A_BALANCE_SHEET_POST,
  WHAT_IS_A_CAP_TABLE_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_IS_A_BALANCE_SHEET_HEADINGS.map((h) => [h.text, h.id]),
) as Record<string, string>;

export default function WhatIsABalanceSheetPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        A balance sheet is one of the main financial statements. It shows what the
        company owns (assets), what it owes (liabilities), and what is left for the
        owners (equity), on one date. Assets always equal liabilities plus equity.
        Learn the three parts, then read your own balance sheet and its notes with
        your finance lead.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        A founder sees a balance sheet in a board pack. The page is full of words and
        totals. The founder wants to read it without guessing.
      </p>
      <p>
        The reason that question matters is simple. A balance sheet is a picture on
        one date. It shows what the company owns, what it owes, and what is left for
        the owners. Once you can read those three parts, the numbers stop being a
        mystery.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            A balance sheet shows assets, liabilities, and equity on one date.
          </li>
          <li>
            Assets equal liabilities plus equity. That is why it is called a balance
            sheet.
          </li>
          <li>
            Current items turn into cash, or come due, within about 12 months. Long
            term items take longer.
          </li>
          <li>
            Equity, sometimes called book value, is what is left after you subtract
            liabilities from assets. It is an accounting number, not a price.
          </li>
          <li>
            Revenue and profit for the year live on the income statement, not the
            balance sheet. Read the balance sheet and its notes with your finance
            lead.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        A balance sheet shows what a company owns (assets), what it owes
        (liabilities), and what is left for the owners (equity) on one date. Assets
        always equal liabilities plus equity. Learn the words, then read yours with
        your finance lead.
      </p>
      <h3>A few words you will hear</h3>
      <ul>
        <li>
          Balance sheet: a financial statement that shows what a company owns, what
          it owes, and what is left for the owners, on one date.
        </li>
        <li>Assets: what the company owns.</li>
        <li>Liabilities: what the company owes.</li>
        <li>
          Equity: assets minus liabilities, the owners&apos; leftover interest. It is
          sometimes called book value.
        </li>
        <li>Current: turned into cash, or due, within about 12 months.</li>
        <li>
          Accounts receivable: money customers owe the company for goods or services
          already provided.
        </li>
        <li>
          Accounts payable: money the company owes its vendors for goods or services
          already received.
        </li>
        <li>
          Par value: a small stated amount per share set in the company&apos;s papers
          (our term).
        </li>
        <li>
          Additional paid in capital: what shareholders paid for common stock above
          par value (a paraphrase of the SEC staff glossary).
        </li>
        <li>
          Retained earnings or accumulated loss: all the profit or loss the company
          has made since it began, added up.
        </li>
        <li>
          Income statement: the statement that shows revenue and expenses over a
          period of time.
        </li>
      </ul>
      <h2 id={H["What is a balance sheet?"]}>What is a balance sheet?</h2>
      <p>
        A balance sheet is one of the main financial statements a company prepares. It
        shows what the company owns, what it owes, and what is left for the owners.
        It is a picture on one date, such as June 30.
      </p>
      <p>
        This plain explanation comes from an SEC staff explainer, not a Commission
        rule. The staff glossary used later is also not a Commission rule.
      </p>
      <p>
        <em>
          &quot;A balance sheet is one of the primary financial statements an entity
          prepares.&quot;
        </em>{" "}
        (SEC staff explainer) That is the starting line. The point is plain. This is
        one of the main statements. A company prepares it. It is one of the main
        statements.
      </p>
      <p>
        Here are the three parts, in official words.{" "}
        <em>&quot;Assets: what the entity owns&quot;</em> (SEC staff explainer) That
        is the first part. It is what the firm owns.{" "}
        <em>&quot;Liabilities: what the entity owes&quot;</em> (SEC staff explainer)
        That is the second part. It is what the firm owes.{" "}
        <em>
          &quot;Equity: the difference between assets and liabilities, or residual
          interest&quot;
        </em>{" "}
        (SEC staff explainer) That is the third part. Residual interest means what is
        left over for the owners. The leftover is for the owners. That leftover is
        equity.
      </p>
      <p>
        A balance sheet is a snapshot on a set date (our reading). It is a picture on
        one day. It is not a picture of a whole year. The income statement covers a
        period of time, such as a year (our reading). The statement of cash flows
        does too (our reading).
      </p>
      <p>
        Where does this statement sit among the others?{" "}
        <em>
          &quot;Item 8 &quot;Financial Statements and Supplementary Data&quot; requires
          the company&apos;s audited financial statements.&quot;
        </em>{" "}
        (SEC bulletin) That line is from the annual report a public company files with
        the SEC. That is a public filing. The phrase names that public annual report.{" "}
        <em>
          &quot;This includes the company&apos;s income statement (which is sometimes
          called the statement of earnings or the statement of operations), balance
          sheets, statement of cash flows and statement of stockholders&apos;
          equity.&quot;
        </em>{" "}
        (SEC bulletin) The list includes the balance sheet and the other main
        statements. A private firm usually prepares similar statements. It does not
        file them with the SEC that way (our reading).
      </p>
      <TableWrap caption="Part, plain meaning, and examples">
        <table>
          <caption>Part, plain meaning, and examples</caption>
          <thead>
            <tr>
              <th>Part</th>
              <th>Plain meaning</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Part">Assets</td>
              <td data-label="Plain meaning">What the company owns</td>
              <td data-label="Examples">
                Cash, accounts receivable, equipment, a trademark
              </td>
            </tr>
            <tr>
              <td data-label="Part">Liabilities</td>
              <td data-label="Plain meaning">What the company owes</td>
              <td data-label="Examples">
                Accounts payable, employee salaries
              </td>
            </tr>
            <tr>
              <td data-label="Part">Equity</td>
              <td data-label="Plain meaning">
                What is left for the owners: assets minus liabilities
              </td>
              <td data-label="Examples">
                Common stock, additional paid in capital, retained earnings
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>Assets equal liabilities plus equity.</p>
      <h2 id={H["Why does a balance sheet always balance?"]}>
        Why does a balance sheet always balance?
      </h2>
      <p>
        Because assets always equal liabilities plus equity. Equity is defined as
        whatever is left after liabilities, so the two sides always match. People
        call this the accounting equation.
      </p>
      <p>
        <em>
          &quot;The balance sheet gets its name because an entity&apos;s total assets
          must equal the total of its liabilities and equity, so it balances.&quot;
        </em>{" "}
        (SEC staff explainer) That is how the statement gets its name. The two sides
        must match. The two sides have to be the same. That is why it balances.{" "}
        <em>
          &quot;Some call this concept the fundamental accounting equation:&quot;
        </em>{" "}
        (SEC staff explainer)
      </p>
      <p>
        <em>&quot;Assets = Liabilities + Equity&quot;</em> (SEC staff explainer)
      </p>
      <p>
        The SEC staff&apos;s sample shows the same idea in numbers. Total assets of
        $350,000 equal total liabilities of $120,000 plus total stockholders&apos;
        equity of $230,000. That is the SEC staff&apos;s sample, not a typical
        company. It is an example only. The numbers are not a norm. Do not treat them
        as a typical firm.
      </p>
      <p>
        If a balance sheet does not balance, something was recorded wrong (our
        reading). The two sides would not match.
      </p>
      <h2 id={H["What counts as an asset?"]}>What counts as an asset?</h2>
      <p>
        An asset is something the company owns that has value, such as cash, money
        customers owe, equipment, or a trademark. Current assets can be turned into
        cash within about 12 months. Long term assets take longer.
      </p>
      <p>
        <em>
          &quot;Current Assets are items that can be readily converted to cash within
          12 months, like cash &amp; cash equivalents, accounts receivable, and
          inventory.&quot;
        </em>{" "}
        (SEC staff explainer) That is the staff current line. Current means within
        about 12 months. The time window is about one year. Cash is one current asset.
        Inventory is another. Those can become cash soon. They sit in the current
        group.
      </p>
      <p>
        <em>
          &quot;Accounts receivable are the amounts that customers owe the entity for
          their purchases of its goods or services on credit.&quot;
        </em>{" "}
        (SEC staff explainer) That is the staff receivable line. This is money
        customers still owe. For a software company with slow paying customers,
        accounts receivable can be a large asset (our reading).
      </p>
      <p>
        <em>
          &quot;A tangible asset has a physical form, like cash, a building, a piece
          of land, or a piece of equipment.&quot;
        </em>{" "}
        (SEC staff explainer) Some assets have a physical form. You can touch them.
        They have a form you can see.{" "}
        <em>
          &quot;An intangible asset does not have a physical form, like a trademark, a
          copyright, a patent, or goodwill.&quot;
        </em>{" "}
        (SEC staff explainer) Some assets do not have a physical form. You cannot
        touch them. They still can have value. A trademark is one example. A patent
        is another.
      </p>
      <p>
        Long term assets are items not readily turned into cash, like property and
        equipment (a paraphrase of the SEC staff explainer). They take longer than
        about 12 months to turn into cash. They are not current. They take more time.
        They sit in the long term group.
      </p>
      <h2 id={H["What counts as a liability?"]}>What counts as a liability?</h2>
      <p>
        A liability is something the company owes, such as bills from vendors or pay
        owed to employees. Current liabilities are due within about 12 months. Long
        term liabilities are due later.
      </p>
      <p>
        <em>
          &quot;Accounts payable are the amounts the entity owes to its vendors for
          its purchase of goods or services on credit.&quot;
        </em>{" "}
        (SEC staff explainer) That is the staff payable line. This is money the firm
        still owes. Accounts payable are a common current liability. They are often
        due soon. They sit in the current group too.
      </p>
      <p>
        Current liabilities are obligations due within the next 12 months, like
        accounts payable and employee salaries (a paraphrase of the SEC staff
        explainer). Long term liabilities are obligations due more than a year in the
        future (a paraphrase of the SEC staff explainer).
      </p>
      <p>
        A software company that bills customers before it delivers may show that money
        as a liability, often called deferred revenue, until the work is delivered
        (likely, our reading). The cash may already be in, but the work is still
        owed. The firm still owes the work.
      </p>
      <p>
        Some liabilities can be money the company borrowed (our reading). That is money
        the firm still has to pay back. It is still a sum the firm owes.
      </p>
      <h2
        id={
          H[
            "What is stockholders' equity, and is it what your company is worth?"
          ]
        }
      >
        What is stockholders&apos; equity, and is it what your company is worth?
      </h2>
      <p>
        Stockholders&apos; equity is what is left after you subtract total liabilities
        from total assets. It is sometimes called book value. It is an accounting
        number, not a price someone would pay for the company.
      </p>
      <p>
        <em>
          &quot;Stockholders&apos; Equity, sometimes called book value, represents the
          difference between total assets and total liabilities and is the residual
          interest of the owners in the entity.&quot;
        </em>{" "}
        (SEC staff explainer) That is the staff equity line. Residual interest,
        again, means what is left for the owners. The leftover is the owners&apos;
        share. Book value is an accounting number, not a price (our reading). It is
        not a sale price. It is not what a buyer would pay. What a buyer or investor
        would pay can be very different (our reading).
      </p>
      <p>
        <em>
          &quot;Equity goes by different names depending on the structure of the
          business.&quot;
        </em>{" "}
        (SEC staff explainer) The name can change with the form of the business. The
        idea stays the same. It is still what is left for the owners.{" "}
        <em>
          &quot;It is called stockholders&apos; equity or shareholders&apos; equity in
          a corporation, partnership interest in a partnership, or membership
          interest in a limited liability company.&quot;
        </em>{" "}
        (SEC staff explainer) In a corporation, it is stockholders&apos; equity or
        shareholders&apos; equity. Other business forms use other names. The name
        follows the form of the firm.
      </p>
      <h2 id={H["What are the lines inside the equity section?"]}>
        What are the lines inside the equity section?
      </h2>
      <p>
        The equity section often shows common stock at par value, additional paid in
        capital, and retained earnings or accumulated loss. Together they show what
        owners put in and what the company has earned or lost since it began. You do
        not need to memorize the math to read them.
      </p>
      <p>
        <em>
          &quot;Common stock equals the number of shares of common stock issued X the
          par value per share.&quot;
        </em>{" "}
        (SEC staff explainer) Par value is a small stated amount per share set in the
        company&apos;s papers (our term). It is a small stated amount. It is set in
        the papers. It is not the price a buyer pays.
      </p>
      <p>
        Additional paid in capital is what shareholders paid for common stock above
        par value. It is the extra amount paid above par. It is the amount above that
        small stated sum. In the staff glossary, that amount is the number of shares of
        common stock issued times this difference: the sales price per share minus the
        par value per share (a paraphrase of the SEC staff glossary).
      </p>
      <p>
        <em>
          &quot;Retained earnings/accumulated loss is reflected on the balance sheet
          and equals the cumulative net profit or net loss of the entity since
          inception.&quot;
        </em>{" "}
        (SEC staff glossary) That is the retained earnings line. Add up every
        year&apos;s profit or loss since the company began. That running total sits in
        equity. It grows or shrinks with each year&apos;s result. If the total is a
        loss, it is called an accumulated loss.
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
              <td data-label="Word">Balance sheet</td>
              <td data-label="Plain meaning">
                A picture of what a company owns, owes, and has left for the owners,
                on one date
              </td>
            </tr>
            <tr>
              <td data-label="Word">Current</td>
              <td data-label="Plain meaning">
                Turned into cash, or due, within about 12 months
              </td>
            </tr>
            <tr>
              <td data-label="Word">Accounts receivable</td>
              <td data-label="Plain meaning">Money customers owe the company</td>
            </tr>
            <tr>
              <td data-label="Word">Accounts payable</td>
              <td data-label="Plain meaning">Money the company owes its vendors</td>
            </tr>
            <tr>
              <td data-label="Word">Book value</td>
              <td data-label="Plain meaning">
                Another name for stockholders&apos; equity; an accounting number, not a
                price
              </td>
            </tr>
            <tr>
              <td data-label="Word">Retained earnings or accumulated loss</td>
              <td data-label="Plain meaning">
                All profit or loss since the company began, added up
              </td>
            </tr>
            <tr>
              <td data-label="Word">Income statement</td>
              <td data-label="Plain meaning">
                Revenue and expenses over a period of time
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <h2
        id={H["How is a balance sheet different from an income statement?"]}
      >
        How is a balance sheet different from an income statement?
      </h2>
      <p>
        A balance sheet is a picture on one date. An income statement shows revenue
        and expenses over a period of time, such as a year. Your revenue for the year
        is on the income statement, not the balance sheet.
      </p>
      <p>
        <em>
          &quot;Revenue is the dollar value of all the products an entity sold or
          services it provided to its customers.&quot;
        </em>{" "}
        (SEC staff glossary) That is the staff revenue line. This is the dollar value
        of sales. It is the sales total for the period.{" "}
        <em>&quot;This amount is reflected on the income statement.&quot;</em> (SEC
        staff glossary) Revenue lives on the income statement. It is not a balance
        sheet line. It is a line for a period of time.
      </p>
      <p>
        Profit or loss from the income statement flows into retained earnings on the
        balance sheet over time (our reading). The year&apos;s result moves into
        equity over time.
      </p>
      <p>
        <em>
          &quot;The financial statements are accompanied by notes that explain the
          information presented in the financial statements.&quot;
        </em>{" "}
        (SEC bulletin) The notes explain the numbers on the statements. Read the
        notes too. The notes help you read the picture. Read them with the statement.
      </p>
      <p>
        Learn the three parts and the equation, then read your own balance sheet and
        its notes with your finance lead or outside accountant. If the question is the
        capital you need to grow, that is a financing step, not a vocabulary step.
        The statement is the picture. The raise is a later step. First learn the words
        on the page.
      </p>
      <p>Our view: a balance sheet is a picture on one date, not a grade.</p>
      <p>
        Learn the words, then read your balance sheet with your finance lead. If you
        want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHAT_IS_A_BALANCE_SHEET_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${WHAT_IS_A_CAP_TABLE_POST.slug}`}>
            What is a cap table
          </Link>
        </li>
        <li>
          <Link href={`/blog/${HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST.slug}`}>
            Get to profitability without a new round
          </Link>
        </li>
        <li>
          <Link href={`/blog/${FINANCING_STRATEGY_POST.slug}`}>
            Software company financing strategy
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
        postSlug={WHAT_IS_A_BALANCE_SHEET_POST.slug}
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