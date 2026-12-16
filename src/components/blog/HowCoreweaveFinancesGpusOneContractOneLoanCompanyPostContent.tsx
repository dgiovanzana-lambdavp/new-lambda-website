import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST,
  COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_POST,
  HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_FAQ,
  HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_HEADINGS,
  HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_POST,
  META_CRUX_AI_GOOGLE_TPU_LEASE_POST,
  META_HYPERION_POST,
  NEOCLOUD_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function HowCoreweaveFinancesGpusOneContractOneLoanCompanyPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        CoreWeave&apos;s own slide shows it paid SOFR + 962 bps on DDTL 1.0, its first
        numbered GPU loan, in 2023. A loan in March 2026 priced at SOFR + 225 bps. Its
        own credit grade is still below investment grade. We think what changed was who
        pays behind each loan, not CoreWeave itself. For a software CEO, the lesson is to
        read your contracts as assets, not to copy CoreWeave.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        On page 11 of CoreWeave&apos;s December investor slides sits a small side note
        about DDTL 4.0, a delayed draw term loan it signed in March 2026. A delayed draw
        term loan lets the borrower take the money in steps as it buys equipment. The loan
        is priced at SOFR + 225 bps, and that price reflects{" "}
        <em>
          &quot;737 bps improvement vs. DDTL 1.0 issued in 2023&quot;
        </em>{" "}
        (CoreWeave slide). SOFR is a benchmark rate for short loans.
      </p>
      <p>
        You might guess CoreWeave became a very different borrower in between. By its
        credit grade, it did not. The loans changed.
      </p>
      <p>
        We think a loan is priced on the payer&apos;s promise, not on the name of the
        borrower. CoreWeave&apos;s filings and slides, read as one series, let us check
        that loan by loan.
      </p>
      <h2
        id={
          H[
            "What changed between CoreWeave's first loan and its latest?"
          ]
        }
      >
        What changed between CoreWeave&apos;s first loan and its latest?
      </h2>
      <p>
        The credit spread went from 962 bps on DDTL 1.0 to 300 bps on DDTL 4.5, the
        latest, with a low of 225 bps on DDTL 4.0 in between. These are credit spreads
        over SOFR, which itself moves, so neither number is a full interest rate. The
        path between them does not run in a straight line.
      </p>
      <TableWrap caption="Table 1: What CoreWeave pays over SOFR, loan by loan">
        <table>
          <caption>Table 1: What CoreWeave pays over SOFR, loan by loan</caption>
          <thead>
            <tr>
              <th>Loan</th>
              <th>Signed</th>
              <th>
                Credit spread over SOFR (CoreWeave&apos;s slide, basis points)
              </th>
              <th>Parent promise</th>
              <th>Grade on the loan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Loan">DDTL 1.0</td>
              <td data-label="Signed">July 2023</td>
              <td data-label="Credit spread over SOFR (CoreWeave's slide, basis points)">
                SOFR + 962
              </td>
              <td data-label="Parent promise">Parent guarantee</td>
              <td data-label="Grade on the loan">None found</td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 3.0</td>
              <td data-label="Signed">July 2025</td>
              <td data-label="Credit spread over SOFR (CoreWeave's slide, basis points)">
                SOFR + 400
              </td>
              <td data-label="Parent promise">
                Parent guarantee for one of its two borrowers
              </td>
              <td data-label="Grade on the loan">None found</td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 2.1</td>
              <td data-label="Signed">September 2025</td>
              <td data-label="Credit spread over SOFR (CoreWeave's slide, basis points)">
                SOFR + 425
              </td>
              <td data-label="Parent promise">Parent guarantee</td>
              <td data-label="Grade on the loan">None found</td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 4.0</td>
              <td data-label="Signed">March 2026</td>
              <td data-label="Credit spread over SOFR (CoreWeave's slide, basis points)">
                SOFR + 225
              </td>
              <td data-label="Parent promise">Specified bad acts only</td>
              <td data-label="Grade on the loan">
                A3 (Moody&apos;s, per CoreWeave)
              </td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 5.0</td>
              <td data-label="Signed">May 2026</td>
              <td data-label="Credit spread over SOFR (CoreWeave's slide, basis points)">
                SOFR + 450
              </td>
              <td data-label="Parent promise">Parent guarantee</td>
              <td data-label="Grade on the loan">BB+ (Fitch)</td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 5.5</td>
              <td data-label="Signed">August 2026</td>
              <td data-label="Credit spread over SOFR (CoreWeave's slide, basis points)">
                SOFR + 550
              </td>
              <td data-label="Parent promise">Parent guarantee</td>
              <td data-label="Grade on the loan">BB+ (Fitch)</td>
            </tr>
            <tr>
              <td data-label="Loan">DDTL 4.5</td>
              <td data-label="Signed">December 11, 2026</td>
              <td data-label="Credit spread over SOFR (CoreWeave's slide, basis points)">
                SOFR + 300
              </td>
              <td data-label="Parent promise">Specified bad acts only</td>
              <td data-label="Grade on the loan">A minus (Fitch)</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        We leave out DDTL 2.0 because CoreWeave&apos;s slide footnotes its credit spread
        as pricing for only the facility&apos;s specified investment grade loans. None
        found means we found no rating, not that none exists.
      </p>
      <h2 id={H["Is the low rate about CoreWeave or about the loan?"]}>
        Is the low rate about CoreWeave or about the loan?
      </h2>
      <p>
        It is about the loan. CoreWeave&apos;s own grades sit below investment grade in
        the latest actions we found, from April to July 2026. S&amp;P rates it B plus and
        Moody&apos;s rates it Ba3. Fitch rates it BB minus.
      </p>
      <p>
        CoreWeave&apos;s March 31 release says Moody&apos;s rated DDTL 4.0 A3, and its
        slide calls that loan the first GPU backed financing rated investment grade.
        CoreWeave&apos;s December 14 release says Fitch rated DDTL 4.5 A minus. That is
        six notches above Fitch&apos;s grade for CoreWeave itself.
      </p>
      <p>
        The parent also borrows in its own name. In April and June 2026, CoreWeave sold
        unsecured notes with stated rates of 9.75 percent and 9.625 percent, its
        quarterly report shows. A stated rate on a note and a credit spread over SOFR are
        different measures, so we never net one against the other.
      </p>
      <p>
        Our reading: the agencies are grading two different things, the company and the
        deal, and the price of each loan follows the deal.
      </p>
      <h2 id={H["What does a loan lean on, if not on CoreWeave?"]}>
        What does a loan lean on, if not on CoreWeave?
      </h2>
      <p>
        Each loan leans on three things: signed customer contracts, the chips that serve
        them, and a subsidiary that borrows in place of the parent. CoreWeave&apos;s blog
        on its first facility said the money would pay for hardware for contracts it had
        already signed with clients. By July 2025 the purpose had narrowed. DDTL 3.0 was
        entered into{" "}
        <em>
          &quot;primarily to finance capital expenditures required to perform a customer
          contract&quot;
        </em>{" "}
        (July 2025 current report).
      </p>
      <p>
        Each loan is made to a subsidiary, not to the parent. The annual report says the
        loans are secured by each subsidiary&apos;s shares and{" "}
        <em>
          &quot;substantially all of the assets of the respective subsidiaries&quot;
        </em>{" "}
        (annual report). In effect, CoreWeave borrows against the contract, not the
        company. It likely builds each loan this way so loan providers can study a defined
        set of contracts and chips, not the whole business.
      </p>
      <p>
        CoreWeave also likely wants to use these loans first. A chart in its December
        slides calls them the{" "}
        <em>
          &quot;Primary source of capital to fund contracted capex&quot;
        </em>{" "}
        (CoreWeave slide). The same chart runs from lower cost on the left to higher cost
        on the right. It places investment grade DDTLs near the low end, after customer
        prepayments and EBITDA less interest, and equity at the high end. The chart gives
        no number for any rung, and CoreWeave says it is for illustration only.
      </p>
      <h2 id={H["Does the parent stand behind each loan?"]}>
        Does the parent stand behind each loan?
      </h2>
      <p>
        On most of them, yes. On DDTL 4.0 and DDTL 4.5, only for specified bad acts. The
        annual report says the parent guarantees DDTL 1.0, 2.0 and 2.1. On DDTL 3.0, the
        July 2025 current report shows the guarantee covers only one of its two
        borrowers. The quarterly report adds parent guarantees on DDTL 5.0 and 5.5.
      </p>
      <p>
        DDTL 4.0 breaks the pattern. Its obligations are{" "}
        <em>
          &quot;guaranteed by the Parent on a limited recourse basis for specified
          &ldquo;bad acts&rdquo;&quot;
        </em>{" "}
        (March 2026 current report). The quarterly report describes limited guarantees
        like this as covering events such as fraud, willful misconduct and
        misappropriation of collateral, not ordinary payments. So CoreWeave is still tied
        to that loan for those acts. DDTL 4.5 now follows the same pattern. Its December
        14 current report says its obligations are{" "}
        <em>
          &quot;guaranteed by the Parent on a limited recourse basis for specified
          &ldquo;bad acts&rdquo;&quot;
        </em>
        .
      </p>
      <p>
        Our reading: the less the parent promises, the more the price rests on the
        contract and the chips.
      </p>
      <p>
        Yet the guarantee cannot be the whole story. In Table 1, the loans with a full
        parent guarantee carry the highest credit spreads, and the loans with the thinnest
        promise carry the lowest. That points past the parent to whoever pays.
      </p>
      <h2 id={H["Who is the payer behind each loan?"]}>
        Who is the payer behind each loan?
      </h2>
      <p>
        CoreWeave&apos;s filings do not say which customer stands behind each loan, but
        rating agencies and the press have named one. Fitch said on April 1, 2026 that
        DDTL 4.0 is backed by cash flow payable by Meta. Fitch and Bloomberg say Meta is
        also the customer behind DDTL 4.5.
      </p>
      <p>
        Other loans had other payers. Bloomberg reported on December 4 that CoreWeave&apos;s
        chip loans in May and July paid higher rates because their customers were unrated
        or rated below Meta. CoreWeave&apos;s own slide calls DDTL 5.5 not investment
        grade, with a collateral pool that includes customers below investment grade and
        enterprise customers.
      </p>
      <p>
        Put the recent credit spreads in order and the line zigzags: 225 in March, 450 in
        May, 550 in August, then 300 in December. That last loan is labeled{" "}
        <em>&quot;Second IG facility&quot;</em> (CoreWeave slide). It is not a staircase
        down over time. The rate tracks who pays.
      </p>
      <p>
        Loan providers likely look past CoreWeave to that payer. In its December 1
        analysis of DDTL 4.5, Fitch describes a take or pay style contract with Meta,
        with payments tied to uptime rather than use. Fitch also says the loan pays down
        in full within the contract term.
      </p>
      <p>
        Our reading: the parent&apos;s promise likely matters more where the customer is
        not investment grade. DDTL 5.0 and 5.5 carry full parent guarantees and Fitch
        grades of BB+, and they still carry the widest recent credit spreads. The filings
        do not say why.
      </p>
      <h2 id={H["What does a lower credit spread give up?"]}>
        What does a lower credit spread give up?
      </h2>
      <p>
        It gives up first claim on the best contract and the chips, though the loans with
        higher spreads do the same. The loan providers hold first priority pledges on
        each subsidiary&apos;s assets and shares, so CoreWeave&apos;s other debt sits
        behind them there. The contract is not free for anyone else to lean on.
      </p>
      <p>
        The payments also lean on one customer. Fitch says repayment of DDTL 4.5 depends
        on that one contract, with revenue starting only as the customer accepts each
        batch of chips.
      </p>
      <p>
        Even the low credit spread moves. DDTL 4.5 is 75 basis points wider than DDTL 4.0
        on CoreWeave&apos;s own slide, and the filings do not say why. Our reading: the
        grade is likely part of it. Bloomberg, citing a Moody&apos;s report, says the new
        loan got Baa1, one step below the A3 on DDTL 4.0.
      </p>
      <p>
        The unsecured note holders likely watch what gets pledged away, since the best
        contracts and chips sit in pools where they rank behind the loan providers.
      </p>
      <h2 id={H["Where does DDTL 4.5 stand today?"]}>
        Where does DDTL 4.5 stand today?
      </h2>
      <p>
        It has reached closing. On December 11, 2026, a CoreWeave subsidiary entered
        into the credit agreement for the DDTL 4.5 Facility, and CoreWeave reported it in
        a current report filed on December 14, 2026. The loan is priced at SOFR + 300
        bps. The borrower can take the money in one or more draws until September 30,
        2027, and the loan matures on December 11, 2032. It is secured by substantially
        all assets of the borrower and its subsidiaries, plus a pledge of all of the
        equity in the borrower.
      </p>
      <p>
        Before that, on December 7, the company said it{" "}
        <em>
          &quot;recently priced a $4.3 billion delayed draw term loan facility&quot;
        </em>{" "}
        (CoreWeave release). Its slide dates the pricing to December 3, and the
        slide&apos;s footnote on the loan read{" "}
        <em>&quot;Priced, pending close.&quot;</em> (CoreWeave slide)
      </p>
      <p>
        The filing from that day was more careful:{" "}
        <em>
          &quot;We are currently in the process of entering into a new delayed draw term
          loan facility&quot;
        </em>{" "}
        (prospectus supplement). It put the size at up to about $4.3 billion and the
        purpose as serving a customer it calls strategic.
      </p>
      <p>
        The current report puts the facility at $4.347 billion, and the credit agreement
        sets the same amount as the total commitments. CoreWeave&apos;s December 14
        release puts it at $4.3 billion. Before signing, CoreWeave&apos;s slide showed a
        maximum draw of $4,347 million, and Fitch&apos;s summary said up to $4.5 billion.
        The facility is named DDTL 4.5, and the filings we read do not say why the name
        and the size differ. We cover the loan itself, including its escrow, ratings and
        rates, in{" "}
        <Link href={`/blog/${COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_POST.slug}`}>
          our post on CoreWeave&apos;s newest GPU loan
        </Link>
        .
      </p>
      <h2 id={H["How does this differ from the deals we have covered?"]}>
        How does this differ from the deals we have covered?
      </h2>
      <p>
        Each of those deals rests on a different asset.{" "}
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
        covers why investors worried in October about firms that rent out AI chips.{" "}
        <Link
          href={`/blog/${AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST.slug}`}
        >
          Our Amazon and Blackstone data center post
        </Link>{" "}
        covers a campus sold and leased back. This post follows one borrower across a
        whole series of loans.
      </p>
      <h2 id={H["What can a software CEO take from this?"]}>
        What can a software CEO take from this?
      </h2>
      <p>
        You will not buy chips, but the lesson carries over. Anyone financing a business
        reads who pays it, for how long, and what lets that customer leave. CoreWeave shows
        how far that reading can move a price. Its own grade sat below investment grade
        while DDTL 4.0, which Fitch ties to Meta, priced at SOFR + 225 bps.
      </p>
      <p>
        If you run a GovTech or vertical software company with long, signed customer
        contracts, those contracts are assets that someone will read closely. The lesson is
        to know them that well yourself, not to copy CoreWeave&apos;s structure.
      </p>
      <p>
        Our view: CoreWeave&apos;s loans show that the payer sets the price. A strong
        contract can lower what a company with a lower grade pays. In return, the loan
        providers get first claim on it.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_FAQ} />
      <p>
        <em>
          This post is general education, not financial, legal, or tax advice.
        </em>
      </p>
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_POST.slug}`}>
            Why Does CoreWeave&apos;s New GPU Loan Carry a Lower Rate Than Its Bonds?
          </Link>
        </li>
        <li>
          <Link href={`/blog/${META_CRUX_AI_GOOGLE_TPU_LEASE_POST.slug}`}>
            Our chip lease post
          </Link>
        </li>
      </ul>
      <FounderCtaBlock
        position="bottom"
        postSlug={HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_POST.slug}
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