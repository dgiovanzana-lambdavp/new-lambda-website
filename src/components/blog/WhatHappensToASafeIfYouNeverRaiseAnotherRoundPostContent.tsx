import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  COMMON_STOCK_FINANCING_POST,
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST,
  WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_FAQ,
  WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_HEADINGS,
  WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_POST,
  WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_HEADINGS.map((h) => [
    h.text,
    h.id,
  ]),
) as Record<string, string>;

export default function WhatHappensToASafeIfYouNeverRaiseAnotherRoundPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        A SAFE turns into shares only if an event written in its papers happens. If no
        later round comes, a SAFE may never turn into shares. A convertible note is
        different: it is a current legal obligation, so the amount is still owed. What
        yours says is in your own papers. Read them with your lawyer and your board.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        The round is not coming. The founder holds SAFEs or notes from an earlier deal and
        asks what happens to them. The first need is a calm set of facts. Know what each
        paper waits for.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            A SAFE is a promise of shares later, if certain events happen. It is not stock
            today.
          </li>
          <li>
            A convertible note is a note from an investor that can turn into shares later.
            It is a current legal obligation.
          </li>
          <li>
            Both were built to convert when something happens, usually the next round.
          </li>
          <li>
            If the trigger never comes, a SAFE may never turn into shares. A note is still
            owed.
          </li>
          <li>
            What yours says is in your papers. Read them with your lawyer and your board.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        A SAFE is a promise of shares later. It turns into shares only if an event in its
        papers happens, so if no later round comes, it may never convert. A convertible
        note is still owed. Read your papers with your lawyer and your board.
      </p>
      <h3>A few words you will hear</h3>
      <ul>
        <li>
          SAFE: a promise to give an investor shares later, if certain events happen. It
          is not stock today. The name stands for simple agreement for future equity.
        </li>
        <li>
          Convertible note: a note from an investor that can turn into shares later.
        </li>
        <li>
          Trigger, triggering event: an event written in the papers that makes a SAFE turn
          into shares, such as a later financing or a sale of the company.
        </li>
        <li>
          Priced round: a funding round where the investors and the company agree on a
          price per share (our term).
        </li>
        <li>Convert: to turn into shares.</li>
        <li>
          Preferred stock: a kind of stock with extra rights over common stock, usually
          held by venture investors.
        </li>
        <li>Equity stake: a share of ownership in a company.</li>
        <li>
          Legal obligation: something the company must do, such as repay an amount.
        </li>
        <li>
          Due date: the date written in a note&apos;s papers when the amount comes due (our
          term).
        </li>
        <li>
          Growth capital: money from an investor to fund growth in a company that is
          profitable or working toward profit, without planning on more venture rounds
          (our term).
        </li>
      </ul>
      <h2
        id={
          H["What is a SAFE, and how is it different from stock?"]
        }
      >
        What is a SAFE, and how is it different from stock?
      </h2>
      <p>
        A SAFE, short for simple agreement for future equity, is a promise to give an
        investor shares later, if certain events happen. It is not stock today. The
        investor does not own a share of the company until the SAFE turns into shares.
      </p>
      <p>
        The plain definitions come from an SEC staff glossary, not a Commission rule, and
        from an SEC investor bulletin on SAFEs. The bulletin is from 2017 and was written
        for people buying SAFEs in crowdfunding offerings, so its &quot;you&quot; is the
        investor. A SAFE in a venture financing may be written differently (our reading).
      </p>
      <p>
        <em>
          &quot;The owner of the SAFE does not have an ownership interest in the company
          unless the triggering event occurs and converts the instrument into
          equity.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official line. The holder does not own a share
        until the event happens.
      </p>
      <p>
        <em>
          &quot;SAFEs do not represent a current equity stake in the company in which you
          are investing.&quot;
        </em>{" "}
        (SEC investor bulletin on SAFEs) Here &quot;you&quot; is the investor who bought
        the SAFE. An equity stake is a share of ownership in a company.
      </p>
      <p>
        <em>
          &quot;Not all SAFEs are the same and the very important terms governing when you
          may get the future equity may vary across the SAFEs being offered in different
          crowdfunding offerings.&quot;
        </em>{" "}
        (SEC investor bulletin on SAFEs) That is the official line. Here &quot;you&quot;
        is the investor again. SAFEs in a venture financing may be written differently
        from those in crowdfunding (our reading). Yours says what it says. Read it.
      </p>
      <h2 id={H["How does a SAFE turn into shares?"]}>
        How does a SAFE turn into shares?
      </h2>
      <p>
        A SAFE turns into shares when a triggering event happens. The event is written in
        its papers. A common one is a later round of financing.
      </p>
      <p>
        <em>
          &quot;SAFEs may only convert to equity if certain triggering events
          occur.&quot;
        </em>{" "}
        (SEC investor bulletin on SAFEs) To convert is to turn into shares. A trigger is an
        event in the papers that makes it turn into shares.
      </p>
      <p>
        The bulletin also names a later round of financing, a sale of the company, or a
        public offering as examples of triggers (our reading).
      </p>
      <p>
        A priced round is a funding round where the investors and the company agree on a
        price per share (our term). A SAFE usually waits for one (our reading).
      </p>
      <h2
        id={
          H[
            "What happens to a SAFE if you never raise another round?"
          ]
        }
      >
        What happens to a SAFE if you never raise another round?
      </h2>
      <p>
        It depends on the SAFE&apos;s papers. If the event written there never happens,
        the SAFE may never turn into shares. A SAFE does not turn into stock on its own
        (our reading).
      </p>
      <p>
        <em>&quot;Depending on its terms, a SAFE may not be triggered.&quot;</em> (SEC
        investor bulletin on SAFEs) That is the official line. The terms in the papers
        decide.
      </p>
      <p>
        <em>
          &quot;For example, if a company in which you invested makes enough money that it
          never again needs to raise capital, and it is not acquired by another company,
          then the conversion of the SAFE may never be triggered.&quot;
        </em>{" "}
        (SEC investor bulletin on SAFEs) That is the official case. Here &quot;you&quot; is
        the investor who bought the SAFE. The bulletin gives this exact case.
      </p>
      <p>
        This is why a founder who stops raising needs to read every SAFE (our reading).
      </p>
      <h2
        id={
          H[
            "What happens to a convertible note if there is no next round?"
          ]
        }
      >
        What happens to a convertible note if there is no next round?
      </h2>
      <p>
        A convertible note is a note from an investor that can turn into shares later.
        Unlike a SAFE, it is a current legal obligation, so the amount is still owed
        whether or not a round comes (our reading). The papers say what happens next.
      </p>
      <p>
        <em>
          &quot;Typically, the note will automatically convert from debt into preferred
          stock of the company upon the closing of the next funding round or other agreed
          upon conditions.&quot;
        </em>{" "}
        (SEC staff glossary) That is the official line. &quot;Other agreed upon
        conditions&quot; means the papers may name other events.
      </p>
      <p>
        <em>
          &quot;Different from SAFEs, convertible notes generally represent a current legal
          obligation by the company to you for the outstanding amount of the note.&quot;
        </em>{" "}
        (SEC investor bulletin on SAFEs) That is the official line. Here &quot;you&quot;
        is the investor who holds the note. A legal obligation is something the company
        must do, such as repay an amount.
      </p>
      <p>
        A note usually has a due date in its papers (our reading). The due date and what
        happens at it are in the papers, not here (our reading).
      </p>
      <TableWrap caption="Question, SAFE, and convertible note">
        <table>
          <caption>Question, SAFE, and convertible note</caption>
          <thead>
            <tr>
              <th>Question</th>
              <th>SAFE</th>
              <th>Convertible note</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Question">What is it?</td>
              <td data-label="SAFE">
                A promise of shares later, if certain events happen
              </td>
              <td data-label="Convertible note">
                A note from an investor that can turn into shares later
              </td>
            </tr>
            <tr>
              <td data-label="Question">Does the investor own shares today?</td>
              <td data-label="SAFE">No</td>
              <td data-label="Convertible note">
                No (our reading; the note is a current legal obligation)
              </td>
            </tr>
            <tr>
              <td data-label="Question">What makes it turn into shares?</td>
              <td data-label="SAFE">A triggering event in its papers</td>
              <td data-label="Convertible note">
                The next funding round or other agreed upon conditions
              </td>
            </tr>
            <tr>
              <td data-label="Question">
                Is the amount still owed if no round comes?
              </td>
              <td data-label="SAFE">Depends on its papers</td>
              <td data-label="Convertible note">
                Yes, it is a current legal obligation (our reading)
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        These are usual patterns (our reading). Your own papers decide what each one says.
      </p>
      <h2
        id={
          H[
            "Does raising money another way change what happens to a SAFE?"
          ]
        }
      >
        Does raising money another way change what happens to a SAFE?
      </h2>
      <p>
        It can, depending on the papers. A SAFE waits for the events its papers name.
        Raising money some other way may or may not be one of those events.
      </p>
      <p>
        In the bulletin&apos;s example, a SAFE that was tied to a preferred stock round
        did not convert when the company raised money another way (our reading).
      </p>
      <p>
        Read each SAFE and note for the events that matter before you take any new money,
        with your lawyer and your board.
      </p>
      <TableWrap caption="Question, SAFE, and convertible note">
        <table>
          <caption>Question, SAFE, and convertible note</caption>
          <thead>
            <tr>
              <th>Question</th>
              <th>SAFE</th>
              <th>Convertible note</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Question">Does it turn into shares on its own?</td>
              <td data-label="SAFE">No</td>
              <td data-label="Convertible note">No</td>
            </tr>
            <tr>
              <td data-label="Question">Can it stay unconverted?</td>
              <td data-label="SAFE">It may, depending on its terms</td>
              <td data-label="Convertible note">Only as the papers say</td>
            </tr>
            <tr>
              <td data-label="Question">Is there a due date?</td>
              <td data-label="SAFE">Read the papers</td>
              <td data-label="Convertible note">Usually yes, in the papers</td>
            </tr>
            <tr>
              <td data-label="Question">Where is the answer?</td>
              <td data-label="SAFE">In its papers</td>
              <td data-label="Convertible note">In its papers</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        This is our reading, not a rule. Read your papers with your lawyer and your board.
      </p>
      <h2
        id={
          H[
            "What should you do first if you hold SAFEs or notes and the round is not coming?"
          ]
        }
      >
        What should you do first if you hold SAFEs or notes and the round is not coming?
      </h2>
      <p>
        Find every SAFE and note and write down what each one waits for, and when each is
        due if it has a due date. Read them with your lawyer and your board. Tell the
        holders your plan early.
      </p>
      <p>
        List every SAFE and note and its holder. Read what each waits for. Read what
        happens if that never occurs. Then ask your lawyer to check your read.
      </p>
      <p>
        The holders are often your existing investors, and they are waiting to be converted
        or repaid (our reading).
      </p>
      <p>Our view: a stalled round is a reason to read the papers, not a reason to guess.</p>
      <h2
        id={
          H["What is the next step if you want capital to keep growing?"]
        }
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        Once you stop raising venture rounds, you can choose how to fund growth, with your
        own cash, outside capital, or both. One of these options is growth capital. Lambda
        Capital offers this type of financing, helping companies go from a venture style
        business to a profitable, cash flow style business.
      </p>
      <p>
        Growth capital is money from an investor to fund growth in a company that is
        profitable or working toward profit, without planning on more venture rounds (our
        term).
      </p>
      <p>
        Read your SAFEs and notes with your lawyer and your board (our reading). Tell your
        existing investors your plan (our reading). Then decide how much growth you want
        to fund, and how.
      </p>
      <p>
        Read your papers, then choose your path. If you want to talk through the capital
        you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_POST.slug}`}>
            Preferred stock if you stop raising
          </Link>
        </li>
        <li>
          <Link href={`/blog/${COMMON_STOCK_FINANCING_POST.slug}`}>
            Common stock financing for GovTech software
          </Link>
        </li>
        <li>
          <Link href={`/blog/${OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST.slug}`}>
            Options if you can't raise your next round
          </Link>
        </li>
      </ul>
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax
          advice.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={
          WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_POST.slug
        }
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