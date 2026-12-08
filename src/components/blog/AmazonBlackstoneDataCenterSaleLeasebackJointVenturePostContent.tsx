import type { ReactNode } from "react";
import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_FAQ,
  AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_HEADINGS,
  AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST,
  META_CRUX_AI_GOOGLE_TPU_LEASE_POST,
  META_HYPERION_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_HEADINGS.map(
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

export default function AmazonBlackstoneDataCenterSaleLeasebackJointVenturePostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        Amazon agreed to sell 75.1 percent of two data center campuses. The buyer
        is a trust managed by an affiliate of Blackstone. Amazon will rent all of
        them back. It keeps the rest and keeps using the buildings. The deal is
        worth $5.0 billion. As of the filings dated November 16, 2026, the deal had
        not closed.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            Two joint ventures will own two Amazon campuses. They hold 13 newly
            built data centers.
          </li>
          <li>
            If the deal closes, the buyer gets 75.1 percent. Amazon keeps 24.9
            percent and leases back all of it.
          </li>
          <li>
            The buyer plans to pay with $1.9 billion of cash and about $2.5 billion
            of new mortgage loans.
          </li>
          <li>
            If the deal closes, the buyer owns the land and the powered shell.
            Amazon runs what is inside.
          </li>
          <li>
            The deal is not final until it closes. The buyer lists its own risks.
          </li>
        </ul>
      </blockquote>
      <p>
        <em>
          This post is general education, not financial, legal, or tax advice.
        </em>
      </p>
      <h2 id={H["What did Amazon and Blackstone agree to?"]}>
        What did Amazon and Blackstone agree to?
      </h2>
      <p>
        On November 11, 2026, two Amazon affiliates signed a deal. In this post,
        Amazon means those affiliates. The other side was two subsidiaries of
        Blackstone Digital Infrastructure Trust, or BXDC. The trust agreed to buy
        75.1 percent of two joint ventures. They will own two Amazon data center
        campuses. Amazon keeps 24.9 percent.
      </p>
      <p>
        A joint venture is a business owned together by two or more owners for one
        project. BXDC is a recently listed trust. It says it plans to own data
        centers rented to big cloud firms. This is its first investment.
      </p>
      <p>
        The trust filed a{" "}
        <ExtLink href="https://www.sec.gov/Archives/edgar/data/2100161/000119312526461954/d115778d8k.htm">
          Form 8K
        </ExtLink>{" "}
        on November 16, 2026. That is a report a listed firm files to share major
        news.
      </p>
      <p>
        The deal covers 13 newly built data centers. One campus has nine buildings
        in northern Indiana. The other has four buildings in Mississippi. Together
        they have 647 megawatts of power capacity. A megawatt measures electric
        power. More megawatts means a bigger data center.
      </p>
      <p>
        AWS is Amazon Web Services, Amazon&apos;s cloud arm. The trust&apos;s press
        release says this about the joint ventures:
      </p>
      <p>
        <em>
          &quot;The joint ventures will own 13 newly constructed powered shells
          across two AWS data center campuses&quot;
        </em>{" "}
        (company press release).
      </p>
      <p>
        A powered shell is the building and its power hookup. It has no computers,
        racks, or cooling equipment inside. So the trust is buying the buildings,
        not the computers inside them.
      </p>
      <p>
        The press release rounds the stakes to 75 and 25 percent. The Form 8K says
        75.1 and 24.9. We use the Form 8K numbers.
      </p>
      <p>
        The press release says the trust expects to close in the fourth quarter of
        2026. As of the filings dated November 16, 2026, it had not closed. On
        December 7, 2026, we found no closing news in its SEC filings or on its
        investor site. Check the later filings.
      </p>
      <h2 id={H["How does the joint venture work, step by step?"]}>
        How does the joint venture work, step by step?
      </h2>
      <p>
        If the deal closes, Amazon puts the sites into two new joint ventures. The
        trust adds cash. New mortgage loans are added. Amazon gets a cash payment
        and keeps 24.9 percent.
      </p>
      <p>Here are the steps the Form 8K expects at closing:</p>
      <ol>
        <li>Amazon puts the two sites into two new joint ventures.</li>
        <li>
          The trust puts in $1.9 billion of cash it raised in its stock offering.
        </li>
        <li>
          The joint ventures&apos; subsidiaries take about $2.5 billion of new
          loans. They are nonrecourse mortgage loans secured by the sites.
        </li>
        <li>
          Amazon gets a cash payment. The trust&apos;s cash and the loan money fund
          it.
        </li>
        <li>
          Amazon keeps 24.9 percent, which the filing values at $0.6 billion.
        </li>
        <li>Amazon leases all of it back.</li>
      </ol>
      <p>
        A mortgage loan is a loan backed by a building. A nonrecourse loan is tied
        to that property. The parties providing it can look to the property. They
        generally cannot look to the borrower&apos;s other assets.
      </p>
      <TableWrap caption="Where the $5.0 billion comes from (our picture, from the filing)">
        <table>
          <caption>
            Where the $5.0 billion comes from (our picture, from the filing)
          </caption>
          <thead>
            <tr>
              <th>Piece</th>
              <th>Amount</th>
              <th>What it is</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Piece">Buyer&apos;s cash</td>
              <td data-label="Amount">$1.9 billion</td>
              <td data-label="What it is">
                Cash from the trust&apos;s stock offering (SEC filing)
              </td>
            </tr>
            <tr>
              <td data-label="Piece">Amazon&apos;s stake kept</td>
              <td data-label="Amount">$0.6 billion</td>
              <td data-label="What it is">
                The 24.9 percent Amazon keeps (SEC filing)
              </td>
            </tr>
            <tr>
              <td data-label="Piece">New mortgage loans</td>
              <td data-label="Amount">About $2.5 billion</td>
              <td data-label="What it is">
                Nonrecourse loans secured by the sites (SEC filing)
              </td>
            </tr>
            <tr>
              <td data-label="Piece">Total</td>
              <td data-label="Amount">About $5.0 billion</td>
              <td data-label="What it is">
                Matches the $5.0 billion gross value
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        The adding up is ours. The filing has no such table. In our picture, 1.9
        plus 0.6 plus 2.5 is 5.0, in billions. The filing says the loans fund the
        rest, costs included. It does not say how much cash Amazon gets.
      </p>
      <p>
        Our reading: each joint venture is a project firm. A firm made for one
        project is often called an SPV.
      </p>
      <p>
        The filing also cites an initial cap rate of 7.0 percent. A cap rate is
        the first year of rent compared with the price, shown as a percent.
      </p>
      <h2
        id={H["What is a sale leaseback, and why do companies do it?"]}
      >
        What is a sale leaseback, and why do companies do it?
      </h2>
      <p>
        A sale leaseback is when a company sells a building and rents it back. The
        company gets cash and keeps using the building. The filings we read do not
        say why Amazon chose this deal.
      </p>
      <p>
        BXDC&apos;s CEO called this deal a sale leaseback. He spoke about the market
        on the company&apos;s November 16 call:
      </p>
      <p>
        <em>
          &quot;There&apos;s appetite from these counterparties to transact and
          recycle capital in the same way that developers are eager to recycle
          capital into their development pipelines.&quot;
        </em>{" "}
        (company call).
      </p>
      <p>
        Here, counterparties are big cloud firms. Developers are builders. In plain
        words: big cloud firms are willing to sell buildings and reuse the money, as
        builders do. Those are the buyer&apos;s views, not Amazon&apos;s.
      </p>
      <p>
        Our reading: a company that sells a finished building may free up money for
        its next project. It still uses the building through the lease.
      </p>
      <h2 id={H["Who owns what, and who pays for what?"]}>
        Who owns what, and who pays for what?
      </h2>
      <p>
        If the deal closes, the joint ventures own the land and the powered shell.
        Amazon runs what is inside and pays the running costs. The trust controls the
        joint ventures. Amazon must approve some big decisions.
      </p>
      <p>
        On the same call, BXDC&apos;s CEO described who owns what. Data halls are the
        rooms where the computers sit.
      </p>
      <p>
        <em>
          &quot;we own really just that, the land and the powered shell and Amazon
          really controls all of the different configurations within the data halls
          themselves&quot;
        </em>{" "}
        (company call).
      </p>
      <p>
        In plain words, the trust owns the building. Amazon decides how the rooms
        inside are set up.
      </p>
      <p>
        The leases will be triple net leases. The tenant pays the running costs of
        the building, such as upkeep, taxes, and insurance. The CEO described the
        lease this way:
      </p>
      <p>
        <em>
          &quot;preserving Amazon&apos;s responsibilities for the operations and
          maintenance of the assets&quot;
        </em>{" "}
        (company call).
      </p>
      <p>
        So Amazon keeps the job of running and fixing the buildings.
      </p>
      <p>Here are the lease facts the Form 8K expects at closing:</p>
      <ul>
        <li>All of the sites are leased to Amazon.</li>
        <li>
          The weighted average first lease term is 12 years. It is 32 years if every
          extension is used.
        </li>
        <li>Rent goes up 2.75 percent a year.</li>
        <li>Amazon&apos;s parent guarantees its subsidiary&apos;s payments.</li>
        <li>The trust&apos;s subsidiary manages each joint venture.</li>
        <li>Amazon must approve some major decisions.</li>
      </ul>
      <p>
        A guarantee is a promise by a parent to pay if its subsidiary does not.
      </p>
      <h2 id={H["What are the risks and open questions?"]}>
        What are the risks and open questions?
      </h2>
      <p>
        The deal is signed but not final. The buyer lists its own risks. Some
        questions stay open.
      </p>
      <p>
        Here, Transactions means the whole deal. Loans means the new mortgage loans.
        The Form 8K says:
      </p>
      <p>
        <em>
          &quot;The Transactions (including the Loans) are subject to certain other
          conditions and may not be completed on their contemplated terms, or at
          all.&quot;
        </em>{" "}
        (SEC filing).
      </p>
      <p>
        In plain words, the deal may not close as written. It may not close at all.
      </p>
      <p>
        The filing also sets an end date. There, the Company Parties are the
        trust&apos;s subsidiaries. The Tenant Parties are the Amazon affiliates.
      </p>
      <p>
        <em>
          &quot;The Contribution Agreement may be terminated by either the Company
          Parties or the Tenant Parties if the Closing does not occur by December
          31, 2026&quot;
        </em>{" "}
        (SEC filing), or a later date they agree to.
      </p>
      <p>
        So after December 31, 2026, either side may end the deal, unless they agree
        to a later date. A $150.0 million termination fee is the only remedy. It
        applies to a side that fails to close when required. The trust&apos;s
        quarterly report adds one case. If the trust cannot get the loans, Amazon
        may end the deal. The trust may then owe that fee.
      </p>
      <p>
        The report also looks past closing. It says this about life after the deal
        closes:
      </p>
      <p>
        <em>
          &quot;we will depend on one tenant with two leased properties for
          substantially all of our revenue&quot;
        </em>{" "}
        (company quarterly report).
      </p>
      <p>
        In plain words, if the deal closes, nearly all of the trust&apos;s revenue
        would come from Amazon. If Amazon stopped paying rent, the trust would feel
        it. The report also names local rules, zoning, and community pushback as
        risks.
      </p>
      <p>The filings we read do not answer some questions:</p>
      <ul>
        <li>Why Amazon chose this deal.</li>
        <li>
          How either company will account for the joint ventures or the loans.
        </li>
        <li>How much cash Amazon will receive.</li>
      </ul>
      <p>
        The Form 8K does not give the loan terms or name the parties providing the
        loans. We do not guess.
      </p>
      <h2 id={H["How is this different from Meta's Hyperion deal?"]}>
        How is this different from Meta&apos;s Hyperion deal?
      </h2>
      <p>
        Both deals use a joint venture and a lease back. Hyperion was a build paid
        for with bonds. This deal is a sale of newly built sites, with mortgage
        loans.
      </p>
      <p>
        We covered Hyperion in{" "}
        <Link href={`/blog/${META_HYPERION_POST.slug}`}>
          our Meta Hyperion data center financing post
        </Link>
        . A bond is an IOU sold to investors. Here are the facts:
      </p>
      <ul>
        <li>
          <strong>Ownership.</strong> At Hyperion, funds managed by Blue Owl Capital
          own 80 percent of the venture. Meta owns 20 percent. Here, the
          trust&apos;s subsidiaries will own 75.1 percent. Amazon will keep 24.9
          percent.
        </li>
        <li>
          <strong>Money.</strong> In that deal, Beignet Investor sold $27.3 billion
          of bonds due May 2049. Here, the plan is $1.9 billion of cash and about
          $2.5 billion of mortgage loans.
        </li>
        <li>
          <strong>The lease.</strong> In that deal, Meta will lease the campus
          starting in 2029. It guarantees part of its value. Here, Amazon will lease
          all of it back. Amazon&apos;s parent will guarantee the payments.
        </li>
      </ul>
      <h2 id={H["What can a software CEO take from this?"]}>
        What can a software CEO take from this?
      </h2>
      <p>
        You will not sell a data center campus. But the questions in this deal work
        at any size. Who signs the lease? Who stands behind it? What could stop the
        deal?
      </p>
      <p>
        Here, Amazon would sign the leases. Amazon&apos;s parent would stand behind
        them. A risk list from the other side shows what that side worries about.
      </p>
      <p>
        Our view: In a deal this big, the key question is who signs the lease and
        who stands behind it. The same question is worth asking about your own
        biggest customer.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_FAQ} />
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax
          advice.
        </em>
      </p>
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${META_CRUX_AI_GOOGLE_TPU_LEASE_POST.slug}`}>
            Meta&apos;s Reported Google Chip Lease With Crux AI, Explained
          </Link>
        </li>
      </ul>
      <FounderCtaBlock
        position="bottom"
        postSlug={
          AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST.slug
        }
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