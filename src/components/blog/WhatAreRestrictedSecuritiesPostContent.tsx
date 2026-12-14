import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  COMMON_STOCK_FINANCING_POST,
  WHAT_ARE_RESTRICTED_SECURITIES_FAQ,
  WHAT_ARE_RESTRICTED_SECURITIES_HEADINGS,
  WHAT_ARE_RESTRICTED_SECURITIES_POST,
  WHAT_IS_AN_ACCREDITED_INVESTOR_POST,
  WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHAT_ARE_RESTRICTED_SECURITIES_HEADINGS.map((h) => [h.text, h.id]),
) as Record<string, string>;

export default function WhatAreRestrictedSecuritiesPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        Restricted securities are shares you get in a private, unregistered sale,
        often from the company or from an affiliate. They typically carry a
        restrictive legend. You usually cannot resell them freely in the public
        market unless an exemption applies. Private company shares can stay hard to
        sell even after you wait. Learn the words. Then talk with your securities
        counsel.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        A founder is told the new shares are restricted. Or the founder is told the
        same about shares already held. Counsel says there is a legend. Someone
        later asks if the shares can be sold. The founder wants the word explained.
      </p>
      <p>
        The reason that question matters is simple. The label is about resale. It is
        not a grade for the company. When a company issues shares in a private sale,
        the people who buy them may hold restricted securities. The founder may hold
        them too.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            Restricted securities are shares from a private, unregistered sale. They
            often come from the company or from an affiliate.
          </li>
          <li>
            They typically bear a restrictive legend. The legend says you may not
            resell them in the public marketplace unless the sale is exempt.
          </li>
          <li>
            Rule 144 is one common exemption. For most private companies, the named
            wait is at least a year. That is because those companies do not file
            periodic reports with the SEC.
          </li>
          <li>
            Even if the rule&apos;s conditions are met, only a transfer agent can
            remove the legend. The issuer must consent.
          </li>
          <li>
            Private company shares are often hard to sell. Company papers or state
            law can add more limits. Learn the words, then talk with your securities
            counsel.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        Restricted securities are shares you get in a private, unregistered sale,
        often from the company or an affiliate. You usually cannot resell them
        freely in the public market. A restrictive legend marks that limit. Learn
        the word, then talk with your securities counsel.
      </p>
      <h3>A few words you will hear</h3>
      <ul>
        <li>
          Restricted securities: shares from a private, unregistered sale. They come
          from the issuing company or from an affiliate of the issuer.
        </li>
        <li>
          Restrictive legend: a notice on the certificate, or on another instrument
          that represents the shares. It says you may not resell them in the public
          marketplace unless the sale is exempt.
        </li>
        <li>
          Exemption: a rule that lets a sale happen without a registration with the
          SEC.
        </li>
        <li>
          Private placement: an unregistered sale that relies on an exemption (our
          term). It is often under Regulation D.
        </li>
        <li>
          Rule 144: an SEC rule. It can provide an exemption for a public resale if
          its conditions are met.
        </li>
        <li>
          Holding period: the wait under that common rule (our term). It starts when
          you get the shares.
        </li>
        <li>
          Periodic reports: reports a public company files with the SEC, such as
          annual and quarterly reports.
        </li>
        <li>
          Transfer agent: a person or firm that works for the company. The job is to
          record changes of ownership and keep the holder records.
        </li>
        <li>
          Affiliate: a person in a relationship of control with the company.
          Examples include an executive officer, a director, or a large shareholder,
          including entities.
        </li>
        <li>
          Issuer: the company that issued the shares, or the company that sells its
          own securities (our term).
        </li>
      </ul>
      <h2 id={H["What are restricted securities?"]}>
        What are restricted securities?
      </h2>
      <p>
        Restricted securities are shares you get in a private, unregistered sale,
        often from the company or from an affiliate. A company that sells securities
        must register the sale with the SEC or use an exemption. In many private
        placements, the shares you get are restricted.
      </p>
      <p>
        Start with the legal frame. A security is an investment such as a share of
        stock (our term). An exemption is a rule that lets a sale happen without a
        registration with the SEC. The sale can still go forward under that rule.
        The frame is simple. Register, or use an exemption. A private placement is
        an unregistered sale that relies on an exemption (our term).
      </p>
      <p>
        Here is the starting line.{" "}
        <em>
          &quot;Under the federal securities laws, a company may not offer or sell
          securities unless the offering has been registered with the SEC or an
          exemption from registration is available.&quot;
        </em>{" "}
        (SEC bulletin) That is the frame. The point is plain. A company must
        register the sale or find an exemption. The path is one of two. Register the
        sale, or find an exemption. Those are the two paths. That is the legal
        frame.
      </p>
      <p>
        The plain words below come from Investor.gov and SEC staff pages. Those
        staff pages are not Commission rules. Keep that split in mind. Rule 144 is an
        SEC rule. The affiliate meaning used later comes from that rule. The staff
        pages help you read the word. The rule is the source of the test.
      </p>
      <p>
        Most shares from a private placement are restricted.{" "}
        <em>
          &quot;Generally, most securities acquired in a private placement will be
          restricted securities.&quot;
        </em>{" "}
        (SEC bulletin) That is the usual case. It is not a claim about every share.
        The usual case is the one the pages describe. The label is about resale.{" "}
        <em>
          &quot;Restricted securities are securities acquired in an unregistered,
          private sale from the issuing company or from an affiliate of the
          issuer.&quot;
        </em>{" "}
        (Investor.gov) That is the page meaning. An SEC staff glossary says the same
        idea in slightly different words.{" "}
        <em>
          &quot;Restricted securities are securities that were acquired from the
          company or an affiliate of the company in certain types of exempt
          offerings.&quot;
        </em>{" "}
        (SEC staff glossary) That staff line is close to the Investor.gov line.{" "}
        <em>
          &quot;The holder of restricted securities cannot resell them unless the
          resale is exempt from the SEC&apos;s registration requirements.&quot;
        </em>{" "}
        (SEC staff glossary) The holder needs an exemption to resell. A free public
        resale is not the default. The sale is private first.
      </p>
      <p>
        The staff pages describe the usual case. That is the usual case, not every
        case. Not every share a person holds is restricted. Some shares may not have
        this label. Check the papers for the shares you hold. The company&apos;s
        papers are one place to look. The legend on the shares is another. Look with
        counsel. The papers and the legend both matter. Read both. Both matter.
      </p>
      <h2 id={H["What is a restrictive legend?"]}>
        What is a restrictive legend?
      </h2>
      <p>
        A restrictive legend is a notice on the share certificate, or on another
        instrument that represents the shares, saying you may not resell them in the
        public marketplace unless the sale is exempt. Staff pages also say those
        legends appear on offering documents. The legend is the written mark of the
        resale limit.
      </p>
      <p>
        Here is the page mark.{" "}
        <em>
          &quot;They typically bear a “restrictive” legend clearly stating that you
          may not resell them in the public marketplace unless the sale is exempt from
          the SEC’s registration requirements.&quot;
        </em>{" "}
        (Investor.gov) That is the legend line. The point is plain.
      </p>
      <p>
        Staff pages also describe marks on offering papers.{" "}
        <em>
          &quot;You can identify private placements relying on Regulation D by the
          prominent legends that are required to be placed on any offering documents
          and on the certificates or other instruments that represent the
          securities.&quot;
        </em>{" "}
        (SEC bulletin) That line is long. The point is this. The mark can appear on
        more than the certificate.{" "}
        <em>
          &quot;The legends should state that the offering has not been registered
          with the SEC and the securities have restrictions on their transfer.&quot;
        </em>{" "}
        (SEC bulletin) That is what the legend should say.
      </p>
      <p>
        &quot;Other instruments&quot; means the limit can be written on more than a
        paper certificate (our reading of that staff phrase). The mark is not only a
        paper stamp. The limit can be written in more than one place. Read each mark
        with care.
      </p>
      <h2
        id={
          H["What is Rule 144, and how long is the holding period?"]
        }
      >
        What is Rule 144, and how long is the holding period?
      </h2>
      <p>
        Rule 144 is an SEC rule that can provide an exemption for a public resale of
        restricted securities if its conditions are met. Those conditions include a
        holding period, the way the shares are sold, and how many can be sold at one
        time. For most private companies, the named wait is at least a year, because
        those companies do not file periodic reports with the SEC.
      </p>
      <p>
        Here is the page summary of the rule.{" "}
        <em>
          &quot;Rule 144 provides an exemption and permits the public resale of
          restricted or control securities if a number of conditions are met,
          including how long the securities are held, the way in which they are
          sold, and the amount that can be sold at any one time.&quot;
        </em>{" "}
        (Investor.gov, Rule 144) That line is long. The point is plain. The rule has
        more than a wait. This page also says control securities. Our reading is
        this. Shares held by an affiliate are often called control securities. The
        later sections use the word affiliate. The wait is only one condition. The
        rule has more than one test. The wait is just one of them.
      </p>
      <p>
        A holding period is the wait under that common rule (our term). Periodic
        reports are reports a public company files with the SEC. Annual and quarterly
        reports are two examples.
      </p>
      <p>
        Here is the wait language from the bulletin.{" "}
        <em>
          &quot;One rule investors commonly rely on to resell restricted securities
          requires you to hold the restricted securities for at least a year if the
          company does not file periodic reports (such as annual and quarterly
          reports) with the SEC and six months if the company does file periodic
          reports with the SEC.&quot;
        </em>{" "}
        (SEC bulletin) That line is long. The point is plain. The wait is at least a
        year if the company does not file those reports. The wait is six months if it
        does.{" "}
        <em>
          &quot;Most private companies that issue private placements do not file
          these periodic reports.&quot;
        </em>{" "}
        (SEC bulletin) That is the staff line for most private companies. So for most
        private companies, the named wait is at least a year. That wait is not a
        promise of a later sale. The wait is a condition, not a sale. A wait is not
        a sale. Time alone does not complete a sale. A year can pass, and the shares
        can still be stuck.
      </p>
      <TableWrap caption="If the company and official waiting time named in the bulletin">
        <table>
          <caption>
            If the company and official waiting time named in the bulletin
          </caption>
          <thead>
            <tr>
              <th>If the company</th>
              <th>Official waiting time named in the bulletin</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="If the company">
                Files periodic reports with the SEC, such as annual and quarterly
                reports
              </td>
              <td data-label="Official waiting time named in the bulletin">
                Six months
              </td>
            </tr>
            <tr>
              <td data-label="If the company">
                Does not file those periodic reports
              </td>
              <td data-label="Official waiting time named in the bulletin">
                At least a year
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        Most private companies that issue private placements do not file these
        periodic reports. Meeting a waiting time is not a promise that the shares can
        then be sold.
      </p>
      <p>
        Even after the rule&apos;s conditions are met, the legend still matters.{" "}
        <em>
          &quot;Even if you’ve met all the conditions of Rule 144, you still cannot
          sell your restricted securities to the public until you’ve had the legend
          removed from the certificate.&quot;
        </em>{" "}
        (Investor.gov) That is the page warning. The legend must come off first.{" "}
        <em>
          &quot;Only a transfer agent can remove a restrictive legend.&quot;
        </em>{" "}
        (Investor.gov) Only a transfer agent can take the legend off. The issuer must
        consent. That consent often comes through an opinion letter from the
        company&apos;s counsel (our summary of the Investor.gov page). Consent is
        required. The company has to agree. The agent cannot act without that consent.
        The company has a say. A wait alone is not enough. The legend still has to
        come off. The mark must come off first. The legend still blocks a public
        resale until it comes off.
      </p>
      <h2
        id={
          H[
            "What is a transfer agent, and who can take a legend off?"
          ]
        }
      >
        What is a transfer agent, and who can take a legend off?
      </h2>
      <p>
        A transfer agent works for the company to record changes of ownership, keep
        the holder records, cancel and issue certificates, and distribute dividends.
        Staff pages say only a transfer agent can remove a restrictive legend, and
        the issuer must consent. If there is a dispute about a legend, the SEC will
        not normally step in.
      </p>
      <p>
        Here is the page description of the job.{" "}
        <em>
          &quot;Transfer agents work for the security issuer to record changes of
          ownership, maintain the issuer&apos;s security holder records, cancel and
          issue certificates, and distribute dividends.&quot;
        </em>{" "}
        (Investor.gov, Transfer Agents) That is the page role. The work is record
        keeping. The agent keeps the list of holders. The firm can also do this work
        itself in some cases (our reading). That is not always the setup. The setup
        can vary. Sometimes a company acts as its own transfer agent (our reading).
      </p>
      <p>
        If a legend dispute arises, the SEC&apos;s usual stance is clear.{" "}
        <em>
          &quot;If a dispute arises about whether a restrictive legend can be
          removed, the SEC will not normally intervene.&quot;
        </em>{" "}
        (Investor.gov) The SEC will not normally step in. If you need a legend
        reviewed or removed, talk with your securities counsel. That is a question
        for counsel.
      </p>
      <h2
        id={
          H[
            "Who is an affiliate, and why does that word show up with restricted securities?"
          ]
        }
      >
        Who is an affiliate, and why does that word show up with restricted
        securities?
      </h2>
      <p>
        An affiliate is a person in a relationship of control with the company, such
        as an executive officer, a director, or a large shareholder, including
        entities. Restricted securities can come from the company or from an affiliate.
        Rule 144 can also apply when an affiliate sells.
      </p>
      <p>
        An SEC staff glossary gives the plain examples.{" "}
        <em>
          &quot;An affiliate is a person, such as an executive officer, a director,
          or large shareholder, including entities, in a relationship of control
          with the issuer.&quot;
        </em>{" "}
        (SEC staff glossary) That is the staff line. It names an executive officer,
        a director, or a large shareholder. It does not name a numeric test. The
        examples are roles, not a share count. There is no number in that staff line.
        The line names roles, not a size test. No share size is named.
      </p>
      <p>
        The rule itself says this.{" "}
        <em>
          &quot;An affiliate of an issuer is a person that directly, or indirectly
          through one or more intermediaries, controls, or is controlled by, or is
          under common control with, such issuer.&quot;
        </em>{" "}
        (17 CFR 230.144(a)(1)) That line is long. Those are the rule&apos;s words.
        The point is the control relationship. Issuer means the company that issued
        the shares (our term). Who counts as an affiliate in a real case is a
        question for counsel. Ask counsel that question.
      </p>
      <h2
        id={H["Are restricted securities the same as restricted stock?"]}
      >
        Are restricted securities the same as restricted stock?
      </h2>
      <p>
        No. Restricted securities is the securities law term for shares from an
        unregistered private sale that have resale limits. Restricted stock units and
        restricted stock awards, in a separate staff glossary entry, are employee
        compensation, and the two phrases are easy to mix up.
      </p>
      <p>
        Here is the staff compensation line.{" "}
        <em>
          &quot;Restricted stock units (RSUs) and restricted stock awards (RSAs) are
          issued by a company to its employees as compensation.&quot;
        </em>{" "}
        (SEC staff glossary) That is a different idea. It is not the same term as
        restricted securities. Keep the two phrases apart. They are easy to mix up.
        They are not the same term. The two ideas are not the same. One is a resale
        law term. One is a pay term. Keep the words straight.
      </p>
      <h2
        id={
          H[
            "Why are private company shares often hard to sell, and why does this matter when you issue shares?"
          ]
        }
      >
        Why are private company shares often hard to sell, and why does this matter
        when you issue shares?
      </h2>
      <p>
        A private placement is highly illiquid, which means the shares are hard to
        turn into cash quickly. Staff pages say you should be prepared to hold these
        shares indefinitely. Even after a holding period, a private company usually
        has no public market, less public information, and a buyer who may receive the
        same restricted status.
      </p>
      <p>
        Here is the staff liquidity line.{" "}
        <em>
          &quot;Unlike an investment purchased on a stock exchange, an investment in
          a private placement is highly illiquid.&quot;
        </em>{" "}
        (SEC bulletin) Illiquid means hard to turn into cash quickly. The shares can
        be hard to sell.{" "}
        <em>
          &quot;You should not expect to be able to easily and quickly resell your
          restricted securities.&quot;
        </em>{" "}
        (SEC bulletin) The next staff line is short and direct.{" "}
        <em>
          &quot;In fact, you should be prepared to hold the securities
          indefinitely.&quot;
        </em>{" "}
        (SEC bulletin) You should be prepared to hold them with no set end date. The
        hold can last a long time. There may be no set end date. The hold can go on
        and on. Be ready to hold the shares for a long time. A quick sale is not the
        base case.
      </p>
      <p>
        Private company shares have more friction still.{" "}
        <em>
          &quot;When attempting to resell securities in private companies, keep in
          mind that these securities will not be as liquid as securities that trade
          on a stock exchange.&quot;
        </em>{" "}
        (SEC bulletin) That line is long. The point is plain. They are not like
        shares that trade on an exchange.{" "}
        <em>
          &quot;Unlike with a publicly traded company, information about a private
          company is not typically available to the public, and a private company may
          not provide information to you or your buyer.&quot;
        </em>{" "}
        (SEC bulletin) Public information can be thin. A private company may not
        provide information to you or to a buyer.{" "}
        <em>
          &quot;Any restricted status of your securities may also transfer to your
          buyer.&quot;
        </em>{" "}
        (SEC bulletin) The restricted status may pass to the buyer.{" "}
        <em>
          &quot;For these reasons, it will generally be more difficult to find buyers
          compared to selling stock of a public company on a stock exchange.&quot;
        </em>{" "}
        (SEC bulletin) Buyers can be harder to find. That is likely for a private
        company with no public market. Cash can be hard to get out. The shares can
        stay hard to sell. A later sale can still be hard. The market may not be
        there.
      </p>
      <p>
        Company contracts can add more limits.{" "}
        <em>
          &quot;In addition to these considerations, you may be required to enter
          into one or more contracts or agreements when investing that may contain
          provisions that restrict or prevent you from freely transferring the
          securities.&quot;
        </em>{" "}
        (SEC bulletin) That line is long. The point is this. The company papers can
        add transfer limits of their own. State securities laws can also apply.{" "}
        <em>
          &quot;In addition, even though the offering may be exempt from SEC
          registration, the offering may have to comply separately with state
          securities laws, including state registration requirements or a state
          exemption from registration.&quot;
        </em>{" "}
        (SEC bulletin) The offering may have to comply with state law too, even if it
        is exempt from SEC registration. State law can also apply. Those extra limits
        sit on top of the federal resale rules. The state can add a limit. The papers
        can add a limit too. Read the papers with counsel.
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
              <td data-label="Word">Restricted securities</td>
              <td data-label="Plain meaning">
                Shares from an unregistered private sale from the company or an
                affiliate, with resale limits
              </td>
            </tr>
            <tr>
              <td data-label="Word">Restrictive legend</td>
              <td data-label="Plain meaning">
                A notice that the shares may not be resold in the public marketplace
                unless the sale is exempt
              </td>
            </tr>
            <tr>
              <td data-label="Word">Rule 144</td>
              <td data-label="Plain meaning">
                An SEC rule that can provide an exemption for a public resale if its
                conditions are met
              </td>
            </tr>
            <tr>
              <td data-label="Word">Holding period</td>
              <td data-label="Plain meaning">
                The official waiting time under that common rule before a resale can
                rely on it (our term)
              </td>
            </tr>
            <tr>
              <td data-label="Word">Transfer agent</td>
              <td data-label="Plain meaning">
                The party that records ownership changes and is the one that can
                remove a restrictive legend
              </td>
            </tr>
            <tr>
              <td data-label="Word">Affiliate</td>
              <td data-label="Plain meaning">
                A person in a relationship of control with the company, such as an
                executive officer, a director, or a large shareholder
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        If your company issues shares in a private sale, the people who buy them may
        hold restricted securities. You may hold them too. The label can apply to you
        as well as to the buyer. This is why the word shows up at issue and at
        resale. Learn the words so you do not promise a resale the law does not give.
        Read the legend. Read the company papers. Talk with your securities counsel
        before anyone sells. Do not promise a later sale first. Get counsel on the
        words before anyone is told they can sell. If the question is the capital
        itself, that is a financing step, not a vocabulary step.
      </p>
      <p>
        Our view: restricted here is a resale limit, not a grade for your company or
        your deal.
      </p>
      <p>
        Learn the words, then talk with your securities counsel. If you want to talk
        through the capital you need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHAT_ARE_RESTRICTED_SECURITIES_FAQ} />
      <h2 id={H["Related reading"]}>Related reading</h2>
      <ul>
        <li>
          <Link href={`/blog/${WHAT_IS_AN_ACCREDITED_INVESTOR_POST.slug}`}>
            What is an accredited investor
          </Link>
        </li>
        <li>
          <Link href={`/blog/${COMMON_STOCK_FINANCING_POST.slug}`}>
            Common stock financing for GovTech software
          </Link>
        </li>
        <li>
          <Link href={`/blog/${WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST.slug}`}>
            Investors if venture funds won't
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
        postSlug={WHAT_ARE_RESTRICTED_SECURITIES_POST.slug}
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