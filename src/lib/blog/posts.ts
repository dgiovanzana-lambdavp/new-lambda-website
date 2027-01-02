import {
  BLOG_AUTHOR,
  BLOG_PUBLISH_DATE,
  BLOG_SITE_ORIGIN,
} from "@/config/blog";
import { slugifyHeading } from "./slugify";
import type { BlogHeading, BlogPostMeta, FaqItem } from "./types";

const SLUG = "government-contract-financing-for-software-companies";

const H2_TEXTS = [
  "Why government customers pay late even with a signed contract",
  "How big is your cash gap? A worked example",
  "Your financing options, compared",
  "Can you assign a government contract's payments to a lender?",
  "Factoring vs early payment vs contract-backed capital: which should a GovTech vendor choose?",
  "How to negotiate and structure contracts to shrink the gap",
  "What Lambda Capital offers GovTech software companies",
  "Frequently asked questions",
] as const;

export const POST_HEADINGS: BlogHeading[] = H2_TEXTS.map((text) => ({
  id: slugifyHeading(text),
  text,
}));

export const GOVTECH_POST: BlogPostMeta = {
  slug: SLUG,
  metaTitle: "Government Contract Financing for Software Companies",
  h1: "Government Contract Financing for Software Companies: How to Fund the Gap Between Award and Payment",
  description:
    "For GovTech and SLED software vendors with signed contracts and slow payments: compare early payment, factoring, credit lines, and contract-backed capital.",
  category: "Growth capital",
  date: BLOG_PUBLISH_DATE,
  updated: BLOG_PUBLISH_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-govtech-hero.jpg",
  ogImage: `/og/blog-${SLUG}.jpg`,
  breadcrumbsTitle: "Government Contract Financing for Software Companies",
};

const PROMPT_PAYMENT_SLUG = "prompt-payment-laws-govtech-software-vendors";

const PROMPT_PAYMENT_H2_TEXTS = [
  "The federal rule in plain English",
  'The "proper invoice" trap',
  "When interest does not apply: disputes and withholdings",
  "Faster than 30 days: accelerated payment for small businesses",
  "State and local rules vary: five states compared",
  "What interest actually recovers",
  "A practical playbook when an agency or city pays late",
  "What the law does not fix: the cash gap",
  "Frequently asked questions",
] as const;

export const PROMPT_PAYMENT_HEADINGS: BlogHeading[] = PROMPT_PAYMENT_H2_TEXTS.map(
  (text) => ({
    id: slugifyHeading(text),
    text,
  }),
);

export const PROMPT_PAYMENT_POST: BlogPostMeta = {
  slug: PROMPT_PAYMENT_SLUG,
  metaTitle:
    "Prompt Payment Act: What GovTech Vendors Can Collect When Government Pays Late",
  h1: "When the Government Pays Late: Prompt Payment Laws Every GovTech Software Vendor Should Know",
  description:
    "How the federal Prompt Payment Act and state laws in Minnesota, Virginia, New Jersey, Florida and Texas treat late payment to software vendors, what interest you can claim, and how to bridge the gap.",
  category: "Growth capital",
  date: BLOG_PUBLISH_DATE,
  updated: BLOG_PUBLISH_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-prompt-payment-hero.jpg",
  ogImage: `/og/blog-${PROMPT_PAYMENT_SLUG}.jpg`,
  breadcrumbsTitle: "Prompt Payment Laws for GovTech Vendors",
};

const UPFRONT_PAYMENT_SLUG = "government-saas-upfront-payment";

const UPFRONT_PAYMENT_H2_TEXTS = [
  "Why billing in arrears hurts GovTech cash flow",
  "The federal rule: advance payments are restricted, but upfront SaaS is different",
  "The six GSA criteria: a checklist for your quote",
  "What GSA's ordering guidance adds",
  "Federal, state and local rules compared",
  "How to ask for upfront annual billing",
  "When upfront billing is not available: closing the cash gap",
  "Frequently asked questions",
] as const;

export const UPFRONT_PAYMENT_HEADINGS: BlogHeading[] =
  UPFRONT_PAYMENT_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const UPFRONT_PAYMENT_POST: BlogPostMeta = {
  slug: UPFRONT_PAYMENT_SLUG,
  metaTitle:
    "Can Government Customers Pay Your SaaS Subscription Upfront? A GovTech Vendor's Guide",
  h1: "Can Government Customers Pay Your SaaS Subscription Upfront? A GovTech Vendor's Guide",
  description:
    "Federal GSA guidance says upfront annual SaaS payment is not a prohibited advance payment. Here is what federal, state, and local rules allow and how to ask.",
  category: "Growth capital",
  date: BLOG_PUBLISH_DATE,
  updated: BLOG_PUBLISH_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-upfront-payment-hero.jpg",
  ogImage: `/og/blog-${UPFRONT_PAYMENT_SLUG}.jpg`,
  breadcrumbsTitle: "Government SaaS Upfront Payment",
};

const IMPLEMENTATION_MILESTONES_SLUG =
  "government-software-implementation-payment-milestones";

const IMPLEMENTATION_MILESTONES_DATE = "2026-10-13";

const IMPLEMENTATION_MILESTONES_H2_TEXTS = [
  "Why implementation is where the cash gap is widest",
  "How state and local agencies structure implementation payments",
  "What is negotiable: a vendor playbook",
  "Federal contracts: commercial interim and advance payments, and performance-based payments",
  "When the schedule still leaves a gap",
  "Frequently asked questions",
] as const;

export const IMPLEMENTATION_MILESTONES_HEADINGS: BlogHeading[] =
  IMPLEMENTATION_MILESTONES_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const IMPLEMENTATION_MILESTONES_POST: BlogPostMeta = {
  slug: IMPLEMENTATION_MILESTONES_SLUG,
  metaTitle:
    "Getting Paid During Implementation: Milestones and Holdbacks on Government Software Contracts",
  h1: "Getting Paid During Implementation: Milestones and Holdbacks on Government Software Contracts",
  description:
    "In the government software contracts we reviewed, implementation is paid by accepted milestone minus a holdback. See real contract examples and what you can negotiate.",
  category: "Growth capital",
  date: IMPLEMENTATION_MILESTONES_DATE,
  updated: IMPLEMENTATION_MILESTONES_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-implementation-milestones-hero.jpg",
  ogImage: `/og/blog-${IMPLEMENTATION_MILESTONES_SLUG}.jpg`,
  breadcrumbsTitle: "Implementation Payment Milestones",
};

const VENTURE_DEBT_SLUG = "venture-debt-vs-venture-capital-govtech";

const VENTURE_DEBT_DATE = "2026-10-14";

const VENTURE_DEBT_H2_TEXTS = [
  "The three options in one sentence each",
  "Why venture debt may not be available to a bootstrapped GovTech company",
  "What lenders look at when your customers are governments",
  "When debt fits and when VC fits",
  "Venture capital, venture debt and loans with bullet payments compared",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const VENTURE_DEBT_HEADINGS: BlogHeading[] = VENTURE_DEBT_H2_TEXTS.map(
  (text) => ({
    id: slugifyHeading(text),
    text,
  }),
);

export const VENTURE_DEBT_POST: BlogPostMeta = {
  slug: VENTURE_DEBT_SLUG,
  metaTitle:
    "Venture Debt vs Venture Capital for GovTech: What You Give Up",
  h1: "Venture Debt vs Venture Capital for GovTech: What You Give Up",
  description:
    "Venture debt or venture capital? See which fits your GovTech software company and what each one asks you to give up.",
  category: "Growth capital",
  date: VENTURE_DEBT_DATE,
  updated: "2026-10-25",
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-venture-debt-hero.jpg",
  ogImage: `/og/blog-${VENTURE_DEBT_SLUG}.jpg`,
  breadcrumbsTitle: "Venture Debt vs Venture Capital",
};

const ASSIGNMENT_OF_CLAIMS_SLUG = "assignment-of-claims-act-govtech-software";

const ASSIGNMENT_OF_CLAIMS_DATE = "2026-10-16";

const ASSIGNMENT_OF_CLAIMS_H2_TEXTS = [
  "What the Assignment of Claims Act is",
  "The conditions an assignment has to meet",
  "How the process works, step by step",
  "What changes for your company after an assignment",
  "State and local contracts work differently",
  "How assignment fits with the payment wait",
  "Federal vs state and local assignment of contract payments",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const ASSIGNMENT_OF_CLAIMS_HEADINGS: BlogHeading[] =
  ASSIGNMENT_OF_CLAIMS_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const ASSIGNMENT_OF_CLAIMS_POST: BlogPostMeta = {
  slug: ASSIGNMENT_OF_CLAIMS_SLUG,
  metaTitle:
    "The Assignment of Claims Act Explained for GovTech Software Companies",
  h1: "The Assignment of Claims Act Explained",
  description:
    "What the Assignment of Claims Act is, how assigning federal contract payments works step by step, and how state and local software contracts differ.",
  category: "Growth capital",
  date: ASSIGNMENT_OF_CLAIMS_DATE,
  updated: ASSIGNMENT_OF_CLAIMS_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-assignment-of-claims-hero.jpg",
  ogImage: `/og/blog-${ASSIGNMENT_OF_CLAIMS_SLUG}.jpg`,
  breadcrumbsTitle: "Assignment of Claims Act",
};

const FINANCING_STRATEGY_SLUG = "software-company-financing-strategy";

const FINANCING_STRATEGY_DATE = "2026-10-18";

const FINANCING_STRATEGY_H2_TEXTS = [
  "Why your exit comes before your financing",
  "When venture capital fits, and when it does not",
  "The financing toolbelt: what each tool is",
  "Match the tool to your cash flow shape",
  "Where government payment timing fits",
  "Who gets paid first: the capital stack in one paragraph",
  "The Financing Toolbelt series",
  "What each tool is and when it is commonly used",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const FINANCING_STRATEGY_HEADINGS: BlogHeading[] =
  FINANCING_STRATEGY_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const FINANCING_STRATEGY_POST: BlogPostMeta = {
  slug: FINANCING_STRATEGY_SLUG,
  metaTitle: "Software Company Financing Strategy: Start With Your Exit",
  h1: "Start With Your Exit",
  description:
    "A software company financing strategy starts with your exit. How VC, loans, revolvers, factoring, revenue based financing, and preferred stock fit.",
  category: "Growth capital",
  date: FINANCING_STRATEGY_DATE,
  updated: FINANCING_STRATEGY_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-financing-strategy-hero.jpg",
  ogImage: `/og/blog-${FINANCING_STRATEGY_SLUG}.jpg`,
  breadcrumbsTitle: "Software Company Financing Strategy",
};

const VC_WRONG_CHOICE_SLUG =
  "when-venture-capital-is-wrong-for-vertical-saas";

const VC_WRONG_CHOICE_DATE = "2026-10-19";

const VC_WRONG_CHOICE_H2_TEXTS = [
  "How venture capital works, in one paragraph",
  "Seven signals venture capital is the wrong tool",
  "The vertical SaaS debate: is the market too small?",
  "What fund timelines mean for founders",
  "What GovTech CEOs should weigh",
  "If not venture capital, then what?",
  "Venture capital fit check",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const VC_WRONG_CHOICE_HEADINGS: BlogHeading[] =
  VC_WRONG_CHOICE_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const VC_WRONG_CHOICE_POST: BlogPostMeta = {
  slug: VC_WRONG_CHOICE_SLUG,
  metaTitle:
    "Is Venture Capital Right for My Startup? Seven Signals for Vertical Software CEOs",
  h1: "When Venture Capital Is the Wrong Choice for Vertical SaaS",
  description:
    "Is venture capital right for your startup? Seven signals that VC may be the wrong fit for a vertical SaaS or GovTech company, and what to weigh instead.",
  category: "Growth capital",
  date: VC_WRONG_CHOICE_DATE,
  updated: VC_WRONG_CHOICE_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-vc-wrong-choice-hero.jpg",
  ogImage: `/og/blog-${VC_WRONG_CHOICE_SLUG}.jpg`,
  breadcrumbsTitle: "When Venture Capital Is Wrong for Vertical SaaS",
};

const REVENUE_BASED_FINANCING_SLUG =
  "revenue-based-financing-government-contractors";

const REVENUE_BASED_FINANCING_DATE = "2026-10-23";

const REVENUE_BASED_FINANCING_H2_TEXTS = [
  "What revenue based financing and royalty financing are",
  "Why government receipts are lumpy",
  "When a revenue share fits a GovTech software company",
  "Where a revenue share stops helping: slow government payments",
  "What you can ask an agency for instead",
  "When another tool fits better",
  "How it compares with other sources",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const REVENUE_BASED_FINANCING_HEADINGS: BlogHeading[] =
  REVENUE_BASED_FINANCING_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const REVENUE_BASED_FINANCING_POST: BlogPostMeta = {
  slug: REVENUE_BASED_FINANCING_SLUG,
  metaTitle: "Revenue Based Financing for Government Contractors",
  h1: "Revenue Based Financing for Government Contractors",
  description:
    "Revenue based financing repays from a share of revenue. When it fits a GovTech company with slow government payments, and when another tool fits better.",
  category: "Growth capital",
  date: REVENUE_BASED_FINANCING_DATE,
  updated: REVENUE_BASED_FINANCING_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-revenue-based-financing-hero.jpg",
  ogImage: `/og/blog-${REVENUE_BASED_FINANCING_SLUG}.jpg`,
  breadcrumbsTitle: "Revenue Based Financing for Government Contractors",
};

const CAPITAL_STACK_SENIORITY_SLUG =
  "capital-stack-seniority-govtech-software";

const CAPITAL_STACK_SENIORITY_DATE = "2026-10-24";

const CAPITAL_STACK_SENIORITY_H2_TEXTS = [
  "What the capital stack is",
  "The order of payment when a company is sold",
  "Seniority among lenders: liens on government receivables",
  "Which layer fits which problem",
  "How the layers compare",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const CAPITAL_STACK_SENIORITY_HEADINGS: BlogHeading[] =
  CAPITAL_STACK_SENIORITY_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const CAPITAL_STACK_SENIORITY_POST: BlogPostMeta = {
  slug: CAPITAL_STACK_SENIORITY_SLUG,
  metaTitle: "Capital Stack Seniority Explained for GovTech Software Companies",
  h1: "Capital Stack Seniority Explained for GovTech Software Companies",
  description:
    "Capital stack seniority sets who is repaid first at a sale and whose lien comes first on government receivables. Which layer fits which GovTech problem.",
  category: "Growth capital",
  date: CAPITAL_STACK_SENIORITY_DATE,
  updated: CAPITAL_STACK_SENIORITY_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-capital-stack-seniority-hero.jpg",
  ogImage: `/og/blog-${CAPITAL_STACK_SENIORITY_SLUG}.jpg`,
  breadcrumbsTitle:
    "Capital Stack Seniority Explained for GovTech Software Companies",
};

const COMMON_STOCK_FINANCING_SLUG =
  "common-stock-financing-govtech-software";

const COMMON_STOCK_FINANCING_DATE = "2026-10-25";

const COMMON_STOCK_FINANCING_H2_TEXTS = [
  "What common stock financing is",
  "Which financing fits which problem",
  "Every stock sale is a securities offering",
  "Outside owners and your small business size status",
  "Foreign investors and facility clearances",
  "How the options compare",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const COMMON_STOCK_FINANCING_HEADINGS: BlogHeading[] =
  COMMON_STOCK_FINANCING_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const COMMON_STOCK_FINANCING_POST: BlogPostMeta = {
  slug: COMMON_STOCK_FINANCING_SLUG,
  metaTitle:
    "Common Stock Financing for GovTech Software Companies: When It Fits and What Rules Apply",
  h1: "Common Stock Financing for GovTech Software Companies: When It Fits and What Rules Apply",
  description:
    "Common stock financing means selling ownership for cash with no loan to repay. When it fits a GovTech software company, and the SEC, SBA and FOCI checks.",
  category: "Growth capital",
  date: COMMON_STOCK_FINANCING_DATE,
  updated: COMMON_STOCK_FINANCING_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-common-stock-financing-hero.jpg",
  ogImage: `/og/blog-${COMMON_STOCK_FINANCING_SLUG}.jpg`,
  breadcrumbsTitle:
    "Common Stock Financing for GovTech Software Companies",
};

const META_HYPERION_SLUG = "meta-hyperion-data-center-spv-financing";

const META_HYPERION_DATE = "2026-10-26";

const META_HYPERION_H2_TEXTS = [
  "The bottom line for founders",
  "Meta's problem: a huge build and an uncertain future",
  "Three ways to pay for it",
  "How the Meta Hyperion data center financing works",
  "Why each party said yes",
  "Here's the catch: the risks",
  "What a smaller company owner can take from it",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const META_HYPERION_HEADINGS: BlogHeading[] =
  META_HYPERION_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const META_HYPERION_POST: BlogPostMeta = {
  slug: META_HYPERION_SLUG,
  metaTitle: "Meta Hyperion Data Center Financing: How the Deal Works",
  h1: "Meta Hyperion Data Center Financing: How the Blue Owl Joint Venture, the $27.3 Billion Bond and the Lease Back Work",
  description:
    "How Meta financed Hyperion: a Blue Owl joint venture, a $27.3 billion bond, a lease back and a value guarantee, and why it sits off Meta's balance sheet.",
  category: "Growth capital",
  date: META_HYPERION_DATE,
  updated: META_HYPERION_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-meta-hyperion-hero.jpg",
  ogImage: `/og/blog-${META_HYPERION_SLUG}.jpg`,
  breadcrumbsTitle: "Meta Hyperion Data Center Financing",
};

const NEOCLOUD_SLUG = "neocloud-financing-independent-revenue";

const NEOCLOUD_DATE = "2026-10-26";

const NEOCLOUD_H2_TEXTS = [
  "The neocloud financing problem: the asset has to pay for itself",
  "The characters and what each one wants",
  "The exception: SpaceX borrows the same week",
  "Why the lenders said yes",
  "The neocloud that still borrowed",
  "Our take: lenders fund revenue the asset does not create",
  "Which tool fits which problem",
  "The risks",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const NEOCLOUD_HEADINGS: BlogHeading[] = NEOCLOUD_H2_TEXTS.map(
  (text) => ({
    id: slugifyHeading(text),
    text,
  }),
);

export const NEOCLOUD_POST: BlogPostMeta = {
  slug: NEOCLOUD_SLUG,
  metaTitle:
    "Neocloud Financing After Musk's Warning: Why Lenders Now Want Revenue the Asset Does Not Create",
  h1: "Neocloud Financing After Musk's Warning: Why Lenders Now Want Revenue the Asset Does Not Create",
  description:
    "Musk says lenders shut out neoclouds without revenue beyond AI. What SpaceX filed for its $40 billion GPU lease, and what it teaches small software companies.",
  category: "Growth capital",
  date: NEOCLOUD_DATE,
  updated: NEOCLOUD_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-neocloud-financing-hero.jpg",
  ogImage: `/og/blog-${NEOCLOUD_SLUG}.jpg`,
  breadcrumbsTitle: "Neocloud Financing After Musk's Warning",
};

const FISCAL_YEAR_2027_SLUG = "government-fiscal-year-2027-software-vendors";

const FISCAL_YEAR_2027_DATE = "2026-10-27";

const FISCAL_YEAR_2027_H2_TEXTS = [
  "Why the customer's fiscal year sets your cash calendar",
  "Federal fiscal year 2027 and where funding stands",
  "State fiscal years: most start July 1, with exceptions",
  "County and city fiscal years",
  "How continuing resolutions and funding gaps delay payment",
  'Year end and "use it or lose it" timing',
  "Annual vs multi year money for software subscriptions",
  "Practical steps for invoices and renewals",
  "Bridging the gap: which option fits which problem",
  "Government fiscal year 2027 calendar",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const FISCAL_YEAR_2027_HEADINGS: BlogHeading[] =
  FISCAL_YEAR_2027_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const FISCAL_YEAR_2027_POST: BlogPostMeta = {
  slug: FISCAL_YEAR_2027_SLUG,
  metaTitle:
    "Government Fiscal Year 2027 Calendar for Software Vendors: When Agencies Pay and How to Plan Cash Around It",
  h1: "Government Fiscal Year 2027 Calendar for Software Vendors: When Agencies Pay and How to Plan Cash Around It",
  description:
    "Federal, state, county and city fiscal years for 2027, how continuing resolutions and year end timing affect when agencies pay, and how to plan cash around it.",
  category: "Growth capital",
  date: FISCAL_YEAR_2027_DATE,
  updated: FISCAL_YEAR_2027_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-government-fiscal-year-hero.jpg",
  ogImage: `/og/blog-${FISCAL_YEAR_2027_SLUG}.jpg`,
  breadcrumbsTitle: "Government Fiscal Year 2027 Calendar",
};

const WORKING_CAPITAL_VS_GROWTH_SLUG =
  "working-capital-vs-growth-capital-govtech-software";

const WORKING_CAPITAL_VS_GROWTH_DATE = "2026-10-28";

const WORKING_CAPITAL_VS_GROWTH_H2_TEXTS = [
  "The problem: a signed contract and an empty operating account",
  "Choice one: what working capital is",
  "Choice two: what growth capital is",
  "Working capital vs growth capital: diagnose timing versus investment",
  "Why each side of the market acts as it does",
  "Lesson: wrong tool, real damage",
  "Bridging the gap: use X if you have Y problem",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const WORKING_CAPITAL_VS_GROWTH_HEADINGS: BlogHeading[] =
  WORKING_CAPITAL_VS_GROWTH_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const WORKING_CAPITAL_VS_GROWTH_POST: BlogPostMeta = {
  slug: WORKING_CAPITAL_VS_GROWTH_SLUG,
  metaTitle:
    "Working Capital vs Growth Capital for GovTech Software: Which Problem Are You Solving?",
  h1: "Working Capital vs Growth Capital for GovTech Software: Which Problem Are You Solving?",
  description:
    "Working capital bridges slow pay on signed government contracts. Growth capital funds multi year expansion. How GovTech software CEOs choose the right tool.",
  category: "Growth capital",
  date: WORKING_CAPITAL_VS_GROWTH_DATE,
  updated: WORKING_CAPITAL_VS_GROWTH_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-working-capital-vs-growth-hero.jpg",
  ogImage: `/og/blog-${WORKING_CAPITAL_VS_GROWTH_SLUG}.jpg`,
  breadcrumbsTitle: "Working Capital vs Growth Capital",
};

const EARLY_PAYMENT_DISCOUNT_SLUG =
  "early-payment-discount-government-contracts";

const EARLY_PAYMENT_DISCOUNT_DATE = "2026-10-29";

const EARLY_PAYMENT_DISCOUNT_H2_TEXTS = [
  "The problem: the contract is signed, the cash is not here",
  "The example: $10,000 to get paid 20 days sooner",
  "Choice one: free speed first",
  "Choice two: the discount, and how it works",
  "The decision: price the discount like financing",
  "Why each party acts as it does",
  "Lesson: speed has a price, so buy only what you need",
  "Bridging the gap: use X if you have Y problem",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const EARLY_PAYMENT_DISCOUNT_HEADINGS: BlogHeading[] =
  EARLY_PAYMENT_DISCOUNT_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const EARLY_PAYMENT_DISCOUNT_POST: BlogPostMeta = {
  slug: EARLY_PAYMENT_DISCOUNT_SLUG,
  metaTitle:
    "Early Payment Discounts on Government Contracts: What Getting Paid Faster Really Costs",
  h1: "Early Payment Discounts on Government Contracts: What Getting Paid Faster Really Costs",
  description:
    "Taking $10,000 off a $500,000 invoice to get paid 20 days sooner costs about 36.7% a year. When an early payment discount fits for GovTech software.",
  category: "Growth capital",
  date: EARLY_PAYMENT_DISCOUNT_DATE,
  updated: EARLY_PAYMENT_DISCOUNT_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-early-payment-discount-hero.jpg",
  ogImage: `/og/blog-${EARLY_PAYMENT_DISCOUNT_SLUG}.jpg`,
  breadcrumbsTitle: "Early Payment Discounts on Government Contracts",
};

const CASH_FLOW_GAP_SLUG = "government-contractor-cash-flow-gap";

const CASH_FLOW_GAP_DATE = "2026-10-30";

const CASH_FLOW_GAP_H2_TEXTS = [
  "The problem: record bookings, a thinner bank balance",
  "First, confirm it is a timing gap",
  "Step one: put a dollar figure on the gap",
  "Step two: split the gap into a base and a peak",
  "Step three: shrink the gap before you fund it",
  "Step four: how much to raise",
  "Lesson: fund the floor and the swings differently",
  "Bridging the gap: use X if you have Y problem",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const CASH_FLOW_GAP_HEADINGS: BlogHeading[] =
  CASH_FLOW_GAP_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const CASH_FLOW_GAP_POST: BlogPostMeta = {
  slug: CASH_FLOW_GAP_SLUG,
  metaTitle:
    "The Government Contractor Cash Flow Gap: How to Size It and What Should Fill It",
  h1: "The Government Contractor Cash Flow Gap: How to Size It and What Should Fill It",
  description:
    "Put a dollar figure on your government contractor cash flow gap, split the permanent base from the peaks, and match each layer to the right kind of capital.",
  category: "Growth capital",
  date: CASH_FLOW_GAP_DATE,
  updated: CASH_FLOW_GAP_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-government-contractor-cash-flow-gap-hero.jpg",
  ogImage: `/og/blog-${CASH_FLOW_GAP_SLUG}.jpg`,
  breadcrumbsTitle: "Government Contractor Cash Flow Gap",
};

const INVOICE_ACCEPTANCE_SLUG = "government-invoice-acceptance-payment-office";

const INVOICE_ACCEPTANCE_DATE = "2026-10-31";

const INVOICE_ACCEPTANCE_H2_TEXTS = [
  "The problem: a 30 day promise that takes 76 days",
  "Map the clock, one handoff at a time",
  "Fix it: the days you can remove",
  "Finance it: the days that remain",
  "Lesson: own your days, shape the contract's days, fund the days that remain",
  "Bridging what remains: use X if you have Y problem",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const INVOICE_ACCEPTANCE_HEADINGS: BlogHeading[] =
  INVOICE_ACCEPTANCE_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const INVOICE_ACCEPTANCE_POST: BlogPostMeta = {
  slug: INVOICE_ACCEPTANCE_SLUG,
  metaTitle:
    "Government Invoice Acceptance: Which Days to Fix, Which to Finance",
  h1: "Government Invoice Acceptance: Where the Days Go and Which Ones to Finance",
  description:
    "Map every step from invoice to acceptance to the payment office, see which days you can remove, and finance only the days that remain. For GovTech CEOs.",
  category: "Growth capital",
  date: INVOICE_ACCEPTANCE_DATE,
  updated: INVOICE_ACCEPTANCE_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-government-invoice-acceptance-hero.jpg",
  ogImage: `/og/blog-${INVOICE_ACCEPTANCE_SLUG}.jpg`,
  breadcrumbsTitle: "Government Invoice Acceptance",
};

const INVOICE_PAYMENT_STATUS_SLUG = "government-invoice-payment-status";

const INVOICE_PAYMENT_STATUS_DATE = "2026-11-02";

const INVOICE_PAYMENT_STATUS_H2_TEXTS = [
  "The direct answer",
  "The problem: the invoice nobody was watching",
  "Where to look: federal and state",
  "What each status means, and who acts",
  "Why Texas pays near day 30",
  "The decision",
  "A weekly status routine (agency facing)",
  "Lesson: a status is a to do list",
  "Bridging what remains: use X if you have Y problem",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const INVOICE_PAYMENT_STATUS_HEADINGS: BlogHeading[] =
  INVOICE_PAYMENT_STATUS_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const INVOICE_PAYMENT_STATUS_POST: BlogPostMeta = {
  slug: INVOICE_PAYMENT_STATUS_SLUG,
  metaTitle: "How to Check When a Government Agency Will Pay Your Invoice",
  h1: "How Do I Check When the Government Will Pay My Invoice?",
  description:
    "Federal and state systems show where your invoice sits. Here is how to read each status, what to fix, and how to plan cash around the pay date.",
  category: "Growth capital",
  date: INVOICE_PAYMENT_STATUS_DATE,
  updated: INVOICE_PAYMENT_STATUS_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-government-invoice-payment-status-hero.jpg",
  ogImage: `/og/blog-${INVOICE_PAYMENT_STATUS_SLUG}.jpg`,
  breadcrumbsTitle: "Government Invoice Payment Status",
};

const LOCAL_GOVERNMENT_BOARD_APPROVAL_SLUG =
  "local-government-board-approval-vendor-payments";

const LOCAL_GOVERNMENT_BOARD_APPROVAL_DATE = "2026-11-03";

const LOCAL_GOVERNMENT_BOARD_APPROVAL_H2_TEXTS = [
  "The direct answer",
  "How a local bill gets paid",
  "Pay first, approve later: the Washington example",
  "When the law ties the deadline to the meeting calendar: the Minnesota example",
  "The problem: the invoice that missed the meeting",
  "The decision: choice 3",
  "A meeting calendar routine (agency facing)",
  "Lesson: find out whose delay it is, and when it ends",
  "Timing or growth? Use X if you have Y problem",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const LOCAL_GOVERNMENT_BOARD_APPROVAL_HEADINGS: BlogHeading[] =
  LOCAL_GOVERNMENT_BOARD_APPROVAL_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const LOCAL_GOVERNMENT_BOARD_APPROVAL_POST: BlogPostMeta = {
  slug: LOCAL_GOVERNMENT_BOARD_APPROVAL_SLUG,
  metaTitle: "Why Local Governments Pay Vendors After Board Approval",
  h1: "Why Does My City or County Customer Wait for a Board Meeting to Pay Me?",
  description:
    "Many cities and counties approve bills at public meetings. Learn the cutoff, ask about pay before approval, and fund only the dated wait that remains.",
  category: "Growth capital",
  date: LOCAL_GOVERNMENT_BOARD_APPROVAL_DATE,
  updated: LOCAL_GOVERNMENT_BOARD_APPROVAL_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-local-government-board-approval-vendor-payments-hero.jpg",
  ogImage: `/og/blog-${LOCAL_GOVERNMENT_BOARD_APPROVAL_SLUG}.jpg`,
  breadcrumbsTitle: "Local Government Board Approval",
};

const GRANT_FUNDED_GOVERNMENT_CUSTOMERS_SLUG =
  "grant-funded-government-customers-vendor-payments";

const GRANT_FUNDED_GOVERNMENT_CUSTOMERS_DATE = "2026-11-04";

const GRANT_FUNDED_GOVERNMENT_CUSTOMERS_H2_TEXTS = [
  "The direct answer",
  "How a grant funded customer pays you",
  "What the grant can change about your invoice: the Kentucky example",
  "The grant end date: a deadline that works for you",
  "The grant that changed the invoice",
  "A grant customer routine",
  "Timing or growth? Use X if you have Y problem",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GRANT_FUNDED_GOVERNMENT_CUSTOMERS_HEADINGS: BlogHeading[] =
  GRANT_FUNDED_GOVERNMENT_CUSTOMERS_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GRANT_FUNDED_GOVERNMENT_CUSTOMERS_POST: BlogPostMeta = {
  slug: GRANT_FUNDED_GOVERNMENT_CUSTOMERS_SLUG,
  metaTitle: "Grant Funded Government Customers: When Vendors Get Paid",
  h1: "My Government Customer Is Paying Me With a Grant. Will That Slow My Payment?",
  description:
    "Many state and local customers pay vendors with grant money they claim back later. Learn the rules that shape your invoice and fund only the dated wait.",
  category: "Growth capital",
  date: GRANT_FUNDED_GOVERNMENT_CUSTOMERS_DATE,
  updated: GRANT_FUNDED_GOVERNMENT_CUSTOMERS_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-grant-funded-government-customers-vendor-payments-hero.jpg",
  ogImage: `/og/blog-${GRANT_FUNDED_GOVERNMENT_CUSTOMERS_SLUG}.jpg`,
  breadcrumbsTitle: "Grant Funded Government Customers",
};

const SUBCONTRACTOR_PAYMENT_FROM_PRIME_SLUG =
  "subcontractor-payment-from-prime-government-contracts";

const SUBCONTRACTOR_PAYMENT_FROM_PRIME_DATE = "2026-11-05";

const SUBCONTRACTOR_PAYMENT_FROM_PRIME_H2_TEXTS = [
  "The direct answer",
  "How money reaches a subcontractor",
  "When states set a clock: Maryland and Pennsylvania",
  "Federal contracts: faster payments passed down",
  "The invoice that missed the prime's cutoff",
  "A subcontractor payment routine",
  "Timing or growth? Use X if you have Y problem",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const SUBCONTRACTOR_PAYMENT_FROM_PRIME_HEADINGS: BlogHeading[] =
  SUBCONTRACTOR_PAYMENT_FROM_PRIME_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const SUBCONTRACTOR_PAYMENT_FROM_PRIME_POST: BlogPostMeta = {
  slug: SUBCONTRACTOR_PAYMENT_FROM_PRIME_SLUG,
  metaTitle:
    "When Primes Must Pay Subcontractors on Government Contracts",
  h1: "I Am a Subcontractor on a Government Contract. When Does the Prime Have to Pay Me?",
  description:
    "As a subcontractor, your pay date follows the prime's billing cycle and the government's payment. Learn the pass down rules and fund only the dated wait.",
  category: "Growth capital",
  date: SUBCONTRACTOR_PAYMENT_FROM_PRIME_DATE,
  updated: SUBCONTRACTOR_PAYMENT_FROM_PRIME_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-subcontractor-payment-from-prime-government-contracts-hero.jpg",
  ogImage: `/og/blog-${SUBCONTRACTOR_PAYMENT_FROM_PRIME_SLUG}.jpg`,
  breadcrumbsTitle: "Subcontractor Payment From Prime",
};

const GOVERNMENT_CONTRACT_RENEWAL_LAPSE_SLUG =
  "government-contract-renewal-lapse-payment";

const GOVERNMENT_CONTRACT_RENEWAL_LAPSE_DATE = "2026-11-09";

const GOVERNMENT_CONTRACT_RENEWAL_LAPSE_H2_TEXTS = [
  "The direct answer",
  "Why the end date matters",
  "What one city's audit shows",
  "Federal options have their own rule",
  "The invoice with no clear contract behind it",
  "Do not let a cash plan stand in for approval",
  "A calm renewal routine",
  "Timing or growth?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_CONTRACT_RENEWAL_LAPSE_HEADINGS: BlogHeading[] =
  GOVERNMENT_CONTRACT_RENEWAL_LAPSE_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_CONTRACT_RENEWAL_LAPSE_POST: BlogPostMeta = {
  slug: GOVERNMENT_CONTRACT_RENEWAL_LAPSE_SLUG,
  metaTitle: "Contract Expired Before Renewal? When Government Pays You",
  h1: "My Government Contract Expired Before the Renewal Was Signed. Can I Still Get Paid?",
  description:
    "A government renewal lapse raises a contract authority question before a cash timing question. Learn what to check before treating gap invoices as due.",
  category: "Growth capital",
  date: GOVERNMENT_CONTRACT_RENEWAL_LAPSE_DATE,
  updated: GOVERNMENT_CONTRACT_RENEWAL_LAPSE_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-government-contract-renewal-lapse-payment-hero.jpg",
  ogImage: `/og/blog-${GOVERNMENT_CONTRACT_RENEWAL_LAPSE_SLUG}.jpg`,
  breadcrumbsTitle: "Government Contract Renewal Lapse Payment",
};

const GOVERNMENT_VENDOR_REGISTRATION_SLUG =
  "government-vendor-registration-eft-payment";

const GOVERNMENT_VENDOR_REGISTRATION_DATE = "2026-11-08";

const GOVERNMENT_VENDOR_REGISTRATION_H2_TEXTS = [
  "The direct answer",
  "Two different registrations",
  "How Texas splits payee setup and direct deposit",
  "Why the payment system blocks first",
  "The invoice that beat the vendor file",
  "A vendor setup routine",
  "A simple checklist mindset",
  "Is this a timing gap or a growth gap?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_VENDOR_REGISTRATION_HEADINGS: BlogHeading[] =
  GOVERNMENT_VENDOR_REGISTRATION_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_VENDOR_REGISTRATION_POST: BlogPostMeta = {
  slug: GOVERNMENT_VENDOR_REGISTRATION_SLUG,
  metaTitle: "Why First Government Invoices Wait on Vendor Registration",
  h1: "I Signed a Government Contract. Why Am I Not Getting Paid Yet?",
  description:
    "Signed contracts still need payee registration and often EFT setup before the first invoice can pay. Start at signing and fund only the dated wait.",
  category: "Growth capital",
  date: GOVERNMENT_VENDOR_REGISTRATION_DATE,
  updated: GOVERNMENT_VENDOR_REGISTRATION_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-government-vendor-registration-eft-payment-hero.jpg",
  ogImage: `/og/blog-${GOVERNMENT_VENDOR_REGISTRATION_SLUG}.jpg`,
  breadcrumbsTitle: "Government Vendor Registration and EFT Payment",
};

const PURCHASE_ORDER_BALANCE_SLUG =
  "purchase-order-balance-government-invoice-hold";

const PURCHASE_ORDER_BALANCE_DATE = "2026-11-07";

const PURCHASE_ORDER_BALANCE_H2_TEXTS = [
  "The direct answer",
  "Why the purchase order caps what an agency can pay",
  "What the state manuals say",
  "The invoice that outgrew its PO",
  "A PO balance routine",
  "Timing or growth? Use X if you have Y problem",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const PURCHASE_ORDER_BALANCE_HEADINGS: BlogHeading[] =
  PURCHASE_ORDER_BALANCE_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const PURCHASE_ORDER_BALANCE_POST: BlogPostMeta = {
  slug: PURCHASE_ORDER_BALANCE_SLUG,
  metaTitle: "Government Invoice Over the PO Balance? How to Get Paid",
  h1: "Why Is My Government Invoice on Hold When the Purchase Order Runs Out?",
  description:
    "When your invoice is larger than the PO balance, the agency needs a change order to pay the excess. Ask for partial payment and fund only the dated wait.",
  category: "Growth capital",
  date: PURCHASE_ORDER_BALANCE_DATE,
  updated: PURCHASE_ORDER_BALANCE_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-purchase-order-balance-government-invoice-hold-hero.jpg",
  ogImage: `/og/blog-${PURCHASE_ORDER_BALANCE_SLUG}.jpg`,
  breadcrumbsTitle: "Purchase Order Balance and Invoice Hold",
};

const PURCHASE_CARD_SLUG =
  "government-purchase-card-payment-software-vendors";

const PURCHASE_CARD_DATE = "2026-11-01";

const PURCHASE_CARD_H2_TEXTS = [
  "The direct answer",
  "The problem: the swipe and the contract",
  "How a purchase card payment works",
  "Is the purchase card only for small purchases?",
  "What you give up when the card pays",
  "When the card is worth the fee",
  "The decision",
  "How to get set up (agency facing steps)",
  "Lesson: the card fixes days, it does not finance them",
  "Bridging what remains: use X if you have Y problem",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const PURCHASE_CARD_HEADINGS: BlogHeading[] =
  PURCHASE_CARD_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const PURCHASE_CARD_POST: BlogPostMeta = {
  slug: PURCHASE_CARD_SLUG,
  metaTitle:
    "Can the Government Pay Your Software Invoice by Purchase Card?",
  h1: "Can the Government Pay My Software Invoice With a Purchase Card?",
  description:
    "Yes. A government purchase card can pay you right away. Here is when the card fee is worth it, and why big contracts may need a different plan.",
  category: "Growth capital",
  date: PURCHASE_CARD_DATE,
  updated: PURCHASE_CARD_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-government-purchase-card-hero.jpg",
  ogImage: `/og/blog-${PURCHASE_CARD_SLUG}.jpg`,
  breadcrumbsTitle: "Government Purchase Card Payment",
};

const REVOLVING_LINE_SLUG = "revolving-line-of-credit-saas";

const REVOLVING_LINE_DATE = "2026-10-21";

const REVOLVING_LINE_H2_TEXTS = [
  "How a revolving line of credit works",
  "What a revolver is for, and what it is not for",
  "Planning for renewal",
  "When you are waiting months on a government payment",
  "Lines tied to receivables",
  "Revolving line of credit vs installment loan",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const REVOLVING_LINE_HEADINGS: BlogHeading[] =
  REVOLVING_LINE_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const REVOLVING_LINE_POST: BlogPostMeta = {
  slug: REVOLVING_LINE_SLUG,
  metaTitle: "Revolving Line of Credit for SaaS: How It Works",
  h1: "Revolving Line of Credit for SaaS",
  description:
    "How a revolving line of credit works for SaaS companies, how it fits uneven cash flow and slow government payments, and how to plan for renewal.",
  category: "Growth capital",
  date: REVOLVING_LINE_DATE,
  updated: REVOLVING_LINE_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-revolving-line-hero.jpg",
  ogImage: `/og/blog-${REVOLVING_LINE_SLUG}.jpg`,
  breadcrumbsTitle: "Revolving Line of Credit for SaaS",
};

const TERM_LOAN_AMORTIZING_SLUG =
  "bullet-loan-vs-amortizing-loan-software-companies";

const TERM_LOAN_AMORTIZING_DATE = "2026-10-20";

const TERM_LOAN_AMORTIZING_H2_TEXTS = [
  "Two ways to repay the same loan",
  "When to use a bullet loan and when to use an amortizing loan",
  "How an amortizing loan works",
  "How a bullet loan works",
  "How a balloon loan works",
  "Planning for repayment at maturity",
  "What slow government payment means for repayment",
  "Bullet loan vs amortizing loan at a glance",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const TERM_LOAN_AMORTIZING_HEADINGS: BlogHeading[] =
  TERM_LOAN_AMORTIZING_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const TERM_LOAN_AMORTIZING_POST: BlogPostMeta = {
  slug: TERM_LOAN_AMORTIZING_SLUG,
  metaTitle: "Bullet Loan vs Amortizing Loan for Software Companies",
  h1: "Bullet Loans vs Amortizing Loans for Software Companies",
  description:
    "Bullet loan vs amortizing loan: when each one fits a software company, based on the shape of your cash flow and when you expect cash to arrive.",
  category: "Growth capital",
  date: TERM_LOAN_AMORTIZING_DATE,
  updated: TERM_LOAN_AMORTIZING_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-term-loan-amortizing-hero.jpg",
  ogImage: `/og/blog-${TERM_LOAN_AMORTIZING_SLUG}.jpg`,
  breadcrumbsTitle: "Bullet Loan vs Amortizing Loan",
};

const META_CRUX_AI_GOOGLE_TPU_LEASE_SLUG = "meta-crux-ai-google-tpu-lease";

const META_CRUX_AI_GOOGLE_TPU_LEASE_DATE = "2026-12-02";

const META_CRUX_AI_GOOGLE_TPU_LEASE_H2_TEXTS = [
  "What exactly did Bloomberg report?",
  "What is Crux AI, and how is it paid for?",
  "What is a chip lease, and how does it differ from buying?",
  "Why do companies lease instead of building or buying?",
  "What can a GovTech software CEO take from this?",
  "Where do you go from here?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const META_CRUX_AI_GOOGLE_TPU_LEASE_HEADINGS: BlogHeading[] =
  META_CRUX_AI_GOOGLE_TPU_LEASE_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const META_CRUX_AI_GOOGLE_TPU_LEASE_POST: BlogPostMeta = {
  slug: META_CRUX_AI_GOOGLE_TPU_LEASE_SLUG,
  metaTitle: "Meta's Reported Google Chip Lease With Crux AI, Explained",
  h1: "What Does Meta's Reported Google Chip Lease Mean for a Software CEO?",
  description:
    "Bloomberg reports Meta is nearing a deal to lease Google TPUs from Crux AI. Here is what a chip lease is and how leasing, buying and equity differ.",
  category: "Growth capital",
  date: META_CRUX_AI_GOOGLE_TPU_LEASE_DATE,
  updated: META_CRUX_AI_GOOGLE_TPU_LEASE_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-meta-crux-ai-google-tpu-lease-hero.jpg",
  ogImage: `/og/blog-${META_CRUX_AI_GOOGLE_TPU_LEASE_SLUG}.jpg`,
  breadcrumbsTitle: "Meta Crux AI Google TPU Lease",
};

const HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_SLUG =
  "how-coreweave-finances-gpus-one-contract-one-loan-company";

const HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_DATE =
  "2026-12-16";

const HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_H2_TEXTS = [
  "What changed between CoreWeave's first loan and its latest?",
  "Is the low rate about CoreWeave or about the loan?",
  "What does a loan lean on, if not on CoreWeave?",
  "Does the parent stand behind each loan?",
  "Who is the payer behind each loan?",
  "What does a lower credit spread give up?",
  "Where does DDTL 4.5 stand today?",
  "How does this differ from the deals we have covered?",
  "What can a software CEO take from this?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_HEADINGS: BlogHeading[] =
  HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_POST: BlogPostMeta =
  {
    slug: HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_SLUG,
    metaTitle: "Why CoreWeave's GPU Loan Rates Vary, Explained",
    h1: "Why Does CoreWeave Pay So Differently on Its GPU Loans?",
    description:
      "CoreWeave paid 962 basis points over SOFR in 2023 and 225 in 2026. See why we think the payer behind a loan sets its rate.",
    category: "Growth capital",
    date: HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_DATE,
    updated: HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-how-coreweave-finances-gpus-one-contract-one-loan-company-hero.jpg",
    ogImage: `/og/blog-${HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_SLUG}.jpg`,
    breadcrumbsTitle: "CoreWeave GPU Loan Rates",
  };

const NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_SLUG =
  "nvidia-revenue-sharing-cloud-providers-ai-financing";

const NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_DATE =
  "2026-12-18";

const NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_H2_TEXTS = [
  "What is Nvidia proposing to cloud providers?",
  "Who owns the servers today, and why does that matter for financing?",
  "Can a cloud provider pledge servers it does not own?",
  "Who gets paid first from each rented hour?",
  "Will every cloud provider finance AI the same way?",
  "What happens if GPU rental prices fall?",
  "How does this differ from Nvidia's July revenue sharing model?",
  "What can a software CEO take from this?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_HEADINGS: BlogHeading[] =
  NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_POST: BlogPostMeta =
  {
    slug: NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_SLUG,
    metaTitle:
      "Nvidia's Cloud Revenue Sharing and AI Financing, Explained",
    h1: "What Does Nvidia Owning the Servers Mean for AI Buildout Financing?",
    description:
      "Bloomberg reported that Nvidia proposed keeping the servers cloud providers rent out and taking about the first $5 an hour. What that means for financing.",
    category: "Growth capital",
    date: NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_DATE,
    updated: NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-nvidia-revenue-sharing-cloud-providers-ai-financing-hero.jpg",
    ogImage: `/og/blog-${NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_SLUG}.jpg`,
    breadcrumbsTitle: "Nvidia Cloud Revenue Sharing and AI Financing",
  };

const APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_SLUG =
  "applied-digital-coreweave-data-center-notes-tenant-borrower";

const APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_DATE =
  "2026-12-30";

const APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_H2_TEXTS = [
  "Who owed the rent when investors bought the notes?",
  "What did the note holders buy?",
  "What happens if a building is late or the tenant wants out?",
  "What changed on March 30, 2026?",
  "Why would a tenant move its lease into a company that also borrows?",
  "What is a springing guaranty, and when does it wake up?",
  "Who stands behind the rent now?",
  "Where do things stand, and what do the filings not tell us?",
  "How is this different from the other deals we have covered?",
  "What can a software CEO take from this?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_HEADINGS: BlogHeading[] =
  APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_POST: BlogPostMeta =
  {
    slug: APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_SLUG,
    metaTitle: "Who Backs the Rent on Applied Digital's Notes?",
    h1: "Who Really Stands Behind the Rent on Applied Digital's $2.35 Billion Notes?",
    description:
      "An Applied Digital unit sold $2.35 billion of notes. Four months later the tenant moved leases into a borrower. See what stands behind the rent.",
    category: "AI buildout SPVs",
    date: APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_DATE,
    updated: APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_SLUG}.jpg`,
    breadcrumbsTitle: "Applied Digital Notes and CoreWeave Tenant",
  };

const HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_SLUG =
  "how-do-you-choose-a-growth-capital-provider-for-a-b2b-software-company";

const HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_DATE =
  "2027-01-02";

const HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_H2_TEXTS =
  [
    "The direct answer",
    "How do you choose a growth capital provider for a B2B software company?",
    "What is growth capital?",
    "Does the provider invest in companies like yours?",
    "Will you be comfortable working with the provider?",
    "What will a growth capital provider want to see from your company?",
    "How can you learn how a provider works with founders?",
    "What should you work out first before you talk with growth capital providers?",
    "What is the next step if you want capital to keep growing?",
    "Frequently asked questions",
    "About Lambda Capital",
  ] as const;

export const HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_HEADINGS: BlogHeading[] =
  HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_POST: BlogPostMeta =
  {
    slug: HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_SLUG,
    metaTitle:
      "How Do You Choose a Growth Capital Provider for a B2B Software Company?",
    h1: "How Do You Choose a Growth Capital Provider for a B2B Software Company?",
    description:
      "Choosing a growth capital provider starts with fit: industry, stage, size, and how you work together. Lambda Capital explains what B2B software founders can check.",
    category: "Venture stalled founder series",
    date: HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_DATE,
    updated: HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_SLUG}.jpg`,
    breadcrumbsTitle: "Choosing a Growth Capital Provider",
  };

const HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG =
  "how-does-nondilutive-financing-compare-with-growth-capital-for-b2b-software-companies";

const HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE =
  "2027-01-01";

const HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_H2_TEXTS =
  [
    "The direct answer",
    "How does nondilutive financing compare with growth capital for B2B software companies?",
    "What is nondilutive financing?",
    "What forms can nondilutive financing take?",
    "What is growth capital?",
    "When does each option fit your B2B software company?",
    "What should you work out first before you compare nondilutive financing and growth capital?",
    "What is the next step if you want capital to keep growing?",
    "Frequently asked questions",
    "About Lambda Capital",
  ] as const;

export const HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS: BlogHeading[] =
  HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST: BlogPostMeta =
  {
    slug: HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG,
    metaTitle:
      "How Does Nondilutive Financing Compare with Growth Capital for B2B Software Companies?",
    h1: "How Does Nondilutive Financing Compare with Growth Capital for B2B Software Companies?",
    description:
      "Nondilutive financing and growth capital are alternatives to venture capital for B2B software companies. Lambda Capital explains how each works and when each may fit.",
    category: "Venture stalled founder series",
    date: HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE,
    updated:
      HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG}.jpg`,
    breadcrumbsTitle: "Nondilutive Financing vs Growth Capital",
  };

const HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG =
  "how-does-revenue-based-financing-compare-with-growth-capital-for-b2b-software-companies";

const HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE =
  "2026-12-31";

const HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_H2_TEXTS =
  [
    "The direct answer",
    "How does revenue based financing compare with growth capital for B2B software companies?",
    "What is revenue based financing?",
    "How does a company pay back revenue based financing?",
    "What is growth capital?",
    "When does each option fit your B2B software company?",
    "What should you work out first before you compare revenue based financing and growth capital?",
    "What is the next step if you want capital to keep growing?",
    "Frequently asked questions",
    "About Lambda Capital",
  ] as const;

export const HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS: BlogHeading[] =
  HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST: BlogPostMeta =
  {
    slug: HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG,
    metaTitle:
      "How Does Revenue Based Financing Compare with Growth Capital for B2B Software Companies?",
    h1: "How Does Revenue Based Financing Compare with Growth Capital for B2B Software Companies?",
    description:
      "Revenue based financing and growth capital are alternatives to venture capital for B2B software companies. Lambda Capital explains how each works and when each may fit.",
    category: "Venture stalled founder series",
    date: HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE,
    updated:
      HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG}.jpg`,
    breadcrumbsTitle: "Revenue Based Financing vs Growth Capital",
  };

const HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG =
  "how-does-cdfi-financing-compare-with-growth-capital-for-b2b-software-companies";

const HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE =
  "2026-12-29";

const HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_H2_TEXTS =
  [
    "The direct answer",
    "How does CDFI financing compare with growth capital for B2B software companies?",
    "What is a CDFI?",
    "What does a CDFI provide to businesses?",
    "How do you find a CDFI that serves your area?",
    "When does each option fit your B2B software company?",
    "What should you work out first before you compare CDFI financing and growth capital?",
    "What is the next step if you want capital to keep growing?",
    "Frequently asked questions",
    "About Lambda Capital",
  ] as const;

export const HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS: BlogHeading[] =
  HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST: BlogPostMeta =
  {
    slug: HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG,
    metaTitle:
      "How Does CDFI Financing Compare with Growth Capital for B2B Software Companies?",
    h1: "How Does CDFI Financing Compare with Growth Capital for B2B Software Companies?",
    description:
      "CDFI financing and growth capital are alternatives to venture capital for B2B software companies. Lambda Capital explains how each works and when each may fit.",
    category: "Growth capital",
    date: HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE,
    updated:
      HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG}.jpg`,
    breadcrumbsTitle: "CDFI Financing vs Growth Capital for B2B Software",
  };

const HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG =
  "how-does-ssbci-funding-compare-with-growth-capital-for-b2b-software-companies";

const HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE =
  "2026-12-28";

const HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_H2_TEXTS =
  [
    "The direct answer",
    "How does SSBCI funding compare with growth capital for B2B software companies?",
    "What is SSBCI?",
    "What forms can SSBCI funding take?",
    "How do you find the SSBCI programs where your company is based?",
    "When does each option fit your B2B software company?",
    "What should you work out first before you compare SSBCI funding and growth capital?",
    "What is the next step if you want capital to keep growing?",
    "Frequently asked questions",
    "About Lambda Capital",
  ] as const;

export const HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS: BlogHeading[] =
  HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST: BlogPostMeta =
  {
    slug: HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG,
    metaTitle:
      "How Does SSBCI Funding Compare with Growth Capital for B2B Software Companies?",
    h1: "How Does SSBCI Funding Compare with Growth Capital for B2B Software Companies?",
    description:
      "SSBCI funding and growth capital are alternatives to venture capital for B2B software companies. Lambda Capital explains how each works and when each may fit.",
    category: "Growth capital",
    date: HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE,
    updated:
      HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG}.jpg`,
    breadcrumbsTitle: "SSBCI Funding vs Growth Capital for B2B Software",
  };

const HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG =
  "how-does-sbic-financing-compare-with-growth-capital-for-b2b-software-companies";

const HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE =
  "2026-12-27";

const HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_H2_TEXTS =
  [
    "The direct answer",
    "How does SBIC financing compare with growth capital for B2B software companies?",
    "What is an SBIC?",
    "What forms can SBIC financing take?",
    "Which companies do SBICs invest in?",
    "When does each option fit your B2B software company?",
    "What should you work out first before you compare SBIC financing and growth capital?",
    "What is the next step if you want capital to keep growing?",
    "Frequently asked questions",
    "About Lambda Capital",
  ] as const;

export const HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS: BlogHeading[] =
  HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST: BlogPostMeta =
  {
    slug: HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG,
    metaTitle:
      "How Does SBIC Financing Compare with Growth Capital for B2B Software Companies?",
    h1: "How Does SBIC Financing Compare with Growth Capital for B2B Software Companies?",
    description:
      "SBIC financing and growth capital are alternatives to venture capital for B2B software companies. See how each works and when each may fit.",
    category: "Growth capital",
    date: HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE,
    updated:
      HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG}.jpg`,
    breadcrumbsTitle: "SBIC Financing vs Growth Capital for B2B Software",
  };

const WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_SLUG =
  "which-alternative-to-venture-capital-fits-your-b2b-software-company";

const WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_DATE =
  "2026-12-26";

const WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_H2_TEXTS =
  [
    "The direct answer",
    "Which alternative to venture capital fits your B2B software company?",
    "What is revenue based financing?",
    "What is venture debt?",
    "What is growth capital?",
    "How do revenue based financing, venture debt, and growth capital compare?",
    "What should you work out first before you compare alternatives?",
    "What is the next step if you want capital to keep growing?",
    "Frequently asked questions",
    "About Lambda Capital",
  ] as const;

export const WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_HEADINGS: BlogHeading[] =
  WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_POST: BlogPostMeta =
  {
    slug: WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_SLUG,
    metaTitle:
      "Which Alternative to Venture Capital Fits Your B2B Software Company?",
    h1: "Which Alternative to Venture Capital Fits Your B2B Software Company?",
    description:
      "Alternatives to venture capital for B2B software founders, compared: revenue based financing, venture debt, and growth capital, and the problem each tends to fit.",
    category: "Growth capital",
    date: WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_DATE,
    updated:
      WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_SLUG}.jpg`,
    breadcrumbsTitle: "Venture Capital Alternatives for B2B Software",
  };

const SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_SLUG =
  "should-your-growth-plan-follow-the-venture-fund-cycle";

const SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_DATE =
  "2026-12-25";

const SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_H2_TEXTS = [
  "The direct answer",
  "Should your growth plan follow the venture fund cycle?",
  "What does an SEC staff report say about how VC works?",
  "Does how venture funds work set the pace for your growth plan?",
  "What can you still choose if your growth plan does not follow the venture fund cycle?",
  "What should you work out first for your own growth plan?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_HEADINGS: BlogHeading[] =
  SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_POST: BlogPostMeta =
  {
    slug: SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_SLUG,
    metaTitle: "Should Your Growth Plan Follow the Venture Fund Cycle?",
    h1: "Should Your Growth Plan Follow the Venture Fund Cycle?",
    description:
      "An SEC staff report says that after proceeds are distributed to investors, many investors invest in new funds. Your growth plan need not follow that cycle.",
    category: "Growth capital",
    date: SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_DATE,
    updated: SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_SLUG}.jpg`,
    breadcrumbsTitle: "Venture Fund Cycle and Your Growth Plan",
  };

const IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_SLUG =
  "is-capital-planned-for-venture-funds-money-for-your-company";

const IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_DATE =
  "2026-12-24";

const IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_H2_TEXTS = [
  "The direct answer",
  "Is capital planned for venture funds money for your company?",
  "What does an SEC staff report say about capital planned for venture funds?",
  "Do plans to invest more capital into venture funds say anything about your company?",
  "What can you still choose if investors plan to put more capital into venture funds?",
  "What should you work out first if investors plan to put more capital into venture funds?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_HEADINGS: BlogHeading[] =
  IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_POST: BlogPostMeta =
  {
    slug: IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_SLUG,
    metaTitle:
      "Is Capital Planned for Venture Funds Money for Your Company?",
    h1: "Is Capital Planned for Venture Funds Money for Your Company?",
    description:
      "An SEC staff report: a larger share of investors reported that they planned to invest more capital into VC funds in 2025. That is not money for your company.",
    category: "Growth capital",
    date: IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_DATE,
    updated: IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_SLUG}.jpg`,
    breadcrumbsTitle: "Venture Fund Plans and Your Company",
  };

const GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_SLUG =
  "google-backstop-terawulf-fluidstack-data-center-notes";

const GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_DATE =
  "2026-12-23";

const GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_H2_TEXTS = [
  "What was happening at Lake Mariner between April and July 2026?",
  "Who is on the hook, and from when?",
  "What does Google's backstop promise?",
  "What did Google get, and why is it pledged?",
  "What switched on in July 2026?",
  "How is this different from the deals we have covered?",
  "What can a software CEO take from this?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_HEADINGS: BlogHeading[] =
  GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_POST: BlogPostMeta =
  {
    slug: GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_SLUG,
    metaTitle: "When Google's Backstop Starts at TeraWulf, Explained",
    h1: "When Does Google's Backstop Switch On at TeraWulf's Lake Mariner?",
    description:
      "TeraWulf sold $3.2 billion of notes. Google's backstop on the Fluidstack leases starts lease by lease. See who stands behind the rent, and when.",
    category: "Growth capital",
    date: GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_DATE,
    updated: GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_SLUG}.jpg`,
    breadcrumbsTitle: "Google Backstop at TeraWulf Lake Mariner",
  };

const ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_SLUG =
  "are-down-rounds-at-record-high-levels-a-sign-about-your-company";

const ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_DATE =
  "2026-12-22";

const ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_H2_TEXTS =
  [
    "The direct answer",
    "Are down rounds at record high levels a sign about your company?",
    "What does an SEC staff report say about down rounds?",
    "Does a market of record high down rounds say anything about your company?",
    "What can you still choose if down rounds are at record high levels?",
    "What should you work out first if down rounds are at record high levels?",
    "What is the next step if you want capital to keep growing?",
    "Frequently asked questions",
    "About Lambda Capital",
  ] as const;

export const ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_HEADINGS: BlogHeading[] =
  ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_POST: BlogPostMeta =
  {
    slug: ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_SLUG,
    metaTitle:
      "Are Down Rounds at Record High Levels a Sign About Your Company?",
    h1: "Are Down Rounds at Record High Levels a Sign About Your Company?",
    description:
      "An SEC staff report says down rounds reached record high levels. Record high down rounds in the market are not a sign about your company.",
    category: "Growth capital",
    date: ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_DATE,
    updated: ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_SLUG}.jpg`,
    breadcrumbsTitle: "Record High Down Rounds and Your Company",
  };

const DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_SLUG =
  "do-bigger-venture-deals-change-how-you-fund-growth";

const DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_DATE = "2026-12-21";

const DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_H2_TEXTS = [
  "The direct answer",
  "Do bigger venture deals change how you fund growth?",
  "What does an SEC staff report say about venture deal sizes?",
  "Does a market of bigger venture deals say anything about your company?",
  "What can you still choose if venture deals are getting bigger?",
  "What should you work out first if venture deals are getting bigger?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_HEADINGS: BlogHeading[] =
  DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_POST: BlogPostMeta =
  {
    slug: DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_SLUG,
    metaTitle: "Do Bigger Venture Deals Change How You Fund Growth?",
    h1: "Do Bigger Venture Deals Change How You Fund Growth?",
    description:
      "An SEC staff report says deal sizes continued to increase across funding stages. Bigger venture deals in the market do not decide how a company funds growth.",
    category: "Growth capital",
    date: DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_DATE,
    updated: DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_SLUG}.jpg`,
    breadcrumbsTitle: "Bigger Venture Deals and Growth Funding",
  };

const HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_SLUG =
  "how-do-you-keep-growing-if-your-company-is-years-old-and-venture-rounds-stop";

const HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_DATE =
  "2026-12-20";

const HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_H2_TEXTS =
  [
    "The direct answer",
    "What does it mean if your company is years old and venture rounds stop?",
    "What does an SEC staff report say about the age of companies raising a later venture round?",
    "What does an SEC staff resource say about VC funds and a company's growth life cycle?",
    "What can you still choose if your company is years old and venture rounds stop?",
    "What should you work out first if your company is years old and venture rounds stop?",
    "What is the next step if you want capital to keep growing?",
    "Frequently asked questions",
    "About Lambda Capital",
  ] as const;

export const HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_HEADINGS: BlogHeading[] =
  HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_POST: BlogPostMeta =
  {
    slug: HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_SLUG,
    metaTitle: "Years Old and Venture Rounds Stop? How to Keep Growing",
    h1: "How Do You Keep Growing If Your Company Is Years Old and Venture Rounds Stop?",
    description:
      "Companies raising a later venture round can be years old. Your company's age and the next venture round are separate questions.",
    category: "Growth capital",
    date: HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_DATE,
    updated:
      HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage: `/blog/featured-${HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_SLUG}-hero.jpg`,
    ogImage: `/og/blog-${HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_SLUG}.jpg`,
    breadcrumbsTitle: "Years Old, Venture Rounds Stop",
  };

const WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_SLUG =
  "what-if-you-have-customers-and-the-next-venture-round-is-not-coming";

const WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_DATE =
  "2026-12-19";

const WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_H2_TEXTS =
  [
    "The direct answer",
    "What does it mean if you have customers and the next venture round is not coming?",
    "What does an SEC staff glossary say Series A often supports?",
    "What may capital in a seed round be used for?",
    "What can you still choose if you have customers and the next round is not coming?",
    "What should you work out first if you have customers and the next round is not coming?",
    "What is the next step if you want capital to keep growing?",
    "Frequently asked questions",
    "About Lambda Capital",
  ] as const;

export const WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_HEADINGS: BlogHeading[] =
  WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_POST: BlogPostMeta =
  {
    slug: WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_SLUG,
    metaTitle: "Customers but the Next Venture Round Is Not Coming?",
    h1: "What If You Have Customers and the Next Venture Round Is Not Coming?",
    description:
      "Having customers is not the same as having the next venture round. See what an SEC staff glossary says Series A often supports.",
    category: "Growth capital",
    date: WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_DATE,
    updated:
      WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-what-if-you-have-customers-and-the-next-venture-round-is-not-coming-hero.jpg",
    ogImage: `/og/blog-${WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_SLUG}.jpg`,
    breadcrumbsTitle: "Customers, Next Round Not Coming",
  };

const WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_SLUG =
  "what-if-you-are-still-growing-and-the-next-venture-round-is-not-coming";

const WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_DATE =
  "2026-12-18";

const WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_H2_TEXTS =
  [
    "The direct answer",
    "What does it mean if you are still growing and the next venture round is not coming?",
    "What does the SEC staff report say about mature businesses and growth?",
    "What does a later venture round often support?",
    "What can you still choose if you are still growing and the next round is not coming?",
    "What should you work out first if you are still growing and the next round is not coming?",
    "What is the next step if you want capital to keep growing?",
    "Frequently asked questions",
    "About Lambda Capital",
  ] as const;

export const WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_HEADINGS: BlogHeading[] =
  WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_POST: BlogPostMeta =
  {
    slug: WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_SLUG,
    metaTitle: "Still Growing but the Next Venture Round Is Not Coming?",
    h1: "What If You Are Still Growing and the Next Venture Round Is Not Coming?",
    description:
      "An SEC staff report says mature businesses are generally growing. See what you can still choose if the next venture round is not coming.",
    category: "Growth capital",
    date: WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_DATE,
    updated:
      WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-what-if-you-are-still-growing-and-the-next-venture-round-is-not-coming-hero.jpg",
    ogImage: `/og/blog-${WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_SLUG}.jpg`,
    breadcrumbsTitle: "Still Growing, Next Round Not Coming",
  };

const WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_SLUG =
  "what-happens-if-you-dont-get-all-the-funding-you-asked-for";

const WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_DATE =
  "2026-12-17";

const WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_H2_TEXTS = [
  "The direct answer",
  "What does it mean if you don't get all the funding you asked for?",
  "Is it common not to get all the funding you asked for?",
  "Is not getting all the funding you asked for a verdict on your company?",
  "What can you still choose if the funding you asked for is not all coming?",
  "What should you work out first if you don't get all the funding you asked for?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_HEADINGS: BlogHeading[] =
  WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_POST: BlogPostMeta =
  {
    slug: WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_SLUG,
    metaTitle:
      "What Happens If You Don't Get All the Funding You Asked For?",
    h1: "What Happens If You Don't Get All the Funding You Asked For?",
    description:
      "Many small businesses did not get all the funding they asked for. See what that does and does not mean for your company.",
    category: "Growth capital",
    date: WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_DATE,
    updated: WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-what-happens-if-you-dont-get-all-the-funding-you-asked-for-hero.jpg",
    ogImage: `/og/blog-${WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_SLUG}.jpg`,
    breadcrumbsTitle: "Don't Get All the Funding You Asked For",
  };

const WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_SLUG =
  "what-happens-to-your-valuation-if-you-stop-raising";

const WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_DATE =
  "2026-12-15";

const WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_H2_TEXTS = [
  "The direct answer",
  "What is a valuation?",
  "How is a valuation tied to a funding round?",
  "What happens to your valuation if you stop raising?",
  "Is stopping raising the same as a down round?",
  "What should you work out first if you stop raising?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_HEADINGS: BlogHeading[] =
  WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_POST: BlogPostMeta =
  {
    slug: WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_SLUG,
    metaTitle: "What Happens to Your Valuation If You Stop Raising?",
    h1: "What Happens to Your Valuation If You Stop Raising?",
    description:
      "A valuation is the worth of a company. See what happens to your valuation if you stop raising, and why that is not a down round.",
    category: "Growth capital",
    date: WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_DATE,
    updated: WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-what-happens-to-your-valuation-if-you-stop-raising-hero.jpg",
    ogImage: `/og/blog-${WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_SLUG}.jpg`,
    breadcrumbsTitle: "Valuation If You Stop Raising",
  };

const WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_SLUG =
  "what-if-your-existing-investors-dont-follow-on";

const WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_DATE = "2026-12-14";

const WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_H2_TEXTS = [
  "The direct answer",
  "What is a follow on?",
  "Do venture funds invest again in companies they already back?",
  "What if your existing investors don't follow on?",
  "Does that mean your company is the problem?",
  "What does the SEC data show about money for existing portfolio companies?",
  "What should you work out first if your existing investors are not following on?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_HEADINGS: BlogHeading[] =
  WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_POST: BlogPostMeta = {
  slug: WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_SLUG,
  metaTitle: "What If Your Existing Investors Don't Follow On?",
  h1: "What If Your Existing Investors Don't Follow On?",
  description:
    "A follow on is when investors who already back you put in more money. See what does and does not change if your investors do not follow on.",
  category: "Growth capital",
  date: WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_DATE,
  updated: WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-what-if-your-existing-investors-dont-follow-on-hero.jpg",
  ogImage: `/og/blog-${WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_SLUG}.jpg`,
  breadcrumbsTitle: "Existing Investors Don't Follow On",
};

const HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_SLUG =
  "how-do-you-fund-growth-without-another-venture-round";

const HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_DATE =
  "2026-12-13";

const HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_H2_TEXTS = [
  "The direct answer",
  "How do you fund growth without another venture round?",
  "Is paying for growth the same as keeping the company running?",
  "Can profit fund your growth?",
  "What if companies stay private longer?",
  "What should you work out first if you want to grow without another venture round?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_HEADINGS: BlogHeading[] =
  HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST: BlogPostMeta =
  {
    slug: HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_SLUG,
    metaTitle:
      "How Do You Fund Growth Without Another Venture Round?",
    h1: "How Do You Fund Growth Without Another Venture Round?",
    description:
      "Growth money can come from profit you keep, from customers, or from outside capital. See the places it can come from and what to work out first.",
    category: "Growth capital",
    date: HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_DATE,
    updated: HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-how-do-you-fund-growth-without-another-venture-round-hero.jpg",
    ogImage: `/og/blog-${HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_SLUG}.jpg`,
    breadcrumbsTitle: "Fund Growth Without Another Venture Round",
  };

const WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_SLUG =
  "why-is-it-taking-longer-to-raise-a-venture-round";

const WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_DATE = "2026-12-12";

const WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_H2_TEXTS = [
  "The direct answer",
  "Why is it taking longer to raise a venture round?",
  "What does the SEC data show about venture deals?",
  "Why do venture funds need to raise money too?",
  "Why does it matter if limited partners are not getting their money back?",
  "Does a slow venture market mean your company is the problem?",
  "What should you work out first when venture rounds are taking longer?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_HEADINGS: BlogHeading[] =
  WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_POST: BlogPostMeta = {
  slug: WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_SLUG,
  metaTitle: "Why Is It Taking Longer to Raise a Venture Round?",
  h1: "Why Is It Taking Longer to Raise a Venture Round?",
  description:
    "SEC staff data shows more time between venture rounds and slower fund raising. See what the numbers say and what to work out first.",
  category: "Growth capital",
  date: WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_DATE,
  updated: WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-why-is-it-taking-longer-to-raise-a-venture-round-hero.jpg",
  ogImage: `/og/blog-${WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_SLUG}.jpg`,
  breadcrumbsTitle: "Why Venture Rounds Take Longer",
};

const WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_SLUG =
  "what-happens-to-your-company-if-an-investor-sells-its-shares";

const WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_DATE =
  "2026-12-11";

const WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_H2_TEXTS = [
  "The direct answer",
  "What happens to your company if an investor sells its shares?",
  "Does your ownership change if an investor sells its shares?",
  "Can an investor sell its shares whenever it wants?",
  "Why would an investor sell its shares?",
  "What should you do first if an investor says it wants to sell?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_HEADINGS: BlogHeading[] =
  WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_POST: BlogPostMeta =
  {
    slug: WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_SLUG,
    metaTitle:
      "What Happens to Your Company If an Investor Sells Its Shares?",
    h1: "What Happens to Your Company If an Investor Sells Its Shares?",
    description:
      "When an investor sells its shares, the shares change owners. See what that does, and does not, change for your company and your cap table.",
    category: "Growth capital",
    date: WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_DATE,
    updated: WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-what-happens-to-your-company-if-an-investor-sells-its-shares-hero.jpg",
    ogImage: `/og/blog-${WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_SLUG}.jpg`,
    breadcrumbsTitle: "Investor Sells Its Shares",
  };

const CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_SLUG =
  "can-a-venture-backed-software-company-get-sbir-funding";

const CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_DATE =
  "2026-12-10";

const CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_H2_TEXTS = [
  "The direct answer",
  "Can a venture backed software company get SBIR funding?",
  "What is SBIR, and who pays for it?",
  "Can a venture fund own part of a company that gets SBIR funding?",
  "What if venture funds own most of your company?",
  "What does SBIR pay for, and what changed in 2026?",
  "What should you work out first before you look at SBIR?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_HEADINGS: BlogHeading[] =
  CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_POST: BlogPostMeta =
  {
    slug: CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_SLUG,
    metaTitle:
      "Can a Venture Backed Software Company Get SBIR Funding?",
    h1: "Can a Venture Backed Software Company Get SBIR Funding?",
    description:
      "Maybe. SBIR funds research at small businesses, and ownership, size, and agency all matter. See what the federal rules say, in plain words.",
    category: "Growth capital",
    date: CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_DATE,
    updated: CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-can-a-venture-backed-software-company-get-sbir-funding-hero.jpg",
    ogImage: `/og/blog-${CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_SLUG}.jpg`,
    breadcrumbsTitle: "SBIR Funding for Venture Backed Companies",
  };

const WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_SLUG =
  "who-owns-abilene-ai-data-center-crusoe-blue-owl-joint-venture";

const WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_DATE =
  "2026-12-09";

const WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_H2_TEXTS = [
  "Who owns the Abilene data center?",
  "Who is who in the Abilene deal?",
  "Why are the buildings held in separate companies?",
  "How were the first two buildings paid for?",
  "What does the lease say?",
  "How is this different from Meta's Hyperion deal?",
  "What do the public filings not tell us?",
  "What can a software CEO take from this?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_HEADINGS: BlogHeading[] =
  WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_POST: BlogPostMeta =
  {
    slug: WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_SLUG,
    metaTitle:
      "Who Owns the Abilene AI Data Center? The Joint Venture, Explained",
    h1: "Who Owns the Abilene AI Data Center? How the Crusoe and Blue Owl Joint Venture Works",
    description:
      "Crusoe, Blue Owl and Primary Digital announced a $15 billion joint venture for Abilene, with Oracle as tenant. See who owns what and how it was paid for.",
    category: "Growth capital",
    date: WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_DATE,
    updated: WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-who-owns-abilene-ai-data-center-crusoe-blue-owl-joint-venture-hero.jpg",
    ogImage: `/og/blog-${WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_SLUG}.jpg`,
    breadcrumbsTitle: "Abilene AI Data Center Joint Venture",
  };

const WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_SLUG =
  "who-can-invest-in-your-company-if-venture-funds-wont";

const WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_DATE =
  "2026-12-08";

const WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_H2_TEXTS = [
  "The direct answer",
  "Who can invest in your company if venture funds won't?",
  "What is an angel investor?",
  "What is a venture capital fund, and how is it built?",
  "What is a private equity fund?",
  "Do rules limit who can invest in your company?",
  "What should you work out first before you look at a new kind of investor?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_HEADINGS: BlogHeading[] =
  WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST: BlogPostMeta =
  {
    slug: WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_SLUG,
    metaTitle:
      "Who Can Invest in Your Company If Venture Funds Won't?",
    h1: "Who Can Invest in Your Company If Venture Funds Won't?",
    description:
      "Venture funds are one kind of investor. Learn who angel investors and private equity funds are, what rules apply, and what to work out first.",
    category: "Growth capital",
    date: WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_DATE,
    updated: WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-who-can-invest-in-your-company-if-venture-funds-wont-hero.jpg",
    ogImage: `/og/blog-${WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_SLUG}.jpg`,
    breadcrumbsTitle: "Investors If Venture Funds Won't",
  };

const AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_SLUG =
  "amazon-blackstone-data-center-sale-leaseback-joint-venture";

const AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_DATE =
  "2026-12-08";

const AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_H2_TEXTS = [
  "What did Amazon and Blackstone agree to?",
  "How does the joint venture work, step by step?",
  "What is a sale leaseback, and why do companies do it?",
  "Why would Amazon sell its own data centers?",
  "Who owns what, and who pays for what?",
  "What are the risks and open questions?",
  "How is this different from Meta's Hyperion deal?",
  "What can a software CEO take from this?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_HEADINGS: BlogHeading[] =
  AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST: BlogPostMeta =
  {
    slug: AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_SLUG,
    metaTitle: "Amazon's $5 Billion Data Center Sale Leaseback, Explained",
    h1: "How Does Amazon's $5 Billion Data Center Sale Leaseback With Blackstone Work?",
    description:
      "Amazon agreed to sell 75.1 percent of two data center campuses to Blackstone's trust and lease them back. Here is how the deal works, step by step.",
    category: "Growth capital",
    date: AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_DATE,
    updated: AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-amazon-blackstone-data-center-sale-leaseback-joint-venture-hero.jpg",
    ogImage: `/og/blog-${AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_SLUG}.jpg`,
    breadcrumbsTitle: "Amazon Blackstone Data Center Sale Leaseback",
  };

const COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_SLUG =
  "coreweave-gpu-loan-spv-lower-rate-than-bonds";

const COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_DATE = "2026-12-08";

const COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_H2_TEXTS = [
  "What did CoreWeave disclose about the new loan?",
  "What do Fitch and Bloomberg add?",
  "Why is the loan rated so far above CoreWeave?",
  "How does the escrow work?",
  "How does the rate compare with CoreWeave's earlier loans?",
  "What does this setup give up?",
  "What do the filings and reports not tell us?",
  "How does this connect to deals we have covered?",
  "What can a software CEO take from this?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_HEADINGS: BlogHeading[] =
  COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_POST: BlogPostMeta = {
  slug: COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_SLUG,
  metaTitle: "CoreWeave's New GPU Loan and Its Ratings, Explained",
  h1: "Why Does CoreWeave's New GPU Loan Carry a Lower Rate Than Its Bonds?",
  description:
    "CoreWeave's GPU loan of $4.347 billion has reached closing. Fitch rated it A minus, well above CoreWeave itself. Here is what backs it.",
  category: "Growth capital",
  date: COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_DATE,
  updated: COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-coreweave-gpu-loan-spv-lower-rate-than-bonds-hero.jpg",
  ogImage: `/og/blog-${COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_SLUG}.jpg`,
  breadcrumbsTitle: "CoreWeave GPU Loan SPV",
};

const WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_SLUG =
  "what-does-a-down-round-do-to-your-ownership";

const WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_DATE = "2026-12-07";

const WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_H2_TEXTS = [
  "The direct answer",
  "What is a down round?",
  "How is a down round different from a flat round or an up round?",
  "Why does a lower price per share mean more new shares?",
  "What does a down round do to your share of the company?",
  "Do you lose any shares in a down round?",
  "What should you do first if a down round is on the table?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_HEADINGS: BlogHeading[] =
  WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_POST: BlogPostMeta = {
  slug: WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_SLUG,
  metaTitle: "What Does a Down Round Do to Your Ownership?",
  h1: "What Does a Down Round Do to Your Ownership?",
  description:
    "A down round sells new shares at a lower price per share, so the same money buys more shares. See what that does to your ownership, with an example.",
  category: "Growth capital",
  date: WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_DATE,
  updated: WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-what-does-a-down-round-do-to-your-ownership-hero.jpg",
  ogImage: `/og/blog-${WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_SLUG}.jpg`,
  breadcrumbsTitle: "Down Round and Your Ownership",
};

const WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_SLUG =
  "what-happens-to-a-safe-if-you-never-raise-another-round";

const WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_DATE =
  "2026-12-06";

const WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_H2_TEXTS = [
  "The direct answer",
  "What is a SAFE, and how is it different from stock?",
  "How does a SAFE turn into shares?",
  "What happens to a SAFE if you never raise another round?",
  "What happens to a convertible note if there is no next round?",
  "Does raising money another way change what happens to a SAFE?",
  "What should you do first if you hold SAFEs or notes and the round is not coming?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_HEADINGS: BlogHeading[] =
  WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_H2_TEXTS.map(
    (text) => ({
      id: slugifyHeading(text),
      text,
    }),
  );

export const WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_POST: BlogPostMeta =
  {
    slug: WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_SLUG,
    metaTitle:
      "What Happens to a SAFE If You Never Raise Another Round?",
    h1: "What Happens to a SAFE If You Never Raise Another Round?",
    description:
      "A SAFE turns into shares only if an event in its papers happens. Learn how a SAFE and a convertible note work when no later round comes.",
    category: "Growth capital",
    date: WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_DATE,
    updated: WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-what-happens-to-a-safe-if-you-never-raise-another-round-hero.jpg",
    ogImage: `/og/blog-${WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_SLUG}.jpg`,
    breadcrumbsTitle: "SAFE If You Never Raise Another Round",
  };

const WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_SLUG =
  "what-happens-to-preferred-stock-if-you-stop-raising";

const WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_DATE = "2026-12-05";

const WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_H2_TEXTS = [
  "The direct answer",
  "What is preferred stock, and who usually holds it?",
  "What rights does preferred stock usually carry?",
  "What changes the day you decide to stop raising?",
  "Why do your existing investors care whether you keep raising?",
  "What does this mean for common stockholders, like founders and employees?",
  "Who has to agree before you take new financing?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_HEADINGS: BlogHeading[] =
  WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_POST: BlogPostMeta = {
  slug: WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_SLUG,
  metaTitle: "What Happens to Preferred Stock If You Stop Raising?",
  h1: "What Happens to Preferred Stock If You Stop Raising?",
  description:
    "Preferred stock keeps its rights when a company stops raising. Learn what preferred stock is, what your investors may think, and where common stock fits.",
  category: "Growth capital",
  date: WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_DATE,
  updated: WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-what-happens-to-preferred-stock-if-you-stop-raising-hero.jpg",
  ogImage: `/og/blog-${WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_SLUG}.jpg`,
  breadcrumbsTitle: "Preferred Stock If You Stop Raising",
};

const HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_SLUG =
  "how-to-get-to-profitability-without-a-new-round";

const HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_DATE = "2026-12-04";

const HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_H2_TEXTS = [
  "The direct answer",
  "What does it mean to get to profitability?",
  "How is a venture style business different from a profitable, cash flow style business?",
  "How many months do you have to get there?",
  "What can you change to move toward break even?",
  "Do you have to stop growing to get profitable?",
  "Does getting profitable mean you can never raise money again?",
  "What is the next step if you want capital to keep growing?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_HEADINGS: BlogHeading[] =
  HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST: BlogPostMeta = {
  slug: HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_SLUG,
  metaTitle: "How Do You Get to Profitability Without a New Round?",
  h1: "How Do You Get to Profitability Without a New Round?",
  description:
    "Your next round is not coming. Learn what profitability means, how many months you have to reach break even, and what changes along the way.",
  category: "Growth capital",
  date: HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_DATE,
  updated: HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-how-to-get-to-profitability-without-a-new-round-hero.jpg",
  ogImage: `/og/blog-${HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_SLUG}.jpg`,
  breadcrumbsTitle: "Get to Profitability Without a New Round",
};

const OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_SLUG =
  "options-if-you-cant-raise-next-round";

const OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_DATE = "2026-12-03";

const OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_H2_TEXTS = [
  "The direct answer",
  "What does it mean when your next round is not coming?",
  "How long is your runway?",
  "What are your options if you can't raise your next round?",
  "Can you reach profitability on the cash you already have?",
  "What is a bridge round, and what happens if existing investors say no?",
  "What is a down round, and what happens to preferred stock?",
  "How is growth capital different from another venture round?",
  "What should you do first when the round is not coming?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_HEADINGS: BlogHeading[] =
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST: BlogPostMeta = {
  slug: OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_SLUG,
  metaTitle: "What Are Your Options If You Can't Raise Your Next Round?",
  h1: "What Are Your Options If You Can't Raise Your Next Round?",
  description:
    "Your next round is not coming. Here is a plain map of your options: runway, break even, a bridge, a down round, debt, growth capital, and what to do first.",
  category: "Growth capital",
  date: OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_DATE,
  updated: OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-options-if-you-cant-raise-next-round-hero.jpg",
  ogImage: `/og/blog-${OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_SLUG}.jpg`,
  breadcrumbsTitle: "Options If You Can't Raise Your Next Round",
};

const WHAT_IS_A_BALANCE_SHEET_SLUG = "what-is-a-balance-sheet";

const WHAT_IS_A_BALANCE_SHEET_DATE = "2026-12-02";

const WHAT_IS_A_BALANCE_SHEET_H2_TEXTS = [
  "The direct answer",
  "What is a balance sheet?",
  "Why does a balance sheet always balance?",
  "What counts as an asset?",
  "What counts as a liability?",
  "What is stockholders' equity, and is it what your company is worth?",
  "What are the lines inside the equity section?",
  "How is a balance sheet different from an income statement?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHAT_IS_A_BALANCE_SHEET_HEADINGS: BlogHeading[] =
  WHAT_IS_A_BALANCE_SHEET_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const WHAT_IS_A_BALANCE_SHEET_POST: BlogPostMeta = {
  slug: WHAT_IS_A_BALANCE_SHEET_SLUG,
  metaTitle: "What Is a Balance Sheet and How Does It Work?",
  h1: "What Is a Balance Sheet and How Does It Work?",
  description:
    "A balance sheet shows what a company owns, what it owes, and what is left for the owners on one date. Learn assets, liabilities, and equity in plain words.",
  category: "Growth capital",
  date: WHAT_IS_A_BALANCE_SHEET_DATE,
  updated: WHAT_IS_A_BALANCE_SHEET_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-what-is-a-balance-sheet-hero.jpg",
  ogImage: `/og/blog-${WHAT_IS_A_BALANCE_SHEET_SLUG}.jpg`,
  breadcrumbsTitle: "What Is a Balance Sheet",
};

const WHAT_ARE_RESTRICTED_SECURITIES_SLUG = "what-are-restricted-securities";

const WHAT_ARE_RESTRICTED_SECURITIES_DATE = "2026-12-01";

const WHAT_ARE_RESTRICTED_SECURITIES_H2_TEXTS = [
  "The direct answer",
  "What are restricted securities?",
  "What is a restrictive legend?",
  "What is Rule 144, and how long is the holding period?",
  "What is a transfer agent, and who can take a legend off?",
  "Who is an affiliate, and why does that word show up with restricted securities?",
  "Are restricted securities the same as restricted stock?",
  "Why are private company shares often hard to sell, and why does this matter when you issue shares?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHAT_ARE_RESTRICTED_SECURITIES_HEADINGS: BlogHeading[] =
  WHAT_ARE_RESTRICTED_SECURITIES_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const WHAT_ARE_RESTRICTED_SECURITIES_POST: BlogPostMeta = {
  slug: WHAT_ARE_RESTRICTED_SECURITIES_SLUG,
  metaTitle: "What Are Restricted Securities? A Plain Guide for Founders",
  h1: "What Are Restricted Securities? A Plain Guide for Founders",
  description:
    "Restricted securities usually come from a private sale. Learn what a restrictive legend is, what Rule 144 is, and why those shares can be hard to sell.",
  category: "Growth capital",
  date: WHAT_ARE_RESTRICTED_SECURITIES_DATE,
  updated: WHAT_ARE_RESTRICTED_SECURITIES_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-what-are-restricted-securities-hero.jpg",
  ogImage: `/og/blog-${WHAT_ARE_RESTRICTED_SECURITIES_SLUG}.jpg`,
  breadcrumbsTitle: "What Are Restricted Securities",
};

const WHAT_IS_AN_ACCREDITED_INVESTOR_SLUG = "what-is-an-accredited-investor";

const WHAT_IS_AN_ACCREDITED_INVESTOR_DATE = "2026-11-30";

const WHAT_IS_AN_ACCREDITED_INVESTOR_H2_TEXTS = [
  "The direct answer",
  "What is an accredited investor?",
  "Why does the accredited investor label exist?",
  "How does a person qualify as an accredited investor?",
  "Can your own directors and officers be accredited investors?",
  "Can a company, trust, or fund be an accredited investor?",
  "Why does the accredited label matter when your company raises money?",
  "What is a Form D, and is it public?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHAT_IS_AN_ACCREDITED_INVESTOR_HEADINGS: BlogHeading[] =
  WHAT_IS_AN_ACCREDITED_INVESTOR_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const WHAT_IS_AN_ACCREDITED_INVESTOR_POST: BlogPostMeta = {
  slug: WHAT_IS_AN_ACCREDITED_INVESTOR_SLUG,
  metaTitle: "What Is an Accredited Investor? A Plain Guide for Founders",
  h1: "What Is an Accredited Investor? A Plain Guide for Founders",
  description:
    "An accredited investor meets tests in an SEC rule. Learn who qualifies, why the label exists, and why it matters when your company raises private money.",
  category: "Growth capital",
  date: WHAT_IS_AN_ACCREDITED_INVESTOR_DATE,
  updated: WHAT_IS_AN_ACCREDITED_INVESTOR_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-what-is-an-accredited-investor-hero.jpg",
  ogImage: `/og/blog-${WHAT_IS_AN_ACCREDITED_INVESTOR_SLUG}.jpg`,
  breadcrumbsTitle: "What Is an Accredited Investor",
};

const WHAT_IS_A_CAP_TABLE_SLUG = "what-is-a-cap-table";

const WHAT_IS_A_CAP_TABLE_DATE = "2026-11-29";

const WHAT_IS_A_CAP_TABLE_H2_TEXTS = [
  "The direct answer",
  "What is a cap table?",
  "What is the difference between authorized, issued, and outstanding shares?",
  "What kinds of shares show up on a cap table?",
  "How do you read your share of the company on a cap table?",
  "What is dilution, and how does a cap table change?",
  "Is a cap table the same thing as market cap?",
  "Frequently asked questions",
  "About Lambda Capital",
] as const;

export const WHAT_IS_A_CAP_TABLE_HEADINGS: BlogHeading[] =
  WHAT_IS_A_CAP_TABLE_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const WHAT_IS_A_CAP_TABLE_POST: BlogPostMeta = {
  slug: WHAT_IS_A_CAP_TABLE_SLUG,
  metaTitle: "What Is a Cap Table and How Does It Work?",
  h1: "What Is a Cap Table and How Does It Work?",
  description:
    "A cap table is the list of who owns a company's shares. Learn authorized shares, outstanding shares, dilution, and why a cap table is not market cap.",
  category: "Growth capital",
  date: WHAT_IS_A_CAP_TABLE_DATE,
  updated: WHAT_IS_A_CAP_TABLE_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-what-is-a-cap-table-hero.jpg",
  ogImage: `/og/blog-${WHAT_IS_A_CAP_TABLE_SLUG}.jpg`,
  breadcrumbsTitle: "What Is a Cap Table",
};

const OPTIONS_VS_WARRANTS_SLUG = "options-vs-warrants";

const OPTIONS_VS_WARRANTS_DATE = "2026-11-28";

const OPTIONS_VS_WARRANTS_H2_TEXTS = [
  "The direct answer",
  "What is a stock option?",
  "What is a warrant?",
  "What is the difference between options and warrants?",
  "Who usually gets each, and why?",
  "What do strike price, vesting, exercise, and expiration mean?",
  "What are ISOs, NSOs, and 409A?",
  "What is a cashless or net exercise, and what do dilution and fully diluted mean?",
  "What does warrant coverage mean?",
  "Is a stock warrant the same as a government payment warrant?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const OPTIONS_VS_WARRANTS_HEADINGS: BlogHeading[] =
  OPTIONS_VS_WARRANTS_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const OPTIONS_VS_WARRANTS_POST: BlogPostMeta = {
  slug: OPTIONS_VS_WARRANTS_SLUG,
  metaTitle: "Options vs Warrants: What's the Difference?",
  h1: "Options vs Warrants: What's the Difference?",
  description:
    "Options and warrants both can let someone buy shares later. They usually go to different people and follow different rules. A plain guide for founders.",
  category: "Growth capital",
  date: OPTIONS_VS_WARRANTS_DATE,
  updated: OPTIONS_VS_WARRANTS_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-options-vs-warrants-hero.jpg",
  ogImage: `/og/blog-${OPTIONS_VS_WARRANTS_SLUG}.jpg`,
  breadcrumbsTitle: "Options vs Warrants",
};

const SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_SLUG =
  "self-funded-growth-government-contractors";

const SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_DATE = "2026-11-27";

const SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_H2_TEXTS = [
  "The direct answer",
  "Why does a profitable company run short of cash when it grows?",
  "How fast can you grow on your own cash?",
  "Can you get the government to pay you faster?",
  "Which days can you actually cut?",
  "Should you keep more profit in the business or pay it out?",
  "How should you fund growth above your self funded rate?",
  "What should you do before you set next year's growth target?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_HEADINGS: BlogHeading[] =
  SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_POST: BlogPostMeta = {
  slug: SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_SLUG,
  metaTitle: "How Fast Can a GovTech Company Grow on Its Own Cash?",
  h1: "How Fast Can We Grow on Our Own Cash When the Government Pays Slowly?",
  description:
    "Slow government pay caps how fast a profitable GovTech company can grow on its own cash. Find your self funded growth rate and fund the difference.",
  category: "Growth capital",
  date: SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_DATE,
  updated: SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-self-funded-growth-government-contractors-hero.jpg",
  ogImage: `/og/blog-${SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_SLUG}.jpg`,
  breadcrumbsTitle: "Self Funded Growth Government Contractors",
};

const GOVERNMENT_CONTRACT_TYPE_CASH_GAP_SLUG =
  "government-contract-type-cash-gap";

const GOVERNMENT_CONTRACT_TYPE_CASH_GAP_DATE = "2026-11-26";

const GOVERNMENT_CONTRACT_TYPE_CASH_GAP_H2_TEXTS = [
  "The direct answer",
  "Which government contract type gets you paid fastest?",
  "Do you get to choose the contract type?",
  "How does a fixed price contract pay you, and how can you shorten the wait?",
  "How does a time and materials contract pay you?",
  "Should you chase cost reimbursement work to get paid faster?",
  "How much cash does each billing pattern tie up?",
  "How should you fund what each billing pattern leaves?",
  "What should you do before you sign your next government contract?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_CONTRACT_TYPE_CASH_GAP_HEADINGS: BlogHeading[] =
  GOVERNMENT_CONTRACT_TYPE_CASH_GAP_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_CONTRACT_TYPE_CASH_GAP_POST: BlogPostMeta = {
  slug: GOVERNMENT_CONTRACT_TYPE_CASH_GAP_SLUG,
  metaTitle: "Which Government Contract Type Pays Fastest?",
  h1: "Which Government Contract Type Gets Us Paid Fastest?",
  description:
    "Fixed price, time and materials, or cost reimbursement: how each pays on a signed government contract, how much cash it ties up, and how to fund it.",
  category: "Growth capital",
  date: GOVERNMENT_CONTRACT_TYPE_CASH_GAP_DATE,
  updated: GOVERNMENT_CONTRACT_TYPE_CASH_GAP_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage: "/blog/featured-government-contract-type-cash-gap-hero.jpg",
  ogImage: `/og/blog-${GOVERNMENT_CONTRACT_TYPE_CASH_GAP_SLUG}.jpg`,
  breadcrumbsTitle: "Government Contract Type Cash Gap",
};

const GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_SLUG =
  "government-contract-interest-financing-costs";

const GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_DATE = "2026-11-25";

const GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_H2_TEXTS = [
  "The direct answer",
  "Can you bill the government for interest on money you borrow to deliver a contract?",
  "Does a fixed price contract let you build the cost of waiting into your price?",
  "Will the agency pay early if you ask?",
  "How much does a slow government receivable cost a company with 20 percent margins?",
  "Is the cost of slow government payment a timing problem or a growth problem?",
  "How should you fund the cost the government will not pay?",
  "What should you do this quarter if the government will not pay your carrying cost?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_HEADINGS: BlogHeading[] =
  GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_POST: BlogPostMeta = {
  slug: GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_SLUG,
  metaTitle: "Can You Bill the Government for Financing Costs?",
  h1: "Can We Charge the Government for the Cost of Financing Our Contract?",
  description:
    "Interest is unallowable and fixed prices do not move, so the cost of a slow government receivable is yours. Here is how to plan and fund it.",
  category: "Growth capital",
  date: GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_DATE,
  updated: GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-government-contract-interest-financing-costs-hero.jpg",
  ogImage: `/og/blog-${GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_SLUG}.jpg`,
  breadcrumbsTitle: "Government Contract Interest Financing Costs",
};

const GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_SLUG =
  "government-customer-concentration-cash-gap";

const GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_DATE = "2026-11-24";

const GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_H2_TEXTS = [
  "The direct answer",
  "Are four federal agencies four customers, or one?",
  "Why does one big government customer make your cash gap bigger?",
  "How much cash should you plan for a slowdown at your biggest payer?",
  "Is customer concentration a timing problem or a growth problem?",
  "How should you fund the gap when one government customer dominates?",
  "What should you do this quarter if one customer is most of your revenue?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_HEADINGS: BlogHeading[] =
  GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_POST: BlogPostMeta = {
  slug: GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_SLUG,
  metaTitle: "One Government Customer, Most of Revenue? Fund the Gap",
  h1: "One Government Customer Is Most of Our Revenue. How Should We Fund the Cash Gap?",
  description:
    "Ten federal agencies count as one customer. Here is how concentration enlarges the cash gap on signed contracts and how to fund each part.",
  category: "Growth capital",
  date: GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_DATE,
  updated: GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-government-customer-concentration-cash-gap-hero.jpg",
  ogImage: `/og/blog-${GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_SLUG}.jpg`,
  breadcrumbsTitle: "Government Customer Concentration Cash Gap",
};

const GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_SLUG =
  "government-contract-bid-protest-cash-gap";

const GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_DATE = "2026-11-23";

const GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_H2_TEXTS = [
  "The direct answer",
  "Can a competitor's protest stop work on a contract you already won?",
  "How long can a bid protest delay your first payment?",
  "Do state contracts pause for protests too?",
  "Should you hire your delivery team before the protest window closes?",
  "Can you recover costs if a protest stops your work?",
  "How should you fund the gap a protest creates?",
  "What should you do the week you win a government contract?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_HEADINGS: BlogHeading[] =
  GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_POST: BlogPostMeta = {
  slug: GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_SLUG,
  metaTitle: "Contract Award Protested? When Your Cash Really Starts",
  h1: "We Won a Government Contract and a Competitor Protested. When Do We Get Paid?",
  description:
    "A timely bid protest can pause a federal award for up to 100 days. Here is how the pause works and how to fund the gap to your first payment.",
  category: "Growth capital",
  date: GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_DATE,
  updated: GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-government-contract-bid-protest-cash-gap-hero.jpg",
  ogImage: `/og/blog-${GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_SLUG}.jpg`,
  breadcrumbsTitle: "Government Contract Bid Protest Cash Gap",
};

const IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_SLUG =
  "idiq-contract-task-order-cash-gap";

const IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_DATE = "2026-11-22";

const IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_H2_TEXTS = [
  "The direct answer",
  "Does winning an IDIQ contract mean the government has to buy from you?",
  "Why can months pass before the first task order arrives?",
  "Do state and local contracts promise any minimum?",
  "Should you hire your delivery team before the first task order?",
  "How should you fund the gap once a task order is signed?",
  "What should you do the week you win an IDIQ contract?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_HEADINGS: BlogHeading[] =
  IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_POST: BlogPostMeta = {
  slug: IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_SLUG,
  metaTitle: "Won an IDIQ Contract? When the Money Actually Starts",
  h1: "We Won an IDIQ Contract. When Will the Government Actually Pay Us?",
  description:
    "An IDIQ award only guarantees the minimum. Cash starts with signed task orders. Here is how to plan and fund the gap from award to first payment.",
  category: "Growth capital",
  date: IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_DATE,
  updated: IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-idiq-contract-task-order-cash-gap-hero.jpg",
  ogImage: `/og/blog-${IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_SLUG}.jpg`,
  breadcrumbsTitle: "IDIQ Contract Task Order Cash Gap",
};

const GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_SLUG =
  "government-contract-financial-capability";

const GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_DATE = "2026-11-21";

const GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_H2_TEXTS = [
  "The direct answer",
  "Will the government check whether you can afford to perform the contract?",
  "What counts as proof that you can finance the contract?",
  "What happens if a contracting officer decides you are not responsible?",
  "Do state and local agencies check your finances too?",
  "Should you take on a contract bigger than your cash can carry?",
  "What should you do before you submit the bid?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_HEADINGS: BlogHeading[] =
  GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_POST: BlogPostMeta = {
  slug: GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_SLUG,
  metaTitle: "Government Contract Financial Capability, Explained",
  h1: "Will the Government Check Whether My Company Can Afford the Contract?",
  description:
    "Before award, federal contracting officers must find you have the money to perform, or the ability to get it. Here is what they check and how to fund the gap.",
  category: "Growth capital",
  date: GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_DATE,
  updated: GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-government-contract-financial-capability-hero.jpg",
  ogImage: `/og/blog-${GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_SLUG}.jpg`,
  breadcrumbsTitle: "Government Contract Financial Capability",
};

const GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_SLUG =
  "government-contract-performance-bond-letter-of-credit";

const GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_DATE =
  "2026-11-20";

const GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_H2_TEXTS = [
  "The direct answer",
  "Will your government contract require a performance bond?",
  "How much cash does the security tie up, and for how long?",
  "Does the cost of the bond come back to you?",
  "What should you do before you bid?",
  "How should you fund a performance bond on a signed contract?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_HEADINGS: BlogHeading[] =
  GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_POST: BlogPostMeta =
  {
    slug: GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_SLUG,
    metaTitle: "Performance Bonds on Government Software Contracts",
    h1: "My Government Customer Wants a Performance Bond or Letter of Credit. How Much Cash Will It Tie Up?",
    description:
      "A bond or letter of credit on a signed government contract can tie up cash before your first invoice. Size it with the payment lag and fund it as timing.",
    category: "Growth capital",
    date: GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_DATE,
    updated: GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-government-contract-performance-bond-letter-of-credit-hero.jpg",
    ogImage: `/og/blog-${GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_SLUG}.jpg`,
    breadcrumbsTitle:
      "Government Contract Performance Bond Letter of Credit",
  };

const GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_SLUG =
  "government-termination-for-convenience-payment";

const GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_DATE = "2026-11-19";

const GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_H2_TEXTS = [
  "The direct answer",
  "What is a termination for convenience, and do you have to stop work?",
  "When do you get paid after a termination for convenience?",
  "Is this the same as a default, a funding cutoff, or ordinary closeout?",
  "What should you do this week?",
  "Should you finance invoices after a termination for convenience?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_HEADINGS: BlogHeading[] =
  GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_POST: BlogPostMeta = {
  slug: GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_SLUG,
  metaTitle: "Size Cash After a Termination for Convenience",
  h1: "The Government Terminated My Contract for Convenience. When Do I Get Paid?",
  description:
    "A termination for convenience ends remaining work. You may still be paid for work performed, plus demonstrated charges. Size cash to collectible amounts.",
  category: "Growth capital",
  date: GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_DATE,
  updated: GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-government-termination-for-convenience-payment-hero.jpg",
  ogImage: `/og/blog-${GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_SLUG}.jpg`,
  breadcrumbsTitle: "Government Termination for Convenience Payment",
};

const GOVERNMENT_STOP_WORK_ORDER_PAYMENT_SLUG =
  "government-stop-work-order-payment";

const GOVERNMENT_STOP_WORK_ORDER_PAYMENT_DATE = "2026-11-18";

const GOVERNMENT_STOP_WORK_ORDER_PAYMENT_H2_TEXTS = [
  "The direct answer",
  "What is a stop work order, and do you have to comply?",
  "Can you still get paid for work already accepted?",
  "Is a stop work order the same as a termination, a funding stop, or a payment dispute?",
  "The order pauses work. It does not settle the invoices.",
  "What should you do this week?",
  "Should you finance invoices during a stop work order?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_STOP_WORK_ORDER_PAYMENT_HEADINGS: BlogHeading[] =
  GOVERNMENT_STOP_WORK_ORDER_PAYMENT_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_STOP_WORK_ORDER_PAYMENT_POST: BlogPostMeta = {
  slug: GOVERNMENT_STOP_WORK_ORDER_PAYMENT_SLUG,
  metaTitle: "Size Cash When a Stop Work Order Pauses a Contract",
  h1: "The Government Issued a Stop Work Order. Can I Still Get Paid?",
  description:
    "A stop work order can pause remaining work. It does not, by itself, cancel invoices already accepted. Size cash to amounts still collectible.",
  category: "Growth capital",
  date: GOVERNMENT_STOP_WORK_ORDER_PAYMENT_DATE,
  updated: GOVERNMENT_STOP_WORK_ORDER_PAYMENT_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-government-stop-work-order-payment-hero.jpg",
  ogImage: `/og/blog-${GOVERNMENT_STOP_WORK_ORDER_PAYMENT_SLUG}.jpg`,
  breadcrumbsTitle: "Government Stop Work Order Payment",
};

const SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_SLUG =
  "sam-registration-expired-government-payment";

const SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_DATE = "2026-11-17";

const SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_H2_TEXTS = [
  "The direct answer",
  "Do you have to keep SAM active after award?",
  "Can a lapsed SAM registration hold your payment?",
  "Is this the same as state vendor setup or a purchase card issue?",
  "The record is not the invoice",
  "What should you do this week?",
  "Should you finance invoices held by a SAM lapse?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_HEADINGS: BlogHeading[] =
  SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_POST: BlogPostMeta = {
  slug: SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_SLUG,
  metaTitle: "Size Cash When a SAM Registration Lapse Holds Payment",
  h1: "My SAM Registration Expired. Why Did the Government Stop Paying Me?",
  description:
    "A lapsed SAM registration can hold a federal payment. Keep the record Active through final payment, then size cash to the invoices that will still be paid.",
  category: "Growth capital",
  date: SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_DATE,
  updated: SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-sam-registration-expired-government-payment-hero.jpg",
  ogImage: `/og/blog-${SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_SLUG}.jpg`,
  breadcrumbsTitle: "SAM Registration Expired Government Payment",
};

const GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_SLUG =
  "government-contract-closeout-final-invoice-payment";

const GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_DATE = "2026-11-16";

const GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_H2_TEXTS = [
  "The direct answer",
  "Is contract closeout the same as getting paid?",
  "When is a federal contract physically complete?",
  "How long can closeout delay a final invoice?",
  "The calendar is not the due date",
  "What should you do this week?",
  "Should you finance a final invoice stuck in closeout?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_HEADINGS: BlogHeading[] =
  GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_POST: BlogPostMeta =
  {
    slug: GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_SLUG,
    metaTitle: "Size Cash Around a Final Government Invoice in Closeout",
    h1: "The Work Is Done. Why Hasn't the Government Paid My Final Invoice?",
    description:
      "A final invoice can wait while the agency closes the contract file. Those file timelines are not payment due dates. Size cash to a longer last invoice lag.",
    category: "Growth capital",
    date: GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_DATE,
    updated: GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_DATE,
    author: BLOG_AUTHOR.name,
    authorRole: BLOG_AUTHOR.role,
    featuredImage:
      "/blog/featured-government-contract-closeout-final-invoice-payment-hero.jpg",
    ogImage: `/og/blog-${GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_SLUG}.jpg`,
    breadcrumbsTitle: "Government Contract Closeout Final Invoice Payment",
  };

const GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_SLUG =
  "government-payment-offset-warrant-hold";

const GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_DATE = "2026-11-15";

const GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_H2_TEXTS = [
  "The direct answer",
  "What is a government payment offset?",
  "How can you tell if a short payment was an offset or something else?",
  "If the payment was offset, is the invoice still unpaid?",
  "What do Texas and California do?",
  "The missing amount is not always cash you can collect",
  "What should you do this week?",
  "Should you finance the missing amount?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_HEADINGS: BlogHeading[] =
  GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_POST: BlogPostMeta = {
  slug: GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_SLUG,
  metaTitle: "Size Cash After a Government Payment Offset",
  h1: "The Government Paid Me Less Than My Invoice. Was the Payment Offset?",
  description:
    "A government payment may be offset or held against a debt. That is not a late invoice. Size cash to what will still be paid, not dollars already applied.",
  category: "Growth capital",
  date: GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_DATE,
  updated: GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-government-payment-offset-warrant-hold-hero.jpg",
  ogImage: `/og/blog-${GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_SLUG}.jpg`,
  breadcrumbsTitle: "Government Payment Offset Warrant Hold",
};

const EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_SLUG =
  "extra-work-government-contract-modification-payment";

const EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_DATE = "2026-11-14";

const EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_H2_TEXTS = [
  "The direct answer",
  "What counts as extra work on a signed government contract?",
  "Can you invoice before the modification is signed?",
  "Does an email from the program manager authorize payment?",
  "What do California and Texas require?",
  "The email is not the cash",
  "What should you do this week?",
  "Should you finance unsigned extra work?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_HEADINGS: BlogHeading[] =
  EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_POST: BlogPostMeta = {
  slug: EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_SLUG,
  metaTitle: "Size Cash to Signed Government Contract Changes",
  h1: "The Agency Asked Me to Do Extra Work. Can I Invoice Before the Modification Is Signed?",
  description:
    "A program manager email is not a payable contract change. Invoice extra government work after a written, priced modification, and size cash to signed work.",
  category: "Growth capital",
  date: EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_DATE,
  updated: EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-extra-work-government-contract-modification-payment-hero.jpg",
  ogImage: `/og/blog-${EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_SLUG}.jpg`,
  breadcrumbsTitle: "Extra Work Government Contract Modification Payment",
};

const INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_SLUG =
  "incrementally-funded-government-contract-payment";

const INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_DATE = "2026-11-13";

const INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_H2_TEXTS = [
  "The direct answer",
  "What does it mean if your government contract is only partly funded?",
  "Can you invoice more than the agency has allotted?",
  "Do you have to keep working if the funded amount is almost gone?",
  "What do California and Texas require?",
  "The ceiling is not the cash",
  "What should you do this week?",
  "Should you finance the unfunded remainder?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_HEADINGS: BlogHeading[] =
  INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_POST: BlogPostMeta = {
  slug: INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_SLUG,
  metaTitle: "Size Cash to the Funded Part of a Government Contract",
  h1: "My Government Contract Is Only Partly Funded. Can I Invoice the Rest?",
  description:
    "If only part of your government contract is funded, you can generally collect only the allotted or appropriated amount. Size cash to that, not the ceiling.",
  category: "Growth capital",
  date: INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_DATE,
  updated: INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-incrementally-funded-government-contract-payment-hero.jpg",
  ogImage: `/og/blog-${INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_SLUG}.jpg`,
  breadcrumbsTitle: "Incrementally Funded Government Contract Payment",
};

const UNDISPUTED_INVOICE_PORTION_SLUG =
  "undisputed-invoice-portion-government-payment";

const UNDISPUTED_INVOICE_PORTION_DATE = "2026-11-12";

const UNDISPUTED_INVOICE_PORTION_H2_TEXTS = [
  "The direct answer",
  "A small dispute can freeze a large invoice",
  "What Texas caps",
  "Keep the three states separate",
  "What California and Virginia require",
  "The dispute is not the whole bill",
  "What to do this week",
  "Plain cash math",
  "Why the cash frame matters",
  "Timing or growth?",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const UNDISPUTED_INVOICE_PORTION_HEADINGS: BlogHeading[] =
  UNDISPUTED_INVOICE_PORTION_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const UNDISPUTED_INVOICE_PORTION_POST: BlogPostMeta = {
  slug: UNDISPUTED_INVOICE_PORTION_SLUG,
  metaTitle: "When a Government Invoice Dispute Freezes the Wrong Dollars",
  h1: "Can the Government Hold My Whole Invoice Over a Small Dispute?",
  description:
    "When an agency disputes part of your invoice, some states limit how much it can withhold. Ask for the undisputed portion and fund only the disputed slice.",
  category: "Growth capital",
  date: UNDISPUTED_INVOICE_PORTION_DATE,
  updated: UNDISPUTED_INVOICE_PORTION_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-undisputed-invoice-portion-government-payment-hero.jpg",
  ogImage: `/og/blog-${UNDISPUTED_INVOICE_PORTION_SLUG}.jpg`,
  breadcrumbsTitle: "Undisputed Invoice Portion Government Payment",
};

const DATA_CENTER_LEASE_SLUG =
  "data-center-lease-commitments-off-balance-sheet";

const DATA_CENTER_LEASE_DATE = "2026-11-11";

const DATA_CENTER_LEASE_H2_TEXTS = [
  "Bottom line for founders",
  "Signed does not mean started",
  "Three filings, not one uniform measure",
  "Meta's guarantee is another layer, not another rent total",
  "Oracle's revenue promise is not cash in hand",
  "A promise is not a bill due today",
  "Read the dates, not just the big number",
  "What a software founder can take from this",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const DATA_CENTER_LEASE_HEADINGS: BlogHeading[] =
  DATA_CENTER_LEASE_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const DATA_CENTER_LEASE_POST: BlogPostMeta = {
  slug: DATA_CENTER_LEASE_SLUG,
  metaTitle: "Big Tech's Unbooked Data Center Leases, Explained",
  h1: "How Much Have Big Tech Companies Signed in Data Center Leases Not Yet on Their Books?",
  description:
    "Our math totals about $774B of uncommenced leases across Alphabet, Meta and Oracle. Dates and scopes differ. Learn what the disclosures do and do not mean.",
  category: "Growth capital",
  date: DATA_CENTER_LEASE_DATE,
  updated: DATA_CENTER_LEASE_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-data-center-lease-commitments-off-balance-sheet-hero.jpg",
  ogImage: `/og/blog-${DATA_CENTER_LEASE_SLUG}.jpg`,
  breadcrumbsTitle: "Data Center Lease Commitments Off Balance Sheet",
};

const BIG_TECH_EQUITY_SLUG = "big-tech-equity-raises-ai-data-center-capex";

const BIG_TECH_EQUITY_DATE = "2026-11-10";

const BIG_TECH_EQUITY_H2_TEXTS = [
  "Bottom line for founders",
  "What Alphabet actually sold",
  "How Meta paid in the reported period",
  "Oracle used both stock and debt",
  "Three AI builders, three different equity events",
  "Why the capital mix matters",
  "Read the cash line before the headline",
  "What a software founder can take from this",
  "Frequently asked questions",
  "Related reading",
  "About Lambda Capital",
] as const;

export const BIG_TECH_EQUITY_HEADINGS: BlogHeading[] =
  BIG_TECH_EQUITY_H2_TEXTS.map((text) => ({
    id: slugifyHeading(text),
    text,
  }));

export const BIG_TECH_EQUITY_POST: BlogPostMeta = {
  slug: BIG_TECH_EQUITY_SLUG,
  metaTitle: "Are Google and Meta Selling Stock to Fund AI Data Centers?",
  h1: "Are Google and Meta Raising Equity to Pay for AI Data Centers?",
  description:
    "Alphabet sold common stock and convertible preferred. Meta's filing shows no common stock offering through September 2026. Compare AI funding sources.",
  category: "Growth capital",
  date: BIG_TECH_EQUITY_DATE,
  updated: BIG_TECH_EQUITY_DATE,
  author: BLOG_AUTHOR.name,
  authorRole: BLOG_AUTHOR.role,
  featuredImage:
    "/blog/featured-big-tech-equity-raises-ai-data-center-capex-hero.jpg",
  ogImage: `/og/blog-${BIG_TECH_EQUITY_SLUG}.jpg`,
  breadcrumbsTitle: "Big Tech Equity Raises for AI Data Center Capex",
};

export const ALL_POSTS: BlogPostMeta[] = [
  HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_POST,
  HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST,
  HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST,
  APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_POST,
  HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST,
  HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST,
  HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_POST,
  WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_POST,
  SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_POST,
  IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_POST,
  GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_POST,
  ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_POST,
  DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_POST,
  HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_POST,
  WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_POST,
  NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_POST,
  WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_POST,
  WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_POST,
  HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_POST,
  WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_POST,
  WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_POST,
  HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_POST,
  WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_POST,
  WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_POST,
  CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_POST,
  WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_POST,
  WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_POST,
  AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_POST,
  COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_POST,
  WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_POST,
  WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_POST,
  WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_POST,
  HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_POST,
  OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_POST,
  META_CRUX_AI_GOOGLE_TPU_LEASE_POST,
  WHAT_IS_A_BALANCE_SHEET_POST,
  WHAT_ARE_RESTRICTED_SECURITIES_POST,
  WHAT_IS_AN_ACCREDITED_INVESTOR_POST,
  WHAT_IS_A_CAP_TABLE_POST,
  OPTIONS_VS_WARRANTS_POST,
  SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_POST,
  GOVERNMENT_CONTRACT_TYPE_CASH_GAP_POST,
  GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_POST,
  GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_POST,
  GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_POST,
  IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_POST,
  GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_POST,
  GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_POST,
  GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_POST,
  GOVERNMENT_STOP_WORK_ORDER_PAYMENT_POST,
  SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_POST,
  GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_POST,
  GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_POST,
  EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_POST,
  INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_POST,
  UNDISPUTED_INVOICE_PORTION_POST,
  DATA_CENTER_LEASE_POST,
  BIG_TECH_EQUITY_POST,
  GOVERNMENT_CONTRACT_RENEWAL_LAPSE_POST,
  GOVERNMENT_VENDOR_REGISTRATION_POST,
  PURCHASE_ORDER_BALANCE_POST,
  SUBCONTRACTOR_PAYMENT_FROM_PRIME_POST,
  GRANT_FUNDED_GOVERNMENT_CUSTOMERS_POST,
  LOCAL_GOVERNMENT_BOARD_APPROVAL_POST,
  INVOICE_PAYMENT_STATUS_POST,
  PURCHASE_CARD_POST,
  INVOICE_ACCEPTANCE_POST,
  CASH_FLOW_GAP_POST,
  EARLY_PAYMENT_DISCOUNT_POST,
  WORKING_CAPITAL_VS_GROWTH_POST,
  FISCAL_YEAR_2027_POST,
  NEOCLOUD_POST,
  META_HYPERION_POST,
  COMMON_STOCK_FINANCING_POST,
  CAPITAL_STACK_SENIORITY_POST,
  REVENUE_BASED_FINANCING_POST,
  REVOLVING_LINE_POST,
  TERM_LOAN_AMORTIZING_POST,
  VC_WRONG_CHOICE_POST,
  FINANCING_STRATEGY_POST,
  ASSIGNMENT_OF_CLAIMS_POST,
  VENTURE_DEBT_POST,
  IMPLEMENTATION_MILESTONES_POST,
  UPFRONT_PAYMENT_POST,
  PROMPT_PAYMENT_POST,
  GOVTECH_POST,
];

export function getPostBySlug(slug: string): BlogPostMeta | undefined {
  return ALL_POSTS.find((post) => post.slug === slug);
}

export function getHeadingsForSlug(slug: string): BlogHeading[] {
  if (slug === SLUG) return POST_HEADINGS;
  if (slug === PROMPT_PAYMENT_SLUG) return PROMPT_PAYMENT_HEADINGS;
  if (slug === UPFRONT_PAYMENT_SLUG) return UPFRONT_PAYMENT_HEADINGS;
  if (slug === IMPLEMENTATION_MILESTONES_SLUG)
    return IMPLEMENTATION_MILESTONES_HEADINGS;
  if (slug === VENTURE_DEBT_SLUG) return VENTURE_DEBT_HEADINGS;
  if (slug === ASSIGNMENT_OF_CLAIMS_SLUG) return ASSIGNMENT_OF_CLAIMS_HEADINGS;
  if (slug === FINANCING_STRATEGY_SLUG) return FINANCING_STRATEGY_HEADINGS;
  if (slug === VC_WRONG_CHOICE_SLUG) return VC_WRONG_CHOICE_HEADINGS;
  if (slug === REVENUE_BASED_FINANCING_SLUG)
    return REVENUE_BASED_FINANCING_HEADINGS;
  if (slug === CAPITAL_STACK_SENIORITY_SLUG)
    return CAPITAL_STACK_SENIORITY_HEADINGS;
  if (slug === COMMON_STOCK_FINANCING_SLUG)
    return COMMON_STOCK_FINANCING_HEADINGS;
  if (slug === META_HYPERION_SLUG) return META_HYPERION_HEADINGS;
  if (slug === NEOCLOUD_SLUG) return NEOCLOUD_HEADINGS;
  if (slug === FISCAL_YEAR_2027_SLUG) return FISCAL_YEAR_2027_HEADINGS;
  if (slug === WORKING_CAPITAL_VS_GROWTH_SLUG)
    return WORKING_CAPITAL_VS_GROWTH_HEADINGS;
  if (slug === EARLY_PAYMENT_DISCOUNT_SLUG)
    return EARLY_PAYMENT_DISCOUNT_HEADINGS;
  if (slug === CASH_FLOW_GAP_SLUG) return CASH_FLOW_GAP_HEADINGS;
  if (slug === INVOICE_ACCEPTANCE_SLUG) return INVOICE_ACCEPTANCE_HEADINGS;
  if (slug === INVOICE_PAYMENT_STATUS_SLUG)
    return INVOICE_PAYMENT_STATUS_HEADINGS;
  if (slug === LOCAL_GOVERNMENT_BOARD_APPROVAL_SLUG)
    return LOCAL_GOVERNMENT_BOARD_APPROVAL_HEADINGS;
  if (slug === GRANT_FUNDED_GOVERNMENT_CUSTOMERS_SLUG)
    return GRANT_FUNDED_GOVERNMENT_CUSTOMERS_HEADINGS;
  if (slug === SUBCONTRACTOR_PAYMENT_FROM_PRIME_SLUG)
    return SUBCONTRACTOR_PAYMENT_FROM_PRIME_HEADINGS;
  if (slug === GOVERNMENT_CONTRACT_RENEWAL_LAPSE_SLUG)
    return GOVERNMENT_CONTRACT_RENEWAL_LAPSE_HEADINGS;
  if (slug === GOVERNMENT_VENDOR_REGISTRATION_SLUG)
    return GOVERNMENT_VENDOR_REGISTRATION_HEADINGS;
  if (slug === PURCHASE_ORDER_BALANCE_SLUG)
    return PURCHASE_ORDER_BALANCE_HEADINGS;
  if (slug === PURCHASE_CARD_SLUG) return PURCHASE_CARD_HEADINGS;
  if (slug === REVOLVING_LINE_SLUG) return REVOLVING_LINE_HEADINGS;
  if (slug === TERM_LOAN_AMORTIZING_SLUG) return TERM_LOAN_AMORTIZING_HEADINGS;
  if (slug === BIG_TECH_EQUITY_SLUG) return BIG_TECH_EQUITY_HEADINGS;
  if (slug === DATA_CENTER_LEASE_SLUG) return DATA_CENTER_LEASE_HEADINGS;
  if (slug === UNDISPUTED_INVOICE_PORTION_SLUG)
    return UNDISPUTED_INVOICE_PORTION_HEADINGS;
  if (slug === INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_SLUG)
    return INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_HEADINGS;
  if (slug === EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_SLUG)
    return EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_HEADINGS;
  if (slug === GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_SLUG)
    return GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_HEADINGS;
  if (slug === GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_SLUG)
    return GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_HEADINGS;
  if (slug === SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_SLUG)
    return SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_HEADINGS;
  if (slug === GOVERNMENT_STOP_WORK_ORDER_PAYMENT_SLUG)
    return GOVERNMENT_STOP_WORK_ORDER_PAYMENT_HEADINGS;
  if (slug === GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_SLUG)
    return GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_HEADINGS;
  if (slug === GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_SLUG)
    return GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_HEADINGS;
  if (slug === GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_SLUG)
    return GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_HEADINGS;
  if (slug === IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_SLUG)
    return IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_HEADINGS;
  if (slug === GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_SLUG)
    return GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_HEADINGS;
  if (slug === GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_SLUG)
    return GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_HEADINGS;
  if (slug === GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_SLUG)
    return GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_HEADINGS;
  if (slug === GOVERNMENT_CONTRACT_TYPE_CASH_GAP_SLUG)
    return GOVERNMENT_CONTRACT_TYPE_CASH_GAP_HEADINGS;
  if (slug === SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_SLUG)
    return SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_HEADINGS;
  if (
    slug === HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_SLUG
  )
    return HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_HEADINGS;
  if (slug === NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_SLUG)
    return NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_HEADINGS;
  if (slug === GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_SLUG)
    return GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_HEADINGS;
  if (
    slug === APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_SLUG
  )
    return APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_HEADINGS;
  if (
    slug ===
    HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_SLUG
  )
    return HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_HEADINGS;
  if (
    slug ===
    HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG
  )
    return HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS;
  if (
    slug ===
    HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG
  )
    return HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS;
  if (
    slug ===
    HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG
  )
    return HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS;
  if (
    slug ===
    HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG
  )
    return HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS;
  if (
    slug ===
    HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG
  )
    return HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_HEADINGS;
  if (
    slug ===
    WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_SLUG
  )
    return WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_HEADINGS;
  if (slug === SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_SLUG)
    return SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_HEADINGS;
  if (
    slug === IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_SLUG
  )
    return IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_HEADINGS;
  if (slug === ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_SLUG)
    return ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_HEADINGS;
  if (slug === DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_SLUG)
    return DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_HEADINGS;
  if (
    slug ===
    HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_SLUG
  )
    return HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_HEADINGS;
  if (
    slug ===
    WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_SLUG
  )
    return WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_HEADINGS;
  if (
    slug ===
    WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_SLUG
  )
    return WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_HEADINGS;
  if (
    slug === WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_SLUG
  )
    return WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_HEADINGS;
  if (slug === WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_SLUG)
    return WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_HEADINGS;
  if (slug === WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_SLUG)
    return WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_HEADINGS;
  if (slug === HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_SLUG)
    return HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_HEADINGS;
  if (slug === WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_SLUG)
    return WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_HEADINGS;
  if (
    slug === WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_SLUG
  )
    return WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_HEADINGS;
  if (slug === CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_SLUG)
    return CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_HEADINGS;
  if (
    slug === WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_SLUG
  )
    return WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_HEADINGS;
  if (slug === WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_SLUG)
    return WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_HEADINGS;
  if (slug === AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_SLUG)
    return AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_HEADINGS;
  if (slug === COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_SLUG)
    return COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_HEADINGS;
  if (slug === WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_SLUG)
    return WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_HEADINGS;
  if (slug === WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_SLUG)
    return WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_HEADINGS;
  if (slug === WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_SLUG)
    return WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_HEADINGS;
  if (slug === HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_SLUG)
    return HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_HEADINGS;
  if (slug === OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_SLUG)
    return OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_HEADINGS;
  if (slug === META_CRUX_AI_GOOGLE_TPU_LEASE_SLUG)
    return META_CRUX_AI_GOOGLE_TPU_LEASE_HEADINGS;
  if (slug === WHAT_IS_A_BALANCE_SHEET_SLUG)
    return WHAT_IS_A_BALANCE_SHEET_HEADINGS;
  if (slug === WHAT_ARE_RESTRICTED_SECURITIES_SLUG)
    return WHAT_ARE_RESTRICTED_SECURITIES_HEADINGS;
  if (slug === WHAT_IS_AN_ACCREDITED_INVESTOR_SLUG)
    return WHAT_IS_AN_ACCREDITED_INVESTOR_HEADINGS;
  if (slug === WHAT_IS_A_CAP_TABLE_SLUG) return WHAT_IS_A_CAP_TABLE_HEADINGS;
  if (slug === OPTIONS_VS_WARRANTS_SLUG) return OPTIONS_VS_WARRANTS_HEADINGS;
  return [];
}

export function getFaqJsonLdForSlug(slug: string): object | null {
  if (slug === SLUG) return GOVTECH_FAQ_JSON_LD;
  if (slug === PROMPT_PAYMENT_SLUG) return PROMPT_PAYMENT_FAQ_JSON_LD;
  if (slug === UPFRONT_PAYMENT_SLUG) return null;
  if (slug === IMPLEMENTATION_MILESTONES_SLUG) return null;
  if (slug === VENTURE_DEBT_SLUG) return null;
  if (slug === ASSIGNMENT_OF_CLAIMS_SLUG) return null;
  if (slug === FINANCING_STRATEGY_SLUG) return null;
  if (slug === VC_WRONG_CHOICE_SLUG) return null;
  return null;
}

/** Combined Article + FAQPage @graph from the draft, pasted as-is. */
export function getArticleFaqGraphJsonLdForSlug(slug: string): object | null {
  if (slug === UPFRONT_PAYMENT_SLUG) return UPFRONT_PAYMENT_JSON_LD;
  if (slug === IMPLEMENTATION_MILESTONES_SLUG)
    return IMPLEMENTATION_MILESTONES_JSON_LD;
  if (slug === VENTURE_DEBT_SLUG) return VENTURE_DEBT_JSON_LD;
  if (slug === ASSIGNMENT_OF_CLAIMS_SLUG) return ASSIGNMENT_OF_CLAIMS_JSON_LD;
  if (slug === FINANCING_STRATEGY_SLUG) return FINANCING_STRATEGY_JSON_LD;
  if (slug === VC_WRONG_CHOICE_SLUG) return VC_WRONG_CHOICE_JSON_LD;
  if (slug === REVENUE_BASED_FINANCING_SLUG)
    return REVENUE_BASED_FINANCING_JSON_LD;
  if (slug === CAPITAL_STACK_SENIORITY_SLUG)
    return CAPITAL_STACK_SENIORITY_JSON_LD;
  if (slug === COMMON_STOCK_FINANCING_SLUG)
    return COMMON_STOCK_FINANCING_JSON_LD;
  if (slug === META_HYPERION_SLUG) return META_HYPERION_JSON_LD;
  if (slug === NEOCLOUD_SLUG) return NEOCLOUD_JSON_LD;
  if (slug === FISCAL_YEAR_2027_SLUG) return FISCAL_YEAR_2027_JSON_LD;
  if (slug === WORKING_CAPITAL_VS_GROWTH_SLUG)
    return WORKING_CAPITAL_VS_GROWTH_JSON_LD;
  if (slug === EARLY_PAYMENT_DISCOUNT_SLUG)
    return EARLY_PAYMENT_DISCOUNT_JSON_LD;
  if (slug === CASH_FLOW_GAP_SLUG) return CASH_FLOW_GAP_JSON_LD;
  if (slug === INVOICE_ACCEPTANCE_SLUG) return INVOICE_ACCEPTANCE_JSON_LD;
  if (slug === INVOICE_PAYMENT_STATUS_SLUG)
    return INVOICE_PAYMENT_STATUS_JSON_LD;
  if (slug === LOCAL_GOVERNMENT_BOARD_APPROVAL_SLUG)
    return LOCAL_GOVERNMENT_BOARD_APPROVAL_JSON_LD;
  if (slug === GRANT_FUNDED_GOVERNMENT_CUSTOMERS_SLUG)
    return GRANT_FUNDED_GOVERNMENT_CUSTOMERS_JSON_LD;
  if (slug === SUBCONTRACTOR_PAYMENT_FROM_PRIME_SLUG)
    return SUBCONTRACTOR_PAYMENT_FROM_PRIME_JSON_LD;
  if (slug === GOVERNMENT_CONTRACT_RENEWAL_LAPSE_SLUG)
    return GOVERNMENT_CONTRACT_RENEWAL_LAPSE_JSON_LD;
  if (slug === GOVERNMENT_VENDOR_REGISTRATION_SLUG)
    return GOVERNMENT_VENDOR_REGISTRATION_JSON_LD;
  if (slug === PURCHASE_ORDER_BALANCE_SLUG)
    return PURCHASE_ORDER_BALANCE_JSON_LD;
  if (slug === PURCHASE_CARD_SLUG) return PURCHASE_CARD_JSON_LD;
  if (slug === REVOLVING_LINE_SLUG) return REVOLVING_LINE_JSON_LD;
  if (slug === TERM_LOAN_AMORTIZING_SLUG) return TERM_LOAN_AMORTIZING_JSON_LD;
  if (slug === BIG_TECH_EQUITY_SLUG) return BIG_TECH_EQUITY_JSON_LD;
  if (slug === DATA_CENTER_LEASE_SLUG) return DATA_CENTER_LEASE_JSON_LD;
  if (slug === UNDISPUTED_INVOICE_PORTION_SLUG)
    return UNDISPUTED_INVOICE_PORTION_JSON_LD;
  if (slug === INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_SLUG)
    return INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_JSON_LD;
  if (slug === EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_SLUG)
    return EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_JSON_LD;
  if (slug === GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_SLUG)
    return GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_JSON_LD;
  if (slug === GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_SLUG)
    return GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_JSON_LD;
  if (slug === SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_SLUG)
    return SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_JSON_LD;
  if (slug === GOVERNMENT_STOP_WORK_ORDER_PAYMENT_SLUG)
    return GOVERNMENT_STOP_WORK_ORDER_PAYMENT_JSON_LD;
  if (slug === GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_SLUG)
    return GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_JSON_LD;
  if (slug === GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_SLUG)
    return GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_JSON_LD;
  if (slug === GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_SLUG)
    return GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_JSON_LD;
  if (slug === IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_SLUG)
    return IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_JSON_LD;
  if (slug === GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_SLUG)
    return GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_JSON_LD;
  if (slug === GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_SLUG)
    return GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_JSON_LD;
  if (slug === GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_SLUG)
    return GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_JSON_LD;
  if (slug === GOVERNMENT_CONTRACT_TYPE_CASH_GAP_SLUG)
    return GOVERNMENT_CONTRACT_TYPE_CASH_GAP_JSON_LD;
  if (slug === SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_SLUG)
    return SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_JSON_LD;
  if (
    slug === HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_SLUG
  )
    return HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_JSON_LD;
  if (slug === NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_SLUG)
    return NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_JSON_LD;
  if (slug === GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_SLUG)
    return GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_JSON_LD;
  if (
    slug === APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_SLUG
  )
    return APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_JSON_LD;
  if (
    slug ===
    HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_SLUG
  )
    return HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_JSON_LD;
  if (
    slug ===
    HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG
  )
    return HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_JSON_LD;
  if (
    slug ===
    HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG
  )
    return HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_JSON_LD;
  if (
    slug ===
    HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG
  )
    return HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_JSON_LD;
  if (
    slug ===
    HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG
  )
    return HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_JSON_LD;
  if (
    slug ===
    HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_SLUG
  )
    return HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_JSON_LD;
  if (
    slug ===
    WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_SLUG
  )
    return WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_JSON_LD;
  if (slug === SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_SLUG)
    return SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_JSON_LD;
  if (
    slug === IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_SLUG
  )
    return IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_JSON_LD;
  if (slug === ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_SLUG)
    return ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_JSON_LD;
  if (slug === DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_SLUG)
    return DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_JSON_LD;
  if (
    slug ===
    HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_SLUG
  )
    return HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_JSON_LD;
  if (
    slug ===
    WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_SLUG
  )
    return WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_JSON_LD;
  if (
    slug ===
    WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_SLUG
  )
    return WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_JSON_LD;
  if (
    slug === WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_SLUG
  )
    return WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_JSON_LD;
  if (slug === WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_SLUG)
    return WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_JSON_LD;
  if (slug === WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_SLUG)
    return WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_JSON_LD;
  if (slug === HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_SLUG)
    return HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_JSON_LD;
  if (slug === WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_SLUG)
    return WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_JSON_LD;
  if (
    slug === WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_SLUG
  )
    return WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_JSON_LD;
  if (slug === CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_SLUG)
    return CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_JSON_LD;
  if (
    slug === WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_SLUG
  )
    return WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_JSON_LD;
  if (slug === WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_SLUG)
    return WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_JSON_LD;
  if (slug === AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_SLUG)
    return AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_JSON_LD;
  if (slug === COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_SLUG)
    return COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_JSON_LD;
  if (slug === WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_SLUG)
    return WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_JSON_LD;
  if (slug === WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_SLUG)
    return WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_JSON_LD;
  if (slug === WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_SLUG)
    return WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_JSON_LD;
  if (slug === HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_SLUG)
    return HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_JSON_LD;
  if (slug === OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_SLUG)
    return OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_JSON_LD;
  if (slug === META_CRUX_AI_GOOGLE_TPU_LEASE_SLUG)
    return META_CRUX_AI_GOOGLE_TPU_LEASE_JSON_LD;
  if (slug === WHAT_IS_A_BALANCE_SHEET_SLUG)
    return WHAT_IS_A_BALANCE_SHEET_JSON_LD;
  if (slug === WHAT_ARE_RESTRICTED_SECURITIES_SLUG)
    return WHAT_ARE_RESTRICTED_SECURITIES_JSON_LD;
  if (slug === WHAT_IS_AN_ACCREDITED_INVESTOR_SLUG)
    return WHAT_IS_AN_ACCREDITED_INVESTOR_JSON_LD;
  if (slug === WHAT_IS_A_CAP_TABLE_SLUG) return WHAT_IS_A_CAP_TABLE_JSON_LD;
  if (slug === OPTIONS_VS_WARRANTS_SLUG) return OPTIONS_VS_WARRANTS_JSON_LD;
  return null;
}

export function getNewestPost(): BlogPostMeta {
  return [...ALL_POSTS].sort((a, b) => b.date.localeCompare(a.date))[0];
}

export function formatShortDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatLongDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function postCanonical(slug: string): string {
  return `${BLOG_SITE_ORIGIN}/blog/${slug}`;
}

export function blogIndexCanonical(): string {
  return `${BLOG_SITE_ORIGIN}/blog`;
}

/** Visible FAQ copy from the draft. JSON-LD answers match in meaning. */
export const GOVTECH_FAQ: FaqItem[] = [
  {
    question:
      "Can a software company get financing against a signed government contract?",
    answer:
      "Yes. Pre-invoice options include contract-backed loans, purchase order or work order financing, and existing working capital lines. Invoice factoring and early payment programs generally need a submitted or approved invoice. Lenders underwriting a signed contract typically look at funded scope, your ability to deliver, gross margin, and the source of repayment.",
  },
  {
    question:
      "How long do state and local governments actually take to pay software vendors?",
    answer:
      'It varies by agency. Lunch reports most municipalities set net 30 to net 60 terms, but actual payment "can take 60-90+ days once internal approvals and processing are factored in." Add implementation time before your first invoice. Plan with each agency\'s real payment history, not the contract\'s stated terms.',
  },
  {
    question:
      "What is the difference between early payment programs and invoice factoring?",
    answer:
      "Early payment programs buy invoices an agency has already approved, through a program the agency participates in, usually for a flat fee per invoice. Factoring is a facility the vendor sets up with a factor, often with fees that grow with time outstanding. Flexent quotes 1% to 4% of invoice value per 30 days (as of Oct 2026, a provider marketing figure).",
  },
  {
    question: "Can SaaS companies use invoice factoring on government contracts?",
    answer:
      "Yes, but it fits best on large one-time invoices such as implementation, integration, or license fees. LaunchAdvisor says factoring has limited use for core subscription revenue. Recurring revenue is usually better served by an ARR-based line of credit or a loan sized against contracted revenue. Check your contract's assignment clause first.",
  },
  {
    question: "Is government contract financing debt?",
    answer:
      "It depends on the structure. Early payment programs and factoring are usually described by providers as purchases of your receivables, not loans. Lines of credit, ARR lines, and contract-backed term loans are debt. Read the term sheet for recourse, personal guarantees, minimums, and warrants before you decide which you prefer.",
  },
  {
    question: "Can I assign my government contract payments to a lender?",
    answer:
      "On federal contracts, yes, if the Assignment of Claims Act conditions in FAR 32.802 are met, including assignment to a bank or other financing institution and written notice to the contracting officer, surety, and disbursing officer. On state and local contracts, it depends on the jurisdiction and your contract's assignment clause, so ask counsel.",
  },
  {
    question: "What happens if the government pays late?",
    answer:
      "Many states have prompt payment laws that require interest on late payments. New York, for example, requires state agencies to pay most vendors within 30 days, with interest possible after the due date. Minnesota sets 35 or 45 day standards for municipalities. Each law has its own deadlines and claim steps, so check yours.",
  },
  {
    question:
      "How do I avoid running out of cash on a Net 90 or Net 180 contract?",
    answer:
      "Build a weekly cash forecast using each agency's real payment history and find your lowest projected balance. Negotiate milestone or monthly billing, ask whether the agency runs an early payment program, price the cost of waiting into your bid, and put a financing facility in place before you sign, not after payroll is at risk.",
  },
];

/**
 * FAQPage JSON-LD from the draft, pasted as-is.
 * Answers match the visible FAQ in meaning (wording may differ slightly).
 */
export const GOVTECH_FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can a software company get financing against a signed government contract?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Pre-invoice options include contract-backed loans, purchase order or work order financing, and existing working capital lines. Invoice factoring and early payment programs generally need a submitted or approved invoice. Lenders underwriting a signed contract typically look at funded scope, your ability to deliver, gross margin, and the source of repayment.",
      },
    },
    {
      "@type": "Question",
      name: "How long do state and local governments actually take to pay software vendors?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It varies by agency. Lunch reports most municipalities set net 30 to net 60 terms, but actual payment can take 60 to 90 or more days once internal approvals and processing are factored in. Add implementation time before your first invoice. Plan with each agency's real payment history, not the contract's stated terms.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between early payment programs and invoice factoring?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Early payment programs buy invoices an agency has already approved, through a program the agency participates in, usually for a flat fee per invoice. Factoring is a facility the vendor sets up with a factor, often with fees that grow with time outstanding. Flexent quotes 1% to 4% of invoice value per 30 days (as of Oct 2026, a provider marketing figure).",
      },
    },
    {
      "@type": "Question",
      name: "Can SaaS companies use invoice factoring on government contracts?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, but it fits best on large one-time invoices such as implementation, integration, or license fees. LaunchAdvisor says factoring has limited use for core subscription revenue. Recurring revenue is usually better served by an ARR-based line of credit or a loan sized against contracted revenue. Check your contract's assignment clause first.",
      },
    },
    {
      "@type": "Question",
      name: "Is government contract financing debt?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the structure. Early payment programs and factoring are usually described by providers as purchases of your receivables, not loans. Lines of credit, ARR lines, and contract-backed term loans are debt. Read the term sheet for recourse, personal guarantees, minimums, and warrants before you decide which you prefer.",
      },
    },
    {
      "@type": "Question",
      name: "Can I assign my government contract payments to a lender?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "On federal contracts, yes, if the Assignment of Claims Act conditions in FAR 32.802 are met, including assignment to a bank or other financing institution and written notice to the contracting officer, surety, and disbursing officer. On state and local contracts, it depends on the jurisdiction and your contract's assignment clause, so ask counsel.",
      },
    },
    {
      "@type": "Question",
      name: "What happens if the government pays late?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Many states have prompt payment laws that require interest on late payments. New York, for example, requires state agencies to pay most vendors within 30 days, with interest possible after the due date. Minnesota sets 35 or 45 day standards for municipalities. Each law has its own deadlines and claim steps, so check yours.",
      },
    },
    {
      "@type": "Question",
      name: "How do I avoid running out of cash on a Net 90 or Net 180 contract?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Build a weekly cash forecast using each agency's real payment history and find your lowest projected balance. Negotiate milestone or monthly billing, ask whether the agency runs an early payment program, price the cost of waiting into your bid, and put a financing facility in place before you sign, not after payroll is at risk.",
      },
    },
  ],
} as const;

export const PROMPT_PAYMENT_FAQ: FaqItem[] = [
  {
    question:
      "How long does the federal government have to pay a vendor under the Prompt Payment Act?",
    answer:
      "Generally the later of 30 days after the billing office receives a proper invoice or 30 days after the government accepts the goods or services. If the contract specifies a payment date, that date governs. The clock only starts once the agency has a proper invoice with all required information.",
  },
  {
    question:
      "Do I have to ask the federal government for late payment interest?",
    answer:
      "No. Under FAR 52.232-25 the payment office pays the interest penalty automatically if payment is late and the clause's conditions are met. If you believe an additional penalty is owed, you must make a written demand postmarked no later than 40 days after the invoice amount is paid.",
  },
  {
    question: "What is the Prompt Payment Act interest rate in 2026?",
    answer:
      "The Bureau of the Fiscal Service lists 4.75% for July 1 through December 31, 2026. Treasury publishes the rate by period, so check the rate in effect when your invoice became late, and use Treasury's prompt payment calculator for the exact figure.",
  },
  {
    question: 'What makes an invoice "improper" under the federal rules?',
    answer:
      "An invoice missing information the agency requires is improper. The agency must return it no later than 7 days after receipt, explain the defects and request a corrected invoice. Interest only becomes due after the payment period runs on the corrected invoice. Incorrect EFT information can also make an invoice improper.",
  },
  {
    question: "Does a dispute stop late payment interest?",
    answer:
      "Usually, yes. Federal rules do not require interest when the delay comes from disagreement over the payment amount or contract compliance, or from amounts withheld under the contract. Minnesota also limits interest during disputes, and other states have their own rules. Check your statute and contract for how disputes are handled.",
  },
  {
    question:
      "Do state and local governments have prompt payment laws for software vendors?",
    answer:
      "Many do, and they vary. Minnesota, Virginia, New Jersey, Texas and Florida all have statutes covering vendor payments, with different deadlines, interest rates and claim steps. Some apply to state agencies and some to localities. Always read your state's statute and your contract's payment terms.",
  },
  {
    question: "Can I stop work if a government customer does not pay?",
    answer:
      "It depends on state law and your contract. Texas, for example, lets a vendor suspend performance when an undisputed amount goes unpaid, after written notice and no earlier than the 10th day after that notice. Many states have no such right. Talk to counsel before suspending any service.",
  },
  {
    question:
      "Is late payment interest enough to cover the cost of waiting for government payment?",
    answer:
      "In our view, rarely. Interest accrues only after the due date, is paid with the late payment rather than during the wait, and usually stops during disputes. It does not fund payroll or hosting while you wait, which is why many vendors pair it with early payment programs or contract financing.",
  },
];

/** FAQPage JSON-LD from the draft; answers match the visible FAQ. */
export const PROMPT_PAYMENT_FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PROMPT_PAYMENT_FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
} as const;

export const UPFRONT_PAYMENT_FAQ: FaqItem[] = [
  {
    question: "Can a federal agency pay for a SaaS subscription upfront?",
    answer:
      "Under GSA guidance, yes when conditions are met. GSA's March 2024 acquisition letter says upfront payment for a SaaS license is not an advance payment when access is granted at the same time as payment, the price is fixed, and the term is fixed and continuous.",
  },
  {
    question: "Why are advance payments restricted for federal contracts?",
    answer:
      "Federal law says a contract payment may not be more than the value of the service already provided or article delivered, unless an advance is authorized by a specific appropriation or other law. GSA notes advance payments to contractors are generally prohibited unless specifically authorized.",
  },
  {
    question: "What are GSA's criteria for upfront SaaS payment?",
    answer:
      "Contemporaneous access with payment; fixed price or fixed price with economic price adjustment; seat, unit, or subscription price for a fixed term; no consumption metric other than quantity; no extra upfront fee for access or discount; and continuous, uninterrupted service for the term.",
  },
  {
    question:
      "Can implementation and training be billed upfront with the subscription?",
    answer:
      "Not under GSA's MAS cloud guidance. It states that all other cloud computing services and professional services must be paid in arrears under 31 U.S.C. 3324 and 41 U.S.C. 4505. Put services on separate lines from the fixed term license.",
  },
  {
    question: "Can an agency prepay a multi-year SaaS deal?",
    answer:
      "Be careful. GSA's ordering guidance says multi-year cloud commitments must comply with the Bona Fide Needs rule and agencies cannot obligate funds for future years without multi-year contracting authority. Annual upfront billing per year is the safer request.",
  },
  {
    question: "Can state and local governments prepay software subscriptions?",
    answer:
      "Some can, by statute. Minnesota lets counties prepay software development and maintenance services for county data processing equipment, and lets the commissioner allow state agencies to prepay software and IT hosting. Florida lets circuit court clerks prepay county maintenance agreements and subscriptions. Rules vary by state.",
  },
  {
    question: "Are there states that prohibit prepayment on software contracts?",
    answer:
      "Some contracts do. Massachusetts statewide IT contract guides ITS64 and ITS86 say no prepayment should be made for products not yet delivered or services not yet rendered, and require payment within 45 days under the state Bill Payment Policy. Check your contract vehicle.",
  },
  {
    question:
      "What should I do if my government customer still insists on paying in arrears?",
    answer:
      "Make sure each invoice is proper so payment clocks start, know your prompt payment rights, and plan for the gap with early payment options or financing. See our guides on prompt payment laws and government contract financing.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * Publisher and mainEntityOfPage use the www canonical origin.
 */
export const UPFRONT_PAYMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Can Government Customers Pay Your SaaS Subscription Upfront? A GovTech Vendor's Guide",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      dateModified: "2026-10-12",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-saas-upfront-payment",
    },
    {
      "@type": "FAQPage",
      mainEntity: UPFRONT_PAYMENT_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const IMPLEMENTATION_MILESTONES_FAQ: FaqItem[] = [
  {
    question: "How are government software implementations usually paid?",
    answer:
      "In the contracts we reviewed, by milestone. The vendor invoices after the agency accepts a defined deliverable or phase, and the agency withholds a holdback from each payment. Connecticut, New York, CCCERA, and Tampa's expressway authority all tie payment to acceptance.",
  },
  {
    question: "What is a holdback on a government IT contract?",
    answer:
      "A percentage of each milestone payment the agency keeps until a later event, such as final system acceptance or the end of warranty. Published examples include 10 percent in Connecticut, 15 percent at CCCERA and New York, and 20 percent in a 2006 Colorado contract. These are examples, not a standard.",
  },
  {
    question: "When is the holdback released?",
    answer:
      "It depends on the contract. Connecticut releases half after the acceptance period and half after warranty. CCCERA pays 7.5 percent of total project cost at final acceptance and 7.5 percent six months later. New York releases the withheld amount in stages up to 18 months after go-live.",
  },
  {
    question: "Can I propose my own payment schedule in an RFP?",
    answer:
      "Often yes. Mississippi's Medicaid cost form says the vendor may propose an alternative payment schedule to be finalized in negotiations, and asks that payment amounts match the effort and criticality of each milestone. Read the RFP's cost and payment sections for similar language.",
  },
  {
    question: "Can I get paid at the start of a government software project?",
    answer:
      "Sometimes. Tampa's expressway authority lists a 5 percent mobilization payment, 30 days after notice to proceed. On federal commercial contracts, advance payments are allowed under conditions, but their total cannot exceed 15 percent of the contract price before work starts.",
  },
  {
    question: "Can I negotiate a lower holdback?",
    answer:
      "You can ask. In Jefferson Parish, Louisiana, a software vendor responded to a proposed 20 percent holdback by suggesting 5 percent of each implementation invoice, released at the completion of each phase. The document does not show the final term. If the gap remains, see our guide on government contract financing for software companies.",
  },
  {
    question: "Do federal agencies offer milestone payments?",
    answer:
      "Yes, through contract financing terms. For noncommercial work, FAR calls performance-based payments the preferred financing method when practical and the contractor agrees. For commercial products and services, contracting officers may include commercial interim and advance payments when in the government's best interest.",
  },
  {
    question: "What if the agency never formally accepts a deliverable?",
    answer:
      "Negotiate acceptance periods in writing. Pennsylvania's IT terms set 10 business days for interim items and 30 business days for final items unless agreed otherwise. Once a deliverable is accepted and invoiced, know your rights under prompt payment laws for GovTech vendors if payment is late.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 */
export const IMPLEMENTATION_MILESTONES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Getting Paid During Implementation: Milestones and Holdbacks on Government Software Contracts",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      dateModified: "2026-10-13",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-software-implementation-payment-milestones",
    },
    {
      "@type": "FAQPage",
      mainEntity: IMPLEMENTATION_MILESTONES_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const VENTURE_DEBT_FAQ: FaqItem[] = [
  {
    question:
      "What is the difference between venture debt and venture capital?",
    answer:
      "Venture capital buys shares, so your ownership is diluted, but there is no repayment obligation. Venture debt is a loan you repay with interest no matter how the business performs.",
  },
  {
    question: "Can a bootstrapped GovTech company get venture debt?",
    answer:
      "Often not in the classic form. Classic venture debt is built for companies that already have venture backing. A company without venture backing will usually look at loans or revenue based financing instead.",
  },
  {
    question: "What is revenue based financing?",
    answer:
      "Revenue based financing is repaid from a fixed percentage of future revenue, so payments scale with performance.",
  },
  {
    question: "Do government contracts help or hurt when borrowing?",
    answer:
      "They can do both. In our experience government customers tend to renew, but lenders will look at termination for convenience rights, non appropriation risk, customer concentration, and how long collections take. Federal receivables can be assigned to a lender only under the Assignment of Claims Act. Bring your renewal history and contract terms to any lender conversation.",
  },
  {
    question: "When is VC the better choice than debt?",
    answer:
      "We tell founders to decide based on the business they actually want to run. A steadily growing company with long term government customers often fits debt better than venture capital, if cash flow can carry the payments.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 */
export const VENTURE_DEBT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Venture Debt vs Venture Capital for GovTech: What You Give Up",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      dateModified: "2026-10-25",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/venture-debt-vs-venture-capital-govtech",
    },
    {
      "@type": "FAQPage",
      mainEntity: VENTURE_DEBT_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const ASSIGNMENT_OF_CLAIMS_FAQ: FaqItem[] = [
  {
    question: "What is the Assignment of Claims Act?",
    answer:
      "It is the federal law that lets a contractor assign money due or to become due under a federal contract to a bank, trust company, or other financing institution. It dates to 1940, is codified at 31 U.S.C. 3727 and 41 U.S.C. 6305, and is implemented in FAR subpart 32.8.",
  },
  {
    question: "Is the contract itself assigned?",
    answer:
      "No. What moves is the right to receive payment. The contractor still performs the work, and the assignment changes where the government sends the money.",
  },
  {
    question: "What conditions must an assignment meet?",
    answer:
      "The contract must specify payments aggregating $1,000 or more and must not prohibit assignment. The assignee must be a bank, trust company, or other financing institution. Unless the contract expressly permits otherwise, the assignment covers all unpaid amounts, goes to one party (or one agent for several), and cannot be assigned again.",
  },
  {
    question: "Who receives notice of an assignment?",
    answer:
      "The assignee sends a written notice of assignment, with a true copy of the assignment instrument, to the contracting officer or agency head, any surety on a bond for the contract, and the disbursing officer designated in the contract.",
  },
  {
    question: "How does an assignment end?",
    answer:
      "When the financing institution releases the contractor, the contractor files a written notice of release and a copy of the release instrument with the same offices that received the original notice. Payments then return to the contractor.",
  },
  {
    question: "What is a no setoff commitment?",
    answer:
      "It is a contract term under which payments to the assignee will not be reduced to collect debts the contractor owes the government. An agency may include one only after a determination of need, so many contracts do not have one.",
  },
  {
    question:
      "Does the Assignment of Claims Act apply to state and local contracts?",
    answer:
      "No. It covers federal contracts. State and local contracts follow state law and the contract's own assignment clause.",
  },
  {
    question: "How long do federal agencies have to pay an invoice?",
    answer:
      "Under FAR 32.904, the due date for many invoice payments is the later of the 30th day after the designated billing office receives a proper invoice or the 30th day after government acceptance. An assignment does not change that clock; it changes who is paid.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 */
export const ASSIGNMENT_OF_CLAIMS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "The Assignment of Claims Act Explained",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/assignment-of-claims-act-govtech-software",
    },
    {
      "@type": "FAQPage",
      mainEntity: ASSIGNMENT_OF_CLAIMS_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const FINANCING_STRATEGY_FAQ: FaqItem[] = [
  {
    question: "What is a software company financing strategy?",
    answer:
      "It is the plan for which kinds of capital a company uses, in what order, to reach the outcome its founders want. It starts with the exit, then matches each tool to the company's cash flow.",
  },
  {
    question: "Is venture capital right for a vertical software company?",
    answer:
      "Sometimes. Venture capital is built for companies aiming for very large outcomes. A company that plans a modest sale or no sale may fit other tools better.",
  },
  {
    question:
      "What is the difference between a loan and a revolving line of credit?",
    answer:
      "A loan provides a lump sum, repaid either in one bullet payment at maturity or over time on an amortizing schedule. A revolving line of credit can be drawn, repaid, and drawn again, which suits uneven cash flow.",
  },
  {
    question: "What is receivables factoring?",
    answer:
      "Factoring is selling unpaid customer invoices to a factoring provider, which then collects from the customer. Receivables financing instead uses the invoices as collateral for a loan, and the company keeps control over collection.",
  },
  {
    question: "What is revenue based financing?",
    answer:
      "It is capital repaid as a share of revenue until an agreed multiple or cap is reached. It can be structured as a loan or as equity the company buys back, and payments move with revenue.",
  },
  {
    question: "What is nonconvertible preferred stock?",
    answer:
      "It is a class of ownership that ranks senior to common stock and below debt, and it does not convert into common stock.",
  },
  {
    question: "How do slow government payments affect financing strategy?",
    answer:
      "Getting paid faster on a signed contract is a separate decision from raising growth capital. The wait between paying for work and collecting is a cash flow question.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 */
export const FINANCING_STRATEGY_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Start With Your Exit",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      datePublished: "2026-10-18",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/software-company-financing-strategy",
    },
    {
      "@type": "FAQPage",
      mainEntity: FINANCING_STRATEGY_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const VC_WRONG_CHOICE_FAQ: FaqItem[] = [
  {
    question: "Is venture capital right for my startup?",
    answer:
      "It fits if a company can grow very large, very fast, and return a venture fund's worth of value within the fund's life. If the realistic ceiling is a healthy, profitable company, other capital may fit better.",
  },
  {
    question:
      "Why do venture capitalists look for companies that could get very big?",
    answer:
      "Venture returns depend on outliers, a small number of companies that return many times the investment. Investors look for companies that could return their whole fund.",
  },
  {
    question: "Is vertical SaaS too small for venture capital?",
    answer:
      "Investors disagree. Our read is that some vertical companies can be venture businesses, but that does not mean every vertical company should be one.",
  },
  {
    question: "Do venture investors expect dividends?",
    answer:
      "Usually not. Venture investors usually want cash reinvested. A company that wants to distribute profits to owners may fit other capital better.",
  },
  {
    question:
      "Does exit pressure from venture investors affect how companies are sold?",
    answer:
      "Research in the Strategic Management Journal found that exit pressure from venture investors did not change the odds of an IPO but significantly raised the odds of a sale or a shutdown. Independent directors moderated the effect.",
  },
  {
    question: "Is venture capital a good fit for GovTech companies?",
    answer:
      "It can be, but government payment timing matters. A long wait on a signed contract is a cash flow problem with its own tools, separate from growth capital.",
  },
  {
    question: "What are the alternatives to venture capital?",
    answer:
      "Alternatives include bootstrapping, revenue based financing, grants, and competitions.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 */
export const VC_WRONG_CHOICE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "When Venture Capital Is the Wrong Choice for Vertical SaaS",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      datePublished: "2026-10-19",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/when-venture-capital-is-wrong-for-vertical-saas",
    },
    {
      "@type": "FAQPage",
      mainEntity: VC_WRONG_CHOICE_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const REVENUE_BASED_FINANCING_FAQ: FaqItem[] = [
  {
    question: "Can a government contractor use revenue based financing?",
    answer:
      "Yes, if it has collected revenue to share. Repayment is a share of revenue rather than a fixed payment.",
  },
  {
    question: "Is revenue based financing the same as royalty financing?",
    answer:
      "The names often travel together, and public programs described as royalty funds have been counted among early revenue based financing programs. Read each agreement to see how it is structured.",
  },
  {
    question: "Is revenue based financing the same as a merchant cash advance?",
    answer:
      "Not usually. Merchant cash advances draw repayments daily or weekly over less than a year, while revenue based financing is typically repaid monthly.",
  },
  {
    question: "Does revenue based financing help when an agency pays late?",
    answer:
      "Not directly. A revenue share is not tied to any single invoice, so it does not speed up an agency payment. Invoice factoring, by contrast, involves selling unpaid invoices.",
  },
  {
    question: "What happens in a quarter with no government payments?",
    answer:
      "Payments are a share of revenue, so they usually fall when collections fall.",
  },
  {
    question: "Can I ask an agency for upfront or milestone payments instead?",
    answer:
      "Yes, before award. The billing structure on a government contract is set before award, and that is when to raise it.",
  },
  {
    question: "How is revenue based financing different from a bullet loan?",
    answer:
      "Revenue based financing repays from revenue as it comes in. A bullet loan repays the principal at the end of the term, usually with interest only payments until then.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const REVENUE_BASED_FINANCING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Revenue Based Financing for Government Contractors",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      datePublished: "2026-10-23",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/revenue-based-financing-government-contractors",
    },
    {
      "@type": "FAQPage",
      mainEntity: REVENUE_BASED_FINANCING_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const REVOLVING_LINE_FAQ: FaqItem[] = [
  {
    question: "What is a revolving line of credit?",
    answer:
      "It is a line of credit with an established maximum that a business can draw from, repay, and draw from again until the arrangement expires. Interest is charged only on the amount drawn.",
  },
  {
    question:
      "How is a revolving line of credit different from an installment loan?",
    answer:
      "An installment loan is repaid in fixed payments over a set period, and once it is paid off it cannot be drawn again. A revolving line can be drawn, repaid, and drawn again any number of times until it expires.",
  },
  {
    question: "What is a revolving line of credit commonly used for?",
    answer:
      "It is generally described as short term financing for operating purposes, especially for businesses with sharp swings in cash flow, such as a seasonal business covering payroll while it waits to collect receivables.",
  },
  {
    question: "What should I plan for with a revolving line of credit?",
    answer:
      "Renewal. A federal bank regulator notes that revolving working capital lines can face refinancing at renewal, so a revolver fits best when you know how the balance will be paid down or renewed.",
  },
];

export const TERM_LOAN_AMORTIZING_FAQ: FaqItem[] = [
  {
    question:
      "What is the difference between a bullet loan and an amortizing loan?",
    answer:
      "A bullet loan repays the principal at the end of the term, usually with interest only payments until then, so it fits a company that expects to sell the business or has a big cash flow event coming. An amortizing loan repays principal in installments over its life, so the balance falls with each payment, and it fits a company with recurring, predictable cash flow.",
  },
  {
    question:
      "When should a software company use a bullet loan instead of an amortizing loan?",
    answer:
      "Use a bullet loan when you expect to sell the business or have a big cash flow event coming, or plan to refinance when the principal comes due. Use an amortizing loan when you have recurring, predictable cash flow that can carry principal and interest in every scheduled payment.",
  },
  {
    question: "What is an amortizing loan?",
    answer:
      "It is a loan repaid in installments, sometimes called a reducing loan, because each payment includes principal and the balance falls. With equal payments, the interest share of each payment is higher early on and lower later.",
  },
  {
    question: "What is a bullet loan?",
    answer:
      "It is a loan whose principal is paid back at the end of the loan term. Scheduled payments before then usually cover only interest, and in some cases the interest is also added to the balance and paid at the end.",
  },
  {
    question: "What is a balloon payment?",
    answer:
      "It is a large last payment at the end of a loan term. In mortgage lending, a balloon loan has lower monthly payments that do not fully pay off the loan over the term, followed by a large last payment.",
  },
  {
    question: "What is an interest only period?",
    answer:
      "It is a stretch when scheduled payments cover only interest, so the amount owed does not go down. For interest only mortgages, when the period ends the borrower may pay off the balance all at once, refinance if available, or begin higher monthly payments.",
  },
  {
    question: "What is refinance risk?",
    answer:
      "It is the risk that a borrower cannot replace existing debt at a future date under reasonable terms and prevailing market conditions. It applies mainly to loans with principal remaining at maturity, so with a bullet loan the plan for repaying the principal is part of choosing the structure.",
  },
  {
    question: "How do slow government payments affect loan repayment?",
    answer:
      "Scheduled loan payments come due regardless of when an agency pays, so the structure that fits is the one whose payment schedule matches when your cash actually arrives.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 */
export const REVOLVING_LINE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Revolving Line of Credit for SaaS",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      datePublished: "2026-10-21",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/revolving-line-of-credit-saas",
    },
    {
      "@type": "FAQPage",
      mainEntity: REVOLVING_LINE_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const TERM_LOAN_AMORTIZING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Bullet Loans vs Amortizing Loans for Software Companies",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      datePublished: "2026-10-20",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/bullet-loan-vs-amortizing-loan-software-companies",
    },
    {
      "@type": "FAQPage",
      mainEntity: TERM_LOAN_AMORTIZING_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const CAPITAL_STACK_SENIORITY_FAQ: FaqItem[] = [
  {
    question: "What is capital stack seniority?",
    answer:
      "It is the order in which each source of capital is repaid: lenders first, then preferred shareholders, then common shareholders.",
  },
  {
    question: "In what order are people paid when a software company is sold?",
    answer:
      "Lenders are paid first. Preferred shareholders are then paid according to their place in the stack, and common shareholders are paid last.",
  },
  {
    question: "Where does preferred stock sit in the capital stack?",
    answer:
      "Between debt and common equity. Lenders are paid before preferred shareholders, and preferred shareholders are paid before common shareholders.",
  },
  {
    question: "Do preferred holders always take their preference?",
    answer:
      "Not always. In a non participating structure, preferred shareholders typically receive the greater of their liquidation preference or what they would have received by converting to common stock.",
  },
  {
    question: "Can two lenders both have a claim on my government receivables?",
    answer:
      "Yes. The Uniform Commercial Code sets the starting order between secured lenders, and a contract between the lenders can change that order. On a federal contract, an assignment of payments generally goes to a single party, which can act as agent for several lenders.",
  },
  {
    question: "What is lien subordination?",
    answer:
      "It is a contract between two or more secured lenders that sets whose lien comes first on which assets. It can override the order the Uniform Commercial Code would otherwise set.",
  },
  {
    question: "How does the Assignment of Claims Act fit in?",
    answer:
      "On a federal contract, a contractor can assign its payments to a bank, trust company, or other financing institution when all of the conditions in the Federal Acquisition Regulation are met. That is how a financing institution gets paid directly from a federal receivable.",
  },
  {
    question: "Which layer of the capital stack should I use?",
    answer:
      "It depends on the problem. Receivables or contract financing fits a slow government receivable, a bullet loan fits a cash need with a sale or big cash flow event ahead, an amortizing loan fits steady collections, preferred stock fits capital without fixed loan payments, and venture equity fits a bet on a very large exit.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const CAPITAL_STACK_SENIORITY_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Capital Stack Seniority Explained for GovTech Software Companies",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      datePublished: "2026-10-24",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/capital-stack-seniority-govtech-software",
    },
    {
      "@type": "FAQPage",
      mainEntity: CAPITAL_STACK_SENIORITY_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const COMMON_STOCK_FINANCING_FAQ: FaqItem[] = [
  {
    question: "What is common stock financing?",
    answer:
      "It is selling ordinary ownership shares in your company for cash. Investors become owners, usually with voting rights, and there is no loan to repay.",
  },
  {
    question: "Do I have to pay common stock investors back?",
    answer:
      "No. Equity has no maturity date, and the company is not required to repay the investment or pay dividends. Investors share in the company's future value through their ownership.",
  },
  {
    question: "When does common stock fit a GovTech software company?",
    answer:
      "It fits when you need capital and do not have the cash flow to make payments to an investor. If the need is a slow government payment on a signed contract, contract financing or the contract's billing terms fit that problem.",
  },
  {
    question: "Do I need to register a stock sale with the SEC?",
    answer:
      "Every offer and sale of securities, even to one person, must be registered with the Securities and Exchange Commission or made under an exemption. Exemptions include Rule 506(b) private placements, Rule 506(c) offerings, Rule 504 offerings, Regulation Crowdfunding, intrastate offerings and Regulation A. Talk to securities counsel before you offer shares.",
  },
  {
    question: "Can I talk about my raise on social media?",
    answer:
      "Depending on context, a social media post about the company and specific investment opportunities could be considered an offer of securities, and a company cannot use general solicitation in a Rule 506(b) private placement. Regular, ordinary factual business communications are generally not considered an offer.",
  },
  {
    question: "Can selling stock affect my small business set aside eligibility?",
    answer:
      "It can. The Small Business Administration adds the employees or receipts of all affiliates when it measures size, and an investor that controls or has the power to control your company can be an affiliate. A merger, acquisition or sale that changes the controlling interest requires recertification within 30 calendar days.",
  },
  {
    question: "Does a foreign investor affect a facility clearance?",
    answer:
      "If your company holds a facility security clearance, foreign ownership, control or influence rules apply to foreign shareholders, and the Defense Counterintelligence and Security Agency oversees those clearances. Talk to counsel before a foreign investor buys shares.",
  },
  {
    question: "Which option should I use?",
    answer:
      "It depends on the problem. Common stock fits capital without the cash flow to pay an investor back, contract financing fits a signed contract that pays in 90 to 180 days, the contract's payment terms fit a billing schedule problem, a bullet loan fits a cash need with a sale or big cash flow event ahead, an amortizing loan fits steady collections, preferred stock fits capital without fixed loan payments, and venture equity fits a bet on a very large exit.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const COMMON_STOCK_FINANCING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Common Stock Financing for GovTech Software Companies: When It Fits and What Rules Apply",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      datePublished: "2026-10-25",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/common-stock-financing-govtech-software",
    },
    {
      "@type": "FAQPage",
      mainEntity: COMMON_STOCK_FINANCING_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const META_HYPERION_FAQ: FaqItem[] = [
  {
    question: "How did Meta finance the Hyperion data center?",
    answer:
      "Through a joint venture with funds managed by Blue Owl Capital, which own 80%, while Meta owns 20%. A bond issuer on the Blue Owl side, Beignet Investor, sold $27.3 billion of bonds. Meta will lease the finished campus.",
  },
  {
    question: "Who bought the Hyperion bonds?",
    answer:
      "Meta's announcement named PIMCO and select other bond investors. PIMCO was reported to be the main anchor investor. The Wall Street Journal reported, citing people familiar with the matter, that BlackRock bought more than $3 billion.",
  },
  {
    question: "What are the bond terms?",
    answer:
      "They are 6.581% senior secured bonds due May 2049, rated A+. They amortize, which means principal is repaid over the life of the bonds.",
  },
  {
    question: "Does Meta own the data center?",
    answer:
      "The joint venture owns it, and Meta owns 20% of the joint venture. Meta will lease the campus once it is built, with leases starting in 2029.",
  },
  {
    question: "What is the residual value guarantee?",
    answer:
      "It applies if Meta ends or does not renew a lease and certain other conditions are met. Meta then pays any shortfall between the property's fair value and an agreed threshold. The aggregate threshold is approximately $28 billion and decreases over time.",
  },
  {
    question: "Why is the debt not on Meta's balance sheet?",
    answer:
      "Meta concluded that it does not have the power to direct the activities that most significantly affect the venture's economic performance. So it is not the primary beneficiary and does not consolidate the venture.",
  },
  {
    question: "How much could Meta owe?",
    answer:
      "Meta reports a maximum exposure to loss of $45.95 billion as of December 31, 2025, and $46.03 billion as of June 30, 2026. The figure combines its equity investment, lease commitments, future funding commitments and the maximum guarantee threshold.",
  },
  {
    question: "Has Meta done another deal like this?",
    answer:
      "Yes. Meta formed a second venture in Texas in July 2026 and holds 20% of it. Meta describes the two ventures as similar in purpose, design, and risk and reward characteristics.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const META_HYPERION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Meta Hyperion Data Center Financing: How the Blue Owl Joint Venture, the $27.3 Billion Bond and the Lease Back Work",
      description:
        "How Meta financed Hyperion: a Blue Owl joint venture, a $27.3 billion bond, a lease back and a value guarantee, and why it sits off Meta's balance sheet.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      datePublished: "2026-10-26",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/meta-hyperion-data-center-spv-financing",
      keywords: "Meta Hyperion data center financing",
    },
    {
      "@type": "FAQPage",
      mainEntity: META_HYPERION_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const NEOCLOUD_FAQ: FaqItem[] = [
  {
    question: "What is a neocloud?",
    answer:
      "A neocloud is a company that rents AI computing power, mostly GPUs, to other businesses instead of selling software. CoreWeave, Nebius and IREN are examples named in recent news coverage.",
  },
  {
    question: "What did Elon Musk say about neocloud financing?",
    answer:
      "On October 25, 2026, he said debt markets have almost shut off money for companies without substantial revenue outside AI data centers. He also predicted that only a few of the more than 200 neoclouds will make it through.",
  },
  {
    question: "Did SpaceX close a $40 billion debt deal?",
    answer:
      'Musk said "closed." SpaceX\'s SEC filing describes a binding commitment for a master finance lease, expected to close before year end, with about $40 billion of principal over the lease schedules.',
  },
  {
    question: "Why can SpaceX borrow when neoclouds struggle?",
    answer:
      "Musk credits investment grade status and Starlink and launch revenue. That other revenue likely lets the lessor get paid even if GPU rental prices fall.",
  },
  {
    question: "What does this mean for a small GovTech company?",
    answer:
      "Lenders want revenue that stands on its own. Signed government contracts and the receivables they create are that kind of revenue, even when agencies pay slowly.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const NEOCLOUD_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Neocloud Financing After Musk's Warning: Why Lenders Now Want Revenue the Asset Does Not Create",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      datePublished: "2026-10-26",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/neocloud-financing-independent-revenue",
    },
    {
      "@type": "FAQPage",
      mainEntity: NEOCLOUD_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const FISCAL_YEAR_2027_FAQ: FaqItem[] = [
  {
    question: "When does the federal fiscal year 2027 start and end?",
    answer:
      "The federal fiscal year 2027 starts on October 1, 2026 and ends on September 30, 2027. Federal law sets the fiscal year to begin on October 1 and end on September 30 of the following year.",
  },
  {
    question: "Is the federal government funded for fiscal year 2027?",
    answer:
      "At the time of writing, a continuing resolution funds federal agencies through December 11, 2026. As of the latest congressional status tables, none of the 12 regular appropriations bills for fiscal year 2027 had become law.",
  },
  {
    question: "When do state fiscal years start?",
    answer:
      "Forty six states start their fiscal year on July 1. New York starts on April 1, Texas on September 1, and Alabama and Michigan on October 1.",
  },
  {
    question: "Do counties and cities use the same fiscal year?",
    answer:
      "No. Counties typically use the calendar year, July to June, or October to September. Most cities end their fiscal year on June 30, and others on December 31. Ask each customer which cycle it uses.",
  },
  {
    question: "Do federal contractors get paid during a shutdown?",
    answer:
      "If work continues during a shutdown because it is funded with prior year or multiyear money, it is paid from those funds. But invoice processing and payment may be delayed, because the federal staff who handle them may be furloughed. Contractors whose work was paused or terminated are limited in the reimbursement they may receive.",
  },
  {
    question: "Can a federal SaaS subscription cross fiscal years?",
    answer:
      "Often, yes. Federal rules allow a contract, option or order for severable services to start in one fiscal year and end in the next, if the period does not exceed one year. The agency can obligate the full amount from the first year's money.",
  },
  {
    question: "What does the Availability of Funds clause mean for my invoice?",
    answer:
      "When a federal contract includes this clause, the government has no legal liability to pay until two things happen. Funds must be made available, and the contracting officer must give you notice, confirmed in writing. Keep that written notice on file.",
  },
  {
    question: "Why do government awards cluster near fiscal year end?",
    answer:
      "Annual money is available only for expenses properly incurred, or contracts properly made, during its period of availability. A Defense Department study found that after longer continuing resolutions, programs had less time left in the year to obligate their funds. It also found that continuing resolutions can lead to uneven spending over the fiscal year.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const FISCAL_YEAR_2027_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Government Fiscal Year 2027 Calendar for Software Vendors: When Agencies Pay and How to Plan Cash Around It",
      description:
        "Federal, state, county and city fiscal years for 2027, how continuing resolutions and year end timing affect when agencies pay, and how to plan cash around it.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      datePublished: "2026-10-27",
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-fiscal-year-2027-software-vendors",
      keywords: "government fiscal year 2027",
    },
    {
      "@type": "FAQPage",
      mainEntity: FISCAL_YEAR_2027_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const WORKING_CAPITAL_VS_GROWTH_FAQ: FaqItem[] = [
  {
    question: "What is working capital?",
    answer:
      "Working capital is the resources needed for daily, weekly and monthly operating cash needs.",
  },
  {
    question: "What is growth capital?",
    answer:
      "Growth capital is money raised so a relatively mature company can expand, enter new markets, build lasting capacity or fund a large acquisition. It funds a multi year investment, not next month's payroll against invoices already in process.",
  },
  {
    question: "Why can a profitable GovTech company run out of cash?",
    answer:
      "Delivery costs go out on a short cycle. Government cash arrives after invoice acceptance, often weeks or months later. Strong sales can still leave the operating account short.",
  },
  {
    question:
      "Is slow payment on a signed contract a reason to raise growth capital?",
    answer:
      "Usually it is a timing problem first. Our view: fund the receivable cycle with timing tools; reserve growth capital for multi year investment.",
  },
  {
    question:
      "Does federal small business lending treat working capital as a real use of proceeds?",
    answer:
      "Yes. Working capital is listed among eligible uses for 7(a) and microloan proceeds under 13 CFR 120.120 and on the SBA 7(a) loans page.",
  },
  {
    question: "How do I keep timing and growth from getting mixed?",
    answer:
      "Split the cash need into the amount that returns when invoices collect and the amount that returns only if the expansion works. Fund each with the matching tool.",
  },
  {
    question: "Where do fiscal year calendars fit?",
    answer:
      "They tell you when agency money is available to obligate and pay, which shapes the receivable. See the government fiscal year 2027 calendar.",
  },
  {
    question: "Is this financial advice?",
    answer: "No. This post is general education only.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const WORKING_CAPITAL_VS_GROWTH_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Working Capital vs Growth Capital for GovTech Software: Which Problem Are You Solving?",
      description:
        "Working capital bridges slow pay on signed government contracts. Growth capital funds multi year expansion. How GovTech software CEOs choose the right tool.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-10-28",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/working-capital-vs-growth-capital-govtech-software",
    },
    {
      "@type": "FAQPage",
      mainEntity: WORKING_CAPITAL_VS_GROWTH_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const EARLY_PAYMENT_DISCOUNT_FAQ: FaqItem[] = [
  {
    question: "Can a vendor offer a federal agency a discount to pay faster?",
    answer:
      "Yes. You can put one in your offer or on an individual invoice after award.",
  },
  {
    question: "Does offering a discount help you win the contract?",
    answer:
      "No. Discounts are not considered when offers are evaluated, but an offered discount becomes part of the award.",
  },
  {
    question: "Will the agency take your discount?",
    answer:
      "Likely, if it can pay in time. Treasury tells agencies to take a discount when its annual rate beats the Current Value of Funds Rate. That rate is 4.00% for 2026.",
  },
  {
    question: "What does 2/10 net 30 cost the vendor?",
    answer:
      "About 36.7% a year, measured on the cash received with a 360 day year. On a $500,000 invoice, it is $10,000 to get paid 20 days sooner.",
  },
  {
    question: "When does the discount clock start?",
    answer:
      "On the date of your proper invoice. The agency can take the discount only after acceptance.",
  },
  {
    question: "Is there a free way to get paid faster?",
    answer:
      "Small businesses on federal contracts may get accelerated payment. Agencies other than the Department of Defense aim to pay within 15 days of a proper invoice.",
  },
  {
    question: "Do state and local governments follow the same rules?",
    answer:
      "No. Each sets its own. Minnesota state agencies, for example, must pay inside your early payment discount period.",
  },
  {
    question: "Is this financial advice?",
    answer: "No. This post is general education only.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const EARLY_PAYMENT_DISCOUNT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Early Payment Discounts on Government Contracts: What Getting Paid Faster Really Costs",
      description:
        "Taking $10,000 off a $500,000 invoice to get paid 20 days sooner costs about 36.7% a year. When an early payment discount fits for GovTech software.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-10-29",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/early-payment-discount-government-contracts",
    },
    {
      "@type": "FAQPage",
      mainEntity: EARLY_PAYMENT_DISCOUNT_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const CASH_FLOW_GAP_FAQ: FaqItem[] = [
  {
    question: "How do you calculate your cash flow gap on government contracts?",
    answer:
      "Multiply your daily cash cost to deliver by the days from paying for the work to collecting for it. At $13,000 a day and 135 days, that is about $1,755,000.",
  },
  {
    question: "How long does the federal government take to pay?",
    answer:
      "A typical federal invoice is due the later of 30 days after the billing office receives a proper invoice or 30 days after acceptance. State and local timing varies by buyer.",
  },
  {
    question: "Why does a profitable, growing contractor run short of cash?",
    answer:
      "Growth needs more working capital before it brings in more cash. At 20% growth, the permanent part of the gap rises every year.",
  },
  {
    question: "How much working capital should you raise?",
    answer:
      "Look a year ahead: next year's base plus the expected peak. In our example, that is about $2.8M, against about $1.76M today.",
  },
  {
    question: "Is the whole gap a short term problem?",
    answer:
      "No. Part of it is a permanent base that is always needed while you deliver.",
  },
  {
    question: "Can the contracting officer help?",
    answer:
      "Ask what contract financing the contract allows. The FAR tells contracting officers to give special attention to a small business's contract financing need.",
  },
  {
    question: "Is this financial advice?",
    answer: "No. This post is general education only.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const CASH_FLOW_GAP_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "The Government Contractor Cash Flow Gap: How to Size It and What Should Fill It",
      description:
        "Put a dollar figure on your government contractor cash flow gap, split the permanent base from the peaks, and match each layer to the right kind of capital.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-10-30",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-contractor-cash-flow-gap",
    },
    {
      "@type": "FAQPage",
      mainEntity: CASH_FLOW_GAP_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const INVOICE_ACCEPTANCE_FAQ: FaqItem[] = [
  {
    question: "How long does the federal government have to pay your invoice?",
    answer:
      "Usually 30 days after the later of a proper invoice or government acceptance, under FAR 32.904. State and local timing varies by buyer.",
  },
  {
    question: "Does constructive acceptance mean you get paid sooner?",
    answer:
      "No. The 7th day rule counts only when the government computes a late payment interest penalty. It does not make payment due sooner.",
  },
  {
    question: "What happens if your invoice is not proper?",
    answer:
      "The billing office must return it within 7 days with the reasons. The clock waits for the corrected invoice.",
  },
  {
    question: "What is a receiving report and why does it matter to you?",
    answer:
      "It is the government document that confirms acceptance and authorizes payment. It should reach the payment office by the 5th working day after acceptance.",
  },
  {
    question: "Can you ask the agency to speed up acceptance?",
    answer:
      "Yes. Ask the contracting officer to name the accepting official and state the acceptance period in the contract. That is a contract conversation about process with your customer.",
  },
  {
    question: "Should you fix your invoicing or finance the wait?",
    answer:
      "Use fixes for the days you and the contract control. Use a tool built for timing for the days that remain.",
  },
  {
    question: "Is this financial advice?",
    answer: "No. This post is general education only.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const INVOICE_ACCEPTANCE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Government Invoice Acceptance: Which Days to Fix, Which to Finance",
      description:
        "Map every step from invoice to acceptance to the payment office, see which days you can remove, and finance only the days that remain. For GovTech CEOs.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-10-31",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-invoice-acceptance-payment-office",
    },
    {
      "@type": "FAQPage",
      mainEntity: INVOICE_ACCEPTANCE_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const INVOICE_PAYMENT_STATUS_FAQ: FaqItem[] = [
  {
    question: "How do you check the status of a federal invoice?",
    answer:
      "If your contract uses Treasury's IPP, sign in as a Collector and search by invoice or purchase order number. If it uses another system, ask your billing office.",
  },
  {
    question: "What does In Exception mean in IPP?",
    answer:
      "Your invoice failed the buyer's checks when you submitted it. You must fix it and submit it again before it can move forward.",
  },
  {
    question: "What is the difference between Approved to Pay and Scheduled To Pay?",
    answer:
      "Approved to Pay means the invoice is approved but has no pay date yet. Scheduled To Pay means a pay date is set.",
  },
  {
    question: "Why does a Texas agency pay on the due date instead of early?",
    answer:
      "Texas law has agencies schedule payments for just before they would be late. Early payment is allowed in some cases, such as an invoice under $5,000 or a business reason.",
  },
  {
    question: "How do you know when a Texas agency has paid you?",
    answer:
      "Use the Comptroller's SSPI tool, and sign up for its Advance Payment Notification email. For payments not yet issued, ask the paying agency.",
  },
  {
    question: "Does checking status make the government pay faster?",
    answer:
      "Not by itself. It finds failed or stuck invoices sooner, so you can fix them before they cost you weeks.",
  },
  {
    question: "Is this financial advice?",
    answer: "No. This post is general education only.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const INVOICE_PAYMENT_STATUS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "How to Check When a Government Agency Will Pay Your Invoice",
      description:
        "Federal and state systems show where your invoice sits. Here is how to read each status, what to fix, and how to plan cash around the pay date.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-02",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-invoice-payment-status",
    },
    {
      "@type": "FAQPage",
      mainEntity: INVOICE_PAYMENT_STATUS_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const PURCHASE_CARD_FAQ: FaqItem[] = [
  {
    question: "Can a federal agency pay my invoice by credit card?",
    answer:
      "Yes. Agencies can pay with the Governmentwide commercial purchase card when you agree, and the card issuer is authorized to pay you immediately.",
  },
  {
    question: "Is the purchase card only for purchases under $15,000?",
    answer:
      "No. That is the general micro purchase threshold. Federal rules tell agencies not to limit the card to micro purchases. Larger payments work when you agree, and written contracts paid by card should include the Payment by Third Party clause.",
  },
  {
    question: "Do you still get Prompt Payment Act interest on a card payment?",
    answer:
      "No. Card payments come from the issuer, not the government, so the Prompt Payment Act does not cover them.",
  },
  {
    question: "Can you finance a contract that is paid by purchase card?",
    answer:
      "Not by assignment of claims. If any payment on a contract is made by card under the clause, payments on that contract cannot be assigned. Keep contracts you plan to finance that way on invoice.",
  },
  {
    question: "Do you pay higher card fees on government purchases?",
    answer:
      "No. GSA says your normal card acceptance fees also apply to government purchases.",
  },
  {
    question: "Can state and local agencies pay by card?",
    answer:
      "Each state, county and city runs its own rules. We did not review them for this post, so ask your buyer.",
  },
  {
    question: "Is this financial advice?",
    answer: "No. This post is general education only.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const PURCHASE_CARD_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Can the Government Pay Your Software Invoice by Purchase Card?",
      description:
        "Yes. A government purchase card can pay you right away. Here is when the card fee is worth it, and why big contracts may need a different plan.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-01",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-purchase-card-payment-software-vendors",
    },
    {
      "@type": "FAQPage",
      mainEntity: PURCHASE_CARD_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const LOCAL_GOVERNMENT_BOARD_APPROVAL_FAQ: FaqItem[] = [
  {
    question: "Why does your city customer pay only after a council meeting?",
    answer:
      "Many local governments approve bills at a public meeting. An official checks your invoice, then the council approves the claims list. If your invoice misses the cutoff, it waits for the next meeting.",
  },
  {
    question: "Can a city pay you before the council approves the bill?",
    answer:
      "In some states, yes. Washington lets a council allow payment before approval if officials are bonded and controls are in place. The council then approves the payments at its next regular meeting.",
  },
  {
    question: "How long does a Minnesota city have to pay your invoice?",
    answer:
      "If the contract has no payment terms, 35 days after receipt when the board meets at least monthly, and 45 days when it meets less often.",
  },
  {
    question: "Does missing the cutoff make your invoice late?",
    answer:
      "Not by itself. The deadline comes from your contract and state law. Check both before you expect interest.",
  },
  {
    question: "How do you find a customer's cutoff?",
    answer:
      "Ask the finance office for its meeting calendar, its claims cutoff and whether it pays before approval.",
  },
  {
    question: "Should you raise growth capital to cover slow local payments?",
    answer:
      "If the wait has a known end, it is a timing problem. Fix what you can and use tools built for timing. Use growth capital for growth.",
  },
  {
    question: "Is this financial advice?",
    answer: "No. This post is general education only.",
  },
];

export const LOCAL_GOVERNMENT_BOARD_APPROVAL_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Why Local Governments Pay Vendors After Board Approval",
      description:
        "Many cities and counties approve bills at public meetings. Learn the cutoff, ask about pay before approval, and fund only the dated wait that remains.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-03",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/local-government-board-approval-vendor-payments",
    },
    {
      "@type": "FAQPage",
      mainEntity: LOCAL_GOVERNMENT_BOARD_APPROVAL_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const GRANT_FUNDED_GOVERNMENT_CUSTOMERS_FAQ: FaqItem[] = [
  {
    question: "Will a grant funded customer pay you slower?",
    answer:
      "It can. Many pay you first and claim the money back later, and some grants need invoices after service. Your contract terms still apply.",
  },
  {
    question: "Can a customer use a grant to pay an annual subscription up front?",
    answer:
      "It depends on the grant. Some programs do not reimburse prepaid invoices. Ask your customer before you bill.",
  },
  {
    question: "What should your invoice show for a grant funded customer?",
    answer:
      "Ask. Common items are service dates inside the grant period, the purchase order number, your invoice number and what you delivered.",
  },
  {
    question: "Does the grant change when your customer must pay you?",
    answer:
      "Your contract and state law set your payment terms. The grant adds an end date by which your customer must pay what it owes.",
  },
  {
    question: "How do you find out whether a contract is grant funded?",
    answer:
      "Ask the customer's finance or grants office which program pays for it and whether it is paid in advance or by reimbursement.",
  },
  {
    question: "Should you raise growth capital to cover grant funded customers?",
    answer:
      "If the wait follows a known schedule, it is a timing problem. Fix what you can and use tools built for timing. Use growth capital for growth.",
  },
  {
    question: "Is this financial advice?",
    answer: "No. This post is general education only.",
  },
];

export const GRANT_FUNDED_GOVERNMENT_CUSTOMERS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Grant Funded Government Customers: When Vendors Get Paid",
      description:
        "Many state and local customers pay vendors with grant money they claim back later. Learn the rules that shape your invoice and fund only the dated wait.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-04",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/grant-funded-government-customers-vendor-payments",
    },
    {
      "@type": "FAQPage",
      mainEntity: GRANT_FUNDED_GOVERNMENT_CUSTOMERS_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const SUBCONTRACTOR_PAYMENT_FROM_PRIME_FAQ: FaqItem[] = [
  {
    question: "When does a prime have to pay you?",
    answer:
      "Your subcontract sets the terms. Some states add a clock: Maryland expects payment of undisputed amounts within 10 days after the prime is paid by the State.",
  },
  {
    question: "Does the Prompt Payment Act protect you as a subcontractor?",
    answer:
      "The federal clause on passing down faster payments says it adds no new Prompt Payment Act rights. Check your subcontract terms.",
  },
  {
    question: "What can you do if the prime holds an undisputed payment?",
    answer:
      "Ask the prime first. In Maryland, the State has a written process: the procurement officer can tell the prime to pay an undisputed amount within three business days.",
  },
  {
    question: "Why do subcontractor payments swing so much?",
    answer:
      "Usually the chain. An invoice that misses the prime's monthly cutoff can wait a full billing cycle.",
  },
  {
    question: "How do you get paid faster as a subcontractor?",
    answer:
      "Learn the prime's cutoff, invoice before it with every document the prime needs, and ask the prime to tell you when the government pays.",
  },
  {
    question: "Should you raise growth capital to carry a prime contract?",
    answer:
      "If the wait follows a known schedule, it is a timing problem. Fix what you can and use tools built for timing. Use growth capital for growth.",
  },
  {
    question: "Is this financial advice?",
    answer: "No. This post is general education only.",
  },
];

export const SUBCONTRACTOR_PAYMENT_FROM_PRIME_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "When Primes Must Pay Subcontractors on Government Contracts",
      description:
        "As a subcontractor, your pay date follows the prime's billing cycle and the government's payment. Learn the pass down rules and fund only the dated wait.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-05",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/subcontractor-payment-from-prime-government-contracts",
    },
    {
      "@type": "FAQPage",
      mainEntity: SUBCONTRACTOR_PAYMENT_FROM_PRIME_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const GOVERNMENT_CONTRACT_RENEWAL_LAPSE_FAQ: FaqItem[] = [
  {
    question: "Can you get paid if your government contract expired?",
    answer:
      "Possibly. It depends on the contract, the rules and the approval path for the work. A later signature does not mean gap invoices will be paid.",
  },
  {
    question: "What is ratification?",
    answer:
      "A later approval of work done without a current contract covering it. Richmond's audit describes that process, but it is not a universal promise of approval.",
  },
  {
    question: "When should a renewal be signed?",
    answer:
      "Check the contract and the rules that apply. Indiana's state professional services manual says an expired contract cannot be renewed or amended.",
  },
  {
    question: "How early should you start?",
    answer:
      "Work back from the contract's deadlines. Richmond reviews contracts expiring within 180 days, but that is one city's process, not a national rule.",
  },
  {
    question: "Do federal options work the same way?",
    answer:
      "FAR 17.207 requires written notice within the period the federal contract specifies. It covers federal options, not all renewals.",
  },
  {
    question: "Should you fund a renewal gap as a timing problem?",
    answer:
      "Resolve authority for the work first. Once payment has a sound basis and a dated wait, assess timing tools. Use growth capital for a growth need.",
  },
];

export const GOVERNMENT_CONTRACT_RENEWAL_LAPSE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Contract Expired Before Renewal? When Government Pays You",
      description:
        "A government renewal lapse raises a contract authority question before a cash timing question. Learn what to check before treating gap invoices as due.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-09",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-contract-renewal-lapse-payment",
    },
    {
      "@type": "FAQPage",
      mainEntity: GOVERNMENT_CONTRACT_RENEWAL_LAPSE_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const GOVERNMENT_VENDOR_REGISTRATION_FAQ: FaqItem[] = [
  {
    question: "Why are you not getting paid after signing?",
    answer:
      "Often the payee record is missing. Washington and Texas cannot pay until you are in their system.",
  },
  {
    question: "When should you register?",
    answer: "As soon as you sign. Washington says that directly.",
  },
  {
    question: "How long does registration take?",
    answer:
      "Washington says up to five business days. Other states differ. Ask your agency.",
  },
  {
    question: "Is electronic payment the same step?",
    answer:
      "Often no. In Texas, direct deposit comes after the payee master and mail code exist.",
  },
  {
    question: "Is this the same as a purchase card?",
    answer:
      "No. Cards are a different path. Registration still matters for invoice payments.",
  },
  {
    question: "Should you raise growth capital while you wait on setup?",
    answer:
      "If the block is a checklist with a date, it is a timing problem. Use growth capital for growth.",
  },
  {
    question: "Is this financial advice?",
    answer: "No. This post is general education only.",
  },
];

export const GOVERNMENT_VENDOR_REGISTRATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Why First Government Invoices Wait on Vendor Registration",
      description:
        "Signed contracts still need payee registration and often EFT setup before the first invoice can pay. Start at signing and fund only the dated wait.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-08",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-vendor-registration-eft-payment",
    },
    {
      "@type": "FAQPage",
      mainEntity: GOVERNMENT_VENDOR_REGISTRATION_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const PURCHASE_ORDER_BALANCE_FAQ: FaqItem[] = [
  {
    question: "Why is your invoice on hold when the PO runs out?",
    answer:
      "The agency can only pay what the PO has reserved. The excess needs a change order.",
  },
  {
    question: "How long does a change order take?",
    answer:
      "It needs the same approvals as the original PO in some states, so it can take weeks. Ask your program manager.",
  },
  {
    question: "Can the agency pay part of your invoice?",
    answer:
      "Often yes. Some state manuals tell agencies to pay the covered amount and take a second invoice for the rest.",
  },
  {
    question: "How do you avoid PO overages?",
    answer:
      "Track the balance after every invoice and warn the agency a quarter before it runs out.",
  },
  {
    question: "Should you raise growth capital to cover a held invoice?",
    answer:
      "If the release has a date, it is a timing problem. Use growth capital for growth.",
  },
  {
    question: "Is this financial advice?",
    answer: "No. This post is general education only.",
  },
];

export const PURCHASE_ORDER_BALANCE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Government Invoice Over the PO Balance? How to Get Paid",
      description:
        "When your invoice is larger than the PO balance, the agency needs a change order to pay the excess. Ask for partial payment and fund only the dated wait.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-07",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/purchase-order-balance-government-invoice-hold",
    },
    {
      "@type": "FAQPage",
      mainEntity: PURCHASE_ORDER_BALANCE_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const META_CRUX_AI_GOOGLE_TPU_LEASE_FAQ: FaqItem[] = [
  {
    question:
      "Who is nearing a deal to lease chips from the Google and Blackstone venture?",
    answer:
      "According to Bloomberg, Meta. The reported deal is for about 375 megawatts of Google TPUs from Crux AI, a venture backed by Blackstone and Alphabet. It is not signed, and terms could change.",
  },
  {
    question: "How much is the Meta and Crux AI deal worth?",
    answer:
      "Bloomberg, citing people familiar with the matter, says the deal should be worth tens of billions of dollars. No exact figure was reported.",
  },
  {
    question: "What is a TPU?",
    answer:
      "A tensor processing unit is a chip Google designed for heavy computing work. Meta is reported to be discussing a five year lease of Google's TPUs.",
  },
  {
    question: "What is the difference between leasing and buying an asset?",
    answer:
      "Leasing means paying for the use of an asset over a set term. Buying means paying for ownership, from cash or borrowing. A lease commits you to payments. A purchase commits you to the asset and to what it is worth later.",
  },
  {
    question: "Is there also a deal with Google Cloud?",
    answer:
      "Bloomberg reports that Meta is close to a separate Google Cloud deal that could also be worth tens of billions of dollars. Terms on both deals are still being negotiated.",
  },
  {
    question: "What should a software founder take from this?",
    answer:
      "Start with what the money is for and when cash comes back. Then compare leasing, buying and equity against those dates.",
  },
];

export const META_CRUX_AI_GOOGLE_TPU_LEASE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Meta's Reported Google Chip Lease With Crux AI, Explained",
      description:
        "Bloomberg reports Meta is nearing a deal to lease Google TPUs from Crux AI. Here is what a chip lease is and how leasing, buying and equity differ.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-02",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: META_CRUX_AI_GOOGLE_TPU_LEASE_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_FAQ: FaqItem[] =
  [
    {
      question: "What is a springing guaranty?",
      answer:
        "A promise from a parent that starts only if listed events happen.",
    },
    {
      question: "Is CoreWeave, Inc. on the hook for Applied Digital's notes?",
      answer:
        "The filings we read do not show CoreWeave, Inc. promising to repay the notes. CoreWeave, Inc. gave a springing guaranty to each landlord. It covers the CoreWeave unit's lease duties after listed events.",
    },
    {
      question: "Who is the tenant?",
      answer:
        "Since March 30, 2026, a CoreWeave unit is the tenant of Building 3 and two Building 2 halls. CoreWeave, Inc. stays the tenant of the other two.",
    },
    {
      question: "How big are the notes?",
      answer:
        "$2.35 billion. They pay 9.250 percent, are due 2030, and were issued at 97.000 percent of face amount.",
    },
    {
      question: "Why did CoreWeave get a warrant?",
      answer:
        "The filing says it was issued in connection with the leases. It does not say why.",
    },
    {
      question: "What period does this post cover?",
      answer:
        "Filings through the quarterly report for the period ended August 31, 2026. Also Applied Digital's October 7, 2026 earnings release.",
    },
  ];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Who Backs the Rent on Applied Digital's Notes?",
        description:
          "An Applied Digital unit sold $2.35 billion of notes. Four months later the tenant moved leases into a borrower. See what stands behind the rent.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-30",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          APPLIED_DIGITAL_COREWEAVE_DATA_CENTER_NOTES_TENANT_BORROWER_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_FAQ: FaqItem[] =
  [
    {
      question: "What is a Google backstop?",
      answer:
        "It is Google's promise to stand behind certain obligations of Fluidstack under the Lake Mariner leases. After a payment default or insolvency of the tenant, Google can pay the lease's termination fee. Or it can pay the rent due and take over the lease as the tenant.",
    },
    {
      question: "Does Google guarantee TeraWulf's notes?",
      answer:
        "No. The filings we read say Google backstops certain tenant obligations under the leases. Separately, an affiliate of Google agreed with the collateral agent to pay the termination fee.",
    },
    {
      question: "When does the backstop start?",
      answer:
        "On the commencement date of each Fluidstack lease. TeraWulf said delivering one building in early July 2026 met the conditions for $600 million of Google's credit support to become effective.",
    },
    {
      question: "Why did Google get warrants?",
      answer:
        "The filing says the warrants were issued in consideration for Google providing the backstop. The filings do not say why Google agreed.",
    },
    {
      question: "How big are the notes?",
      answer: "$3.2 billion, at 7.750 percent, due October 15, 2030.",
    },
    {
      question: "What period does this post cover?",
      answer: "Filings through the quarter ended September 30, 2026.",
    },
  ];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "When Google's Backstop Starts at TeraWulf, Explained",
      description:
        "TeraWulf sold $3.2 billion of notes. Google's backstop on the Fluidstack leases starts lease by lease. See who stands behind the rent, and when.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-23",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/google-backstop-terawulf-fluidstack-data-center-notes",
    },
    {
      "@type": "FAQPage",
      datePublished: "2026-12-23",
      mainEntity:
        GOOGLE_BACKSTOP_TERAWULF_FLUIDSTACK_DATA_CENTER_NOTES_FAQ.map(
          (item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          }),
        ),
    },
  ],
} as const;

export const HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_FAQ: FaqItem[] =
  [
    {
      question:
        "How do you choose a growth capital provider for a B2B software company?",
      answer:
        "Choose by fit. Check whether the provider invests in your industry, at your stage, and at the size you need, and whether you would be comfortable working with it.",
    },
    {
      question: "What is growth capital?",
      answer:
        "Growth capital is money from an investor to fund growth. It is for companies that are profitable or working toward profit. They do not plan on more venture rounds.",
    },
    {
      question: "Why does a provider's industry and stage focus matter?",
      answer:
        "Some investors specialize in particular industries or company stages, and many funds have policies on minimum investment size and growth stage. Checking that focus first shows whether your company fits.",
    },
    {
      question:
        "What will a growth capital provider want to see from your company?",
      answer:
        "Expect the provider to study your company before it invests. Investors typically review legal and financial disclosures and may meet with management to ask questions.",
    },
    {
      question:
        "What should you work out first before you talk with growth capital providers?",
      answer:
        "Start with the growth you want to fund and how much capital it needs. Read your company papers with your lawyer and your board.",
    },
    {
      question: "Who offers growth capital to B2B software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "How Do You Choose a Growth Capital Provider for a B2B Software Company?",
        description:
          "Choosing a growth capital provider starts with fit: industry, stage, size, and how you work together. Lambda Capital explains what B2B software founders can check.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2027-01-02",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          HOW_DO_YOU_CHOOSE_A_GROWTH_CAPITAL_PROVIDER_FOR_A_B2B_SOFTWARE_COMPANY_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ: FaqItem[] =
  [
    {
      question:
        "How does nondilutive financing compare with growth capital for B2B software companies?",
      answer:
        "Nondilutive financing brings in money without issuing new shares to the provider, and growth capital is money from an investor to fund growth. Both are alternatives to venture capital.",
    },
    {
      question: "What is nondilutive financing?",
      answer:
        "Nondilutive financing is money a company receives without issuing new shares to the provider, so the existing owners keep their share of the company.",
    },
    {
      question: "What forms can nondilutive financing take?",
      answer:
        "Two forms are debt that the company repays and grants that take no equity from the company. Some debt can convert into equity, so not every debt instrument is nondilutive.",
    },
    {
      question: "What is growth capital?",
      answer:
        "Growth capital is money from an investor to fund growth. It is for companies that are profitable or working toward profit. They do not plan on more venture rounds.",
    },
    {
      question:
        "What should you work out first before you compare nondilutive financing and growth capital?",
      answer:
        "Start with the growth you want to fund and whether you want to issue new shares to pay for it. Read your company papers with your lawyer and your board.",
    },
    {
      question:
        "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "How Does Nondilutive Financing Compare with Growth Capital for B2B Software Companies?",
        description:
          "Nondilutive financing and growth capital are alternatives to venture capital for B2B software companies. Lambda Capital explains how each works and when each may fit.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2027-01-01",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          HOW_DOES_NONDILUTIVE_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ: FaqItem[] =
  [
    {
      question:
        "How does revenue based financing compare with growth capital for B2B software companies?",
      answer:
        "Revenue based financing is paid back as a share of the company's revenue, and growth capital is money from an investor to fund growth. Both are alternatives to venture capital.",
    },
    {
      question: "What is revenue based financing?",
      answer:
        "Revenue based financing is money a company pays back as a share of its sales or revenue.",
    },
    {
      question: "How does a company pay back revenue based financing?",
      answer:
        "The company pays back a share of its revenue as revenue comes in, so the payments move with that revenue.",
    },
    {
      question: "What is growth capital?",
      answer:
        "Growth capital is money from an investor to fund growth. It is for companies that are profitable or working toward profit. They do not plan on more venture rounds.",
    },
    {
      question:
        "What should you work out first before you compare revenue based financing and growth capital?",
      answer:
        "Start with how steady your collected revenue is and the growth you want to fund. Read your company papers with your lawyer and your board.",
    },
    {
      question:
        "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "How Does Revenue Based Financing Compare with Growth Capital for B2B Software Companies?",
        description:
          "Revenue based financing and growth capital are alternatives to venture capital for B2B software companies. Lambda Capital explains how each works and when each may fit.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-31",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          HOW_DOES_REVENUE_BASED_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ: FaqItem[] =
  [
    {
      question:
        "How does CDFI financing compare with growth capital for B2B software companies?",
      answer:
        "CDFI financing comes from institutions whose primary mission is community development, and growth capital is money from an investor to fund growth. Both are alternatives to venture capital.",
    },
    {
      question: "What is a CDFI?",
      answer:
        "A CDFI is a community development financial institution. The CDFI Fund of the U.S. Department of the Treasury certifies CDFIs, which mainly serve target markets such as low income communities.",
    },
    {
      question: "What does a CDFI provide to businesses?",
      answer:
        "Depending on the institution, a CDFI provides debt financing or investments, and it may offer financial services, financial education, and technical assistance.",
    },
    {
      question: "How do you find a CDFI that serves your area?",
      answer:
        "Use the CDFI Fund's list of certified CDFIs or its searchable awards database.",
    },
    {
      question: "What is growth capital?",
      answer:
        "Growth capital is money from an investor to fund growth. It is for companies that are profitable or working toward profit. They do not plan on more venture rounds.",
    },
    {
      question:
        "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "How Does CDFI Financing Compare with Growth Capital for B2B Software Companies?",
        description:
          "CDFI financing and growth capital are alternatives to venture capital for B2B software companies. Lambda Capital explains how each works and when each may fit.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-29",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          HOW_DOES_CDFI_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ: FaqItem[] =
  [
    {
      question:
        "How does SSBCI funding compare with growth capital for B2B software companies?",
      answer:
        "SSBCI funding comes through programs that participating governments design, and growth capital is money from an investor to fund growth. Both are alternatives to venture capital.",
    },
    {
      question: "What is SSBCI?",
      answer:
        "SSBCI is the State Small Business Credit Initiative, a U.S. Department of the Treasury program that supports small businesses with capital and technical assistance.",
    },
    {
      question: "What forms can SSBCI funding take?",
      answer:
        "SSBCI programs can offer equity or venture capital, and other SSBCI programs help small businesses get debt financing.",
    },
    {
      question:
        "How do you find the SSBCI programs where your company is based?",
      answer:
        "Look at the programs for your state, territory, or Tribal government. The Treasury publishes a list of SSBCI capital programs and their contacts.",
    },
    {
      question: "What is growth capital?",
      answer:
        "Growth capital is money from an investor to fund growth. It is for companies that are profitable or working toward profit. They do not plan on more venture rounds.",
    },
    {
      question:
        "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "How Does SSBCI Funding Compare with Growth Capital for B2B Software Companies?",
        description:
          "SSBCI funding and growth capital are alternatives to venture capital for B2B software companies. Lambda Capital explains how each works and when each may fit.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-28",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          HOW_DOES_SSBCI_FUNDING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ: FaqItem[] =
  [
    {
      question:
        "How does SBIC financing compare with growth capital for B2B software companies?",
      answer:
        "SBIC names the kind of fund that invests, and growth capital names what the money is for. Both are alternatives to venture capital.",
    },
    {
      question: "What is an SBIC?",
      answer:
        "An SBIC is a Small Business Investment Company, a private company licensed and regulated by the U.S. Small Business Administration.",
    },
    {
      question: "What forms can SBIC financing take?",
      answer: "SBIC financing can be debt, equity, or a combination of both.",
    },
    {
      question: "Which companies do SBICs invest in?",
      answer:
        "SBICs typically look for established, profitable businesses.",
    },
    {
      question: "What is growth capital?",
      answer:
        "Growth capital is money from an investor to fund growth. It is for companies that are profitable or working toward profit. They do not plan on more venture rounds.",
    },
    {
      question:
        "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "How Does SBIC Financing Compare with Growth Capital for B2B Software Companies?",
        description:
          "SBIC financing and growth capital are alternatives to venture capital for B2B software companies. See how each works and when each may fit.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-27",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          HOW_DOES_SBIC_FINANCING_COMPARE_WITH_GROWTH_CAPITAL_FOR_B2B_SOFTWARE_COMPANIES_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_FAQ: FaqItem[] =
  [
    {
      question:
        "Which alternative to venture capital fits your B2B software company?",
      answer:
        "The one that fits the problem you need to solve. Revenue based financing, venture debt, and growth capital each fit a different problem.",
    },
    {
      question: "What is revenue based financing?",
      answer:
        "Revenue based financing is money a company repays as a share of its sales or revenue.",
    },
    {
      question: "What is venture debt?",
      answer:
        "Venture debt is borrowed money offered to venture backed companies, and the company repays it over time.",
    },
    {
      question: "What is growth capital?",
      answer:
        "Growth capital is money from an investor to fund growth. It is for companies that are profitable or working toward profit. They do not plan on more venture rounds.",
    },
    {
      question:
        "What should you work out first before you compare alternatives?",
      answer:
        "Start with the problem you need to solve and the growth you want to fund. Read your company papers with your lawyer and your board.",
    },
    {
      question:
        "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "Which Alternative to Venture Capital Fits Your B2B Software Company?",
        description:
          "Alternatives to venture capital for B2B software founders, compared: revenue based financing, venture debt, and growth capital, and the problem each tends to fit.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-26",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          WHICH_ALTERNATIVE_TO_VENTURE_CAPITAL_FITS_YOUR_B2B_SOFTWARE_COMPANY_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_FAQ: FaqItem[] =
  [
    {
      question: "Should your growth plan follow the venture fund cycle?",
      answer:
        "No. The steps a venture fund follows belong to the fund, and your growth plan belongs to your company.",
    },
    {
      question: "What does an SEC staff report say about how VC works?",
      answer:
        "An SEC staff report says that after proceeds are distributed to investors, many investors invest in new funds.",
    },
    {
      question:
        "Does how venture funds work set the pace for your growth plan?",
      answer:
        "No. The report describes how VC works. It does not set a pace for your company, and it does not say whether your next round will come.",
    },
    {
      question:
        "What can you still choose if your growth plan does not follow the venture fund cycle?",
      answer: "You can still choose how to fund growth.",
    },
    {
      question: "What should you work out first for your own growth plan?",
      answer:
        "Write down the growth you want to fund. Read your company papers with your lawyer and your board. List the places money for the company can come from.",
    },
    {
      question: "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Should Your Growth Plan Follow the Venture Fund Cycle?",
      description:
        "An SEC staff report says that after proceeds are distributed to investors, many investors invest in new funds. Your growth plan need not follow that cycle.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: SHOULD_YOUR_GROWTH_PLAN_FOLLOW_THE_VENTURE_FUND_CYCLE_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_FAQ: FaqItem[] =
  [
    {
      question:
        "Is capital planned for venture funds money for your company?",
      answer:
        "No. Capital that investors plan to put into venture funds and money for your company are separate things.",
    },
    {
      question:
        "What does an SEC staff report say about capital planned for venture funds?",
      answer:
        "An SEC staff report says a larger share of investors reported that they planned to invest more capital into VC funds in 2025.",
    },
    {
      question:
        "Do plans to invest more capital into venture funds say anything about your company?",
      answer:
        "The report describes plans by investors in venture funds. It does not describe your company, and it does not say whether your next round will come.",
    },
    {
      question:
        "What can you still choose if investors plan to put more capital into venture funds?",
      answer: "You can still choose how to fund growth.",
    },
    {
      question:
        "What should you work out first if investors plan to put more capital into venture funds?",
      answer:
        "Write down the growth you want to fund. Read your company papers with your lawyer and your board. List the places money for the company can come from.",
    },
    {
      question: "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "Is Capital Planned for Venture Funds Money for Your Company?",
        description:
          "An SEC staff report: a larger share of investors reported that they planned to invest more capital into VC funds in 2025. That is not money for your company.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-24",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          IS_CAPITAL_PLANNED_FOR_VENTURE_FUNDS_MONEY_FOR_YOUR_COMPANY_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_FAQ: FaqItem[] =
  [
    {
      question:
        "Are down rounds at record high levels a sign about your company?",
      answer:
        "No. How common down rounds are across the market and what your company does next are separate questions.",
    },
    {
      question: "What does an SEC staff report say about down rounds?",
      answer:
        "An SEC staff report says down rounds reached record high levels.",
    },
    {
      question:
        "Does a market of record high down rounds say anything about your company?",
      answer:
        "The report describes the venture market. It does not describe your company, and it does not say whether your next round will come.",
    },
    {
      question:
        "What can you still choose if down rounds are at record high levels?",
      answer: "You can still choose how to fund growth.",
    },
    {
      question:
        "What should you work out first if down rounds are at record high levels?",
      answer:
        "Write down the growth you want to fund. Read your company papers with your lawyer and your board. List the places money for the company can come from.",
    },
    {
      question: "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "Are Down Rounds at Record High Levels a Sign About Your Company?",
        description:
          "An SEC staff report says down rounds reached record high levels. Record high down rounds in the market are not a sign about your company.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-22",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          ARE_DOWN_ROUNDS_AT_RECORD_HIGH_LEVELS_A_SIGN_ABOUT_YOUR_COMPANY_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_FAQ: FaqItem[] =
  [
    {
      question: "Do bigger venture deals change how you fund growth?",
      answer:
        "No. How venture deals look across the market and how your company funds growth are separate questions.",
    },
    {
      question: "What does an SEC staff report say about venture deal sizes?",
      answer:
        "An SEC staff report says that as deals became more concentrated, deal sizes continued to increase across funding stages.",
    },
    {
      question:
        "Does a market of bigger venture deals say anything about your company?",
      answer:
        "The report describes the venture market. It does not describe your company, and it does not say whether your next round will come.",
    },
    {
      question: "What can you still choose if venture deals are getting bigger?",
      answer: "You can still choose how to fund growth.",
    },
    {
      question:
        "What should you work out first if venture deals are getting bigger?",
      answer:
        "Write down the growth you want to fund. Read your company papers with your lawyer and your board. List the places money for the company can come from.",
    },
    {
      question: "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Do Bigger Venture Deals Change How You Fund Growth?",
      description:
        "An SEC staff report says deal sizes continued to increase across funding stages. Bigger venture deals in the market do not decide how a company funds growth.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-21",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: DO_BIGGER_VENTURE_DEALS_CHANGE_HOW_YOU_FUND_GROWTH_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_FAQ: FaqItem[] =
  [
    {
      question:
        "What does it mean if your company is years old and venture rounds stop?",
      answer:
        "It means your company has been in business for a number of years, and venture rounds have stopped. How long you have been in business and the next venture round are two different things.",
    },
    {
      question:
        "What does an SEC staff report say about the age of companies raising a later venture round?",
      answer:
        "An SEC staff report says that in 2024, the median age of a company raising Series D+ reached 9.7 years. It gives one year, 2024.",
    },
    {
      question:
        "What does an SEC staff resource say about VC funds and a company's growth life cycle?",
      answer:
        "An SEC staff resource says VC funds invest in companies across their growth life cycle, from Series A through their public offering. That line describes where VC funds invest, not a path every company must take.",
    },
    {
      question:
        "How do you keep growing if your company is years old and venture rounds stop?",
      answer:
        "A company that is years old can keep growing when venture rounds stop. You can still choose how to fund growth.",
    },
    {
      question:
        "What should you work out first if your company is years old and venture rounds stop?",
      answer:
        "Write down the growth you want to fund, in plain words. Read your company papers with your lawyer and your board. List the places money for the company can come from.",
    },
    {
      question: "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "How Do You Keep Growing If Your Company Is Years Old and Venture Rounds Stop?",
        description:
          "Companies raising a later venture round can be years old. Your company's age and the next venture round are separate questions.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-20",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          HOW_DO_YOU_KEEP_GROWING_IF_YOUR_COMPANY_IS_YEARS_OLD_AND_VENTURE_ROUNDS_STOP_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_FAQ: FaqItem[] =
  [
    {
      question:
        "What does it mean if you have customers and the next venture round is not coming?",
      answer:
        "It means people or organizations buy your product or service, but the next venture round you expected is not coming. Your customers and that round are two different things.",
    },
    {
      question:
        "What does an SEC staff glossary say Series A often supports?",
      answer:
        "An SEC staff glossary says Series A often supports a company with an initial customer base and proof of concept. It says often, not always.",
    },
    {
      question: "What may capital in a seed round be used for?",
      answer:
        "The same glossary says capital in a seed round may be used for product development and market research. It says may, not always.",
    },
    {
      question:
        "What can you still choose if you have customers and the next round is not coming?",
      answer: "You can still choose how to fund growth.",
    },
    {
      question:
        "What should you work out first if you have customers and the next round is not coming?",
      answer:
        "Write down who your customers are and what they buy. Read your company papers with your lawyer and your board. List the places money for the company can come from.",
    },
    {
      question: "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "What If You Have Customers and the Next Venture Round Is Not Coming?",
        description:
          "Having customers is not the same as having the next venture round. See what an SEC staff glossary says Series A often supports.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-19",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          WHAT_IF_YOU_HAVE_CUSTOMERS_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_FAQ: FaqItem[] =
  [
    {
      question:
        "What does it mean if you are still growing and the next venture round is not coming?",
      answer:
        "It means the business keeps growing. But the next venture round you expected is not coming. Growth and that round are not the same thing.",
    },
    {
      question:
        "What does the SEC staff report say about mature businesses and growth?",
      answer:
        "It says mature and later stage businesses are generally growing. They are looking for larger amounts of capital.",
    },
    {
      question: "What does a later venture round often support?",
      answer:
        "An SEC staff glossary says Series C often supports companies optimizing operations before a future public offering. It says often, not always.",
    },
    {
      question:
        "What can you still choose if you are still growing and the next round is not coming?",
      answer: "You can still choose how to fund that growth.",
    },
    {
      question:
        "What should you work out first if you are still growing and the next round is not coming?",
      answer:
        "Write down the growth you want to fund, in plain words. Read your company papers with your lawyer and your board. List the places money for the company can come from.",
    },
    {
      question: "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "What If You Are Still Growing and the Next Venture Round Is Not Coming?",
        description:
          "An SEC staff report says mature businesses are generally growing. See what you can still choose if the next venture round is not coming.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-18",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          WHAT_IF_YOU_ARE_STILL_GROWING_AND_THE_NEXT_VENTURE_ROUND_IS_NOT_COMING_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_FAQ: FaqItem[] =
  [
    {
      question:
        "What does it mean if you don't get all the funding you asked for?",
      answer:
        "It means the money you set out to raise did not all come in. That can be part of it, or none of it.",
    },
    {
      question: "Is it common not to get all the funding you asked for?",
      answer:
        "An SEC staff report looks at small businesses that sought funding in 2024. It says many did not receive all of the funding they requested. That is about small businesses in general.",
    },
    {
      question:
        "Is not getting all the funding you asked for a verdict on your company?",
      answer:
        "No. The report describes many small businesses. It says nothing about why any one company fell short.",
    },
    {
      question:
        "What can you still choose if the funding you asked for is not all coming?",
      answer:
        "You can still choose how to fund the company and its growth.",
    },
    {
      question:
        "What should you work out first if you don't get all the funding you asked for?",
      answer:
        "Write down how much funding you asked for and how much came in. Read your company papers with your lawyer and your board. List the places money for the company can come from.",
    },
    {
      question: "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "What Happens If You Don't Get All the Funding You Asked For?",
        description:
          "Many small businesses did not get all the funding they asked for. See what that does and does not mean for your company.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-17",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          WHAT_HAPPENS_IF_YOU_DONT_GET_ALL_THE_FUNDING_YOU_ASKED_FOR_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_FAQ: FaqItem[] =
  [
    {
      question: "What is a valuation?",
      answer:
        "A valuation is the worth of a company. It can be set by an analyst or agreed by the company and its investors (SEC staff glossary).",
    },
    {
      question: "What happens to your valuation if you stop raising?",
      answer:
        "No new round happens. So stopping raising does not, by itself, set a new round valuation.",
    },
    {
      question: "How is a valuation tied to a funding round?",
      answer:
        "In a funding round, the company and its investors agree on a valuation. It sets how much equity the investor gets for its investment (SEC staff glossary).",
    },
    {
      question: "Is stopping raising the same as a down round?",
      answer:
        "No. A down round is a new round priced lower per share than the last one. If you stop raising, there is no new round.",
    },
    {
      question: "What should you work out first if you stop raising?",
      answer:
        "Write down when your last round closed. Read your company papers with your lawyer and your board. List the places money for growth can come from.",
    },
    {
      question: "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "What Happens to Your Valuation If You Stop Raising?",
      description:
        "A valuation is the worth of a company. See what happens to your valuation if you stop raising, and why that is not a down round.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-15",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: WHAT_HAPPENS_TO_YOUR_VALUATION_IF_YOU_STOP_RAISING_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_FAQ: FaqItem[] = [
  {
    question: "What is a follow on?",
    answer:
      "A follow on is when an investor who already invested in your company puts in more money. That happens in a later round. These are our plain words.",
  },
  {
    question: "What if my existing investors don't follow on?",
    answer:
      "Your company keeps running. It still has its customers, staff, product, and owners. The investor may have its own reasons, such as its fund's plans.",
  },
  {
    question: "Do venture funds invest again in companies they already back?",
    answer:
      "Many do. An SEC staff resource says many venture funds invest again in companies they back.",
  },
  {
    question:
      "Does it mean my company is the problem if investors don't follow on?",
    answer:
      "Not by itself. We read it this way: that choice is about the investor. It is not a verdict on your company.",
  },
  {
    question:
      "What does the SEC data show about money for existing portfolio companies?",
    answer:
      "The SEC staff report covers the first quarter of 2025. More venture money went to companies that funds backed. New investments fell. That is the market.",
  },
  {
    question: "Who offers growth capital to venture backed software companies?",
    answer:
      "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
  },
];

export const WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "What If Your Existing Investors Don't Follow On?",
      description:
        "A follow on is when investors who already back you put in more money. See what does and does not change if your investors do not follow on.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-14",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: WHAT_IF_YOUR_EXISTING_INVESTORS_DONT_FOLLOW_ON_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_FAQ: FaqItem[] =
  [
    {
      question:
        "How do you fund growth without another venture round?",
      answer:
        "Growth money can come from profit you keep in the business. It can come from money customers pay you. It can come from outside capital that is not a venture round. Or it can come from a mix. None of these is ranked here.",
    },
    {
      question: "Can profit fund growth?",
      answer:
        "We read it this way: it can. That is if your company makes a profit and keeps some of it in the business.",
    },
    {
      question:
        "Is paying for growth the same as keeping the company running?",
      answer:
        "We read it this way: no. Keeping the company running pays for today's business. Paying for growth pays for the next step.",
    },
    {
      question: "Are companies staying private longer?",
      answer:
        "The SEC staff report says companies are remaining private longer. From 2014 to 2024, more companies stayed private for eight years or more after their first venture round. The number grew four times over.",
    },
    {
      question: "What should you work out first?",
      answer:
        "Write down the growth you want to fund. See how much profit you keep in the business. Then read your company papers with your lawyer and your board.",
    },
    {
      question:
        "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "How Do You Fund Growth Without Another Venture Round?",
      description:
        "Growth money can come from profit you keep, from customers, or from outside capital. See the places it can come from and what to work out first.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-13",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: HOW_DO_YOU_FUND_GROWTH_WITHOUT_ANOTHER_VENTURE_ROUND_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_FAQ: FaqItem[] = [
  {
    question: "Why is it taking longer to raise a venture round?",
    answer:
      "An SEC staff report shows more time between financing rounds, and more time for venture funds to raise their own money, through the first half of 2025. This is about the whole market (our reading).",
  },
  {
    question: "How much longer are venture rounds taking?",
    answer:
      "The report says the median time between financing rounds continued to increase. It gives no number for that line. It does say fund managers took 17.4 months on average to raise a new fund in the first half of 2025, up from 15.9 months in 2024.",
  },
  {
    question: "What is a limited partner?",
    answer:
      "An investor who puts money into a private fund (SEC staff glossary, paraphrased).",
  },
  {
    question: "What is liquidity?",
    answer:
      "How easily or quickly an investment can be turned into cash (SEC staff glossary, paraphrased).",
  },
  {
    question: "Does a slow venture market mean your company is the problem?",
    answer:
      "The data makes no such claim. It describes the whole venture market, not any one company.",
  },
  {
    question: "Who offers growth capital to venture backed software companies?",
    answer:
      "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
  },
];

export const WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Why Is It Taking Longer to Raise a Venture Round?",
      description:
        "SEC staff data shows more time between venture rounds and slower fund raising. See what the numbers say and what to work out first.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-12",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: WHY_IS_IT_TAKING_LONGER_TO_RAISE_A_VENTURE_ROUND_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_FAQ: FaqItem[] =
  [
    {
      question: "What happens to my company if an investor sells its shares?",
      answer:
        "The shares change owners. Your company gets no money and makes no new shares, and your cap table gets a new name. Your papers and the law may limit when a sale can happen.",
    },
    {
      question: "Does my company get money when an investor sells shares?",
      answer:
        "We read it this way: no. The sale is between two investors. The SEC staff glossary says a secondary market is where investors trade with each other. The company is not the seller.",
    },
    {
      question: "Do other owners' percentages change when an investor sells?",
      answer:
        "We read it this way: not from the sale itself. The total number of shares stays the same. A separate sale of new shares by the company can change percentages.",
    },
    {
      question: "Can an investor sell private company shares whenever it wants?",
      answer:
        "Not always. An SEC staff resource says shares of private companies may not be freely traded. Read your company papers with your lawyer and your board.",
    },
    {
      question: "What is a secondary market?",
      answer:
        "It is a place where investors sell shares they already own to other investors. This is the SEC staff glossary idea, in our plain words.",
    },
    {
      question: "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "What Happens to Your Company If an Investor Sells Its Shares?",
        description:
          "When an investor sells its shares, the shares change owners. See what that does, and does not, change for your company and your cap table.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-11",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          WHAT_HAPPENS_TO_YOUR_COMPANY_IF_AN_INVESTOR_SELLS_ITS_SHARES_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_FAQ: FaqItem[] =
  [
    {
      question: "Can a venture backed company get SBIR funding?",
      answer:
        "Maybe. It depends on who owns how much of the company, company size, and the agency. Read the rule and a current solicitation with your lawyer.",
    },
    {
      question: "What is SBIR?",
      answer:
        "SBIR is the Small Business Innovation Research program. In it, federal agencies fund research and development at small businesses (CRS Insight and SBIR.gov, in our plain words).",
    },
    {
      question:
        "Can venture funds own part of a company that gets SBIR funding?",
      answer:
        "SBIR.gov says venture capital operating companies, hedge funds, and private equity firms can hold minority shares so long as they do not control the company. Size limits also apply.",
    },
    {
      question: "Does SBIR funding take shares in your company?",
      answer:
        "SBIR.gov calls it equity free funding, which means it does not take shares in your company.",
    },
    {
      question: "Is SBIR still running?",
      answer:
        "Congress reauthorized it through September 30, 2031, after a six month lapse (CRS Insight). Each agency sets its own schedule. Read a current solicitation.",
    },
    {
      question:
        "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Can a Venture Backed Software Company Get SBIR Funding?",
      description:
        "Maybe. SBIR funds research at small businesses, and ownership, size, and agency all matter. See what the federal rules say, in plain words.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-10",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity:
        CAN_A_VENTURE_BACKED_SOFTWARE_COMPANY_GET_SBIR_FUNDING_FAQ.map(
          (item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          }),
        ),
    },
  ],
} as const;

export const WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_FAQ: FaqItem[] =
  [
    {
      question:
        "Who can invest in your company if venture funds won't?",
      answer:
        "Angel investors can invest in a private company. So can private equity funds and other outside capital. Some companies fund growth with their own cash. Each kind of investor is built for a different job (our reading).",
    },
    {
      question: "What is an angel investor?",
      answer:
        "A person who puts their own money into a young or small company (our plain words).",
    },
    {
      question: "What is a venture capital fund?",
      answer:
        "A fund run by a venture firm. It typically invests in businesses in exchange for equity (SEC staff glossary, paraphrased).",
    },
    {
      question: "What is a private equity fund?",
      answer:
        "A type of private fund managed by a private equity firm (SEC staff glossary, paraphrased).",
    },
    {
      question: "Can any investor buy shares in a private company?",
      answer:
        "Not always. There are generally two ways to sell shares. You register the sale with the SEC, or you use an exemption. Some exemptions are limited to accredited investors. Which one fits is a question for your lawyer.",
    },
    {
      question:
        "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Who Can Invest in Your Company If Venture Funds Won't?",
      description:
        "Venture funds are one kind of investor. Learn who angel investors and private equity funds are, what rules apply, and what to work out first.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-08",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity:
        WHO_CAN_INVEST_IN_YOUR_COMPANY_IF_VENTURE_FUNDS_WONT_FAQ.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
    },
  ],
} as const;

export const WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_FAQ: FaqItem[] =
  [
    {
      question: "Who owns the Abilene data center?",
      answer:
        "Funds managed by Blue Owl own most of each group of buildings. The filings we read do not show Oracle or OpenAI owning part of these ventures.",
    },
    {
      question: "How much is the Abilene joint venture worth?",
      answer:
        "The sponsors announced a $15 billion joint venture for eight buildings. The filings we read do not show how it splits between loan money and owner money.",
    },
    {
      question: "Who is the tenant at Abilene?",
      answer:
        "A Blue Owl trust's filing names Oracle America, Inc. as the tenant. The audited statements for buildings 1 and 2 call it a hyperscale tenant.",
    },
    {
      question: "What is a single project company?",
      answer:
        "It is a company set up to own one project and carry its own debts. The filing for buildings 1 and 2 reads that way. We do not apply it to every company in the deal.",
    },
    {
      question: "How were the first two buildings paid for?",
      answer:
        "With owner money and a construction loan, per the audited statements for buildings 1 and 2. The filings we read do not show the same for the other six.",
    },
    {
      question: "Is Abilene the Stargate data center?",
      answer:
        "OpenAI calls the Abilene campus the flagship Stargate campus. The sponsors' press release does not use that name.",
    },
    {
      question: "Does the post show how Oracle accounts for the lease?",
      answer:
        "No. The filings we read do not say how Oracle accounts for the leases.",
    },
  ];

export const WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "Who Owns the Abilene AI Data Center? The Joint Venture, Explained",
        description:
          "Crusoe, Blue Owl and Primary Digital announced a $15 billion joint venture for Abilene, with Oracle as tenant. See who owns what and how it was paid for.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-09",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity:
          WHO_OWNS_ABILENE_AI_DATA_CENTER_CRUSOE_BLUE_OWL_JOINT_VENTURE_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_FAQ: FaqItem[] =
  [
    {
      question: "Who is buying the Amazon data centers?",
      answer:
        "BXDC, short for Blackstone Digital Infrastructure Trust, through two subsidiaries. It agreed to buy 75.1 percent of two joint ventures that will own two Amazon data center campuses. It is the trust's first investment.",
    },
    {
      question: "How much is the Amazon and Blackstone deal worth?",
      answer:
        "The Form 8K gives the two campuses an aggregate gross value of $5.0 billion. They hold 13 newly built data centers with 647 megawatts of power capacity.",
    },
    {
      question: "What is a sale leaseback?",
      answer:
        "A firm sells a building it owns to an investor, then rents it back. The firm gets cash and keeps using the building.",
    },
    {
      question: "Does Amazon still use the data centers?",
      answer:
        "Under the deal, yes. Amazon will lease all of the campuses back. The weighted average first lease term will be 12 years, or 32 years if every extension is used. Amazon would also keep 24.9 percent.",
    },
    {
      question: "What is a powered shell?",
      answer:
        "It is the building and its power hookup, without the computers, racks, or cooling equipment inside.",
    },
    {
      question: "Has the deal closed?",
      answer:
        "As of the filings dated November 16, 2026, the deal had not closed. On December 7, 2026, we found no closing announcement. Check the later filings.",
    },
    {
      question: "Why is Amazon doing this deal?",
      answer:
        "The filings we read give no clear reason. We think recycling capital into new builds is the likelier reason. Cash is part of the picture, since Amazon's own free cash flow measure was an outflow of $42.4 billion over the 12 months ended September 30, 2026, but $5.0 billion is about 6.6 percent of its $75.9 billion of cash capital expenditures in the third quarter alone.",
    },
    {
      question: "Is the deal off Amazon's balance sheet?",
      answer:
        "The filings we read do not say how Amazon or the trust will account for the joint ventures or the loans, so we do not know. A balance sheet lists what a firm owns and owes.",
    },
  ];

export const AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Amazon's $5 Billion Data Center Sale Leaseback, Explained",
      description:
        "Amazon agreed to sell 75.1 percent of two data center campuses to Blackstone's trust and lease them back. Here is how the deal works, step by step.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-08",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity:
        AMAZON_BLACKSTONE_DATA_CENTER_SALE_LEASEBACK_JOINT_VENTURE_FAQ.map(
          (item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          }),
        ),
    },
  ],
} as const;

export const HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_FAQ: FaqItem[] =
  [
    {
      question: "What did CoreWeave pay on its first numbered GPU loan?",
      answer:
        "CoreWeave's December slide puts DDTL 1.0, signed in 2023, at SOFR + 962 bps. That is a credit spread over SOFR, not a full interest rate.",
    },
    {
      question: "Why do the rates differ across loans?",
      answer:
        "CoreWeave's filings do not say. Its slide labels some loans investment grade and says the DDTL 5.5 collateral pool includes customers below investment grade. Bloomberg reported that the May and July loans paid more because their customers were unrated or rated below Meta.",
    },
    {
      question: "Does CoreWeave guarantee these loans?",
      answer:
        "For most, yes. On DDTL 3.0 the guarantee covers one of its two borrowers, and on DDTL 4.0 and DDTL 4.5 it covers only specified bad acts.",
    },
    {
      question: "Who is the customer?",
      answer:
        "CoreWeave's filings do not say which customer stands behind these loans. Fitch says DDTL 4.0 is backed by cash flow payable by Meta, and Fitch and Bloomberg say Meta is also the customer behind DDTL 4.5.",
    },
    {
      question: "Has DDTL 4.5 reached closing?",
      answer:
        "Yes. A CoreWeave subsidiary entered into the DDTL 4.5 credit agreement on December 11, 2026, and CoreWeave reported it in a filing on December 14, 2026. The loan is priced at SOFR + 300 bps, draws are available until September 30, 2027, and it matures on December 11, 2032.",
    },
    {
      question: "What period does this post cover?",
      answer: "Filings, releases and reports through December 14, 2026.",
    },
  ];

export const HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_JSON_LD =
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Why CoreWeave's GPU Loan Rates Vary, Explained",
        description:
          "CoreWeave paid 962 basis points over SOFR in 2023 and 225 in 2026. See why we think the payer behind a loan sets its rate.",
        author: {
          "@type": "Person",
          name: "Domenic Giovanzana",
          jobTitle: "Founder and General Partner",
        },
        datePublished: "2026-12-16",
        publisher: {
          "@type": "Organization",
          name: "Lambda Capital",
          url: "https://www.lambdavp.com",
        },
      },
      {
        "@type": "FAQPage",
        datePublished: "2026-12-16",
        mainEntity:
          HOW_COREWEAVE_FINANCES_GPUS_ONE_CONTRACT_ONE_LOAN_COMPANY_FAQ.map(
            (item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
      },
    ],
  } as const;

export const COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_FAQ: FaqItem[] = [
  {
    question: "What is DDTL 4.5?",
    answer:
      "It is the name CoreWeave gives a loan that a CoreWeave subsidiary entered into on December 11, 2026. CoreWeave's December 14 filing puts the facility at $4.347 billion, and its December 14 release puts it at $4.3 billion.",
  },
  {
    question: "Who is the customer?",
    answer:
      "CoreWeave's filing does not name the customer. Fitch and Bloomberg say it is Meta.",
  },
  {
    question: "Has the loan reached closing?",
    answer:
      "Yes. A CoreWeave subsidiary entered into the DDTL 4.5 credit agreement on December 11, 2026, and CoreWeave reported it in a filing on December 14, 2026. The loan is priced at SOFR + 300 bps, draws are available until September 30, 2027, and it matures on December 11, 2032.",
  },
  {
    question: "What ratings did it get?",
    answer:
      "CoreWeave's December 14 release says the loan received ratings of A minus by Fitch and Baa1 by Moody's.",
  },
  {
    question: "Why is the rate lower than CoreWeave's bond yield?",
    answer:
      "CoreWeave's filing does not say why investors set that price. Fitch cites the customer contract, the fixed paydown, the escrow, and the separate SPV. Bloomberg reported, citing people familiar with the deal, a yield near 7.4 percent, and put the yield on CoreWeave's unsecured bonds near 15 percent.",
  },
  {
    question: "What period does this post cover?",
    answer: "Filings and reports through December 14, 2026.",
  },
];

export const COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "CoreWeave's New GPU Loan and Its Ratings, Explained",
      description:
        "CoreWeave's GPU loan of $4.347 billion has reached closing. Fitch rated it A minus, well above CoreWeave itself. Here is what backs it.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-08",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      datePublished: "2026-12-08",
      mainEntity: COREWEAVE_GPU_LOAN_SPV_LOWER_RATE_THAN_BONDS_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_FAQ: FaqItem[] = [
  {
    question: "What does a down round do to your ownership?",
    answer:
      "Every existing owner holds a smaller percentage, because the same money buys more new shares at a lower price per share. You usually keep the same number of shares.",
  },
  {
    question: "What is a down round?",
    answer:
      "A new funding round priced lower per share than the last one (our term).",
  },
  {
    question: "Do you lose shares in a down round?",
    answer:
      "Usually no (our reading). The number of shares you hold stays the same. The total number of shares grows, so your percentage is smaller.",
  },
  {
    question: "How do you work out dilution in a down round?",
    answer:
      "First divide the money raised by the price per share to get the new shares. Then divide your shares by (your old total plus the new shares). That is your new percentage.",
  },
  {
    question: "What is the difference between a down round and a flat round?",
    answer:
      "A down round is priced lower per share than the last round. A flat round is priced the same (our terms).",
  },
  {
    question: "Who offers growth capital to venture backed software companies?",
    answer:
      "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
  },
];

export const WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "What Does a Down Round Do to Your Ownership?",
      description:
        "A down round sells new shares at a lower price per share, so the same money buys more shares. See what that does to your ownership, with an example.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-07",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: WHAT_DOES_A_DOWN_ROUND_DO_TO_YOUR_OWNERSHIP_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_FAQ: FaqItem[] =
  [
    {
      question:
        "What happens to a SAFE if you never raise another round?",
      answer:
        "It depends on the SAFE's papers. If the event written there never happens, the SAFE may never turn into shares.",
    },
    {
      question: "What is a SAFE?",
      answer:
        "A promise to give an investor shares later, if certain events happen. It is not stock today.",
    },
    {
      question: "What is a convertible note?",
      answer:
        "A note from an investor that can turn into shares later. It is a current legal obligation.",
    },
    {
      question:
        "Is a convertible note still owed if there is no next round?",
      answer:
        "Yes, it is a current legal obligation (our reading). Read its papers with your lawyer and your board for the due date and what happens at it.",
    },
    {
      question: "Does raising money another way change a SAFE?",
      answer:
        "It can, depending on the papers. A SAFE waits for the events its papers name.",
    },
    {
      question:
        "Who offers growth capital to venture backed software companies?",
      answer:
        "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
    },
  ];

export const WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "What Happens to a SAFE If You Never Raise Another Round?",
      description:
        "A SAFE turns into shares only if an event in its papers happens. Learn how a SAFE and a convertible note work when no later round comes.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-06",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity:
        WHAT_HAPPENS_TO_A_SAFE_IF_YOU_NEVER_RAISE_ANOTHER_ROUND_FAQ.map(
          (item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          }),
        ),
    },
  ],
} as const;

export const WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_FAQ: FaqItem[] = [
  {
    question: "What happens to preferred stock if you stop raising?",
    answer:
      "Nothing changes on its own. The preferred stock is still there, and its rights stay as written in your company papers.",
  },
  {
    question: "What is preferred stock?",
    answer:
      "A kind of stock with extra rights over common stock, usually held by venture investors.",
  },
  {
    question: "What is a liquidation preference?",
    answer:
      "A right some investors have to be paid before others when the company is sold.",
  },
  {
    question: "Do your investors still own their shares if you stop raising?",
    answer:
      "Yes. Stopping raising does not remove anyone's shares (our reading). Read your papers with your lawyer and your board.",
  },
  {
    question: "What happens to common stock if you stop raising?",
    answer:
      "Nothing changes on its own. Common holders are usually paid after preferred holders when a company is sold.",
  },
  {
    question: "Who offers growth capital to venture backed software companies?",
    answer:
      "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
  },
];

export const WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "What Happens to Preferred Stock If You Stop Raising?",
      description:
        "Preferred stock keeps its rights when a company stops raising. Learn what preferred stock is, what your investors may think, and where common stock fits.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-05",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: WHAT_HAPPENS_TO_PREFERRED_STOCK_IF_YOU_STOP_RAISING_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_FAQ: FaqItem[] = [
  {
    question: "How do you get to profitability without a new round?",
    answer:
      "Work out your runway and your net burn. Then count the months it takes to close the gap between cash going out and cash coming in. That is your path to break even. Growth often slows, but it does not have to stop.",
  },
  {
    question: "What is the difference between profitable and cash flow positive?",
    answer:
      "Profitable means net income is above zero for a period. Cash flow positive means more cash comes in than goes out in a month. The two can differ.",
  },
  {
    question: "What is break even?",
    answer:
      "The point where cash coming in each month covers cash going out.",
  },
  {
    question:
      "Can a venture backed company become a profitable, cash flow style business?",
    answer:
      "Yes. A company can reach break even on the cash it has, then grow on its own cash or with growth capital instead of more venture rounds.",
  },
  {
    question: "Do you have to stop growing to reach break even?",
    answer:
      "Not always. Growth usually costs cash, so many companies grow more slowly while they close the gap.",
  },
  {
    question: "Who offers growth capital to venture backed software companies?",
    answer:
      "Growth capital is one way to fund growth after a venture round stalls. Lambda Capital offers this type of financing, helping companies go from a venture style business to a profitable, cash flow style business.",
  },
];

export const HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "How Do You Get to Profitability Without a New Round?",
      description:
        "Your next round is not coming. Learn what profitability means, how many months you have to reach break even, and what changes along the way.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-04",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: HOW_TO_GET_TO_PROFITABILITY_WITHOUT_A_NEW_ROUND_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_FAQ: FaqItem[] = [
  {
    question: "What are your options if you can't raise your next round?",
    answer:
      "Reach break even on the cash you have, raise a bridge from existing investors, take a down round, use venture debt or revenue based financing, or raise growth capital. Some companies sell or wind down.",
  },
  {
    question: "How do you work out your runway?",
    answer:
      "First work out net burn: cash going out each month minus cash coming in each month. Then divide your cash on hand by your net burn.",
  },
  {
    question: "What is a bridge round?",
    answer:
      "A smaller raise, often from existing investors, meant to carry the company to a later round or milestone. It often uses a convertible note or a SAFE.",
  },
  {
    question:
      "What happens to your convertible notes or SAFEs if there is no next round?",
    answer:
      "They were built to convert at a later round. What happens without one depends on your company papers, so read them with your lawyer and your board.",
  },
  {
    question: "What is a down round?",
    answer:
      "A new round priced lower per share than the last one. It usually means more dilution for existing owners.",
  },
  {
    question:
      "Can a venture backed company become a profitable, cash flow business?",
    answer:
      "Yes. Many reach break even and then grow on their own cash or with growth capital instead of more venture rounds.",
  },
];

export const OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "What Are Your Options If You Can't Raise Your Next Round?",
      description:
        "Your next round is not coming. Here is a plain map of your options: runway, break even, a bridge, a down round, debt, growth capital, and what to do first.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-03",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: OPTIONS_IF_YOU_CANT_RAISE_NEXT_ROUND_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const WHAT_IS_A_BALANCE_SHEET_FAQ: FaqItem[] = [
  {
    question: "What is a balance sheet?",
    answer:
      "A financial statement that shows what a company owns (assets), what it owes (liabilities), and what is left for the owners (equity), on one date.",
  },
  {
    question: "Why is it called a balance sheet?",
    answer:
      "Because total assets must equal total liabilities plus equity, so the two sides balance.",
  },
  {
    question: "What is the difference between current and long term?",
    answer:
      "Current items turn into cash, or come due, within about 12 months. Long term items take longer.",
  },
  {
    question: "Is stockholders' equity the same as what my company is worth?",
    answer:
      "No. It is sometimes called book value, and it is an accounting number. What someone would pay can be very different.",
  },
  {
    question: "What are retained earnings?",
    answer:
      "All the profit or loss the company has made since it began, added up. If the total is negative, it is called an accumulated loss.",
  },
  {
    question: "Is revenue on the balance sheet?",
    answer:
      "No. Revenue is on the income statement, which covers a period of time. The balance sheet is a picture on one date.",
  },
];

export const WHAT_IS_A_BALANCE_SHEET_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "What Is a Balance Sheet and How Does It Work?",
      description:
        "A balance sheet shows what a company owns, what it owes, and what is left for the owners on one date. Learn assets, liabilities, and equity in plain words.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-02",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: WHAT_IS_A_BALANCE_SHEET_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const WHAT_ARE_RESTRICTED_SECURITIES_FAQ: FaqItem[] = [
  {
    question: "What are restricted securities?",
    answer:
      "Shares acquired in an unregistered, private sale from the issuing company or from an affiliate of the issuer. The holder usually cannot resell them in the public marketplace unless the sale is exempt.",
  },
  {
    question: "What is a restrictive legend?",
    answer:
      "A notice on the certificate, or on another instrument that represents the shares, saying the shares may not be resold in the public marketplace unless the sale is exempt.",
  },
  {
    question: "What is Rule 144?",
    answer:
      "An SEC rule that can provide an exemption for a public resale of restricted securities if its conditions are met, including a holding period. It is one common rule, not the only exemption, and not a recommendation.",
  },
  {
    question: "How long is the holding period for a private company?",
    answer:
      "Official pages say at least a year if the company does not file periodic reports with the SEC, and six months if it does. Most private companies do not file those reports. A waiting time is not a promise that you can then sell.",
  },
  {
    question: "Are restricted securities the same as restricted stock?",
    answer:
      "No. Restricted securities is the resale law term. In official staff glossary language, restricted stock units and restricted stock awards are employee compensation. Do not mix the two phrases.",
  },
  {
    question: "Can a private company share still be hard to sell after you wait?",
    answer:
      "Yes. Official pages say a private placement is highly illiquid, information about a private company is not typically public, and any restricted status may also transfer to your buyer.",
  },
];

export const WHAT_ARE_RESTRICTED_SECURITIES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "What Are Restricted Securities? A Plain Guide for Founders",
      description:
        "Restricted securities usually come from a private sale. Learn what a restrictive legend is, what Rule 144 is, and why those shares can be hard to sell.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-01",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: WHAT_ARE_RESTRICTED_SECURITIES_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const WHAT_IS_AN_ACCREDITED_INVESTOR_FAQ: FaqItem[] = [
  {
    question: "What is an accredited investor?",
    answer:
      "A person or entity that meets one of the tests in Rule 501(a) of Regulation D, such as income, net worth, certain licenses, or being a director or executive officer of the company selling. The test applies at the time of the sale.",
  },
  {
    question: "Why do accredited investors matter to a company raising money?",
    answer:
      "Some common exemptions from SEC registration let a company sell to accredited investors, with limits on everyone else. The label can decide who is in your pool of potential investors.",
  },
  {
    question: "Does my home count toward net worth for this test?",
    answer:
      "No. The value of your primary residence is not included. There are special rules for a mortgage or other debt on the home, explained in the SEC's investor bulletin.",
  },
  {
    question: "Are a company's directors and officers accredited investors?",
    answer:
      "The rule lists directors, executive officers, and general partners of the company selling as accredited investors. Ask your counsel who counts as an executive officer.",
  },
  {
    question: "Does being accredited mean an investment is safe?",
    answer:
      "No. The SEC's investor bulletin says these offerings involve unique risks and an investor could lose the entire investment.",
  },
  {
    question: "Is a Form D public?",
    answer:
      "Yes. After it is filed, a company's Form D is publicly available on EDGAR, the SEC's electronic filing system.",
  },
];

export const WHAT_IS_AN_ACCREDITED_INVESTOR_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "What Is an Accredited Investor? A Plain Guide for Founders",
      description:
        "An accredited investor meets tests in an SEC rule. Learn who qualifies, why the label exists, and why it matters when your company raises private money.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-30",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: WHAT_IS_AN_ACCREDITED_INVESTOR_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const WHAT_IS_A_CAP_TABLE_FAQ: FaqItem[] = [
  {
    question: "What is a cap table?",
    answer:
      "It is the company's list of who owns its shares, what kind, and how many. It tends to show ownership on a set date.",
  },
  {
    question: "What is the difference between authorized and outstanding shares?",
    answer:
      "Authorized shares are the most the company may issue. Outstanding shares are the ones owners still hold. The official ownership formula uses the outstanding number.",
  },
  {
    question: "How do you read your share of the company?",
    answer:
      "Take the shares you own. Divide by the shares outstanding. A fully diluted view also counts rights to buy shares later (our reading). Ask your counsel which view you see.",
  },
  {
    question: "What is dilution?",
    answer:
      "Dilution happens when a company issues new shares. Each old owner then holds a smaller slice. The cap table changes when the new shares are issued.",
  },
  {
    question: "Is a cap table the same as market cap?",
    answer:
      "No. A cap table is the ownership list. Market cap is the value of a public company's shares. It is the share price times the shares outstanding.",
  },
  {
    question: "Are common stock and preferred stock the same?",
    answer:
      "No. They are the two main kinds of stock. In the general official picture, preferred stock usually gets dividends first. It also comes first if the company is wound up. The exact rights are in the company's papers.",
  },
];

export const WHAT_IS_A_CAP_TABLE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "What Is a Cap Table and How Does It Work?",
      description:
        "A cap table is the list of who owns a company's shares. Learn authorized shares, outstanding shares, dilution, and why a cap table is not market cap.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-29",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: WHAT_IS_A_CAP_TABLE_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const OPTIONS_VS_WARRANTS_FAQ: FaqItem[] = [
  {
    question: "What is the difference between an option and a warrant?",
    answer:
      "Both can be a right to buy shares later at a set price. Options usually go to employees as pay for work. Warrants usually go to investors when the company raises money (likely).",
  },
  {
    question: "Do options and warrants dilute founders?",
    answer:
      "They can, if they are exercised and the company issues new shares. That reduces an owner's share of the company. Fully diluted counts the shares as if those rights had already been used (our reading).",
  },
  {
    question: "What is warrant coverage?",
    answer:
      "It is a phrase some financings use to describe how large a warrant is, often as a share of the money in the deal, not as a share of the company.",
  },
  {
    question: "What is 409A, in one sentence?",
    answer:
      "For a compensatory stock option, it is a tax rule that, among other tests, looks at whether the strike is at least fair market value when the option is granted.",
  },
  {
    question: "Can a consultant receive an ISO?",
    answer:
      "Not under the statutory employment rule. Statutory options have to go to an employee (or an employee of a related company) for the required period. A consultant may receive an NSO (likely). Talk to a tax advisor.",
  },
  {
    question: "Is a government payment warrant the same as a stock warrant?",
    answer:
      "No. A payment warrant is a state's payment instrument. A stock warrant is a right to buy shares.",
  },
];

export const OPTIONS_VS_WARRANTS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Options vs Warrants: What's the Difference?",
      description:
        "Options and warrants both can let someone buy shares later. They usually go to different people and follow different rules. A plain guide for founders.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-28",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: OPTIONS_VS_WARRANTS_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_FAQ: FaqItem[] = [
  {
    question: "How fast can a profitable GovTech company grow on its own cash?",
    answer:
      "Roughly the cash profit it keeps each year divided by the cash tied up in unpaid work. That is our rule of thumb, not a formula from a source. In our example, that is about 15 percent.",
  },
  {
    question: "Why are we short of cash if we are profitable?",
    answer:
      "New revenue ties up cash before customers pay. When customers take months to pay, growth uses cash faster than profit replaces it.",
  },
  {
    question: "Will the government pay early if we ask?",
    answer:
      "As a rule, no. Federal payments are not made more than 7 days before the due date unless an agency head decides otherwise, and Texas state agencies do not pay before the due date unless law, contract, or another obligation requires it.",
  },
  {
    question: "Which days can we cut?",
    answer:
      "The days before the payment clock starts and the days lost to errors: send proper invoices on day one, get acceptance on smaller pieces of work, and bill subscriptions upfront where the rules allow.",
  },
  {
    question: "Do distributions slow our growth?",
    answer:
      "They draw on the same cash. In our example, keeping all of the profit doubles the self funded rate from about 15 to about 30 percent.",
  },
  {
    question: "How much outside capital do we need to grow faster?",
    answer:
      "About the difference between your target and your self funded rate, times the cash tied up, each year, plus room for peaks. In our example, about $83,000 this year to grow 20 percent.",
  },
];

export const SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "How Fast Can a GovTech Company Grow on Its Own Cash?",
      description:
        "Slow government pay caps how fast a profitable GovTech company can grow on its own cash. Find your self funded growth rate and fund the difference.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-27",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: SELF_FUNDED_GROWTH_GOVERNMENT_CONTRACTORS_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const GOVERNMENT_CONTRACT_TYPE_CASH_GAP_FAQ: FaqItem[] = [
  {
    question: "Which government contract type pays fastest?",
    answer:
      "On paper, cost reimbursement, then time and materials, then fixed price. For commercial software, the contract is usually firm fixed price, not always, so the billing pattern inside it matters most. Cost reimbursement is prohibited for commercial products and services.",
  },
  {
    question: "Can we choose time and materials to get paid faster?",
    answer:
      "No. The agency picks the type. Time and materials may be used only when it is not possible to estimate the work or its costs with reasonable confidence. Commercial buys also need extra conditions. One of those is a ceiling price that the contractor exceeds at its own risk.",
  },
  {
    question: "How often can we invoice on a commercial time and materials contract?",
    answer:
      "Once a month, or more often if the contracting officer approves. That clause has no percentage withhold.",
  },
  {
    question: "Can the government hold back part of a time and materials payment?",
    answer:
      "On noncommercial contracts, the contracting officer may require a 5 percent withhold, capped at $50,000, held until the contractor signs and delivers the release, per FAR 52.232-7. The commercial time and materials clause has no percentage withhold.",
  },
  {
    question: "Is cost reimbursement a faster way to get paid?",
    answer:
      "It bills as work progresses. It is prohibited for commercial products and services. It needs an adequate accounting system. Interim payments are contract financing payments and earn no prompt payment interest. A reserve may be held, not to exceed 15 percent of the total fixed fee or $100,000, whichever is less. Most of that reserve is released only after a final indirect cost rate proposal.",
  },
  {
    question: "How should we fund the gap on a fixed price implementation?",
    answer:
      "Shrink it first with smaller accepted pieces. Use a timing tool for lumps on signed work, longer dated capital for the base that grows with revenue, and growth capital for real growth.",
  },
];

export const GOVERNMENT_CONTRACT_TYPE_CASH_GAP_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Which Government Contract Type Pays Fastest?",
      description:
        "Fixed price, time and materials, or cost reimbursement: how each pays on a signed government contract, how much cash it ties up, and how to fund it.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-26",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: GOVERNMENT_CONTRACT_TYPE_CASH_GAP_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_FAQ: FaqItem[] = [
  {
    question: "Can we add interest to a government invoice?",
    answer:
      "Not under the federal cost principles. Interest on borrowings and the costs of financing capital are unallowable, so keep them off invoices and cost proposals. Those principles apply when cost analysis is performed or a contract clause requires them, including reimbursable costs on cost reimbursement contracts and the cost portion of time and materials contracts.",
  },
  {
    question: "Is cost of money the same as interest?",
    answer:
      "No. It is an imputed charge for capital tied up in facilities, set by accounting standards. Our reading: it does not cover cash tied up in unpaid invoices.",
  },
  {
    question: "Does a fixed price contract cover our financing costs?",
    answer:
      "Only if your price does. A firm fixed price does not change with your costs, so the cost of waiting sits inside the price you bid.",
  },
  {
    question:
      'Will an agency pay early if our invoice says "immediately upon receipt"?',
    answer:
      "Generally no. Texas agencies are told not to pay before the due date unless law, contract, or another obligation requires it, and a note on an invoice does not. Other governments likely have similar rules. Read your contract.",
  },
  {
    question: "Does prompt payment interest cover the wait?",
    answer:
      "Only the late part. Federal interest starts only after the due date and when the clause's conditions are met, so the normal days before the due date are unpaid.",
  },
  {
    question: "How should we fund the cost of slow government payment?",
    answer:
      "Shrink the gap first. Use a timing tool for swings on signed work, longer dated capital for the base that grows with revenue, and growth capital for real growth.",
  },
];

export const GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Can You Bill the Government for Financing Costs?",
      description:
        "Interest is unallowable and fixed prices do not move, so the cost of a slow government receivable is yours. Here is how to plan and fund it.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-25",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: GOVERNMENT_CONTRACT_INTEREST_FINANCING_COSTS_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_FAQ: FaqItem[] = [
  {
    question: "Are different federal agencies separate customers?",
    answer:
      "Not under the accounting standard. The federal government counts as a single customer, and so does each state government and each local government (a county or municipality). Count them as one.",
  },
  {
    question: "What counts as a major customer?",
    answer:
      "For public company disclosure, any customer that brings in 10 percent or more of revenue. It is a disclosure line, not a safety limit.",
  },
  {
    question: "Why does concentration make the cash gap bigger?",
    answer:
      "Every contract with one government shares one budget process. When it slows, all of those payments slow together, so the gap is set by your biggest customer. The average payer is the wrong base.",
  },
  {
    question: "Can a state contract end because the legislature does not fund it?",
    answer:
      "In Texas, a funding out clause must be included in a state agency contract if the contract term will cross a fiscal year. Texas agencies may not incur obligations in excess of amounts lawfully appropriated over the course of a biennium. They cannot promise more than the funds they have for that span. Other states and local governments likely have similar terms. Read your contract.",
  },
  {
    question: "How much cash should you plan for a slowdown?",
    answer:
      "Take your biggest customer's monthly billing and multiply by the months its payments could slip. Arrange a timing tool for that amount before you need it. Plan that cash now.",
  },
  {
    question: "Is customer concentration a timing problem or a growth problem?",
    answer:
      "Both. The cash tied up in a slowdown is timing. The concentration is growth, fixed by winning customers on other budget calendars with growth capital. Use different money for each.",
  },
];

export const GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "One Government Customer, Most of Revenue? Fund the Gap",
      description:
        "Ten federal agencies count as one customer. Here is how concentration enlarges the cash gap on signed contracts and how to fund each part.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-24",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: GOVERNMENT_CUSTOMER_CONCENTRATION_CASH_GAP_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_FAQ: FaqItem[] = [
  {
    question: "Can a bid protest stop work on a federal contract?",
    answer:
      "Yes, if GAO gets it to the agency within 10 days after award or 5 days after a required debriefing, whichever is later. The contracting officer must then suspend performance or terminate the award unless the agency overrides in writing.",
  },
  {
    question: "How long does a GAO bid protest take?",
    answer:
      "GAO must decide within 100 days of filing, or 65 days under the express option. Many end sooner. 100 days is the limit, not the norm.",
  },
  {
    question: "Can you keep working while a protest is pending?",
    answer:
      "Only if the agency overrides in writing on a best interests or urgent and compelling finding, or the protest came too late to require a pause.",
  },
  {
    question: "Do state contracts pause for protests?",
    answer:
      "Often. California holds state IT awards while a timely protest is pending. Texas agencies follow their own protest rules. Local governments vary. Read the solicitation.",
  },
  {
    question: "Can you recover costs from the pause?",
    answer:
      "Possibly, in part. If the contract has the Protest after Award clause and a stop work order issues under it, you can seek an equitable adjustment for properly allocable costs, asserted within 30 days after the stoppage ends.",
  },
  {
    question: "How should you fund the gap?",
    answer:
      "Fund the ramp after the pause as a timing problem. Treat pause payroll as a bet you choose. Use growth capital for the capacity to win more awards.",
  },
];

export const GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Contract Award Protested? When Your Cash Really Starts",
      description:
        "A timely bid protest can pause a federal award for up to 100 days. Here is how the pause works and how to fund the gap to your first payment.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-23",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: GOVERNMENT_CONTRACT_BID_PROTEST_CASH_GAP_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_FAQ: FaqItem[] = [
  {
    question: "Does an IDIQ contract guarantee revenue?",
    answer:
      "Only the minimum. The FAR requires the contract to bind the government to order at least a stated minimum that is more than a nominal quantity. Schedule quantities above it are estimates only.",
  },
  {
    question: "Is the ceiling the contract's value?",
    answer:
      "No. The ceiling is the most the government may order. Revenue comes from task orders actually issued and paid.",
  },
  {
    question: "When do you get paid on an IDIQ contract?",
    answer:
      "After a task order is issued, the work is performed and accepted, and the invoice is paid. Nothing is performed without an order.",
  },
  {
    question: "Do you compete again after winning a multiple award IDIQ?",
    answer:
      "Usually. Contracting officers generally must give each awardee a fair opportunity to be considered for each order above a small threshold, with some exceptions.",
  },
  {
    question: "Do state contracts guarantee a minimum?",
    answer:
      "Often not. Texas guidance recommends a clause stating the agency guarantees no minimum compensation or quantity. Other states and local governments vary. Read the contract.",
  },
  {
    question: "How should you fund the gap?",
    answer:
      "Fund the gap between a signed order and its first payment as a timing problem. Use growth capital for the team and capacity to compete for orders.",
  },
];

export const IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Won an IDIQ Contract? When the Money Actually Starts",
      description:
        "An IDIQ award only guarantees the minimum. Cash starts with signed task orders. Here is how to plan and fund the gap from award to first payment.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-22",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: IDIQ_CONTRACT_TASK_ORDER_CASH_GAP_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_FAQ: FaqItem[] = [
  {
    question:
      "Does the government check a contractor's finances before a federal award?",
    answer:
      "Yes. The contracting officer must make an affirmative determination of responsibility before award. The first standard is adequate financial resources to perform, or the ability to obtain them.",
  },
  {
    question: "Do you need all the cash in the bank before you win?",
    answer:
      "No. FAR accepts the ability to obtain resources. When you do not already have them, acceptable proof is normally a commitment or an explicit arrangement that exists at the time of award.",
  },
  {
    question: "Will every federal software award get a preaward survey?",
    answer:
      "No. A preaward survey is normally required only when the information on hand is not enough. For commercial services, it should not be requested unless circumstances justify its cost.",
  },
  {
    question:
      "What if a contracting officer finds your small business nonresponsible?",
    answer:
      "The officer must refer the matter to the SBA for a possible certificate. Award is withheld for 15 business days, or longer if agreed, after a complete referral is received.",
  },
  {
    question: "Do state agencies ask for financial statements?",
    answer:
      "Many do on large projects. Texas guidance describes requesting audited statements, or CPA attested statements when audited ones are unavailable, on high risk or high dollar buys. Read each bid request.",
  },
  {
    question: "How should you fund the gap before the first payment?",
    answer:
      "As a timing problem, sized to the months before the first payment and arranged before award. Use growth capital when the real need is building capacity for more and larger contracts.",
  },
];

export const GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Government Contract Financial Capability, Explained",
      description:
        "Before award, federal contracting officers must find you have the money to perform, or the ability to get it. Here is what they check and how to fund the gap.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-21",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: GOVERNMENT_CONTRACT_FINANCIAL_CAPABILITY_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_FAQ: FaqItem[] =
  [
    {
      question: "Do federal software contracts require a performance bond?",
      answer:
        "Generally not. Federal agencies generally do not require performance bonds on non construction contracts. One may still be required above the simplified acquisition threshold when needed to protect the government's interest.",
    },
    {
      question:
        "Can you post a letter of credit or a cashier's check instead of a surety bond?",
      answer:
        "On a federal contract, yes. You may post a certified or cashier's check, money order, or currency equal to the penal sum, or a bond secured by an irrevocable letter of credit. State solicitations list the forms they accept.",
    },
    {
      question: "When do you get the security back?",
      answer:
        "When the bond obligation has ceased. For a federal letter of credit on a non construction contract, coverage runs to the later of 90 days after final payment or the end of any warranty period.",
    },
    {
      question: "Does California require a bond on every IT contract?",
      answer:
        "No. California's IT risk analysis determines the need for financial protection. The menu includes a performance bond, a surety, a letter of credit, contract terms, or other security.",
    },
    {
      question: "Does Texas require performance bonds?",
      answer:
        "Texas guidance says the solicitation must give notice if a bond is required. The Statewide Procurement Division discourages performance bonds unless there is a compelling need or statutory requirement.",
    },
    {
      question: "Should you raise growth capital to post a performance bond?",
      answer:
        "Usually not on its own. The security comes back when the bond ends. Size it with the payment lag and fund it as a timing problem. Use growth capital when the real need is building or selling more.",
    },
  ];

export const GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Performance Bonds on Government Software Contracts",
      description:
        "A bond or letter of credit on a signed government contract can tie up cash before your first invoice. Size it with the payment lag and fund it as timing.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-20",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity:
        GOVERNMENT_CONTRACT_PERFORMANCE_BOND_LETTER_OF_CREDIT_FAQ.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
    },
  ],
} as const;

export const GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_FAQ: FaqItem[] = [
  {
    question: "Do you have to stop work after a termination for convenience?",
    answer:
      "Yes, if the clause is in your contract and the written notice covers that work. You must stop at once and cause suppliers and subcontractors to cease the covered work.",
  },
  {
    question: "When do you get paid after a termination for convenience?",
    answer:
      "On a federal commercial contract, you are to be paid a share of the contract price for work done before the notice, plus reasonable charges you can show, and not for costs you could have avoided. That is not the same thing as a scheduled invoice date.",
  },
  {
    question: "Is a termination for convenience the same as a default?",
    answer:
      "No. It is the government's choice to end the work, not a finding that you failed to perform. A non appropriation exit, a funded limit, and ordinary closeout after completed work are also different paths. So is a contract that lapsed before renewal.",
  },
  {
    question: "Do federal and state rules use the same clocks?",
    answer:
      "No. The federal commercial rule does not set a single proposal deadline. Part 49 does not apply to those commercial endings. California's standard information technology cloud terms, where they apply, use a notice of at least 15 days. They also use a proposal due no later than 30 days after the ending date unless the notice says otherwise. Texas settlement follows the contract. Read the clause.",
  },
  {
    question: "Are invoices for work already performed automatically canceled?",
    answer:
      "No. They are not, by themselves, canceled. They are also not, by themselves, guaranteed on the old date. Ask the payment office, and size cash to amounts that are still collectible.",
  },
  {
    question: "Should you finance invoices after a termination for convenience?",
    answer:
      "If amounts for work already done, plus allowable charges you can show, are still collectible, size a timing tool to those amounts and the lag. Do not raise growth capital against leftover work that will not be performed.",
  },
];

export const GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Size Cash After a Termination for Convenience",
      description:
        "A termination for convenience ends remaining work. You may still be paid for work performed, plus demonstrated charges. Size cash to collectible amounts.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-19",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: GOVERNMENT_TERMINATION_FOR_CONVENIENCE_PAYMENT_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const GOVERNMENT_STOP_WORK_ORDER_PAYMENT_FAQ: FaqItem[] = [
  {
    question: "Do you have to comply with a government stop work order?",
    answer:
      "Yes, if your contract includes the clause and the written order is issued under it. You must comply at once and take reasonable steps to minimize costs allocable to the covered work. Read the order to see what work is covered.",
  },
  {
    question: "Can you still get paid after a stop work order?",
    answer:
      "You may still be paid for work already accepted, under the payment terms in the contract. The order does not, by itself, cancel those invoices. It also does not, by itself, set a new payment date. Ask the payment office.",
  },
  {
    question: "Is a stop work order the same as a termination?",
    answer:
      "No. It shall not be used in place of a termination notice after a decision to terminate has been made. If the order is canceled or expires, you resume work. If the covered work is later terminated, settlement is a different path.",
  },
  {
    question: "Do federal and California rules use the same day counts?",
    answer:
      "No. The federal clause uses a 90 day stop period, which may be shorter. It also uses a 30 day window after the stoppage ends to assert an adjustment. California's standard information technology cloud terms, where they apply, use a period up to 60 days. They also use a 45 day window to cancel or terminate, and a 60 day assertion window. Read the contract.",
  },
  {
    question:
      "Is this the same as pausing work because the agency has not paid you?",
    answer:
      "No. Some prompt payment laws give a vendor a right to suspend work for nonpayment after notice. That is the opposite direction from a government issued stop work order.",
  },
  {
    question: "Should you finance invoices during a stop work order?",
    answer:
      "If amounts for work already accepted are still collectible, size a timing tool to those invoices and the lag. Do not raise growth capital against remaining work that is stopped.",
  },
];

export const GOVERNMENT_STOP_WORK_ORDER_PAYMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Size Cash When a Stop Work Order Pauses a Contract",
      description:
        "A stop work order can pause remaining work. It does not, by itself, cancel invoices already accepted. Size cash to amounts still collectible.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-18",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-stop-work-order-payment",
    },
    {
      "@type": "FAQPage",
      mainEntity: GOVERNMENT_STOP_WORK_ORDER_PAYMENT_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_FAQ: FaqItem[] = [
  {
    question: "Do you have to keep SAM active after award?",
    answer:
      "Yes, on a federal contract that includes the maintenance clause. You must maintain registration during performance and through final payment. You must also renew it every 365 days to keep it active.",
  },
  {
    question: "Can a lapsed SAM registration hold a federal payment?",
    answer:
      "It can delay or hold payment. The government pays using EFT information in SAM. If that information is incorrect, the government need not pay until it is corrected. Ask the payment office. Do not treat an expired record as automatically the same thing as incorrect EFT information.",
  },
  {
    question: "Is the invoice forfeited if SAM expires?",
    answer:
      "No. A lapse can delay or hold payment. It does not, by itself, cancel accepted work. Size cash to amounts that will still be paid once the record is Active.",
  },
  {
    question: "Is this the same as state vendor registration?",
    answer:
      "No. State payee setup is a different system. Federal SAM maintenance mid contract is the issue in this post.",
  },
  {
    question: "Does a purchase card use the same SAM rule?",
    answer:
      "Not always. Certain purchase card micro purchases are excepted from the SAM registration policy. A card can also be blocked by a SAM debt flag, which is a different issue.",
  },
  {
    question: "Should you finance invoices held by a SAM lapse?",
    answer:
      "If the amounts are still due, size a timing tool to those invoices and the lag. Do not raise growth capital against a registration hold.",
  },
];

export const SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Size Cash When a SAM Registration Lapse Holds Payment",
      description:
        "A lapsed SAM registration can hold a federal payment. Keep the record Active through final payment, then size cash to the invoices that will still be paid.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-17",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/sam-registration-expired-government-payment",
    },
    {
      "@type": "FAQPage",
      mainEntity: SAM_REGISTRATION_EXPIRED_GOVERNMENT_PAYMENT_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_FAQ: FaqItem[] =
  [
    {
      question: "Is contract closeout the same as getting paid?",
      answer:
        "No. Closeout is the agency's work to close the contract file after the work is physically complete. Your final invoice is one item on that list. A should timeline for closing the file is not your payment due date.",
    },
    {
      question: "When is a federal contract physically complete?",
      answer:
        "For services, when you have performed the required work and the government has accepted it. Any option provisions must also have expired, unless the government gave notice of complete contract termination. If the work has not been accepted, the delay is an acceptance issue.",
    },
    {
      question:
        "Do the 6, 20, or 36 month closeout standards mean you will be paid by then?",
      answer:
        "No. Those are agency file closing standards written as should, not vendor payment due dates. Prompt payment rules, where they apply to a proper invoice, are a different clock.",
    },
    {
      question: "What should you ask the agency if the final invoice is unpaid?",
      answer:
        "Confirm that the work was accepted and that the final invoice was received. Ask whether closeout, unused funds, a closing statement, or unsettled subcontracts are holding payment.",
    },
    {
      question: "Is grant closeout the same as contract closeout?",
      answer:
        "No. Grant closeout windows are a different clock, on the customer's grant, not a vendor payment right under FAR 4.804-1.",
    },
    {
      question: "Should you finance a final invoice stuck in closeout?",
      answer:
        "If the amount is still due, size a timing tool to the invoice and a longer lag. Do not raise growth capital against a closeout delay.",
    },
  ];

export const GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Size Cash Around a Final Government Invoice in Closeout",
      description:
        "A final invoice can wait while the agency closes the contract file. Those file timelines are not payment due dates. Size cash to a longer last invoice lag.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-16",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-contract-closeout-final-invoice-payment",
    },
    {
      "@type": "FAQPage",
      mainEntity:
        GOVERNMENT_CONTRACT_CLOSEOUT_FINAL_INVOICE_PAYMENT_FAQ.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
    },
  ],
} as const;

export const GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_FAQ: FaqItem[] = [
  {
    question: "Was a short government payment an offset?",
    answer:
      "Maybe, but not always. It may be an offset or a hold against a debt, a dispute, a purchase order shortfall, or a process error. Read the notice before you treat the missing amount as a late receivable.",
  },
  {
    question: "What is the Treasury Offset Program?",
    answer:
      "It is the federal program that can reduce an eligible payment when the payee's name and tax identification number match a debt in its database, and the payment is a type that can be offset. Any amount that remains goes to the payee, and Treasury sends a letter.",
  },
  {
    question: "If a federal payment is offset, is the invoice still unpaid?",
    answer:
      "Not in the same way as a late invoice. In the federal contractor example, once the offset is credited to a delinquent debt owed to another federal agency, the contractor has been paid in full for those services. Talk to counsel about the underlying debt.",
  },
  {
    question: "Is a Texas warrant hold the same as a federal offset?",
    answer:
      "No. Texas may retain a held warrant until the debt is paid or the reporting agency authorizes release, and in certain circumstances later apply the payment to the debt. That is not a copy of the Treasury Offset Program.",
  },
  {
    question: "Should you raise growth capital against the missing amount?",
    answer:
      "Usually no, if that amount has already been applied to a debt. Size a timing tool to amounts that will still be paid and their payment lag. Keep growth capital for growth.",
  },
  {
    question: "Do California and Texas use the same federal offset rule?",
    answer:
      "No. California's Controller may offset amounts a person or entity owes a state agency against amounts a state agency owes them, and the amount due is the net after the offset. Texas uses a warrant hold and, in certain cases, an offset under state law. Local rules differ.",
  },
];

export const GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Size Cash After a Government Payment Offset",
      description:
        "A government payment may be offset or held against a debt. That is not a late invoice. Size cash to what will still be paid, not dollars already applied.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-15",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/government-payment-offset-warrant-hold",
    },
    {
      "@type": "FAQPage",
      mainEntity: GOVERNMENT_PAYMENT_OFFSET_WARRANT_HOLD_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_FAQ: FaqItem[] = [
  {
    question:
      "Can you invoice extra work before the government signs a modification?",
    answer:
      "Usually no. On many federal commercial software contracts, changes may be made only by written agreement of the parties. Only a contracting officer can sign a federal written change. State rules often require a formal amendment before extra work is payable. Read your contract and ask your agency.",
  },
  {
    question: "Does a program manager email count as a contract modification?",
    answer:
      "Usually no. Federal policy says only contracting officers acting within their role may sign those changes. Other government staff shall not direct or encourage work that should be the subject of a modification.",
  },
  {
    question: "What if the agency issued a change order without a price?",
    answer:
      "That is not a finished amount you can collect. Federal contract rules say an unpriced change order still needs a later priced agreement. That officer must secure any added funds before adjusting the contract.",
  },
  {
    question: "Is this the same as a purchase order that ran out of money?",
    answer:
      "No. A PO balance hold is about reserved funds on work already in the contract. Extra work is about scope that is not yet in a signed, priced modification. Different fix.",
  },
  {
    question: "Should you raise growth capital against unsigned extra work?",
    answer:
      "Usually no. Size a timing tool to signed, priced work and its payment lag. Keep growth capital for growth.",
  },
  {
    question:
      "Do California and Texas use the same federal contracting officer rule?",
    answer:
      "No. California's purchasing manual says verbal notices cannot modify a contract and that an amendment must be issued before performance. Texas limits added payments on a modified state contract to cases with an added benefit. Local rules differ.",
  },
];

export const EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Size Cash to Signed Government Contract Changes",
      description:
        "A program manager email is not a payable contract change. Invoice extra government work after a written, priced modification, and size cash to signed work.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-14",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/extra-work-government-contract-modification-payment",
    },
    {
      "@type": "FAQPage",
      mainEntity: EXTRA_WORK_GOVERNMENT_CONTRACT_MODIFICATION_FAQ.map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        }),
      ),
    },
  ],
} as const;

export const INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_FAQ: FaqItem[] = [
  {
    question:
      "Can you invoice the full value of a partly funded government contract?",
    answer:
      "Usually no. On this kind of federal contract, only the allotted amount is committed until more is allotted in writing. State contracts often limit payment to funds already set aside. Read your contract. Ask your agency.",
  },
  {
    question: "What is incremental funding?",
    answer:
      "The agency commits funds in parts, rather than funding the full ceiling at award. FAR 32.703-1 says that if the contract is incrementally funded, funds cover the amount allotted.",
  },
  {
    question:
      "Does the Limitation of Funds clause apply to every software contract?",
    answer:
      "No. It is prescribed for incrementally funded federal cost reimbursement contracts. Many firm fixed price software contracts use different funding terms. Read the clause in your contract.",
  },
  {
    question: "Is this the same as a purchase order that ran out of money?",
    answer:
      "No. A PO balance hold is about reserved funds on an invoice already in process. A partly funded contract is about how much the agency has funded at all. Different fix.",
  },
  {
    question: "Should you raise growth capital against the unfunded ceiling?",
    answer:
      "Usually no. Size a timing tool to the funded increment and its payment lag. Keep growth capital for growth.",
  },
  {
    question: "Do California and Texas use the same federal allotment rule?",
    answer:
      "No. California's manual gives sample budget language for missing or reduced funds. Texas requires multi year contracts to limit what the agency owes to funds already set aside. Local rules differ.",
  },
];

export const INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Size Cash to the Funded Part of a Government Contract",
      description:
        "If only part of your government contract is funded, you can generally collect only the allotted or appropriated amount. Size cash to that, not the ceiling.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-13",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/incrementally-funded-government-contract-payment",
    },
    {
      "@type": "FAQPage",
      mainEntity: INCREMENTALLY_FUNDED_GOVERNMENT_CONTRACT_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const UNDISPUTED_INVOICE_PORTION_FAQ: FaqItem[] = [
  {
    question:
      "Can the government hold your whole invoice over a small dispute?",
    answer:
      "In Texas, generally no beyond 110 percent of the disputed amount. Other states use undisputed invoice rules or limit interest exceptions to the disputed portion. Ask your agency.",
  },
  {
    question: "How soon must the agency say what is disputed?",
    answer:
      "In Texas, by the 21st day after it receives the invoice, with a detailed statement of the disputed dollars. California uses 15 working days for a dispute notice. Virginia state agencies have fifteen days for a defect notice.",
  },
  {
    question: "What is an undisputed invoice?",
    answer:
      "An invoice the agency has not challenged for a listed cause. California's Act requires payment of properly submitted undisputed invoices within 45 days.",
  },
  {
    question: "Is this the same as a purchase order that ran out of money?",
    answer:
      "No. A PO balance hold is about reserved funds. A dispute hold is about whether the agency agrees with the invoice. Different fix.",
  },
  {
    question: "Should you raise growth capital when an invoice is disputed?",
    answer:
      "Usually no. Size a timing tool to the disputed slice. Keep growth capital for growth.",
  },
  {
    question: "Do these rules apply to every city and county?",
    answer:
      "No. Texas covers state and local bodies covered by the chapter including political units. California's Act is written for state agencies. Local rules differ. Read your contract and ask the pay office.",
  },
];

export const UNDISPUTED_INVOICE_PORTION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "When a Government Invoice Dispute Freezes the Wrong Dollars",
      description:
        "When an agency disputes part of your invoice, some states limit how much it can withhold. Ask for the undisputed portion and fund only the disputed slice.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-12",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/undisputed-invoice-portion-government-payment",
    },
    {
      "@type": "FAQPage",
      mainEntity: UNDISPUTED_INVOICE_PORTION_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const DATA_CENTER_LEASE_FAQ: FaqItem[] = [
  {
    question: "What does a lease not yet commenced mean?",
    answer:
      "It is a signed lease that has not started. The filings distinguish those future commitments from lease liabilities already recorded on the balance sheet.",
  },
  {
    question: "Is about $774 billion a disclosed data center total?",
    answer:
      "No. It is our math: $130.5 billion for Alphabet, $355.73 billion for Meta and $288 billion for Oracle. The dates and asset scopes differ, and the scopes include more than data centers alone.",
  },
  {
    question: "Is this hidden debt?",
    answer:
      "No. These amounts are disclosed in filing notes. A lease that has not started is distinct from a lease liability on the books.",
  },
  {
    question: "Are Meta's maximum guarantees expected losses?",
    answer:
      "No. Maximum exposure is not an expected loss forecast or automatic debt. The guarantee amount is already included in Meta's venture exposure total.",
  },
  {
    question: "Does Oracle's RPO prove its leases are fully covered?",
    answer:
      "No. Contracted revenue still to be earned is not cash in hand. Its scope and timing differ from those of the lease commitments.",
  },
  {
    question: "What should a software founder take from this?",
    answer:
      "Match costs to expected cash dates. Use timing tools for dated waits and growth capital for a growth need, rather than assuming every signed commitment creates the same cash problem.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const DATA_CENTER_LEASE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Big Tech's Unbooked Data Center Leases, Explained",
      description:
        "Our math totals about $774B of uncommenced leases across Alphabet, Meta and Oracle. Dates and scopes differ. Learn what the disclosures do and do not mean.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-11",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/data-center-lease-commitments-off-balance-sheet",
    },
    {
      "@type": "FAQPage",
      mainEntity: DATA_CENTER_LEASE_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const BIG_TECH_EQUITY_FAQ: FaqItem[] = [
  {
    question: "Did Alphabet sell common stock for AI investment?",
    answer:
      "Yes. Its June 2026 public offering raised $20.5 billion net and its private placement raised $10.0 billion net. Stated uses include AI infrastructure capex among general corporate purposes.",
  },
  {
    question: "Is Alphabet's preferred issue common equity?",
    answer:
      "Not when first sold. The $19.0 billion net mandatory convertible preferred issue is a separate security that must later turn into common stock under its terms.",
  },
  {
    question: "Do Alphabet's ATM sales fund AI capex?",
    answer:
      "The filing says their main intended use is employee equity tax obligations. Do not count them as cash earmarked for AI capex.",
  },
  {
    question: "Did Meta sell stock in the same period?",
    answer:
      "Its filing for the first nine months of 2026 shows no common stock offering. That does not mean Meta has never raised equity.",
  },
  {
    question: "Did Oracle complete its whole announced funding plan?",
    answer:
      "The cited releases and filing report specific completed raises. Its $45 billion to $50 billion gross calendar year plan should not itself be treated as a completed raise.",
  },
  {
    question: "What is the founder takeaway?",
    answer:
      "Match the tool to the cash need. Use timing tools for dated waits. Use growth capital for a growth need. Do not just copy the size or label of a public deal.",
  },
];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const BIG_TECH_EQUITY_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Are Google and Meta Selling Stock to Fund AI Data Centers?",
      description:
        "Alphabet sold common stock and convertible preferred. Meta's filing shows no common stock offering through September 2026. Compare AI funding sources.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-11-10",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/big-tech-equity-raises-ai-data-center-capex",
    },
    {
      "@type": "FAQPage",
      mainEntity: BIG_TECH_EQUITY_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;

export const NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_FAQ: FaqItem[] =
  [
    {
      question:
        "What is Nvidia's proposed revenue sharing model for cloud providers?",
      answer:
        "Bloomberg reported that Nvidia would keep ownership of servers outside the United States and share hourly GPU rental revenue with cloud providers that make multiyear commitments to use its Vera Rubin 200 chips.",
    },
    {
      question: "Does Nvidia keep ownership of the servers?",
      answer:
        "That is Nvidia's plan for regional cloud providers. Jensen Huang told the House Permanent Select Committee on Intelligence on December 10, 2026 that Nvidia will keep ownership of the systems for their entire useful life.",
    },
    {
      question: "How would the hourly revenue split work?",
      answer:
        "Bloomberg reported that Nvidia proposed keeping roughly the first $5 per GPU hour. The cloud provider would keep revenue above that up to about $8, and the two would split anything above $8. The ratio above $8 was not reported.",
    },
    {
      question: "Can a cloud provider use these servers as collateral?",
      answer:
        "Likely not. The cloud provider would not own the servers, and analyst Stephen Sopko told TechTarget that operators would probably lose the ability to pledge the systems as collateral.",
    },
    {
      question: "Is the proposal final?",
      answer:
        "No. Bloomberg reported that the terms are still being finalized and could change.",
    },
    {
      question: "What period does this post cover?",
      answer:
        "Reports, filings and statements through December 17, 2026.",
    },
  ];

/**
 * Article + FAQPage JSON-LD from the draft @graph, pasted as-is.
 * FAQ answers match the visible FAQ word for word.
 */
export const NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Nvidia's Cloud Revenue Sharing and AI Financing, Explained",
      description:
        "Bloomberg reported that Nvidia proposed keeping the servers cloud providers rent out and taking about the first $5 an hour. What that means for financing.",
      author: {
        "@type": "Person",
        name: "Domenic Giovanzana",
        jobTitle: "Founder and General Partner",
      },
      datePublished: "2026-12-18",
      publisher: {
        "@type": "Organization",
        name: "Lambda Capital",
        url: "https://www.lambdavp.com",
      },
      mainEntityOfPage:
        "https://www.lambdavp.com/blog/nvidia-revenue-sharing-cloud-providers-ai-financing",
    },
    {
      "@type": "FAQPage",
      mainEntity:
        NVIDIA_REVENUE_SHARING_CLOUD_PROVIDERS_AI_FINANCING_FAQ.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
    },
  ],
} as const;
