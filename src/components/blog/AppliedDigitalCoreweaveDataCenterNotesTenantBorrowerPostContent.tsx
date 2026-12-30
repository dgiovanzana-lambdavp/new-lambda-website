import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_FAQ,
  APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_HEADINGS,
  APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_POST,
  COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_POST,
  META_CRUX_AI_GOOGLE_TPU_LEASE_POST,
  META_HYPERION_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function AppliedDigitalCoreweaveDataCenterNotesTenantBorrowerPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        On November 20, 2025, investors bought $2.35 billion of notes tied to two
        buildings leased to CoreWeave, Inc. By March 30, 2026, one lease and part
        of the other sat with a CoreWeave unit that also borrows. The
        parent&apos;s promise behind that rent now sleeps until listed events wake
        it. We think the wake up list tells you more than the tenant&apos;s name.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        On November 20, 2025, APLD ComputeCo LLC sold $2.35 billion of notes. It
        is a unit of Applied Digital Corporation. The money was meant in part to
        build two data center buildings in Ellendale, North Dakota. CoreWeave,
        Inc. was the tenant in both.
      </p>
      <p>
        On March 30, 2026, the picture changed. The Building 3 lease and two of
        the four halls in Building 2 moved to CoreWeave Compute Acquisition Co.
        VIII, LLC. That is a CoreWeave unit, and it also borrows. CoreWeave,
        Inc. gave the landlords a springing guaranty, a promise from a parent
        that starts only if listed events happen.
      </p>
      <p>We think that promise is asleep on purpose. The guaranty itself says why.</p>
      <h2
        id={H["Who owed the rent when investors bought the notes?"]}
      >
        Who owed the rent when investors bought the notes?
      </h2>
      <p>
        CoreWeave, Inc. did, under two leases signed on May 28, 2025. Two Applied
        Digital units were the landlords, one for each building.
      </p>
      <p>
        The June 2025 current report says Building 2 is 100 megawatts and Building
        3 is 150 megawatts. Each lease runs about 15 years, with three options to
        extend for 5 years each. Over that first term, the report says the
        contract value is expected to be about $3 billion for Building 2. It is
        expected to be about $4 billion for Building 3. Applied Digital also
        guaranteed the landlords&apos; duties under both leases.
      </p>
      <p>
        The same day, Applied Digital issued CoreWeave a warrant to buy up to
        13,062,521 of its shares at $7.19 a share. The report says the warrant
        was issued in connection with the leases. It does not say why.
      </p>
      <h2 id={H["What did the note holders buy?"]}>
        What did the note holders buy?
      </h2>
      <p>
        They bought $2.35 billion of senior secured notes that pay 9.250 percent
        and are due in 2030. ComputeCo sold them in a private offering on
        November 20, 2025, at 97.000 percent of face amount.
      </p>
      <p>
        Interest is due twice a year, starting June 15, 2026. Principal comes back
        in installments from December 15, 2027, and the notes mature on December
        15, 2030. Six Applied Digital units guarantee them, including both
        landlords. The quarterly report says the notes are secured by the shares
        of ComputeCo and those units. Project accounts and nearly all of their
        assets back them too.
      </p>
      <p>
        Applied Digital also gave a completion guarantee. The November 2025
        current report says it must put in money, if needed, so each lease can
        reach its start date.
      </p>
      <p>
        Our reading: the landlords&apos; leases are the main source of money behind
        the notes. The filings we read do not say it in those words.
      </p>
      <h2
        id={
          H["What happens if a building is late or the tenant wants out?"]
        }
      >
        What happens if a building is late or the tenant wants out?
      </h2>
      <p>
        CoreWeave had two ways out from the start. It could end a lease if a
        building was late, or leave at any time for a fee.
      </p>
      <p>
        The June 2025 current report says CoreWeave could end a lease if certain
        delivery requirements were missed by a set date. No termination fee would
        be due to Applied Digital for that lease. It listed start dates in the
        second half of 2025 for Building 2 and the first half of 2026 for
        Building 3.
      </p>
      <p>The second door needs no missed date:</p>
      <p>
        <em>
          &quot;CoreWeave may terminate the Datacenter Leases at any time by
          providing notice and a specified termination fee&quot;
        </em>{" "}
        (current report)
      </p>
      <p>
        The filings we read do not give the fee. The tenant always had room to
        move. So the March 2026 change fits the paper. Applied Digital and
        CoreWeave, Inc. amended the Building 2 lease, and the Building 3 landlord
        consented to the assignment.
      </p>
      <h2 id={H["What changed on March 30, 2026?"]}>
        What changed on March 30, 2026?
      </h2>
      <p>
        The Building 3 lease and two of the four halls in Building 2 moved to the
        CoreWeave unit. CoreWeave, Inc. gave a springing guaranty and took on a
        duty to provide a $50 million letter of credit. Applied Digital put it
        this way:
      </p>
      <p>
        <em>
          &quot;the Company entered into a series of agreements intended to enhance
          the credit of the tenants under the data center leases&quot;
        </em>{" "}
        (amended current report)
      </p>
      <p>
        For Building 2, Applied Digital and CoreWeave, Inc. suspended the lease
        term for two of its four halls. A new lease with the CoreWeave unit
        covers those two halls on substantially the same terms. It ends with the
        original lease&apos;s first term, and then the suspended term resumes for
        all four halls. For Building 3, CoreWeave, Inc. assigned the lease to the
        unit for the rest of its term.
      </p>
      <p>
        The amended current report says CoreWeave, Inc. must provide the letter of
        credit, a financial firm&apos;s promise to pay on its behalf, within 30
        days. It secures duties under the original Building 2 lease.
      </p>
      <p>
        Applied Digital also says it determined the changes are favorable to
        holders of its 2030 notes. It cites credit ratings and the added support.
        That is its judgment, not ours. It likely accepted a unit as tenant
        because it got that support in return.
      </p>
      <h2
        id={
          H[
            "Why would a tenant move its lease into a company that also borrows?"
          ]
        }
      >
        Why would a tenant move its lease into a company that also borrows?
      </h2>
      <p>
        The filings we read do not say why in plain terms. They do show what the
        new tenant is: a CoreWeave unit that borrows to serve a customer.
      </p>
      <p>
        The guaranty exhibit says the unit became an obligor with the assignment.
        An obligor is bound to repay under a loan agreement.
      </p>
      <p>
        <em>
          &quot;SPV Tenant became an obligor under that certain Credit
          Agreement&quot;
        </em>{" "}
        (guaranty exhibit)
      </p>
      <p>
        The Applied Digital exhibit gives no facility name or size. CoreWeave&apos;s
        own current report fills the gap. It says the same unit signed an $8.5
        billion delayed draw loan facility on March 30, 2026. Such a facility lets
        the borrower take the money in steps. The report says the facility
      </p>
      <p>
        <em>
          &quot;was entered into primarily to finance capital expenditures
          required to perform a customer contract&quot;
        </em>{" "}
        (CoreWeave current report)
      </p>
      <p>
        Our reading: these are the same loan, because the borrower and the date
        match.
      </p>
      <p>
        CoreWeave likely put the leases in the borrowing unit so one company holds
        one customer contract and the loan that pays for the gear serving it. The
        guaranty&apos;s wake up events point the same way. They name the unit&apos;s
        customer agreement and its loan.
      </p>
      <h2
        id={H["What is a springing guaranty, and when does it wake up?"]}
      >
        What is a springing guaranty, and when does it wake up?
      </h2>
      <p>
        CoreWeave, Inc. gave each landlord a springing guaranty. It starts only if
        a listed event happens, and until then it sleeps.
      </p>
      <p>
        We read only the Building 3 guaranty. The amended current report calls it
        similar to the Building 2 one. Once an event happens, the exhibit says
        CoreWeave, Inc. guarantees the unit&apos;s rent, other lease payments and
        lease duties. The landlord does not have to go after the unit first.
      </p>
      <p>
        Why make a promise that sleeps? In the guaranty, CoreWeave, Inc. says
        that, in its good faith judgment, the promise waits for these events for
        the purposes of
      </p>
      <p>
        <em>
          &quot;accommodating for the guidelines presented by the applicable
          Acceptable Ratings Agencies relating to the receipt of investment grade
          corporate or debt ratings&quot;
        </em>{" "}
        (guaranty exhibit)
      </p>
      <p>
        That likely lets the unit and its loan be looked at on their own. The same
        exhibit requires the unit to keep at least one independent manager or
        director until a springing event.
      </p>
      <p>The main wake up events are these:</p>
      <ul>
        <li>
          The unit&apos;s customer agreement ends, or changes in a way that is
          material and adverse to the landlord.
        </li>
        <li>A bankruptcy case for the unit or for CoreWeave, Inc.</li>
        <li>
          A default, an early payback demand, a full refinancing, or the maturity
          of the unit&apos;s loan.
        </li>
        <li>A default under the lease, or the lease ending.</li>
      </ul>
      <p>
        More events are listed. Some are about CoreWeave, Inc.&apos;s own duties,
        and one is partly redacted. One event is
      </p>
      <p>
        <em>
          &quot;the expiration or earlier termination (for any or no reason) of the
          Colocation Agreement by and between SPV Tenant and its Colocation
          Customer&quot;
        </em>{" "}
        (guaranty exhibit)
      </p>
      <p>
        Put together, the list is likely the best map of what the rent depends on.
        It names the unit&apos;s customer, its loan, its solvency and the lease.
      </p>
      <p>
        Our reading: the unit&apos;s loan providers and the note holders want
        different things from the parent, and the wake up list sits between them.
        The filings we read do not say it this way.
      </p>
      <h2 id={H["Who stands behind the rent now?"]}>
        Who stands behind the rent now?
      </h2>
      <p>
        For the space that moved, the CoreWeave unit comes first. CoreWeave, Inc.
        stands behind it only after a listed event. The filings we read do not
        show CoreWeave, Inc. promising to repay the notes.
      </p>
      <p>From March 30, 2026, the landlord looks to the new tenant:</p>
      <p>
        <em>
          &quot;Landlord shall thereinafter look solely to Assignee for the
          enforcement of all obligations owed to Landlord by Tenant under the
          Lease Agreement&quot;
        </em>{" "}
        (assignment exhibit)
      </p>
      <p>
        Three documents tell the Building 3 release differently. The amended
        current report says the assignment releases CoreWeave, Inc. from the
        lease. The assignment exhibit releases it only from duties from the
        effective date on. It keeps it responsible for earlier ones. The guaranty
        exhibit says the release does not reduce CoreWeave, Inc.&apos;s duty as
        guarantor.
      </p>
      <TableWrap caption="Table 1: Four promises, four jobs">
        <table>
          <caption>Table 1: Four promises, four jobs</caption>
          <thead>
            <tr>
              <th>Promise</th>
              <th>Given by</th>
              <th>What it covers</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Promise">Completion guarantee</td>
              <td data-label="Given by">Applied Digital</td>
              <td data-label="What it covers">
                Funds, if needed, so each building is finished and its lease can
                start
              </td>
              <td data-label="Source">November 2025 current report</td>
            </tr>
            <tr>
              <td data-label="Promise">Lease guaranty</td>
              <td data-label="Given by">Applied Digital</td>
              <td data-label="What it covers">
                The landlords&apos; duties under the two leases
              </td>
              <td data-label="Source">June 2025 current report</td>
            </tr>
            <tr>
              <td data-label="Promise">Springing guaranty</td>
              <td data-label="Given by">CoreWeave, Inc.</td>
              <td data-label="What it covers">
                The CoreWeave unit&apos;s rent and lease duties, after a listed
                event
              </td>
              <td data-label="Source">Guaranty exhibit (Building 3)</td>
            </tr>
            <tr>
              <td data-label="Promise">Letter of credit</td>
              <td data-label="Given by">
                CoreWeave, Inc., obligated to provide $50 million within 30 days
              </td>
              <td data-label="What it covers">
                Duties under the original Building 2 lease
              </td>
              <td data-label="Source">Amended current report</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        The filings we read do not say whether the letter of credit was delivered.
      </p>
      <h2
        id={
          H["Where do things stand, and what do the filings not tell us?"]
        }
      >
        Where do things stand, and what do the filings not tell us?
      </h2>
      <p>
        The quarterly report shows all $2.35 billion of the notes outstanding at
        August 31, 2026. It was the same at May 31, 2026.
      </p>
      <p>
        Applied Digital&apos;s October 7, 2026 earnings release says the first 100
        megawatt building became operational in October 2025. It says the 150
        megawatt building was delivered in two 75 megawatt phases, on July 1 and
        October 1, 2026. The release calls that building Building 2. We keep the
        June 2025 names, where Building 2 is 100 megawatts and Building 3 is 150.
      </p>
      <p>The filings we read do not say:</p>
      <ul>
        <li>Whether any springing event has happened.</li>
        <li>Whether rent has started under these leases.</li>
        <li>What the rent is.</li>
        <li>Who CoreWeave&apos;s customer is.</li>
        <li>Who bought the notes.</li>
      </ul>
      <p>
        We cover filings through the quarterly report for the period ended August
        31, 2026, plus that earnings release.
      </p>
      <h2
        id={
          H["How is this different from the other deals we have covered?"]
        }
      >
        How is this different from the other deals we have covered?
      </h2>
      <p>
        Here the tenant&apos;s own parent backs a unit tenant, and only after
        listed events.
      </p>
      <ul>
        <li>
          <strong>A campus venture:</strong> In{" "}
          <Link href={`/blog/${META_HYPERION_POST.slug}`}>
            our Hyperion data center financing post
          </Link>
          , a venture owns a campus and sold bonds. Here an Applied Digital unit
          sold the notes, and the landlords guarantee them.
        </li>
        <li>
          <strong>A chip lease:</strong> In{" "}
          <Link href={`/blog/${META_CRUX_AI_GOOGLE_TPU_LEASE_POST.slug}`}>
            our chip lease post
          </Link>
          , one company rents chips from another. Here the thing rented is a
          building.
        </li>
        <li>
          <strong>A CoreWeave chip loan:</strong> In{" "}
          <Link
            href={`/blog/${COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_POST.slug}`}
          >
            our post on a CoreWeave GPU loan
          </Link>
          , a CoreWeave company borrows to buy gear for one customer. Here a unit
          like that is also the tenant.
        </li>
      </ul>
      <h2 id={H["What can a software CEO take from this?"]}>
        What can a software CEO take from this?
      </h2>
      <p>
        You will not lease a data center, but you may sign long contracts with
        large counterparties. The name on a contract can change after you sign, and
        a backing promise can be real and still asleep. Read who signs, and read
        when each promise starts.
      </p>
      <p>
        Our view: At Ellendale, the tenant&apos;s name changed after the notes were
        sold, and the parent&apos;s promise now sleeps until listed events wake it.
        By the guaranty&apos;s own words, that is on purpose. We would read the
        list of wake up events before we read the tenant&apos;s name.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_FAQ} />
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
            Our chip lease post: a reported Google chip lease, explained
          </Link>
        </li>
      </ul>
      <FounderCtaBlock
        position="bottom"
        postSlug={
          APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_POST.slug
        }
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