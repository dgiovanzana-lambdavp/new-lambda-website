import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  COMMON_STOCK_FINANCING_POST,
  WHAT_ARE_RESTRICTED_SECURITIES_POST,
  WHAT_IS_AN_ACCREDITED_INVESTOR_FAQ,
  WHAT_IS_AN_ACCREDITED_INVESTOR_HEADINGS,
  WHAT_IS_AN_ACCREDITED_INVESTOR_POST,
  WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_IS_AN_ACCREDITED_INVESTOR_HEADINGS.map((h) => [h.text, h.id]),
) as Record<string, string>;

export default function WhatIsAnAccreditedInvestorPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        An accredited investor meets tests in an SEC rule. The tests include
        income, net worth, and certain licenses. A director or executive officer
        of the company selling can also meet a test. The label matters for a
        simple reason. Some ways to raise money without registering with the SEC
        let a company sell only, or mostly, to accredited investors. Learn the
        word. Then plan any raise with your securities counsel.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        A founder is raising a small round from people they know. A board member
        wants to invest. Or an executive from a former customer. Or a friend.
        Counsel asks whether those people are accredited. The founder wants the
        word explained.
      </p>
      <p>
        The reason that question matters is simple. The label is about the person
        who puts in money. It can decide who is allowed to buy what the company
        sells. It often shows up early. That is the first time anyone outside
        the founding team wants to put in money.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            The word names a person or a firm that meets tests in an SEC rule.
            The rule is Rule 501(a) of Regulation D.
          </li>
          <li>
            A company that sells securities must register with the SEC or use an
            exemption. Some exemptions let the company sell to accredited
            investors.
          </li>
          <li>
            The rule assumes these buyers can look after themselves or bear a
            loss. They can still lose everything they put in.
          </li>
          <li>
            People can meet a test by income. They can also meet a test by net
            worth, with the home left out. Certain licenses can meet a test too.
            A director, top officer, or general partner of the company selling
            can meet a test by role. Some firms meet a test too.
          </li>
          <li>
            The label can decide who is in your pool of people who may buy. Plan
            any raise with your securities counsel.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        An accredited investor meets one of the tests in Rule 501(a) of
        Regulation D. The tests include income, net worth, and certain licenses.
        Being a company insider can also be a test. Some private ways to raise
        money limit who can buy. Those ways can be limited to people who meet the
        tests.
      </p>
      <h3>A few words you will hear</h3>
      <ul>
        <li>
          Accredited investor: a person or firm that meets a test in Rule 501(a)
          at the time of the sale.
        </li>
        <li>Security: an investment such as a share of stock (our term).</li>
        <li>
          Issuer: the company that sells its own stock or other investments (our
          term).
        </li>
        <li>
          Registered offering: a sale registered with the SEC. It comes with
          required papers.
        </li>
        <li>
          Exemption: a rule that lets a company sell securities without
          registering them (our term).
        </li>
        <li>
          Regulation D: a set of SEC rules. It includes Rule 501 and Rule 506.
        </li>
        <li>
          Net worth: what you own minus what you owe. For this test, your primary
          residence is left out.
        </li>
        <li>
          General solicitation: ads for a sale to the public (our term). It also
          means reaching out in a broad way to people you do not already know.
        </li>
        <li>
          Angel investor: a person who puts their own money into a young or small
          company (our term).
        </li>
        <li>
          Form D: a notice filed with the SEC after a Regulation D sale. It
          becomes public on EDGAR. EDGAR is the SEC&apos;s electronic filing
          system.
        </li>
      </ul>
      <h2 id={H["What is an accredited investor?"]}>
        What is an accredited investor?
      </h2>
      <p>
        An accredited investor meets one of the tests in an SEC rule called Rule
        501(a) of Regulation D. Some ways to sell securities without registering
        with the SEC are limited to accredited investors. The tests are checked
        at the time of the sale.
      </p>
      <p>
        Start with the legal frame. The duty is clear. The path is one of two. A
        company that sells stock or other investments must register them or find
        an exemption. A security is an investment such as a share of stock. A
        registered offering is a sale registered with the SEC. It comes with
        required papers. An exemption is a rule that lets a company sell
        securities without that registration.
      </p>
      <p>
        Here is the starting line.{" "}
        <em>
          &quot;Under the federal securities laws, a company that offers or sells
          its securities must register the securities with the SEC or find an
          exemption from the registration requirements.&quot;
        </em>{" "}
        (Investor.gov) That is the frame. The point is plain. A company must
        register the sale or find an exemption.{" "}
        <em>
          &quot;The federal securities laws provide companies with a number of
          exemptions.&quot;
        </em>{" "}
        (Investor.gov) That line is short and clear. There is more than one of
        those rules.
      </p>
      <p>
        This label shows up in some of those rules.{" "}
        <em>
          &quot;For some of the exemptions, such as Rule 506 of Regulation D, a
          company may sell its securities to what are known as accredited
          investors.&quot;
        </em>{" "}
        (Investor.gov) That ties the word to the rule.{" "}
        <em>
          &quot;The term accredited investor is defined in Rule 501 of Regulation
          D.&quot;
        </em>{" "}
        (Investor.gov) That names the rule. The rule is Rule 501 of Regulation D.
      </p>
      <p>
        The same idea appears in an SEC investor bulletin.{" "}
        <em>
          &quot;Under the federal securities laws, only persons who are
          accredited investors may participate in certain securities
          offerings.&quot;
        </em>{" "}
        (SEC bulletin) That is a staff line. Some sales are limited to people who
        meet the tests.
      </p>
      <p>
        Now the rule itself. This is the text in 17 CFR 230.501(a).{" "}
        <em>
          &quot;Accredited investor shall mean any person who comes within any of
          the following categories, or who the issuer reasonably believes comes
          within any of the following categories, at the time of the sale of the
          securities to that person:&quot;
        </em>{" "}
        (17 CFR 230.501(a)) That line is long. Those are the rule&apos;s words.
        The point is plain. The test is about the moment of the sale. Issuer
        means the company that sells its own stock or other investments.
      </p>
      <p>
        The meaning lives in that SEC rule. The plain words below come from SEC
        staff pages and an SEC investor bulletin. Those staff pages are not
        Commission rules. Keep that split in mind.
      </p>
      <h2 id={H["Why does the accredited investor label exist?"]}>
        Why does the accredited investor label exist?
      </h2>
      <p>
        The rule assumes these buyers know enough, or have enough money, to look
        after themselves. So some of the disclosure protections that come with a
        registered offering are not required. That does not make the investment
        safe.
      </p>
      <p>
        Here is the reason in the bulletin.{" "}
        <em>
          &quot;One reason these offerings are limited to accredited investors is
          to ensure that all participating investors are financially
          sophisticated and able to fend for themselves or sustain the risk of
          loss, thus rendering unnecessary the protections that come from a
          registered offering.&quot;
        </em>{" "}
        (SEC bulletin) That line is long. The point is plain. Sophisticated here
        means having enough skill to judge the risks. That skill is about money
        and business. That is a restatement of the bulletin. The point is plain.
        Sustain the risk of loss means being able to bear a full loss. The risk
        is real.
      </p>
      <p>
        The risk is still real.{" "}
        <em>
          &quot;These offerings involve unique risks and you should be aware that
          you could lose your entire investment.&quot;
        </em>{" "}
        (SEC bulletin) Keep that line in mind. A buyer could lose the whole
        amount. The risk is real. The label is about the buyer. It is not a stamp
        of approval on the company, the deal, or the price (our reading).
      </p>
      <h2 id={H["How does a person qualify as an accredited investor?"]}>
        How does a person qualify as an accredited investor?
      </h2>
      <p>
        A person can meet a test through income, through net worth, or through
        certain licenses. A director, executive officer, or general partner of
        the company selling also meets a test. Meeting any one test is enough.
        One test is all it takes.
      </p>
      <p>
        Income is one test.{" "}
        <em>
          &quot;Income over $200,000 (individually) or $300,000 (with spouse or
          partner) in each of the prior two years, and reasonably expects the
          same for the current year&quot;
        </em>{" "}
        (SEC page) That is the income test. It looks at the last two years. It
        also looks at this year.
      </p>
      <p>
        Net worth is one more test.{" "}
        <em>
          &quot;Net worth over $1 million, excluding primary residence
          (individually or with spouse or partner)&quot;
        </em>{" "}
        (SEC page) That is the net worth test. The home is left out of that count.
      </p>
      <p>
        Here is how net worth is counted.{" "}
        <em>
          &quot;Calculating net worth involves adding up all your assets and
          subtracting all your liabilities.&quot;
        </em>{" "}
        (SEC bulletin) That is the method.{" "}
        <em>&quot;The resulting sum is your net worth.&quot;</em> (SEC bulletin)
        That sum is the net worth figure. Assets are what you own. Liabilities are
        what you owe.{" "}
        <em>
          &quot;The value of your primary residence is not included in your net
          worth calculation.&quot;
        </em>{" "}
        (SEC bulletin) The home is left out. There are special rules for a
        mortgage or other debt on the home. The bulletin explains those rules (our
        summary). The home is left out.
      </p>
      <p>
        Licenses can also meet a test. People who hold certain licenses can meet
        it. The licenses must be in good standing. The licenses are Series 7, 65,
        or 82.{" "}
        <em>
          &quot;In order to obtain and qualify for these licenses, an individual
          must pass the related exam.&quot;
        </em>{" "}
        (SEC bulletin) The person must pass the related exam.
      </p>
      <p>
        These dollar figures are as stated on the SEC page last reviewed April 24,
        2026. Check the current rule before you rely on them. The SEC can change
        the meaning (our reading). Look at the current page.
      </p>
      <TableWrap caption="Test, what it looks at, and source">
        <table>
          <caption>Test, what it looks at, and source</caption>
          <thead>
            <tr>
              <th>Test</th>
              <th>What it looks at</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Test">Income</td>
              <td data-label="What it looks at">
                Over $200,000 alone, or $300,000 with a spouse or partner, in each
                of the prior two years, and reasonably expected again this year
              </td>
              <td data-label="Source">SEC page</td>
            </tr>
            <tr>
              <td data-label="Test">Net worth</td>
              <td data-label="What it looks at">
                Over $1 million, alone or with a spouse or partner, not counting
                the primary residence
              </td>
              <td data-label="Source">SEC page and bulletin</td>
            </tr>
            <tr>
              <td data-label="Test">Licenses</td>
              <td data-label="What it looks at">
                Certain securities licenses held in good standing (Series 7, 65,
                or 82)
              </td>
              <td data-label="Source">SEC page and bulletin</td>
            </tr>
            <tr>
              <td data-label="Test">Insider role</td>
              <td data-label="What it looks at">
                A director, executive officer, or general partner of the company
                selling
              </td>
              <td data-label="Source">SEC page and rule</td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        Check the current rule before relying on these figures. The SEC page has
        more groups, including family clients of a qualifying family office and
        knowledgeable employees of a private fund. This is not a full list.
      </p>
      <h2
        id={
          H["Can your own directors and officers be accredited investors?"]
        }
      >
        Can your own directors and officers be accredited investors?
      </h2>
      <p>
        Yes. The rule lists directors, executive officers, and general partners of
        the company selling the securities as accredited investors. This test is
        based on their role, not their income or net worth.
      </p>
      <p>
        Here is the staff summary.{" "}
        <em>
          &quot;Directors, executive officers, or general partners (GP) of the
          company selling the securities (or of a GP of that company)&quot;
        </em>{" "}
        (SEC page) That is the insider line. It includes a general partner of the
        company selling. It can also include a general partner of that general
        partner.
      </p>
      <p>
        Here is the rule text behind that line.{" "}
        <em>
          &quot;Any director, executive officer, or general partner of the issuer
          of the securities being offered or sold, or any director, executive
          officer, or general partner of a general partner of that issuer;&quot;
        </em>{" "}
        (17 CFR 230.501(a)) That line is long. The point is the same. An
        executive officer is a top officer of the company. The chief executive
        officer is one case (our term). The rule has its own meaning. Check that
        meaning with counsel. A general partner is the partner who runs a
        partnership.
      </p>
      <p>
        This can matter for a founder. The first money from outside often comes
        from people already close to the company (our reading). Who exactly counts
        as an executive officer is a question for counsel. Ask counsel that
        question.
      </p>
      <h2
        id={
          H[
            "Can a company, trust, or fund be an accredited investor?"
          ]
        }
      >
        Can a company, trust, or fund be an accredited investor?
      </h2>
      <p>
        Yes. Some entities meet a test, depending on how they are set up and what
        they own. One simple test is that every equity owner of the entity is an
        accredited investor.
      </p>
      <p>
        <em>
          &quot;Depending upon the structure of the entity or its assets, entities
          may qualify as an accredited investor.&quot;
        </em>{" "}
        (SEC page) That is the entity line.{" "}
        <em>
          &quot;Entities where all equity owners are accredited investors&quot;
        </em>{" "}
        (SEC page) That is one clear test. Equity owners are the people who own the
        firm.
      </p>
      <p>
        Some firms meet a test by what they own. They may meet it by owning
        investments of more than $5 million. In some cases, assets of more than
        $5 million can also meet a test. Investment advisers and some financial
        firms are on the list too. Those are short restatements of the same SEC
        page. The page has more groups. This is not a full list. It is a short view
        only.
      </p>
      <h2
        id={
          H[
            "Why does the accredited label matter when your company raises money?"
          ]
        }
      >
        Why does the accredited label matter when your company raises money?
      </h2>
      <p>
        The label can decide who is allowed to buy what your company sells. Some
        common exemptions let a company sell to an unlimited number of accredited
        investors, with limits on everyone else. So the question of whether they
        are accredited comes up early.
      </p>
      <p>
        <em>
          &quot;For many companies raising capital in the private markets, the
          accredited investor definition may define who is in their pool of
          potential investors, and for investors whether they are eligible to
          invest.&quot;
        </em>{" "}
        (SEC page) That line is long. The point is plain. The meaning can shape
        the pool of people who may buy.
      </p>
      <p>
        The SEC staff glossary says the same idea this way.{" "}
        <em>
          &quot;Qualifying as an accredited investor determines whether an
          investor can invest in businesses conducting common types of exempt
          offerings.&quot;
        </em>{" "}
        (SEC staff glossary) That staff line is about common types of sales that
        use an exemption.
      </p>
      <p>
        One case is Rule 506(b).{" "}
        <em>
          &quot;Companies conducting an offering under Rule 506(b) can raise an
          unlimited amount of money and can sell securities to an unlimited
          number of accredited investors.&quot;
        </em>{" "}
        (SEC, Rule 506(b)) That is one staff example. There is no cap on the
        amount raised. There is also no cap on the number of buyers who meet the
        tests.{" "}
        <em>
          &quot;In general, public advertising of the offering, and general
          solicitation of investors, is incompatible with the private placement
          exemption.&quot;
        </em>{" "}
        (SEC, Rule 506(b)) That is the line on ads. General solicitation means
        ads for a sale to the public. It also means reaching out in a broad way
        to people you do not already know. Rule 506(b) also has limits when people
        who are not accredited take part. It also has extra disclosure duties in
        that case (our summary).
      </p>
      <p>
        A second case is Rule 506(c).{" "}
        <em>
          &quot;Rule 506(c) permits issuers to broadly solicit and generally
          advertise an offering, provided that:&quot;
        </em>{" "}
        (SEC, Rule 506(c)) The page then states two conditions.{" "}
        <em>
          &quot;all purchasers in the offering are accredited investors&quot;
        </em>{" "}
        (SEC, Rule 506(c)) That is the first condition. Every buyer must meet a
        test.{" "}
        <em>
          &quot;the issuer takes reasonable steps to verify purchasers&apos;
          accredited investor status&quot;
        </em>{" "}
        (SEC, Rule 506(c)) That is the next condition. The company must take
        reasonable steps to verify that status. Other conditions in Regulation D
        must also be met.
      </p>
      <p>
        These are examples. They are not a full list. They are not a
        recommendation. State securities laws can also apply (our reading). The
        list is not full.
      </p>
      <p>
        Angel investors often show up in this talk. An angel investor is a person
        who puts their own money into a young or small company (our term).{" "}
        <em>
          &quot;Most angel investors are accredited investors as defined in Rule
          501(a) of Regulation D, and many are current or former entrepreneurs
          themselves.&quot;
        </em>{" "}
        (SEC staff glossary) That is the staff line on angels. That is the staff
        wording.
      </p>
      <h2 id={H["What is a Form D, and is it public?"]}>
        What is a Form D, and is it public?
      </h2>
      <p>
        A Form D is a short notice a company files with the SEC when it sells
        securities under Regulation D. It is filed within 15 days after the first
        sale. Once filed, it is public.
      </p>
      <p>
        <em>
          &quot;Form D is a notice of an exempt offering of securities that is
          required to be filed with the SEC by Regulation D.&quot;
        </em>{" "}
        (SEC, Form D) That is the Form D line.{" "}
        <em>
          &quot;A company is required to file a notice with the Commission on
          Form D within 15 days after the first sale of securities in the
          offering.&quot;
        </em>{" "}
        (SEC, Rule 506(b)) That is the 15 day line.{" "}
        <em>
          &quot;After filing, the company&apos;s Form D will be publicly
          available on EDGAR.&quot;
        </em>{" "}
        (SEC, Form D) Once filed, the notice is public. EDGAR is the SEC&apos;s
        electronic filing system. The notice is public.
      </p>
      <p>
        This is a reason to talk to counsel before the first sale, not after (our
        reading).
      </p>
      <TableWrap caption="Word and plain meaning">
        <table>
          <caption>Word and plain meaning</caption>
          <thead>
            <tr>
              <th>Word</th>
              <th>Plain meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Word">Accredited investor</td>
              <td data-label="Plain meaning">
                A person or entity that meets a test in Rule 501(a) of Regulation
                D at the time of the sale
              </td>
            </tr>
            <tr>
              <td data-label="Word">Issuer</td>
              <td data-label="Plain meaning">
                The company that sells its own securities (our term)
              </td>
            </tr>
            <tr>
              <td data-label="Word">Exemption</td>
              <td data-label="Plain meaning">
                A rule that lets a company sell securities without registering
                them with the SEC (our term)
              </td>
            </tr>
            <tr>
              <td data-label="Word">Net worth</td>
              <td data-label="Plain meaning">
                What you own minus what you owe. For this test, the primary
                residence is left out
              </td>
            </tr>
            <tr>
              <td data-label="Word">General solicitation</td>
              <td data-label="Plain meaning">
                Advertising an offering to the public, or reaching out broadly to
                people you do not already know (our term)
              </td>
            </tr>
            <tr>
              <td data-label="Word">Form D</td>
              <td data-label="Plain meaning">
                A public notice filed with the SEC after the first sale under
                Regulation D
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        If you are raising from people outside the founding team, learn the word
        accredited. Plan the raise with your securities counsel before anyone
        invests. If the question is the capital itself, that is a financing step,
        not a vocabulary step.
      </p>
      <p>
        Our view: accredited is a word about the investor, not a grade for your
        company or your deal.
      </p>
      <p>
        Learn the word, then plan the raise with your securities counsel. If you
        want to talk through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHAT_IS_AN_ACCREDITED_INVESTOR_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST.slug}`}>
            Investors if venture funds won't
          </Link>
        </li>
        <li>
          <Link href={`/blog/${WHAT_ARE_RESTRICTED_SECURITIES_POST.slug}`}>
            What are restricted securities
          </Link>
        </li>
        <li>
          <Link href={`/blog/${COMMON_STOCK_FINANCING_POST.slug}`}>
            Common stock financing for GovTech software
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
        postSlug={WHAT_IS_AN_ACCREDITED_INVESTOR_POST.slug}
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