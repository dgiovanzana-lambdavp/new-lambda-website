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
        CoreWeave plans a new loan through one or more companies it owns in full.
        Its December 7 filing says the loan is up to about $4.3 billion. Fitch
        and Bloomberg say Meta is the customer. Fitch expects to rate the loan six
        notches above CoreWeave itself.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        You may have seen this loan in the news. This post explains what backs it,
        in plain words. We use CoreWeave&apos;s filings. We also use a Fitch
        release from December 1 and a Bloomberg report from December 4. Any fact
        not in a filing names its source.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            CoreWeave&apos;s December 7 filing says it is in the process of
            entering into a new loan. It is called DDTL 4.5.
          </li>
          <li>
            The filing says up to about $4.3 billion. Fitch and Bloomberg give
            other sizes.
          </li>
          <li>
            Fitch and Bloomberg say the customer is Meta. Fitch says the loan
            pays for about 60,000 Nvidia GPUs.
          </li>
          <li>
            Bloomberg reported, citing people familiar with the deal, a yield near
            7.4 percent.
          </li>
          <li>
            Bloomberg put the yield on CoreWeave&apos;s unsecured bonds near 15
            percent.
          </li>
        </ul>
      </blockquote>
      <p>
        <em>
          This post is general education, not financial, legal, or tax advice.
        </em>
      </p>
      <h2
        id={H["What did CoreWeave disclose about the new loan?"]}
      >
        What did CoreWeave disclose about the new loan?
      </h2>
      <p>
        CoreWeave filed a prospectus supplement on December 7, 2026. It says
        CoreWeave is in the process of entering into a new delayed draw loan. The
        filing puts it at up to about $4.3 billion.
      </p>
      <p>
        A delayed draw term loan is a loan the borrower can take in steps. The
        filing calls this one the &quot;DDTL 4.5 Facility.&quot; The supplement is
        for a separate stock sale. The loan shows up as recent news.
      </p>
      <p>
        <em>
          &quot;We are currently in the process of entering into a new delayed
          draw term loan facility&quot;
        </em>{" "}
        (prospectus supplement)
      </p>
      <p>
        The filing says the total is expected to be{" "}
        <em>&quot;not to exceed approximately $4.3 billion&quot;</em> (prospectus
        supplement). It says the deal is with one or more companies CoreWeave owns
        in full.
      </p>
      <p>Here is what the filing says CoreWeave intends to use the money for.</p>
      <p>
        <em>
          &quot;to primarily fund the purchase and installation of certain
          equipment, hardware, infrastructure and other systems&quot;
        </em>{" "}
        (prospectus supplement)
      </p>
      <p>The filing then says who the work is for.</p>
      <p>
        <em>
          &quot;to provide a strategic customer with certain services ordered by
          such strategic customer&quot;
        </em>{" "}
        (prospectus supplement)
      </p>
      <p>
        In plain words, the filing says the loan would mainly pay for gear to
        serve one customer. The filing does not name that customer. It does not
        give a rate or a rating. It does not name the loan providers or the GPUs.
      </p>
      <p>
        Where things stand: the loan is priced, per Bloomberg. The filing says
        CoreWeave is still entering into it. CoreWeave&apos;s filings do not show
        that it has reached closing. The plan for the money depends on final
        papers.
      </p>
      <h2 id={H["What do Fitch and Bloomberg add?"]}>
        What do Fitch and Bloomberg add?
      </h2>
      <p>
        They name the customer and the chips. Bloomberg also gives the price and
        the demand.
      </p>
      <p>
        Fitch and Bloomberg say the customer is Meta. A GPU is the chip that runs
        AI work. Fitch says the loan pays for about 60,000 Nvidia GB300 GPUs.
        Fitch says they are for a data center in Dalton, Georgia. Bloomberg,
        citing a Moody&apos;s report, gave the same count and town.
      </p>
      <p>
        SOFR is a benchmark rate for short loans. Loans often pay SOFR plus a set
        margin. Fitch lists the loan at SOFR plus 3 percent. Bloomberg reported,
        citing people familiar with the deal, that it priced on Thursday,
        December 3. Yield is the return an investor earns at today&apos;s price.
        Bloomberg reported, citing people familiar with the deal, a yield near
        7.4 percent.
      </p>
      <p>
        Bloomberg reported, citing people familiar with the deal, orders over
        double the loan and over 200 buyers.
      </p>
      <TableWrap caption="Table 1: Who says what">
        <table>
          <caption>Table 1: Who says what</caption>
          <thead>
            <tr>
              <th />
              <th>CoreWeave filing</th>
              <th>Fitch</th>
              <th>Bloomberg</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="">Size</td>
              <td data-label="CoreWeave filing">Up to about $4.3 billion</td>
              <td data-label="Fitch">
                Up to $4.5 billion in its summary; about $4.33 billion on its
                entity page
              </td>
              <td data-label="Bloomberg">
                $4.4 billion; its text also gives $4.35 billion
              </td>
            </tr>
            <tr>
              <td data-label="">Customer</td>
              <td data-label="CoreWeave filing">Not named</td>
              <td data-label="Fitch">Meta, per Fitch</td>
              <td data-label="Bloomberg">Meta, per Bloomberg</td>
            </tr>
            <tr>
              <td data-label="">GPUs</td>
              <td data-label="CoreWeave filing">Not stated</td>
              <td data-label="Fitch">
                About 60,000 Nvidia GB300 GPUs in Dalton, Georgia
              </td>
              <td data-label="Bloomberg">
                Bloomberg, citing a Moody&apos;s report: about 60,000 Nvidia GPUs
                in Dalton, Georgia
              </td>
            </tr>
            <tr>
              <td data-label="">Rate</td>
              <td data-label="CoreWeave filing">Not stated</td>
              <td data-label="Fitch">SOFR plus 3 percent</td>
              <td data-label="Bloomberg">
                3 percentage points over the benchmark; yield about 7.4 percent,
                citing people familiar
              </td>
            </tr>
            <tr>
              <td data-label="">Rating</td>
              <td data-label="CoreWeave filing">Not stated</td>
              <td data-label="Fitch">Expected rating of A minus</td>
              <td data-label="Bloomberg">
                Bloomberg, citing a Moody&apos;s report: Baa1, final status not
                stated
              </td>
            </tr>
            <tr>
              <td data-label="">Status</td>
              <td data-label="CoreWeave filing">Being entered into</td>
              <td data-label="Fitch">Expected rating on a proposed loan</td>
              <td data-label="Bloomberg">
                Priced December 3, citing people familiar
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>Sources: the filing, Fitch, and Bloomberg, as dated above.</p>
      <p>We do not pick one size. Each source gives its own figure.</p>
      <h2 id={H["Why is the loan rated so far above CoreWeave?"]}>
        Why is the loan rated so far above CoreWeave?
      </h2>
      <p>
        Fitch points to the customer contract, the fixed paydown, and the new
        company.
      </p>
      <p>
        A rating is a grade for how likely a debt is to be repaid. A notch is one
        step on the scale. Investment grade is the upper part of the scale. A
        minus and Baa1 are in it. BB minus is below it.
      </p>
      <p>
        Fitch gives the loan an expected rating of A minus. Fitch rates CoreWeave
        itself BB minus. On Fitch&apos;s scale, that is six notches apart.
        Bloomberg, citing a Moody&apos;s report, said the loan got a Baa1 grade.
        Bloomberg did not say if it is final. Bloomberg said that is five steps
        above that agency&apos;s grade for CoreWeave.
      </p>
      <p>
        An SPV is a company set up to own one set of assets. It carries its own
        debt. We call it a loan company. Fitch gives these reasons for its rating,
        in our words:
      </p>
      <ul>
        <li>
          Fitch calls the Meta contract take or pay style, so Meta pays even if
          it uses less.
        </li>
        <li>
          Fitch says the payments are tied to uptime, not to use. Uptime is time
          the chips are up and running.
        </li>
        <li>
          Fitch says the loan pays down in full within the contract term.
        </li>
        <li>
          So, Fitch says, repayment does not rely on a new contract or a GPU sale.
        </li>
        <li>Fitch points to the escrow, covered in the next section.</li>
        <li>
          Fitch says the loan company is set up so a CoreWeave bankruptcy should
          not pull it in.
        </li>
      </ul>
      <p>
        Bloomberg reported that CoreWeave&apos;s May and July chip loans paid
        higher rates. Bloomberg said those customers were unrated or rated below
        Meta.
      </p>
      <p>
        Our reading: the grade follows the customer and the contract more than the
        parent.
      </p>
      <h2 id={H["How does the escrow work?"]}>How does the escrow work?</h2>
      <p>
        CoreWeave&apos;s filing says part of the money is expected to go into
        escrow. Escrow is money held by a third party until set conditions are
        met.
      </p>
      <p>Here is how CoreWeave&apos;s filing describes it.</p>
      <p>
        <em>
          &quot;The full principal amount is expected to be funded at closing,
          with a portion paid to us at closing and the remainder deposited into
          an escrow account, from which it may be drawn after closing.&quot;
        </em>{" "}
        (prospectus supplement)
      </p>
      <p>
        Fitch describes it a bit differently. Fitch says the loan money goes into
        escrow at closing. We give both as each source puts it.
      </p>
      <p>Fitch adds these points:</p>
      <ul>
        <li>
          Money leaves escrow only when set conditions are met, Fitch says.
        </li>
        <li>
          Fitch says CoreWeave installs the GPUs in three tranches of about 20,000
          each. A tranche is one batch.
        </li>
        <li>
          Fitch says Meta accepts each tranche before revenue on it starts.
        </li>
        <li>
          Fitch says any unused escrow money must repay the loan early.
        </li>
      </ul>
      <h2
        id={H["How does the rate compare with CoreWeave's earlier loans?"]}
      >
        How does the rate compare with CoreWeave&apos;s earlier loans?
      </h2>
      <p>
        The sources give rates for earlier loans. But they measure different
        things. We list each one with its kind of rate.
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
              <td data-label="Rate">SOFR plus 2.25 percent</td>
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
              <td data-label="Loan">DDTL 4.5, planned</td>
              <td data-label="Rate">About 7.4 percent</td>
              <td data-label="Kind of rate">
                Yield based on current levels, citing people familiar
              </td>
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
        These are different measures. We do not net them. The sources we read do
        not tie Bloomberg&apos;s 2023 loan to DDTL 1.0.
      </p>
      <p>
        An effective rate is the full yearly cost, including fees and costs. Those
        are our plain words. A fixed rate stays the same. A floating rate moves
        with a market rate. The release says each later draw under DDTL 4.0 gets
        its own fixed rate.
      </p>
      <p>CoreWeave&apos;s first quarter release describes DDTL 4.0 this way.</p>
      <p>
        <em>
          &quot;investment grade rated delayed draw term loan facility&quot;
        </em>{" "}
        (quarterly results release)
      </p>
      <p>Bloomberg called the March loan CoreWeave&apos;s first investment grade loan.</p>
      <h2 id={H["What does this setup give up?"]}>
        What does this setup give up?
      </h2>
      <p>
        The loan leans on one customer, one set of chips, and set rules. Each point
        names its source, or is marked general.
      </p>
      <ul>
        <li>
          <strong>Who gets paid first:</strong> Fitch calls it a senior secured
          loan. Collateral is assets the loan providers can claim if the loan is
          not paid. Bloomberg said the contract and the chips serve as collateral.
        </li>
        <li>
          <strong>One customer:</strong> Fitch says repayment leans on the Meta
          contract.
        </li>
        <li>
          <strong>Revenue waits:</strong> Fitch says revenue on each tranche
          starts only after Meta accepts it.
        </li>
        <li>
          <strong>Work stays with CoreWeave:</strong> Fitch says CoreWeave
          installs and tests the GPUs. Fitch says a management agreement covers
          servicing the contract.
        </li>
        <li>
          <strong>Set paydown:</strong> To amortize is to pay down a loan in set
          amounts over time. Fitch says this loan amortizes on a fixed schedule.
        </li>
        <li>
          <strong>Escrow rules:</strong> Fitch says unused escrow money goes to
          repay the loan.
        </li>
        <li>
          <strong>Ratings are not final:</strong> Fitch&apos;s rating is an
          expected rating. We did not read the report behind Bloomberg&apos;s Baa1
          figure.
        </li>
        <li>
          <strong>In general:</strong> Assets inside a loan company back that loan
          first. The parent&apos;s other debts come after.
        </li>
      </ul>
      <p>We list these to explain the setup. We do not grade it.</p>
      <h2 id={H["What do the filings and reports not tell us?"]}>
        What do the filings and reports not tell us?
      </h2>
      <p>A lot. The sources leave out key facts.</p>
      <p>Here is what we did not find:</p>
      <ul>
        <li>The final signed terms.</li>
        <li>Whether the loan has reached closing.</li>
        <li>
          Any parent guarantee for this loan. The filing is silent.
        </li>
        <li>The contract&apos;s value or the price per GPU.</li>
        <li>The loan providers.</li>
        <li>
          The report Bloomberg cited for the Baa1 grade. We did not read it.
        </li>
        <li>Final ratings.</li>
      </ul>
      <p>We cover filings and reports through December 8, 2026.</p>
      <h2 id={H["How does this connect to deals we have covered?"]}>
        How does this connect to deals we have covered?
      </h2>
      <p>Each one is built a different way. Here is one line on each.</p>
      <ul>
        <li>
          <strong>A campus venture:</strong>{" "}
          <Link href={`/blog/${META_HYPERION_POST.slug}`}>
            Our Hyperion data center financing post
          </Link>{" "}
          covers a campus paid for through a joint venture.
        </li>
        <li>
          <strong>A chip lease:</strong>{" "}
          <Link href={`/blog/${META_CRUX_AI_GOOGLE_TPU_LEASE_POST.slug}`}>
            Our chip lease post
          </Link>{" "}
          covers one company renting chips from another.
        </li>
        <li>
          <strong>Neoclouds:</strong>{" "}
          <Link href={`/blog/${NEOCLOUD_POST.slug}`}>
            Our post on neocloud financing
          </Link>{" "}
          covers firms that rent out AI chips.
        </li>
        <li>
          <strong>A sale leaseback:</strong>{" "}
          <Link
            href={`/blog/${AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST.slug}`}
          >
            Our Amazon and Blackstone data center post
          </Link>{" "}
          covers a campus sold and leased back.
        </li>
        <li>
          <strong>This loan:</strong> A loan company backed by a customer contract
          and the GPUs themselves.
        </li>
      </ul>
      <h2 id={H["What can a software CEO take from this?"]}>
        What can a software CEO take from this?
      </h2>
      <p>
        A loan company&apos;s headline rate is not the parent&apos;s rate. Read
        who stands behind the payments.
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