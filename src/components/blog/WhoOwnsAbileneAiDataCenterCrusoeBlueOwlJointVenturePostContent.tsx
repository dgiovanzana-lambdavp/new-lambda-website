import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  META_CRUX_AI_GOOGLE_TPU_LEASE_POST,
  META_HYPERION_POST,
  WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_FAQ,
  WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_HEADINGS,
  WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_HEADINGS.map(
    (h) => [h.text, h.id],
  ),
) as Record<string, string>;

export default function WhoOwnsAbileneAiDataCenterCrusoeBlueOwlJointVenturePostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        As far as the filings we read show, Oracle and OpenAI do not own the
        Abilene data center. The buildings sit in companies set up for the
        project. Funds managed by Blue Owl own most of each one. Crusoe, the
        builder, is part of the deal, and so is Primary Digital Infrastructure.
        Oracle rents the buildings. The first two were paid for with owner money
        and a construction loan.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        You may have seen the Abilene headlines. This post explains who owns the
        campus and how the first buildings were paid for. We stick to the public
        sources.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            The sponsors announced a $15 billion joint venture for eight data
            center buildings in Abilene, Texas.
          </li>
          <li>
            Crusoe is the builder. Funds managed by Blue Owl own most of each
            company. Primary Digital Infrastructure is a partner.
          </li>
          <li>
            Oracle is named as the tenant in Blue Owl&apos;s filings. OpenAI
            calls the campus its flagship Stargate site.
          </li>
          <li>
            For buildings 1 and 2, the lease was signed before the buildings
            were done. The filings show a construction loan and a 15 year lease
            term.
          </li>
          <li>
            The filings do not give the total debt or the loan providers. They do
            not say how Oracle accounts for the leases.
          </li>
        </ul>
      </blockquote>
      <p>
        <em>
          This post is general education, not financial, legal, or tax advice.
        </em>
      </p>
      <h2 id={H["Who owns the Abilene data center?"]}>
        Who owns the Abilene data center?
      </h2>
      <p>
        Not Oracle and not OpenAI, as far as the filings we read show. Companies
        set up for the project own the buildings. Funds managed by Blue Owl own
        most of them.
      </p>
      <p>
        Here is what we read. One source is the sponsors&apos; joint press
        release. Two are filings with the SEC by a Blue Owl managed trust. One
        is OpenAI&apos;s own announcement. The filings we read do not show
        Oracle owning part of these ventures. We say no more than that.
      </p>
      <p>
        A joint venture is a company owned together by two or more owners for
        one project. Those are our plain words. The sponsors announced a $15
        billion joint venture for eight buildings. The campus is planned for 1.2
        gigawatts. A gigawatt measures electric power. That is about 1,200
        megawatts.
      </p>
      <p>
        The trust&apos;s quarterly report gives the owner shares. A Blue Owl
        managed vehicle owned about 92 percent of the venture for buildings 1 and
        2. For buildings 3 and 4, and for buildings 5 through 8, those vehicles
        owned about 90 percent each. All of this is as of June 30, 2025.
      </p>
      <p>
        The audited statements for buildings 1 and 2 add one more fact. Crusoe
        formed that venture. On October 11, 2024, it sold about 92 percent of its
        investment to a Blue Owl vehicle. By our arithmetic, Crusoe kept the
        rest. The filings we read do not say who holds the rest of the later
        ventures.
      </p>
      <p>The press release covers the second phase. Here is what the sponsors said.</p>
      <p>
        <em>
          &quot;Crusoe in combination with funds managed by Blue Owl&apos;s Real
          Assets platform along with Primary Digital Infrastructure will jointly
          sponsor the construction of six new buildings&quot;
        </em>{" "}
        (sponsors&apos; press release)
      </p>
      <p>
        In plain words, three groups worked together on the second phase. They
        aimed to bring the center to eight buildings.
      </p>
      <p>
        The $15 billion is the total the sponsors announced. No filing we read
        says how it splits between loan money and owner money.
      </p>
      <h2 id={H["Who is who in the Abilene deal?"]}>
        Who is who in the Abilene deal?
      </h2>
      <p>
        Five names matter in the sources: the builder, the investors, a partner,
        the tenant, and OpenAI. Each has a different job. A tenant is the company
        that rents the building.
      </p>
      <p>
        <strong>Table 1: Who does what at Abilene (from the sources)</strong>
      </p>
      <TableWrap caption="Table 1: Who does what at Abilene (from the sources)">
        <table>
          <caption>Table 1: Who does what at Abilene (from the sources)</caption>
          <thead>
            <tr>
              <th>Party</th>
              <th>Role</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Party">Crusoe</td>
              <td data-label="Role">
                Builds the campus. Sold most of its stake in the first venture to
                a Blue Owl vehicle.
              </td>
              <td data-label="Source">
                Sponsors&apos; press release and SEC filings
              </td>
            </tr>
            <tr>
              <td data-label="Party">Funds managed by Blue Owl</td>
              <td data-label="Role">Own most of each group of buildings.</td>
              <td data-label="Source">SEC filings</td>
            </tr>
            <tr>
              <td data-label="Party">Primary Digital Infrastructure</td>
              <td data-label="Role">Partner in the joint venture.</td>
              <td data-label="Source">Sponsors&apos; press release</td>
            </tr>
            <tr>
              <td data-label="Party">Oracle</td>
              <td data-label="Role">
                Named as the tenant that rents the buildings.
              </td>
              <td data-label="Source">SEC filings from the Blue Owl trust</td>
            </tr>
            <tr>
              <td data-label="Party">OpenAI</td>
              <td data-label="Role">
                Calls the campus its flagship Stargate site, running on
                Oracle&apos;s cloud.
              </td>
              <td data-label="Source">OpenAI announcement</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        The filings we read do not give Primary Digital&apos;s share. They do not
        give lease terms for the later buildings.
      </p>
      <h2 id={H["Why are the buildings held in separate companies?"]}>
        Why are the buildings held in separate companies?
      </h2>
      <p>
        The first company was formed for one project, and its debts are its own.
        The later buildings sit in separate ventures. The trust&apos;s filing says
        those were formed for the six later buildings. They may follow the same
        pattern, called a single project company, or SPV. We have not read their
        statements.
      </p>
      <p>
        A single project company is a company set up to own one project and carry
        its own debts. Those are our plain words. The first company is Abilene DC
        1, LLC. It owns buildings 1 and 2 and a power station. Each building has
        four data halls. A data hall is a large room of computer racks inside a
        data center.
      </p>
      <p>Here is how its audited statements describe its job.</p>
      <p>
        <em>
          &quot;The Company was formed for the purpose of owning, developing,
          leasing, and operating a data center campus located in Abilene,
          Texas&quot;
        </em>{" "}
        (SEC filing)
      </p>
      <p>
        In plain words, the company exists to own, develop, lease, and run this
        campus. Its one owner is a joint venture company named Longhorn JV, LLC.
      </p>
      <p>The statements also say who is on the hook.</p>
      <p>
        <em>
          &quot;The Company&apos;s liabilities are solely those of the Company
          and no member shall be personally obligated for any such
          liabilities.&quot;
        </em>{" "}
        (SEC filing)
      </p>
      <p>
        In plain words, the owners are not personally on the hook for that
        company&apos;s debts. This is one company&apos;s rule from one filing. We
        do not apply it to every company in the deal.
      </p>
      <p>
        The trust&apos;s filing lists the later ventures in two sets. One set, for
        buildings 3 and 4, has two named companies. The other, for buildings 5
        through 8, has four.
      </p>
      <h2 id={H["How were the first two buildings paid for?"]}>
        How were the first two buildings paid for?
      </h2>
      <p>
        With owner money and a construction loan. The filing for buildings 1 and 2
        shows both. It does not show the same for the other six.
      </p>
      <p>
        A construction loan is a loan paid out in steps while a building is built.
        Those are our plain words. The audited statements describe the loan for
        buildings 1 and 2. It was signed December 16, 2024.
      </p>
      <p>
        <em>
          &quot;Based on the executed loan agreement, the Company can borrow up
          to $2,288,000,000.&quot;
        </em>{" "}
        (SEC filing)
      </p>
      <p>
        In plain words, the company can draw money in steps, up to that amount.
        The construction loan pays interest only. The debt is due in 2028. The
        filing does not name the loan providers, and neither do we.
      </p>
      <p>
        Owners also put in money. Their contributions to this company were about
        $927 million at the end of 2025. The company leases the land under the
        buildings from a third party. We do not name it.
      </p>
      <p>
        We read it this way: a builder may sell most of a project after signing a
        long lease. The sources give no reasons for how Abilene was set up.
      </p>
      <h2 id={H["What does the lease say?"]}>What does the lease say?</h2>
      <p>
        One hyperscale tenant leases all of buildings 1 and 2, for 15 years. The
        lease was signed in October 2024, before the buildings were done. Rent
        started in 2025.
      </p>
      <p>
        Hyperscale means very large. A hyperscale company runs huge computer
        systems for itself and others. A building made for one tenant, with the
        lease signed first, is built to the tenant&apos;s order. Those are our
        plain words.
      </p>
      <p>
        <em>
          &quot;The lease term is 15 years from the rent commencement
          date.&quot;
        </em>{" "}
        (SEC filing)
      </p>
      <p>
        In plain words, the 15 years start when rent starts. The lease was signed
        October 11, 2024. Rent started March 18, 2025 for building 1. It started
        July 1, 2025 for building 2.
      </p>
      <p>
        Base rent goes up 3 percent each year. Extra rent passes through shared
        costs, taxes, insurance, and ground rent. Ground rent is rent for the
        land under a building. The tenant pays for power each month, straight to
        the landowner.
      </p>
      <p>
        These lease terms are for buildings 1 and 2 only. We do not know the terms
        for buildings 3 to 8.
      </p>
      <p>
        The audited statements call the tenant only a hyperscale tenant. A
        separate Blue Owl filing names it. That filing is the trust&apos;s
        quarterly report. It covers the venture for buildings 1 and 2, and the
        six later buildings.
      </p>
      <p>
        <em>
          &quot;six additional data center buildings leased to Oracle America,
          Inc.&quot;
        </em>{" "}
        (SEC filing)
      </p>
      <p>
        In plain words, Oracle America, Inc. is named as the tenant in that
        filing.
      </p>
      <p>
        OpenAI also wrote about the campus in September 2025. Here is what it
        said.
      </p>
      <p>
        <em>
          &quot;the flagship Stargate campus in Abilene, Texas, which is already
          up and running on Oracle Cloud Infrastructure (OCI)&quot;
        </em>{" "}
        (OpenAI announcement)
      </p>
      <p>
        In plain words, computers on the campus run on Oracle&apos;s cloud
        service. OpenAI, not the sponsors, calls it the flagship Stargate campus.
        We say nothing about OpenAI&apos;s payments or deals.
      </p>
      <h2 id={H["How is this different from Meta's Hyperion deal?"]}>
        How is this different from Meta&apos;s Hyperion deal?
      </h2>
      <p>
        Hyperion has Meta as an owner, bonds, and a guarantee. In Abilene, the
        filings we read show a tenant that rents and investors that own. For the
        first two buildings, they show a construction loan.
      </p>
      <p>Here are three differences.</p>
      <ul>
        <li>
          <strong>The tenant:</strong> Meta owns 20 percent of the Hyperion
          venture. The filings we read do not show Oracle owning part of
          Abilene&apos;s ventures.
        </li>
        <li>
          <strong>The money:</strong> Bonds were sold on the Blue Owl side of the
          Hyperion deal. For Abilene&apos;s first two buildings, the filing shows
          a construction loan.
        </li>
        <li>
          <strong>The builder:</strong> Crusoe is the builder at Abilene. It sold
          most of its stake in the first venture to a Blue Owl vehicle.
        </li>
      </ul>
      <p>
        Read more in{" "}
        <Link href={`/blog/${META_HYPERION_POST.slug}`}>
          our Meta Hyperion data center financing post
        </Link>
        .
      </p>
      <h2 id={H["What do the public filings not tell us?"]}>
        What do the public filings not tell us?
      </h2>
      <p>
        A lot. The filings are about the owners and the first two buildings. They
        do not give the full picture.
      </p>
      <p>Here is what we did not find:</p>
      <ul>
        <li>The total debt for all eight buildings.</li>
        <li>Who the loan providers are.</li>
        <li>How Oracle accounts for the leases.</li>
        <li>The lease terms and rent for buildings 3 to 8.</li>
        <li>Primary Digital&apos;s share.</li>
        <li>The status of the campus after 2025.</li>
      </ul>
      <p>
        The latest filing we read is for the year ended December 31, 2025. The
        sponsors expected the later buildings to be energized in mid 2026.
        Energized means connected to power. We have not read a filing that says
        they were.
      </p>
      <h2 id={H["What can a software CEO take from this?"]}>
        What can a software CEO take from this?
      </h2>
      <p>
        You will not build a campus. One idea carries over to any size. A long
        signed contract with a strong customer is what a project&apos;s money rests
        on. Read who signs, for how long, and what lets them leave.
      </p>
      <p>
        Our view: In a project this big, the lease is what everything else rests
        on. The same is true at any size: know who signs, for how long, and what
        lets them leave.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_FAQ} />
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
      </ul>
      <FounderCtaBlock
        position="bottom"
        postSlug={
          WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_POST.slug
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