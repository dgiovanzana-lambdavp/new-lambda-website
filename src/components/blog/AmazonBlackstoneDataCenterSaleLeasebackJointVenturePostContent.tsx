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
        Amazon agreed to sell 75.1 percent of two data center campuses to a trust
        managed by an affiliate of Blackstone. Amazon will rent the buildings back
        and keep using them, and it will keep the other 24.9 percent. The deal is
        worth $5.0 billion. As of the filings dated November 16, 2026, it had not
        closed.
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
            Two joint ventures would own two Amazon campuses with 13 newly built
            data centers.
          </li>
          <li>
            The trust plans to pay with $1.9 billion of cash and about $2.5 billion
            of new mortgage loans.
          </li>
          <li>
            The trust would own the land and the powered shell. Amazon would run what
            is inside.
          </li>
          <li>
            The filings we read give no clear reason for the deal. We think recycling
            capital is the likelier reason, though cash is part of the picture.
          </li>
          <li>
            The deal is not final until it closes, and the trust lists its own risks.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["What did Amazon and Blackstone agree to?"]}>
        What did Amazon and Blackstone agree to?
      </h2>
      <p>
        It starts with a trust that has money to put to work and a cloud giant with
        newly built data centers. On November 11, 2026, two Amazon affiliates signed
        a deal with two subsidiaries of Blackstone Digital Infrastructure Trust, or
        BXDC. We just call them Amazon from here on. The trust will buy 75.1 percent
        of two joint ventures that will own two Amazon data center campuses. Amazon
        will keep 24.9 percent.
      </p>
      <p>
        BXDC is a recently listed trust that says it plans to own data centers rented
        to big cloud companies, and this is its first investment. It laid out the deal
        in a{" "}
        <ExtLink href="https://www.sec.gov/Archives/edgar/data/2100161/000119312526461954/d115778d8k.htm">
          Form 8K
        </ExtLink>{" "}
        on November 16, 2026.
      </p>
      <p>
        The campuses hold 13 newly built data centers, nine buildings in northern
        Indiana and four in Mississippi, with 647 megawatts of power capacity between
        them. The trust&apos;s press release says what it is getting:
      </p>
      <p>
        <em>
          &quot;The joint ventures will own 13 newly constructed powered shells
          across two AWS data center campuses&quot;
        </em>{" "}
        (company press release).
      </p>
      <p>
        So the joint ventures would own the buildings and their power hookups, not
        the computers, racks, or cooling equipment that fill them. The press release
        rounds the stakes to 75 and 25 percent, and we use the Form 8K&apos;s 75.1
        and 24.9.
      </p>
      <p>
        The trust expects to close in the fourth quarter of 2026. As of the filings
        dated November 16, 2026, it had not. On December 7, 2026, we found no
        closing news in its SEC filings or on its investor site, so check the later
        filings.
      </p>
      <h2 id={H["How does the joint venture work, step by step?"]}>
        How does the joint venture work, step by step?
      </h2>
      <p>
        At closing, Amazon puts the two campuses into two new joint ventures, the
        trust pays in cash, and the ventures borrow about $2.5 billion more. Amazon
        gets a cash payment out of that money and keeps 24.9 percent.
      </p>
      <p>The Form 8K expects these steps at closing.</p>
      <p>
        Amazon contributes the two sites to the new joint ventures. The trust puts
        in $1.9 billion of cash it raised in its stock offering. Subsidiaries of the
        joint ventures take on about $2.5 billion of new mortgage loans secured by
        the sites. The loans are nonrecourse, so the parties providing them can look
        to the property and generally not to the borrower&apos;s other assets. The
        trust&apos;s cash and the loan money then fund Amazon&apos;s cash payment.
        Amazon keeps its 24.9 percent, which the filing values at $0.6 billion, and
        leases everything back.
      </p>
      <p>Side by side, the pieces add up to the price tag:</p>
      <TableWrap caption="Table 1: Where the $5.0 billion comes from">
        <table>
          <caption>Table 1: Where the $5.0 billion comes from</caption>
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
                Cash from the trust&apos;s stock offering
              </td>
            </tr>
            <tr>
              <td data-label="Piece">Amazon&apos;s stake</td>
              <td data-label="Amount">$0.6 billion</td>
              <td data-label="What it is">
                The 24.9 percent Amazon would keep
              </td>
            </tr>
            <tr>
              <td data-label="Piece">New mortgage loans</td>
              <td data-label="Amount">About $2.5 billion</td>
              <td data-label="What it is">
                Nonrecourse loans secured by the sites
              </td>
            </tr>
            <tr>
              <td data-label="Piece">Total</td>
              <td data-label="Amount">About $5.0 billion</td>
              <td data-label="What it is">Matches the $5.0 billion gross value</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        The adding up is ours, since the filing has no such table. 1.9 plus 0.6 plus
        2.5 is 5.0, in billions. The filing says the loans fund the rest, costs
        included, and it does not say how much cash Amazon receives.
      </p>
      <p>
        Each joint venture will be an SPV that owns one campus. The filing also cites
        an initial cap rate of 7.0 percent, the first year of rent as a share of the
        price.
      </p>
      <h2
        id={H["What is a sale leaseback, and why do companies do it?"]}
      >
        What is a sale leaseback, and why do companies do it?
      </h2>
      <p>
        Behind those mechanics is a simple trade. A company sells a building it owns
        and rents it right back, so it gets cash and keeps using the building under
        the lease.
      </p>
      <p>
        BXDC&apos;s CEO described what he sees in the market on the company&apos;s
        November 16 call. He was talking about the big cloud companies that own data
        centers, and he compared them with developers:
      </p>
      <p>
        <em>
          &quot;There&apos;s appetite from these counterparties to transact and
          recycle capital in the same way that developers are eager to recycle
          capital into their development pipelines.&quot;
        </em>{" "}
        (company call).
      </p>
      <h2 id={H["Why would Amazon sell its own data centers?"]}>
        Why would Amazon sell its own data centers?
      </h2>
      <p>
        The filings we read give no clear reason for the deal beyond an AWS executive
        saying the partnership lets Amazon continue expanding responsibly, so the rest
        of this section is our read. Start with the cash numbers. Over the 12 months
        ended September 30, 2026, Amazon&apos;s operating cash flow was $168.3
        billion, and its net purchases of property and equipment were $210.7 billion.
        Its own free cash flow measure, which is the first number less the second,
        was an outflow of $42.4 billion, against an inflow of $14.8 billion a year
        earlier. Amazon expects about $220 billion of cash capital expenditures in
        2026 and meaningfully more in 2027.
      </p>
      <p>
        Set against that, the full $5.0 billion is about 6.6 percent of the $75.9
        billion of cash capital expenditures Amazon reported for the third quarter
        alone, or roughly six days of that spending. Amazon would receive less than
        $5.0 billion, because it keeps a 24.9 percent stake. Amazon also raised
        $115.1 billion of long term debt in the first nine months of 2026 and held
        $114.2 billion of cash and marketable securities on September 30. Asked on
        its October 29 call about the capital spending behind its growth plans,
        Amazon&apos;s CEO said:
      </p>
      <p>
        <em>&quot;We can fund this plan.&quot;</em> (Amazon earnings call).
      </p>
      <p>
        That call came before the deal was signed on November 11, 2026, and his answer
        was about Amazon&apos;s spending plan. We think recycling is the likelier
        explanation, because the deal is small next to Amazon&apos;s spending, though
        cash is part of the picture. A sale leaseback turns finished buildings Amazon
        built itself into money for the next ones, while it keeps using them.
        BXDC&apos;s CEO, whose trust is the buyer, called sale leasebacks another
        important source of capital for hyperscalers. If Amazon repeats the deal at a
        much larger scale, we would put more weight on the cash motive.
      </p>
      <h2 id={H["Who owns what, and who pays for what?"]}>
        Who owns what, and who pays for what?
      </h2>
      <p>
        If the deal closes, the joint ventures will own the land and the powered
        shell. Amazon will run what is inside and pay the running costs. The trust
        controls the joint ventures, and Amazon must approve some big decisions.
      </p>
      <p>
        On BXDC&apos;s November 16 call, its CEO drew the line between the building
        and the data halls, the rooms where the computers sit:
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
        The leases will be triple net, so the tenant pays the building&apos;s running
        costs, such as upkeep, taxes, and insurance. The CEO described the setup this
        way:
      </p>
      <p>
        <em>
          &quot;preserving Amazon&apos;s responsibilities for the operations and
          maintenance of the assets&quot;
        </em>{" "}
        (company call).
      </p>
      <p>
        The Form 8K fills in the rest of the lease. Amazon will lease all of the
        sites, with a weighted average first term of 12 years, or 32 years if every
        extension is used, and annual rent increases of 2.75 percent. Amazon&apos;s
        parent will guarantee its subsidiary&apos;s payments, and the trust&apos;s
        subsidiary will manage each joint venture.
      </p>
      <h2 id={H["What are the risks and open questions?"]}>
        What are the risks and open questions?
      </h2>
      <p>
        The deal is signed but not final, and the trust says so itself. The Form 8K
        warns:
      </p>
      <p>
        <em>
          &quot;The Transactions (including the Loans) are subject to certain other
          conditions and may not be completed on their contemplated terms, or at
          all.&quot;
        </em>{" "}
        (SEC filing).
      </p>
      <p>Either side can also walk away if the closing slips past a set date:</p>
      <p>
        <em>
          &quot;The Contribution Agreement may be terminated by either the Company
          Parties or the Tenant Parties if the Closing does not occur by December 31,
          2026&quot;
        </em>{" "}
        (SEC filing), or a later date they agree to.
      </p>
      <p>
        A $150.0 million termination fee is the only remedy for a side that fails to
        close when required. The trust&apos;s quarterly report adds one case: if the
        trust cannot get the loans, Amazon may end the deal and the trust may owe that
        fee.
      </p>
      <p>The quarterly report also looks past closing:</p>
      <p>
        <em>
          &quot;we will depend on one tenant with two leased properties for
          substantially all of our revenue&quot;
        </em>{" "}
        (company quarterly report).
      </p>
      <p>
        If the deal closes, nearly all of the trust&apos;s revenue would come from
        Amazon, and if Amazon stopped paying rent the trust would feel it. The report
        also names local rules, zoning, and community pushback as risks.
      </p>
      <p>Some things we cannot tell you.</p>
      <p>
        The filings we read do not say how either company will account for the joint
        ventures or the loans. The Form 8K gives no loan terms and does not name the
        parties providing them.
      </p>
      <h2 id={H["How is this different from Meta's Hyperion deal?"]}>
        How is this different from Meta&apos;s Hyperion deal?
      </h2>
      <p>
        Both deals pair a joint venture with a lease back. Hyperion was a build paid
        for with bonds, while this deal would be a sale of newly built sites paid for
        with cash and mortgage loans.
      </p>
      <p>
        We covered Hyperion in{" "}
        <Link href={`/blog/${META_HYPERION_POST.slug}`}>
          our Meta Hyperion data center financing post
        </Link>
        . The ownership differs. Funds managed by Blue Owl Capital own 80 percent of
        that venture and Meta owns 20 percent. Here the trust&apos;s subsidiaries
        will own 75.1 percent and Amazon will keep 24.9 percent.
      </p>
      <p>
        The money differs too. Beignet Investor sold $27.3 billion of bonds due May
        2049 for Hyperion. Here the plan is $1.9 billion of cash and about $2.5
        billion of mortgage loans.
      </p>
      <p>
        So does the lease. Meta will lease the Hyperion campus starting in 2029 and
        guarantees part of its value. Amazon will lease all of its sites back, and its
        parent will guarantee the payments.
      </p>
      <h2 id={H["What can a software CEO take from this?"]}>
        What can a software CEO take from this?
      </h2>
      <p>
        You will not sell a data center campus. The questions in this deal still work
        at any size: who signs the lease, who stands behind it, and what could stop
        the deal. Here Amazon would sign the leases and its parent would stand behind
        them, and the trust&apos;s own risk list shows what the other side worries
        about.
      </p>
      <p>
        Our view: In a deal this big, the key question is who signs the lease and who
        stands behind it. The same question is worth asking about your own biggest
        customer.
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
        GovTech and other vertical markets. We take a patient approach and invest for
        the long term.
      </p>
      <p>
        <Link href="/contact">Contact Lambda Capital</Link>
      </p>
      <p>We read every note and reply to founders directly.</p>
    </div>
  );
}