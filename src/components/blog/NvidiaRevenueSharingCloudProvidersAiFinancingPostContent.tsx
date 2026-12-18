import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_POST,
  HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_POST,
  META_HYPERION_POST,
  NEOCLOUD_POST,
  NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_FAQ,
  NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_HEADINGS,
  NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_HEADINGS.map((h) => [
    h.text,
    h.id,
  ]),
) as Record<string, string>;

export default function NvidiaRevenueSharingCloudProvidersAiFinancingPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        Nvidia plans to keep owning the systems it supplies to regional cloud
        providers. Bloomberg reported that it proposed taking about the first $5
        of each rented GPU hour. The operator skips the upfront purchase but
        likely loses the asset GPU loans are built on, and Nvidia gets paid
        before the operator&apos;s own bills. For a software CEO, the lesson is
        to know what you own and who gets paid ahead of you.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        On December 10, Nvidia&apos;s chief executive, Jensen Huang, gave
        Congress a prepared statement. In it he said{" "}
        <em>
          &quot;NVIDIA will supply complete, integrated computer systems and
          retain ownership of them for their entire useful life&quot;
        </em>{" "}
        (Huang prepared statement). He was talking about regional cloud
        providers, and he framed the change as a way to stop chips from being
        diverted.
      </p>
      <p>
        A week later, the price showed up. On December 17, Bloomberg reported
        that Nvidia has begun presenting pricing terms. Nvidia would keep roughly
        the first $5 of every hour a cloud provider rents out one of its GPUs.
      </p>
      <p>
        Much of the coverage reads this as export control. We read it as a
        financing story. Who can borrow against a server that nobody but Nvidia
        owns?
      </p>
      <p>
        We think that when the supplier keeps the hardware, the financing moves
        with the title.
      </p>
      <h2 id={H["What is Nvidia proposing to cloud providers?"]}>
        What is Nvidia proposing to cloud providers?
      </h2>
      <p>
        Nvidia would keep owning the servers and take a share of what cloud
        providers earn from them. Bloomberg reported, in accounts carried by
        Investing.com and Finimize, that Nvidia wants multiyear commitments to
        use its Vera Rubin 200 chips. Servers outside the United States would
        stay in Nvidia&apos;s hands. The split would follow the hourly rate each
        cloud provider charges its own customers for a GPU.
      </p>
      <TableWrap caption="Table 1: How rental revenue would split per GPU hour, as Bloomberg reported">
        <table>
          <caption>
            Table 1: How rental revenue would split per GPU hour, as Bloomberg
            reported
          </caption>
          <thead>
            <tr>
              <th>Hourly rental revenue</th>
              <th>Who keeps it, as reported</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Hourly rental revenue">Up to about $5</td>
              <td data-label="Who keeps it, as reported">
                Nvidia, roughly the first $5
              </td>
            </tr>
            <tr>
              <td data-label="Hourly rental revenue">
                Above about $5, up to about $8
              </td>
              <td data-label="Who keeps it, as reported">The cloud provider</td>
            </tr>
            <tr>
              <td data-label="Hourly rental revenue">Above about $8</td>
              <td data-label="Who keeps it, as reported">
                Split between both; ratio not reported
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        These are proposed terms. Bloomberg reported that they are still being
        finalized and could change, and we found no Nvidia statement that
        confirms the bands.
      </p>
      <p>
        The ownership part came from Nvidia itself. Huang&apos;s statement says{" "}
        <em>
          &quot;we plan to offer Vera Rubin to regional cloud providers only
          under this framework.&quot;
        </em>{" "}
        The framework also brings physical inspections, software that checks
        where each GPU sits, and disclosure of end users to Nvidia.
      </p>
      <h2
        id={
          H[
            "Who owns the servers today, and why does that matter for financing?"
          ]
        }
      >
        Who owns the servers today, and why does that matter for financing?
      </h2>
      <p>
        Today the neocloud owns them, and an owner can pledge what it owns.
        Nvidia&apos;s quarterly report, filed December 9, describes its deals
        with neoclouds, the cloud firms that rent out AI computing.{" "}
        <em>
          &quot;Under these agreements, neoclouds procure our data center
          infrastructure products&quot;
        </em>{" "}
        (Nvidia quarterly report).
      </p>
      <p>
        Nvidia, in turn, commits to buy cloud capacity from them. These neocloud
        cloud service agreements usually run six years, and they totaled $32
        billion at October 25, 2026.{" "}
        <em>
          &quot;Our commitments take effect only if the neoclouds secure
          financing to purchase the data center infrastructure products&quot;
        </em>
        , the report says. The substantial majority have not yet taken effect.
        Nvidia&apos;s CFO commentary for the quarter says it will{" "}
        <em>
          &quot;earn revenue on the upfront sale of our infrastructure&quot;
        </em>
        .
      </p>
      <p>
        So today the neocloud buys the hardware and raises money to pay for it.
        Nvidia books a sale.
      </p>
      <p>
        CoreWeave shows what that borrowing looks like. Each of its GPU loans
        leans on signed customer contracts, the chips that serve them, and a
        subsidiary that borrows in place of the parent. Its latest, DDTL 4.5,
        closed on December 11, 2026. It is secured by substantially all assets
        of the borrower and its subsidiaries, plus a pledge of the
        borrower&apos;s equity. We trace that series in{" "}
        <Link
          href={`/blog/${HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_POST.slug}`}
        >
          our post on how CoreWeave finances its GPUs
        </Link>
        .
      </p>
      <h2 id={H["Can a cloud provider pledge servers it does not own?"]}>
        Can a cloud provider pledge servers it does not own?
      </h2>
      <p>
        Not as its own collateral. Huang made the resale point himself:{" "}
        <em>
          &quot;A cloud provider cannot resell systems it does not own.&quot;
        </em>
      </p>
      <p>
        Stephen Sopko of HyperFrame Research drew out the financing side for
        TechTarget. He said operators would probably lose the ability to pledge
        the systems as collateral or capture their residual value. Project finance
        models that rely on hard asset security become harder, he said, and
        operators would become closer to tenants than owners.
      </p>
      <p>
        Our reading: the pledge behind a GPU loan likely sits with whoever holds
        title, which here is Nvidia. Loan providers to the operator would likely
        look to customer contracts and receivables instead.
      </p>
      <h2 id={H["Who gets paid first from each rented hour?"]}>
        Who gets paid first from each rented hour?
      </h2>
      <p>
        On the reported terms, Nvidia does. Its roughly $5 comes off the top of
        each hour&apos;s rental revenue. The operator pays for power, racks,
        staff and any debt on the building out of what is left.
      </p>
      <p>
        That order matters to anyone who finances the operator. A loan provider
        to a regional cloud would be repaid from the operator&apos;s share,
        after Nvidia&apos;s slice, not from the full hourly rate.
      </p>
      <p>
        Our reading: Nvidia would be the first claimant on rental revenue. It
        would sit close to an equipment lessor whose rent is paid before the
        tenant&apos;s other bills, without calling itself one.
      </p>
      <h2 id={H["Will every cloud provider finance AI the same way?"]}>
        Will every cloud provider finance AI the same way?
      </h2>
      <p>
        Likely not. Huang did not define regional cloud providers, and TechTarget
        noted he did not say whether the model would cover major US hyperscalers.
        Bloomberg reported that the plan is mainly for shipments outside the
        United States, though Nvidia is also exploring it for some US
        deployments.
      </p>
      <p>
        That points to two tracks. Buyers that still purchase systems outright,
        likely the largest US clouds, can keep financing them on their own
        balance sheets or in ring fenced SPVs.{" "}
        <Link href={`/blog/${META_HYPERION_POST.slug}`}>
          Our Hyperion post
        </Link>{" "}
        covers one such vehicle, a data center campus paid for through a joint
        venture.
      </p>
      <p>
        Regional providers on Nvidia&apos;s model skip the upfront GPU purchase,
        which Sopko said could reduce their upfront investment. In exchange,
        they give up the GPUs as collateral, the first slice of revenue and part
        of the upside above $8. They still need buildings, power and cooling,
        and they would have to finance those with no GPUs to pledge. Nvidia
        already helps some neoclouds there. Its quarterly report shows a maximum
        gross exposure of $3.5 billion on land, power and shell guarantees for
        neoclouds.
      </p>
      <p>
        <Link href={`/blog/${NEOCLOUD_POST.slug}`}>
          Our post on neocloud financing
        </Link>{" "}
        covers why investors worried in October about firms that rent out AI
        chips.
      </p>
      <h2 id={H["What happens if GPU rental prices fall?"]}>
        What happens if GPU rental prices fall?
      </h2>
      <p>
        The operator&apos;s band shrinks first. Nvidia&apos;s slice sits at the
        bottom. If the hourly rate slides from about $8 toward about $5, the
        cloud provider&apos;s share of up to about $3 an hour falls, while
        Nvidia&apos;s roughly $5 holds. The reports we read do not say what
        happens below $5.
      </p>
      <p>
        Idle time is another open question. Bloomberg reported that in certain
        cases, Nvidia may reserve the right to rent back servers when they sit
        idle. No price, length or other terms were reported.
      </p>
      <p>
        Our reading: anyone financing the operator would likely want to know how
        often the servers sit idle, and who earns from them when they do.
      </p>
      <h2
        id={H["How does this differ from Nvidia's July revenue sharing model?"]}
      >
        How does this differ from Nvidia&apos;s July revenue sharing model?
      </h2>
      <p>
        In July the cloud still bought the hardware. Now, as reported, Nvidia
        keeps it. On July 1, 2026, Colette Kress and Raj Mirpuri described the
        July model on Nvidia&apos;s blog as built on revenue sharing and credit
        support. It lets AI clouds{" "}
        <em>&quot;procure NVIDIA infrastructure&quot;</em>, and Nvidia earns
        standard product revenue plus{" "}
        <em>
          &quot;a share of the cloud revenue on the supported capacity.&quot;
        </em>
      </p>
      <p>
        The proposal Bloomberg reported has no sale to the operator. Nvidia&apos;s
        return would likely come from the hourly split.
      </p>
      <h2 id={H["What can a software CEO take from this?"]}>
        What can a software CEO take from this?
      </h2>
      <p>
        You will not rent out GPUs, but two questions decide how any business
        gets financed. Which assets do you own, and who gets paid before you?
        Nvidia&apos;s proposal moves both at once. The operator keeps the
        customers and the work, while the title and the first dollars sit with
        the supplier.
      </p>
      <p>
        If you run a GovTech or vertical software company with signed customer
        contracts, those contracts are assets that someone will read closely.
        Know what you own, what you have pledged, and who stands ahead of you on
        each payment.
      </p>
      <p>
        Our view: under these terms, title to the GPUs carries both the
        collateral and the first dollars of each rented hour. An operator&apos;s
        financing will likely rest on its contracts, buildings and power
        instead.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_FAQ} />
      <p>
        <em>
          This post is general education, not financial, legal, or tax advice.
        </em>
      </p>
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link
            href={`/blog/${HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_POST.slug}`}
          >
            Why Does CoreWeave Pay So Differently on Its GPU Loans?
          </Link>
        </li>
        <li>
          <Link
            href={`/blog/${COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_POST.slug}`}
          >
            Why Does CoreWeave&apos;s New GPU Loan Carry a Lower Rate Than Its
            Bonds?
          </Link>
        </li>
        <li>
          <Link href={`/blog/${NEOCLOUD_POST.slug}`}>
            Our post on neocloud financing
          </Link>
        </li>
      </ul>
      <FounderCtaBlock
        position="bottom"
        postSlug={NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_POST.slug}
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