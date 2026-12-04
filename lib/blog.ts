export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  featured: boolean;
  paragraphs: string[];
};

// Starter editorial content. Replace or expand these entries through the Google Docs publishing workflow later.
export const articles: BlogArticle[] = [
  {
    slug: 'understanding-mutual-funds-before-investing',
    title: 'Understanding Mutual Funds Before You Invest',
    excerpt: 'A practical introduction to how mutual funds work, the role of risk, and the questions worth asking before investing.',
    category: 'Mutual Funds', readTime: '5 min read', date: 'Getting started', author: 'Pranita Financial Services', featured: true,
    paragraphs: [
      'A mutual fund pools money from multiple investors and invests it according to a stated investment objective. Depending on the scheme, the portfolio may hold equity shares, debt instruments, money-market securities or a combination of asset classes.',
      'Before choosing a scheme, understand its investment objective, asset allocation, benchmark, costs, risk level and recommended investment horizon. A scheme name alone does not tell you whether it is suitable for your needs.',
      'Returns are not guaranteed. The value of investments can rise or fall, and past performance does not assure future results. Read the scheme information document and other relevant disclosures, and consider your own goals and ability to bear risk.',
      'A useful starting point is to write down why you are investing, when you may need the money and how much fluctuation you can reasonably tolerate. These answers can help frame a more informed discussion.'
    ]
  },
  {
    slug: 'sip-basics-and-investor-discipline',
    title: 'SIP Basics: Building an Investment Habit',
    excerpt: 'Learn what a Systematic Investment Plan does, what it does not do, and why consistency should be paired with periodic review.',
    category: 'SIP & Wealth Creation', readTime: '4 min read', date: 'Getting started', author: 'Pranita Financial Services', featured: true,
    paragraphs: [
      'A Systematic Investment Plan, commonly called a SIP, is a method of investing a fixed amount into a mutual fund scheme at regular intervals. It is a way to organise contributions; it is not a separate investment product or a promise of returns.',
      'Regular investing can help create a disciplined process and may spread purchases across different market levels. However, it does not remove market risk or guarantee a profit. The value of units can fluctuate with the underlying investments.',
      'Choose an amount that fits your cash flow and review whether the scheme remains aligned with your goal, time horizon and risk tolerance. Avoid selecting a SIP amount only because it sounds ambitious.',
      'A SIP should be part of a broader plan. Keep an emergency reserve, understand the scheme you select and review your investments when your circumstances or goals change.'
    ]
  },
  {
    slug: 'bonds-and-ncds-key-things-to-check',
    title: 'Bonds and NCDs: Key Things to Check',
    excerpt: 'Coupon rates are only one part of a fixed-income decision. Understand issuer quality, maturity, liquidity and terms.',
    category: 'Bonds & NCDs', readTime: '6 min read', date: 'Investor education', author: 'Pranita Financial Services', featured: true,
    paragraphs: [
      'Bonds and non-convertible debentures are debt instruments through which an issuer raises money from investors. Their terms can differ significantly, so it is important to read the offer document and understand the obligations of the issuer.',
      'Consider the issuer’s credit quality, the instrument’s rating and the possibility that a rating may change. A higher coupon may reflect higher risk and should not be viewed in isolation.',
      'Check the maturity date, interest payment frequency, secured or unsecured status, call or put options, tax treatment and liquidity. An instrument may be difficult to sell before maturity, or it may trade at a price different from the amount originally invested.',
      'No debt instrument is free from risk. Assess the full terms and your ability to hold the investment, and seek qualified guidance where needed.'
    ]
  }
];

export const categories = [
  'All Articles', 'Mutual Funds', 'SIP & Wealth Creation', 'Market Updates',
  'Bonds & NCDs', 'PMS & AIF', 'Financial Planning', 'Tax Planning', 'Investor Awareness'
];
