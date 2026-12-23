import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST,
  GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_FAQ,
  GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_HEADINGS,
  GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_POST,
  META_CRUX_AI_GOOGLE_TPU_LEASE_POST,
  META_HYPERION_POST,
  NEOCLOUD_POST,
  WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_HEADINGS.map((h) => [
    h.text,
    h.id,
  ]),
) as Record<string, string>;

export default function GoogleBackstopTerawulfFluidstackDataCenterNotesPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        Interest on $3.2 billion of notes that a TeraWulf unit sold for Lake
        Mariner began coming due on April 15, 2026. TeraWulf said it delivered
        one building to its tenant, Fluidstack, in early July 2026. It said that
        met the conditions for $600 million of Google&apos;s credit support to
        become effective. Every promise in this deal starts on its own date. For
        a software CEO, the question to ask of any contract, and of any promise
        behind it, is &quot;from when?&quot;
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        The notes funded part of a buildout at Lake Mariner, TeraWulf&apos;s
        campus in upstate New York. Rent and principal wait on finished
        buildings, and Google&apos;s promise behind the tenant waits on each
        lease&apos;s start.
      </p>
      <p>So who stood behind what in between?</p>
      <p>
        It is easy to read this deal as Google backing the notes. The filings we
        read say something narrower. Google backstops certain obligations of
        the tenant under its leases, and only once each lease starts. It does
        not guarantee the notes.
      </p>
      <p>
        In a financing like this, we think the question is not only who stands
        behind the rent. It is when each promise starts.
      </p>
      <h2
        id={H["What was happening at Lake Mariner between April and July 2026?"]}
      >
        What was happening at Lake Mariner between April and July 2026?
      </h2>
      <p>
        The interest clock was running while the buildings were still being
        finished.
      </p>
      <p>
        <em>
          &quot;Interest payments are due in arrears on April 15 and October 15
          of each year, beginning on April 15, 2026.&quot;
        </em>{" "}
        (quarterly report)
      </p>
      <p>
        In October 2025, WULF Compute LLC, a subsidiary owned by TeraWulf, sold
        $3.2 billion of senior secured notes at face value in a private sale.
        They pay 7.750 percent and are due October 15, 2030.
      </p>
      <p>
        The tenant had signed first, two months earlier, before the buildings
        were finished. In August 2025, another TeraWulf unit, Akela Data LLC,
        signed two leases with Fluidstack USA I Inc. for buildings on the campus.
        They cover more than 200 megawatts of computing power, which the August
        2025 current report expected to deliver in two phases in 2026. At the
        same time, Google signed recognition agreements with the landlord and the
        tenant.
      </p>
      <p>
        That put the first interest date ahead of the early July delivery
        TeraWulf reported. The filings we read do not say what paid the interest
        before rent started, and we do not guess.
      </p>
      <h2 id={H["Who is on the hook, and from when?"]}>
        Who is on the hook, and from when?
      </h2>
      <p>
        Most of these promises hand off at the same moment: a finished building.
      </p>
      <TableWrap caption="Table 1: Who is on the hook, and from when">
        <table>
          <caption>Table 1: Who is on the hook, and from when</caption>
          <thead>
            <tr>
              <th>Promise</th>
              <th>Who makes it</th>
              <th>From when</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Promise">Finish the buildings</td>
              <td data-label="Who makes it">
                TeraWulf, a completion guarantee
              </td>
              <td data-label="From when">
                Given with the October 2025 notes
              </td>
              <td data-label="Source">Current report, quarterly report</td>
            </tr>
            <tr>
              <td data-label="Promise">Interest on the notes</td>
              <td data-label="Who makes it">WULF Compute</td>
              <td data-label="From when">Twice a year from April 15, 2026</td>
              <td data-label="Source">Quarterly report</td>
            </tr>
            <tr>
              <td data-label="Promise">Principal on the notes</td>
              <td data-label="Who makes it">WULF Compute</td>
              <td data-label="From when">
                Not for a building before it is complete
              </td>
              <td data-label="Source">Current report</td>
            </tr>
            <tr>
              <td data-label="Promise">Rent</td>
              <td data-label="Who makes it">Fluidstack</td>
              <td data-label="From when">
                At each lease&apos;s completion date
              </td>
              <td data-label="Source">August 2025 current report</td>
            </tr>
            <tr>
              <td data-label="Promise">Google backstop</td>
              <td data-label="Who makes it">Google</td>
              <td data-label="From when">
                At each lease&apos;s commencement date
              </td>
              <td data-label="Source">August 2025 current report</td>
            </tr>
            <tr>
              <td data-label="Promise">Google&apos;s warrants</td>
              <td data-label="Who makes it">
                Google holds them, pledged to the collateral agent
              </td>
              <td data-label="From when">
                Pledge ends at lease commencement or when the notes are paid in
                full
              </td>
              <td data-label="Source">Quarterly report</td>
            </tr>
            <tr>
              <td data-label="Promise">Termination fee promise</td>
              <td data-label="Who makes it">
                An affiliate of Google, to the collateral agent
              </td>
              <td data-label="From when">
                On the timing in the recognition agreements
              </td>
              <td data-label="Source">Quarterly report</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        Start with the tenant. The August 2025 current report says
        Fluidstack&apos;s obligations to pay rent{" "}
        <em>&quot;begin on the completion date for each lease&quot;</em>{" "}
        (current report). Principal waits on the building too. The October 2025
        current report ties it to each building.
      </p>
      <p>
        <em>
          &quot;No amortization attributable to any data center building
          comprising the Data Center Expansion will be payable prior to the
          completion of such data center building.&quot;
        </em>{" "}
        (current report)
      </p>
      <p>
        That leaves the build itself, and the parent covers it. The same report
        says{" "}
        <em>
          &quot;TeraWulf will provide customary completion guarantees with
          respect to the Data Center Expansion&quot;
        </em>{" "}
        (current report). Under that promise, TeraWulf must give WULF Compute
        funds as needed to finish the buildings on time. That applies if the note
        money and other available funds fall short. TeraWulf likely gives this
        guarantee because principal and rent both wait for finished buildings.
      </p>
      <p>
        The notes also rest on collateral. The quarterly report says they are
        secured by first priority liens on substantially all the assets of WULF
        Compute and its three guarantor subsidiaries. The liens also cover all the
        shares of WULF Compute and a lockbox account of Fluidstack, a special
        account set aside for payments.
      </p>
      <h2 id={H["What does Google's backstop promise?"]}>
        What does Google&apos;s backstop promise?
      </h2>
      <p>
        Google promises to step in for the tenant, but only from the day each
        lease commences. The August 2025 current report sets the start date.
      </p>
      <p>
        <em>
          &quot;The Google BackStop under each Google Recognition Agreement will
          become effective as of the commencement date under the corresponding
          Fluidstack Lease.&quot;
        </em>{" "}
        (current report)
      </p>
      <p>
        The backstop likely switches on at lease start because that is when rent
        starts.
      </p>
      <p>
        Once it is live, the promise gives Google two paths. If Fluidstack
        defaults on a payment or becomes insolvent, and after notice from the
        landlord,{" "}
        <em>
          &quot;Google will have the option to either (i) pay the termination fee
          under such Fluidstack Lease or (ii) pay all rent currently due under
          the Fluidstack Lease and assume the Fluidstack Lease as the tenant
          thereunder&quot;
        </em>{" "}
        (current report).
      </p>
      <p>
        There is one more promise about that fee. The quarterly report says an
        affiliate of Google unconditionally agreed with the collateral agent for
        the notes{" "}
        <em>
          &quot;that it shall (or shall cause Google to) pay the Termination
          Fee&quot;
        </em>{" "}
        (quarterly report). The filings we read do not give the size of the
        termination fee or the total size of the backstop.
      </p>
      <p>
        Our reading: the rent is the main source of money to pay the notes.
        Google is a second name behind the tenant once each lease starts.
      </p>
      <h2 id={H["What did Google get, and why is it pledged?"]}>
        What did Google get, and why is it pledged?
      </h2>
      <p>
        Google got warrants on TeraWulf shares at one cent a share, and it
        pledged them while its promise is not yet live. The August 2025 current
        report says the warrants were issued{" "}
        <em>
          &quot;in consideration for Google providing the Google BackStop&quot;
        </em>{" "}
        (current report).
      </p>
      <p>
        The count grew over time. That August 2025 report covered warrants for
        41,011,803 shares across the first two leases. The quarterly report
        shows warrants for 73,580,000 shares in total, as more leases and
        warrants were added later.
      </p>
      <p>
        The warrants come with their own clock. The quarterly report says Google
        pledged them to the collateral agent for the notes. For each lease, the
        pledge ends when that lease commences or when the notes are paid in full,
        whichever comes first. The warrants are likely pledged so the loan
        providers hold something of Google&apos;s during the period its promise is
        not yet live. The filings we read do not say whether Google has exercised
        any warrant.
      </p>
      <h2 id={H["What switched on in July 2026?"]}>
        What switched on in July 2026?
      </h2>
      <p>
        One building, and the conditions for part of Google&apos;s credit support.
        In its August 2026 earnings report, TeraWulf said it completed delivery of
        one building in early July 2026. TeraWulf said this met the conditions for
        $600 million of Google&apos;s credit support for Fluidstack&apos;s lease
        obligations to become effective.
      </p>
      <p>
        By the end of September, the quarterly report showed one lease running and
        the rest still on the clock. It calls them HPC leases, for AI computing.
      </p>
      <p>
        <em>
          &quot;As of September 30, 2026, one of the Fluidstack HPC Leases had
          commenced and the remaining leases are expected to commence in the
          fourth quarter of 2026 and in early 2027.&quot;
        </em>{" "}
        (quarterly report)
      </p>
      <p>
        The notes themselves had not changed in size. The quarterly report shows
        $3.2 billion outstanding at September 30, 2026, the same as at December
        31, 2025. It gives an effective rate of about 8.7 percent, which
        includes fees and costs. Its debt table lists $81.3 million of the notes as
        current at September 30, 2026, up from $46.3 million at December 31,
        2025.
      </p>
      <h2 id={H["How is this different from the deals we have covered?"]}>
        How is this different from the deals we have covered?
      </h2>
      <p>
        Each of those deals turns on a different question.{" "}
        <Link href={`/blog/${META_HYPERION_POST.slug}`}>
          Our Hyperion data center financing post
        </Link>{" "}
        covers a campus paid for through a joint venture that sold bonds.{" "}
        <Link href={`/blog/${META_CRUX_AI_GOOGLE_TPU_LEASE_POST.slug}`}>
          Our chip lease post
        </Link>{" "}
        covers one company renting chips from another.{" "}
        <Link href={`/blog/${NEOCLOUD_POST.slug}`}>
          Our post on neocloud financing
        </Link>{" "}
        covers why investors worried in October about firms that rent out AI
        chips.{" "}
        <Link
          href={`/blog/${AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST.slug}`}
        >
          Our Amazon and Blackstone data center post
        </Link>{" "}
        covers a campus sold and leased back.{" "}
        <Link
          href={`/blog/${WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_POST.slug}`}
        >
          Our Abilene data center post
        </Link>{" "}
        covers who owns a campus through a joint venture. This post is about
        timing: when each promise behind the rent starts.
      </p>
      <h2 id={H["What can a software CEO take from this?"]}>
        What can a software CEO take from this?
      </h2>
      <p>
        Ask &quot;from when?&quot; A signed contract is not revenue until it
        starts, and a promise behind that contract counts only from its own start
        date.
      </p>
      <p>
        If you run a GovTech or vertical software company, your contracts have
        the same kind of clock. Signing, go live and first payment can sit months
        apart. Read your own contracts as a timeline: promise by promise, date by
        date.
      </p>
      <p>
        Our view: Behind the rent at Lake Mariner is a timeline of promises.
        TeraWulf&apos;s covers the build. The tenant&apos;s rent and Google&apos;s
        backstop start when each lease does. What stands out is how much of the
        structure is about when each promise starts.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_FAQ} />
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or
          tax advice.
        </em>
      </p>
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${META_CRUX_AI_GOOGLE_TPU_LEASE_POST.slug}`}>
            Meta&apos;s Reported Google Chip Lease With Crux AI, Explained
          </Link>
        </li>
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
        postSlug={GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_POST.slug}
      />
      <h2 id={H["About Lambda Capital"]}>About Lambda Capital</h2>
      <p>
        Lambda Capital provides growth capital to profitable software companies
        in GovTech and other vertical markets. We take a patient approach and
        invest for the long term.
      </p>
      <p>
        <Link href="/contact">Contact Lambda Capital</Link>
      </p>
      <p>We read every note and reply to founders directly.</p>
    </div>
  );
}