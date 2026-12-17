import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST,
  COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_FAQ,
  COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_HEADINGS,
  COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_POST,
  META_CRUX_AI_GOOGLE_TPU_LEASE_POST,
  META_HYPERION_POST,
  NEOCLOUD_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_HEADINGS.map((h) => [
    h.text,
    h.id,
  ]),
) as Record<string, string>;

export default function CoreWeaveGpuLoanSpvLowerRateThanBondsPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        CoreWeave&apos;s new loan through a company it owns has reached closing.
        CoreWeave&apos;s December 14 filing puts the loan at $4.347 billion.
        Fitch and Bloomberg say the customer is Meta. CoreWeave&apos;s December 14
        release says Fitch rated the loan A minus. The Fitch rating is six notches
        above Fitch&apos;s grade for CoreWeave itself.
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
            A CoreWeave subsidiary entered into a new loan called DDTL 4.5 on
            December 11, 2026, and CoreWeave&apos;s December 14 filing puts it at
            $4.347 billion.
          </li>
          <li>
            Fitch and Bloomberg say the customer is Meta and that about 60,000
            Nvidia GPUs sit behind the loan.
          </li>
          <li>Fitch lists the loan at SOFR + 300 bps.</li>
          <li>
            Bloomberg reported, citing people familiar with the deal, a yield near
            7.4 percent, against about 15 percent on CoreWeave&apos;s unsecured
            bonds.
          </li>
        </ul>
      </blockquote>
      <h2
        id={H["What did CoreWeave disclose about the new loan?"]}
      >
        What did CoreWeave disclose about the new loan?
      </h2>
      <p>
        CoreWeave&apos;s prospectus supplement, filed December 7, 2026 for a
        separate stock sale, put a new loan in front of the market. The company
        says:
      </p>
      <p>
        <em>
          &quot;We are currently in the process of entering into a new delayed
          draw term loan facility&quot;
        </em>{" "}
        (prospectus supplement).
      </p>
      <p>
        A delayed draw term loan, or DDTL, is a loan the borrower can take in
        steps. CoreWeave calls this one the &quot;DDTL 4.5 Facility,&quot; and the
        filing expects the total to be{" "}
        <em>&quot;not to exceed approximately $4.3 billion&quot;</em> (prospectus
        supplement) with one or more companies CoreWeave owns in full.
      </p>
      <p>
        The money is meant{" "}
        <em>
          &quot;to primarily fund the purchase and installation of certain
          equipment, hardware, infrastructure and other systems&quot;
        </em>{" "}
        (prospectus supplement). That gear exists{" "}
        <em>
          &quot;to provide a strategic customer with certain services ordered by
          such strategic customer&quot;
        </em>{" "}
        (prospectus supplement). The filing does not name the customer, give a
        rate or a rating, or name the loan providers or the GPUs.
      </p>
      <p>
        The loan has since reached closing. On December 11, 2026, a CoreWeave
        subsidiary entered into the credit agreement for the DDTL 4.5 Facility,
        and CoreWeave reported it in a current report filed on December 14, 2026.
        The borrower can take the money in one or more draws until September 30,
        2027, and the loan matures on December 11, 2032.
      </p>
      <h2 id={H["What do Fitch and Bloomberg add?"]}>
        What do Fitch and Bloomberg add?
      </h2>
      <p>
        Fitch&apos;s December 1 rating release and Bloomberg&apos;s December 4
        report fill in the parts the filing leaves out. Both say the customer is
        Meta. Fitch says the loan pays for about 60,000 Nvidia GB300 GPUs at a
        data center in Dalton, Georgia, and Bloomberg, citing a Moody&apos;s
        report, gives the same count and town.
      </p>
      <p>
        Fitch lists the loan at SOFR + 300 bps. SOFR is a benchmark rate for
        short loans. Bloomberg, citing people familiar with the deal, says the
        loan priced at 3 percentage points over the benchmark, a yield near 7.4
        percent based on current levels. Those people said orders were more than
        double the loan and it went to more than 200 buyers.
      </p>
      <p>
        The current report puts the facility at $4.347 billion, and the credit
        agreement sets the same amount as the total commitments. CoreWeave&apos;s
        December 14 release puts it at $4.3 billion. Before signing, the filing
        said up to about $4.3 billion, Fitch said up to $4.5 billion in its
        summary and about $4.33 billion on its entity page, and Bloomberg said
        $4.4 billion and also gave $4.35 billion in its text. The facility is
        named DDTL 4.5, and the filings we read do not say why the name and the
        size differ.
      </p>
      <h2 id={H["Why is the loan rated so far above CoreWeave?"]}>
        Why is the loan rated so far above CoreWeave?
      </h2>
      <p>
        The table shows the latest ratings we found, from April to December 2026,
        including the new loan&apos;s ratings.
      </p>
      <TableWrap caption="Table 1: CoreWeave's ratings by agency">
        <table>
          <caption>Table 1: CoreWeave&apos;s ratings by agency</caption>
          <thead>
            <tr>
              <th />
              <th>S&amp;P</th>
              <th>Moody&apos;s</th>
              <th>Fitch</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="">CoreWeave itself</td>
              <td data-label="S&P">B+</td>
              <td data-label="Moody's">Ba3</td>
              <td data-label="Fitch">BB minus</td>
            </tr>
            <tr>
              <td data-label="">Senior unsecured notes</td>
              <td data-label="S&P">B</td>
              <td data-label="Moody's">B1</td>
              <td data-label="Fitch">BB minus</td>
            </tr>
            <tr>
              <td data-label="">DDTL 5.0, a senior secured loan</td>
              <td data-label="S&P">None found</td>
              <td data-label="Moody's">None found</td>
              <td data-label="Fitch">BB+</td>
            </tr>
            <tr>
              <td data-label="">DDTL 4.0, March 2026, a senior secured loan</td>
              <td data-label="S&P">None found</td>
              <td data-label="Moody's">A3</td>
              <td data-label="Fitch">A minus</td>
            </tr>
            <tr>
              <td data-label="">New DDTL 4.5 loan</td>
              <td data-label="S&P">None found</td>
              <td data-label="Moody's">Baa1, per CoreWeave&apos;s release</td>
              <td data-label="Fitch">A minus</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>None found means we found no rating, not that none exists.</p>
      <p>
        CoreWeave&apos;s December 14 release says the new loan received ratings of
        A minus by Fitch and Baa1 by Moody&apos;s. The Fitch rating is six notches
        above Fitch&apos;s BB minus for CoreWeave itself. Bloomberg, citing a
        Moody&apos;s report, had put the Baa1 five steps above Moody&apos;s grade
        for CoreWeave. Bloomberg puts the yield on CoreWeave&apos;s unsecured bonds
        near 15 percent, against the loan&apos;s yield near 7.4 percent.
      </p>
      <p>
        Four features of the loan stand out in Fitch&apos;s analysis. The customer
        contract is take or pay style, and payments are tied to uptime rather than
        use. The loan would pay down in full on a fixed schedule within the
        contract term, so repayment would not rely on a new contract or a GPU sale.
        Money would come out of escrow only as set conditions are met. And the
        borrower would be a separate SPV, set up so a CoreWeave bankruptcy should
        not pull it in.
      </p>
      <p>
        Bloomberg adds the collateral, saying the contract and the chips back the
        loan, and reports that CoreWeave&apos;s May and July chip loans paid higher
        rates, since those customers were unrated or rated below Meta.
      </p>
      <h2 id={H["How does the escrow work?"]}>How does the escrow work?</h2>
      <p>
        The escrow is where the story turns from paper to hardware. CoreWeave&apos;s
        filing describes it this way:
      </p>
      <p>
        <em>
          &quot;The full principal amount is expected to be funded at closing,
          with a portion paid to us at closing and the remainder deposited into
          an escrow account, from which it may be drawn after closing.&quot;
        </em>{" "}
        (prospectus supplement)
      </p>
      <p>
        Fitch puts it a bit differently and says the loan money goes into escrow
        at closing. Fitch adds that CoreWeave will install the GPUs in three
        tranches of about 20,000 each. The customer will accept each tranche
        before revenue on it starts, and any unused escrow money must repay the
        loan early.
      </p>
      <h2
        id={H["How does the rate compare with CoreWeave's earlier loans?"]}
      >
        How does the rate compare with CoreWeave&apos;s earlier loans?
      </h2>
      <p>
        Earlier loans give a trail of rates, but they measure different things, so
        each row names its kind of rate and we do not net them.
      </p>
      <TableWrap caption="Table 2: Rates by loan, with the kind of rate">
        <table>
          <caption>Table 2: Rates by loan, with the kind of rate</caption>
          <thead>
            <tr>
              <th>Loan</th>
              <th>Rate</th>
              <th>Kind of rate</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Loan">
                2023 loan backed by Microsoft contracts
              </td>
              <td data-label="Rate">Mid teens</td>
              <td data-label="Kind of rate">
                Borrowing rate, as Bloomberg described it
              </td>
              <td data-label="Source">Bloomberg</td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 1.0</td>
              <td data-label="Rate">15 percent</td>
              <td data-label="Kind of rate">
                Effective rate at September 30, 2026
              </td>
              <td data-label="Source">Quarterly report</td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 4.0, March 2026</td>
              <td data-label="Rate">About 5.9 percent</td>
              <td data-label="Kind of rate">Fixed rate at first draw</td>
              <td data-label="Source">First quarter results release</td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 4.0, March 2026</td>
              <td data-label="Rate">SOFR + 225 bps</td>
              <td data-label="Kind of rate">Floating rate</td>
              <td data-label="Source">First quarter results release</td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 4.0, March 2026</td>
              <td data-label="Rate">7 percent</td>
              <td data-label="Kind of rate">
                Effective rate at September 30, 2026
              </td>
              <td data-label="Source">Quarterly report</td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 4.5</td>
              <td data-label="Rate">SOFR + 300 bps</td>
              <td data-label="Kind of rate">Floating rate</td>
              <td data-label="Source">Fitch</td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 4.5</td>
              <td data-label="Rate">Yield near 7.4 percent</td>
              <td data-label="Kind of rate">Yield based on current levels</td>
              <td data-label="Source">Bloomberg</td>
            </tr>
            <tr>
              <td data-label="Loan">CoreWeave unsecured bonds</td>
              <td data-label="Rate">About 15 percent</td>
              <td data-label="Kind of rate">Market yield</td>
              <td data-label="Source">Bloomberg</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        The sources we read do not tie Bloomberg&apos;s 2023 loan to DDTL 1.0. The
        release says each later draw under DDTL 4.0 gets its own fixed rate, and it
        describes DDTL 4.0 this way:
      </p>
      <p>
        <em>
          &quot;investment grade rated delayed draw term loan facility&quot;
        </em>{" "}
        (quarterly results release).
      </p>
      <p>
        Bloomberg called the March loan CoreWeave&apos;s first investment grade
        loan.
      </p>
      <h2 id={H["What does this setup give up?"]}>
        What does this setup give up?
      </h2>
      <p>
        Every structure trades something, and here the trade is concentration.
        Fitch calls this a senior secured loan and says repayment leans on the one
        customer contract. Fitch says revenue on each tranche starts only after the
        customer accepts it, and CoreWeave will install and test the GPUs. Fitch
        says a management agreement will cover servicing the contract.
      </p>
      <h2 id={H["What do the filings and reports not tell us?"]}>
        What do the filings and reports not tell us?
      </h2>
      <p>
        We did not find the contract&apos;s value, the price per GPU, or the
        report Bloomberg cited for Baa1. On the parent&apos;s role, CoreWeave&apos;s
        December 14 current report says the loan&apos;s obligations are{" "}
        <em>
          &quot;guaranteed by the Parent on a limited recourse basis for specified
          &ldquo;bad acts&rdquo;&quot;
        </em>
        . We cover filings and reports through December 14, 2026.
      </p>
      <h2 id={H["How does this connect to deals we have covered?"]}>
        How does this connect to deals we have covered?
      </h2>
      <p>
        Each deal is built a different way.{" "}
        <Link href={`/blog/${META_HYPERION_POST.slug}`}>
          Our Hyperion data center financing post
        </Link>{" "}
        covers a campus paid for through a joint venture, and{" "}
        <Link href={`/blog/${META_CRUX_AI_GOOGLE_TPU_LEASE_POST.slug}`}>
          our chip lease post
        </Link>{" "}
        covers one company renting chips from another.{" "}
        <Link href={`/blog/${NEOCLOUD_POST.slug}`}>
          Our post on neocloud financing
        </Link>{" "}
        covers firms that rent out AI chips, and{" "}
        <Link
          href={`/blog/${AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST.slug}`}
        >
          our Amazon and Blackstone data center post
        </Link>{" "}
        covers a campus sold and leased back. This loan is an SPV backed by a
        customer contract and the GPUs themselves.
      </p>
      <h2 id={H["What can a software CEO take from this?"]}>
        What can a software CEO take from this?
      </h2>
      <p>
        An SPV&apos;s headline rate is not the parent&apos;s rate. Read who stands
        behind the payments.
      </p>
      <p>
        Our view: This loan leans on a customer contract and its chips more than
        on CoreWeave alone.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_FAQ} />
      <p>
        <em>
          This post is general education, not financial, legal, or tax advice.
        </em>
      </p>
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link
            href={`/blog/${AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST.slug}`}
          >
            Amazon&apos;s $5 Billion Data Center Sale Leaseback, Explained
          </Link>
        </li>
      </ul>
      <FounderCtaBlock
        position="bottom"
        postSlug={COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_POST.slug}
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