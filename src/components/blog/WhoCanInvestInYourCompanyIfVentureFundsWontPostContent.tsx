import FounderCtaBlock from "./FounderCtaBlock";
import Link from "next/link";
import TableWrap from "./TableWrap";
import Faq from "./Faq";
import {
  COMMON_STOCK_FINANCING_POST,
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST,
  WHAT_IS_AN_ACCREDITED_INVESTOR_POST,
  WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_FAQ,
  WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_HEADINGS,
  WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST,
} from "@/lib/blog/posts";

const H = Object.fromEntries(
  WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_HEADINGS.map((h) => [
    h.text,
    h.id,
  ]),
) as Record<string, string>;

export default function WhoCanInvestInYourCompanyIfVentureFundsWontPostContent() {
  return (
    <div className="blog-prose">
      <p>
        <strong>Bottom line for founders</strong>
      </p>
      <p>
        Venture funds are one kind of investor. Angel investors are another kind. So are
        private equity funds. So is other outside capital, and some companies fund growth
        with their own cash. Each kind is built for a different job (our reading). Learn
        what kind of investor you are talking to.
      </p>
      <p>
        <em>By Domenic Giovanzana, Founder and General Partner</em>
      </p>
      <p>
        The venture round is not coming. You still want to fund growth. So who else puts
        money into a company like yours? Venture is one kind of money. It is not the only
        kind. Here is a plain map.
      </p>
      <blockquote>
        <p>
          <strong>The short version</strong>
        </p>
        <ul>
          <li>
            Venture funds are one kind of investor. Angel investors are another kind. So
            are private equity funds.
          </li>
          <li>A fund is a pool of money that invests in several companies.</li>
          <li>
            There are generally two ways to sell shares. You register the sale with the
            SEC, or you use an exemption.
          </li>
          <li>
            Learn what kind of investor you are talking to. Read your papers with your
            lawyer and your board.
          </li>
          <li>
            One option for growth is growth capital (our term). We define it in the last
            section.
          </li>
        </ul>
      </blockquote>
      <h2 id={H["The direct answer"]}>The direct answer</h2>
      <p>
        Besides venture funds, a private software company can take money from angel
        investors. It can also take money from private equity funds and other outside
        capital. Some fund growth with their own cash. Each kind of investor is built for
        a different job (our reading). Start by learning what kind you are talking to.
      </p>
      <h3>A few words you will hear</h3>
      <ul>
        <li>
          Investor: a person or group that puts money into a company in return for
          something, such as shares.
        </li>
        <li>Equity: an owner&apos;s share in a company. Shares are equity.</li>
        <li>Fund: a pool of money from many investors that invests in companies.</li>
        <li>
          Angel investor: a person who puts their own money into a young or small
          company.
        </li>
        <li>
          Security: an investment that can be sold to investors. Shares are one kind.
        </li>
      </ul>
      <h2
        id={
          H["Who can invest in your company if venture funds won't?"]
        }
      >
        Who can invest in your company if venture funds won&apos;t?
      </h2>
      <p>
        Private companies can sell shares to several kinds of investor. Venture funds are
        one kind, not the only kind. The SEC staff glossary names angel investors, venture
        capital funds, and private equity funds. It also names others. It is staff
        material, not a Commission rule.
      </p>
      <TableWrap caption="Kind of investor, who it is in plain words, where the words come from">
        <table>
          <caption>
            Kind of investor, who it is in plain words, where the words come from
          </caption>
          <thead>
            <tr>
              <th>Kind of investor</th>
              <th>Who it is, in plain words</th>
              <th>Where the words come from</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Kind of investor">Angel investor</td>
              <td data-label="Who it is, in plain words">
                A person who puts their own money into a young or small company
              </td>
              <td data-label="Where the words come from">
                SEC staff glossary, paraphrased
              </td>
            </tr>
            <tr>
              <td data-label="Kind of investor">Venture capital fund</td>
              <td data-label="Who it is, in plain words">
                A pool of money, run by a venture firm, that typically invests in
                businesses in exchange for equity
              </td>
              <td data-label="Where the words come from">
                SEC staff glossary, paraphrased
              </td>
            </tr>
            <tr>
              <td data-label="Kind of investor">Private equity fund</td>
              <td data-label="Who it is, in plain words">
                A type of private fund managed by a private equity firm
              </td>
              <td data-label="Where the words come from">
                SEC staff glossary, paraphrased
              </td>
            </tr>
          </tbody>
        </table>
      </TableWrap>
      <p>
        These are three kinds of investor (our term), not a ranking. The list is not
        complete. Each kind is built for a different job (our reading).
      </p>
      <p>
        Other outside capital is our term for money from an investor that is not one of
        these three kinds. We explain who they are, in plain words.
      </p>
      <h2 id={H["What is an angel investor?"]}>What is an angel investor?</h2>
      <p>
        An angel investor is a person who puts their own money into a young or small
        company. The SEC staff glossary says angel investors are generally wealthy people.
        They put their own money straight into emerging businesses. This is typically in
        early funding rounds. Most are accredited investors.
      </p>
      <p>
        An accredited investor is an investor who meets certain standards in an SEC rule.
        The rule has the details, not this post.
      </p>
      <p>
        An angel is one person&apos;s money. A fund is a pool of money (our reading).
      </p>
      <h2
        id={
          H["What is a venture capital fund, and how is it built?"]
        }
      >
        What is a venture capital fund, and how is it built?
      </h2>
      <p>
        A venture capital fund is a fund run by a venture firm. It typically invests in
        businesses in exchange for equity (SEC staff glossary, paraphrased). If your last
        round came from venture funds, this is the kind of investor you know.
      </p>
      <p>
        <em>
          &quot;A limited partner is an investor who commits capital to a private
          fund.&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        That is the official line. The fund invests money that limited partners commit
        (our reading).
      </p>
      <p>
        <em>
          &quot;A portfolio company generally represents one of several investments for a
          fund (for example, a venture capital fund or a private equity fund).&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        That is the official line. A portfolio company is a company a fund has invested
        in. So a fund has one pool of money to spread across its portfolio companies (our
        reading).
      </p>
      <p>
        <em>
          &quot;Funds can vary significantly in terms of size, holding periods, and types
          of underlying investments.&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        That is the official line. Funds are not all the same. So &quot;a fund&quot; tells
        you little by itself. Learn which kind of fund you are talking to.
      </p>
      <h2 id={H["What is a private equity fund?"]}>
        What is a private equity fund?
      </h2>
      <p>
        A private equity fund is a type of private fund. It is managed by a private equity
        firm (SEC staff glossary, paraphrased). A private fund is sold to a limited group
        of investors. It is not sold to the public.
      </p>
      <p>We quote part of one sentence.</p>
      <p>
        <em>
          &quot;Private equity funds pursue a variety of investment strategies&quot;
        </em>{" "}
        (SEC staff glossary).
      </p>
      <p>
        So &quot;private equity fund&quot; names a kind of fund, not one way of investing.
        It is another kind of fund.
      </p>
      <h2
        id={H["Do rules limit who can invest in your company?"]}
      >
        Do rules limit who can invest in your company?
      </h2>
      <p>
        In part, yes. There are generally two ways to sell shares. You register the sale
        with the SEC, or you use an exemption. Which one fits a given sale is a legal
        question for your lawyer.
      </p>
      <p>
        <em>
          &quot;Generally, a business may not offer or sell securities unless the offering
          has been registered with the SEC or falls within an exemption from
          registration.&quot;
        </em>{" "}
        (SEC staff glossary)
      </p>
      <p>
        That is the official line. An exempt offering is a sale of shares. It is allowed
        without registering it with the SEC. The SEC also calls it a private offering.
      </p>
      <p>
        Each exemption has its own rules. Some are limited to accredited investors. This is
        our reading. Read your company papers with your lawyer and your board.
      </p>
      <h2
        id={
          H[
            "What should you work out first before you look at a new kind of investor?"
          ]
        }
      >
        What should you work out first before you look at a new kind of investor?
      </h2>
      <p>
        Write down what you want the money to do. Decide whether you want to sell shares to
        a new investor at all. Learn what kind of investor you are talking to.
      </p>
      <p>
        Here are three short steps (our reading). Write down what the money is for and how
        much growth you want to fund. Decide whether you want to keep selling shares or
        grow another way. Read your company papers with your lawyer and your board. Do this
        before you talk to anyone new. Papers you have already signed may matter.
      </p>
      <h2
        id={
          H["What is the next step if you want capital to keep growing?"]
        }
      >
        What is the next step if you want capital to keep growing?
      </h2>
      <p>
        You can fund growth with your own cash, with an angel investor, with a venture or
        private equity fund, with other outside capital, or with a mix. One of these options
        is growth capital. Lambda Capital offers this type of financing, helping companies
        go from a venture style business to a profitable, cash flow style business.
      </p>
      <p>
        Growth capital is money from an investor to fund growth in a company that is
        profitable or working toward profit, without planning on more venture rounds (our
        term).
      </p>
      <p>
        Write down what the money is for (our reading). Learn the kind of investor (our
        reading). Read your papers with your lawyer and your board (our reading).
      </p>
      <p>Our view: venture is one kind of money, not the only kind.</p>
      <p>
        Know the kinds, then choose your path. If you want to talk through the capital you
        need to grow,{" "}
        <Link href="/contact/founder">talk with Lambda Capital</Link>.
      </p>
      <h2 id={H["Frequently asked questions"]}>Frequently asked questions</h2>
      <Faq items={WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_FAQ} />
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
          <Link href={`/blog/${OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST.slug}`}>
            Options if you can't raise your next round
          </Link>
        </li>
      </ul>
      <p>
        <em>
          This post is general education, not financial, legal, accounting, or tax advice.
        </em>
      </p>
      <FounderCtaBlock
        position="bottom"
        postSlug={
          WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST.slug
        }
      />
      <h2 id={H["About Lambda Capital"]}>About Lambda Capital</h2>
      <p>
        Lambda Capital provides growth capital to profitable software companies in GovTech
        and other vertical markets. We take a patient approach and invest for the long
        term.
      </p>
      <p>
        <Link href="/contact">Contact Lambda Capital</Link>
      </p>
      <p>We read every note and reply to founders directly.</p>
    </div>
  );
}