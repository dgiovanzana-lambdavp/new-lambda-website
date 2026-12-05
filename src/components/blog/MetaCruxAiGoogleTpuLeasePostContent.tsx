import type { ReactNode } from "react";
import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  BIG_TECH_EQUITY_POST,
  DATA_CENTER_LEASE_POST,
  META_CRUX_AI_GOOGLE_TPU_LEASE_FAQ,
  META_CRUX_AI_GOOGLE_TPU_LEASE_HEADINGS,
  META_CRUX_AI_GOOGLE_TPU_LEASE_POST,
  META_HYPERION_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  META_CRUX_AI_GOOGLE_TPU_LEASE_HEADINGS.map((h) => [h.text, h.id]),
) as Record<string, string>;

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function MetaCruxAiGoogleTpuLeasePostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        According to Bloomberg, Meta is nearing a deal to lease about 375
        megawatts of Google&apos;s AI chips from Crux AI, a venture backed by
        Blackstone and Alphabet. The deal is not signed. You are unlikely to lease
        chips at that scale. The choice behind the report is one you do face:
        lease an expensive asset, buy it, or sell ownership to pay for it.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        On Wednesday, Bloomberg reported that Meta is close to renting a large
        block of Google&apos;s AI chips. The reporting rests on people familiar
        with the matter. Meta, Google and Blackstone declined to comment. Crux AI
        did not respond.
      </p>
      <p>
        We do not run a chip business. For a software CEO, the useful part is not
        the megawatts. It is the same three-way choice you make when you need
        something costly: pay to use it, pay to own it, or bring in owners to
        fund it.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            Bloomberg reports Meta is nearing a lease of about 375 megawatts of
            Google TPUs from Crux AI. People familiar with the matter said the
            value is expected to total tens of billions of dollars.
          </li>
          <li>
            Meta is also reported to be close to a separate Google Cloud deal of
            similar size.
          </li>
          <li>Terms are still being negotiated and could change.</li>
          <li>
            A lease is a way to use an asset without buying it. It is one of three
            common choices, with buying and equity.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["What exactly did Bloomberg report?"]}>
        What exactly did Bloomberg report?
      </h2>
      <p>
        Bloomberg reported that Meta is nearing a deal to lease chips from Crux
        AI.{" "}
        <ExtLink href="https://thenextweb.com/news/meta-google-tpu-crux-ai-blackstone-lease-bloomberg">
          The Next Web summarized it
        </ExtLink>{" "}
        this way:{" "}
        <em>
          &quot;Meta is nearing a deal worth tens of billions of dollars to lease
          about 375MW of Google TPUs from Crux AI, a venture backed by Blackstone
          and Alphabet, Bloomberg reports.&quot;
        </em>
      </p>
      <p>Here is what the reporting says, and what it does not.</p>
      <TableWrap caption="What was reported">
        <table>
          <caption>What was reported</caption>
          <thead>
            <tr>
              <th>Item</th>
              <th>What was reported</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Item">Who</td>
              <td data-label="What was reported">
                Meta, as the customer. Crux AI, as the provider.
              </td>
            </tr>
            <tr>
              <td data-label="Item">What</td>
              <td data-label="What was reported">
                About 375 megawatts of Google&apos;s tensor processing units, or
                TPUs
              </td>
            </tr>
            <tr>
              <td data-label="Item">Value</td>
              <td data-label="What was reported">
                Tens of billions of dollars, per people familiar with the matter
              </td>
            </tr>
            <tr>
              <td data-label="Item">Status</td>
              <td data-label="What was reported">
                Not signed. Terms are still being negotiated and could change
              </td>
            </tr>
            <tr>
              <td data-label="Item">Comment</td>
              <td data-label="What was reported">
                Meta, Google and Blackstone declined to comment. Crux AI did not
                respond
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        Bloomberg also reported that Meta is discussing a five year lease of
        Google&apos;s TPUs. It stated that next to the Crux AI facts, but it did
        not clearly attach the term to one of the two deals, so we will not
        either.
      </p>
      <p>
        A TPU is a chip Google designed for heavy computing work. A megawatt here
        is a measure of power, and the reports use it to size the computing
        capacity. The reports give no price per megawatt and no payment schedule.
      </p>
      <p>
        Bloomberg also reported that Meta is close to a separate deal with Google
        Cloud that could be worth tens of billions of dollars. The same source says
        terms on both could change. You can read the{" "}
        <ExtLink href="https://www.bloomberglinea.com.br/tech/meta-esta-prestes-a-fechar-acordo-para-alugar-chips-de-ia-da-joint-venture-formada-por-google-e-blackstone/">
          Bloomberg Linea version
        </ExtLink>{" "}
        of the story, published in Portuguese.
      </p>
      <h2 id={H["What is Crux AI, and how is it paid for?"]}>
        What is Crux AI, and how is it paid for?
      </h2>
      <p>
        Crux AI is a computing company backed by Blackstone and Alphabet,
        Google&apos;s parent. According to Bloomberg, it launched this year with
        $5 billion of equity from Blackstone. The reporting describes it as part of
        Google&apos;s effort to put its chips in front of more customers and
        challenge Nvidia.
      </p>
      <p>
        Bloomberg says the venture aims to rent out 500 megawatts of Google TPUs
        next year. A 375 megawatt deal with Meta would be about 75% of that. In
        the words of the AI Weekly summary:{" "}
        <em>
          &quot;That single slice would be roughly 75% of the 500 megawatts Crux AI
          is aiming to rent out next year.&quot;
        </em>
      </p>
      <p>
        Bloomberg also reports that Crux AI said demand is higher than expected,
        and that in recent weeks it asked banks to raise its $22 billion loan to $29
        billion, to buy more AI chips.
      </p>
      <p>
        Put plainly, there are two sides. The provider raises money, in this case
        equity and a loan, to buy chips. The customer signs a lease and pays for the
        use of them. Our reading is that this is why the lease matters: the customer
        gets the computing power without buying the chips itself. The reports do not
        say how Meta would account for the lease, so we will not guess.
      </p>
      <h2
        id={H["What is a chip lease, and how does it differ from buying?"]}
      >
        What is a chip lease, and how does it differ from buying?
      </h2>
      <p>
        A lease lets a company use an asset for a set period and pay for that use
        over time, instead of paying for the whole asset up front. A purchase gives
        the company ownership, but it must find the cash first.
      </p>
      <p>
        This is general education, not a description of Meta&apos;s terms. Here is
        the plain comparison.
      </p>
      <TableWrap caption="Lease, buy and sell equity compared">
        <table>
          <caption>Lease, buy and sell equity compared</caption>
          <thead>
            <tr>
              <th />
              <th>Lease</th>
              <th>Buy</th>
              <th>Sell equity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Topic">What you get</td>
              <td data-label="Lease">Use of the asset for the term</td>
              <td data-label="Buy">Ownership of the asset</td>
              <td data-label="Sell equity">Cash from new owners</td>
            </tr>
            <tr>
              <td data-label="Topic">Cash up front</td>
              <td data-label="Lease">Usually less than a purchase</td>
              <td data-label="Buy">The full price, from cash or borrowing</td>
              <td data-label="Sell equity">Cash comes in</td>
            </tr>
            <tr>
              <td data-label="Topic">What you promise</td>
              <td data-label="Lease">Payments for the whole term</td>
              <td data-label="Buy">Repayment, if you borrowed</td>
              <td data-label="Sell equity">A share of the company</td>
            </tr>
            <tr>
              <td data-label="Topic">What you keep</td>
              <td data-label="Lease">Flexibility at the end of the term</td>
              <td data-label="Buy">The asset, and the risk it is worth less later</td>
              <td data-label="Sell equity">
                Control, shared with the new owners
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        Each choice moves a different risk. With a lease, you commit to the
        payments for the term. If a five year lease is signed, it is a promise to
        pay for five years, whether your needs change or not. With a purchase, you
        own the asset and carry the risk of what it is worth later. With equity, you
        do not repay, but you share the company.
      </p>
      <p>
        None of these is the right answer for every company. The right one depends
        on what the money is for and when cash comes back.
      </p>
      <h2
        id={H["Why do companies lease instead of building or buying?"]}
      >
        Why do companies lease instead of building or buying?
      </h2>
      <p>
        Companies usually lease to get capacity sooner, to avoid one very large
        payment, or to stay flexible. That is our reading, not Bloomberg&apos;s.
        The reports do not say why Meta is leasing.
      </p>
      <p>
        A company may lease because it needs capacity now, and building or buying
        takes time. It may lease to avoid putting a very large sum into one asset at
        once. It may lease because it is unsure how long it will need the capacity.
      </p>
      <p>
        Bloomberg does give one piece of context. It reports that Meta has looked at
        building a cloud business that sells computing power to outside customers,
        and that Meta&apos;s leaders have weighed whether it could end up with more
        computing capacity than it needs. That is background from the reporting. It
        does not tell us why this lease is happening.
      </p>
      <p>
        A lease turns one big purchase decision into a stream of payments. That
        shifts the question from &quot;Can we fund the asset?&quot; to &quot;Can we
        cover the payments, on time, for the full term?&quot;
      </p>
      <h2 id={H["What can a GovTech software CEO take from this?"]}>
        What can a GovTech software CEO take from this?
      </h2>
      <p>
        You will probably never lease chips by the megawatt. But the same three
        choices show up for you in smaller forms: cloud commitments, hardware for
        deployments, and the people and product you need before revenue arrives.
      </p>
      <p>
        Start with what the money is for. If the need is a one time asset with a
        clear use, ask whether leasing it or buying it fits your cash dates. If the
        need is growth, such as more people, product or reach before cash returns on
        a firm schedule, that is a different need from an asset purchase.
      </p>
      <p>
        Match the payments to the cash you expect. A multi year commitment is easiest
        to carry when the cash that pays for it arrives on dates you can count on.
        Government customers can pay slowly, so check the dates before you sign for a
        long term. Our{" "}
        <Link href={`/blog/${DATA_CENTER_LEASE_POST.slug}`}>
          data center lease commitments post
        </Link>{" "}
        walks through reading signed commitments against future cash.
      </p>
      <p>
        The headline number is large. The part that applies to you is simpler. Know
        what you are paying for, how long you are committed, and where the cash to
        pay will come from.
      </p>
      <h2 id={H["Where do you go from here?"]}>Where do you go from here?</h2>
      <p>
        Start by writing down what you want to fund, how long you will be committed,
        and when cash returns. Then read that against the three choices above with
        your finance lead or outside accountant. You do not need a giant lease
        program to use the lesson.
      </p>
      <p>
        If you want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={META_CRUX_AI_GOOGLE_TPU_LEASE_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${META_HYPERION_POST.slug}`}>
            Meta&apos;s Hyperion data center SPV financing
          </Link>
        </li>
        <li>
          <Link href={`/blog/${BIG_TECH_EQUITY_POST.slug}`}>
            Big tech equity raises and AI data center capex
          </Link>
        </li>
        <li>
          <Link href={`/blog/${DATA_CENTER_LEASE_POST.slug}`}>
            Data center lease commitments off balance sheet
          </Link>
        </li>
      </ul>
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax
          advice. It is based on news reports that cite unnamed sources. The deal
          has not been confirmed by the companies.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={META_CRUX_AI_GOOGLE_TPU_LEASE_POST.slug}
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