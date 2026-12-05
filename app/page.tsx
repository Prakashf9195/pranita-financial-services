import Link from 'next/link';
import { articles } from '@/lib/blog';

const services = [
  ['01', 'Mutual Funds', 'Explore equity, debt, hybrid and other mutual fund categories with a clear understanding of features and risks.', 'Mutual fund investments are subject to market risks.'],
  ['02', 'Bonds & NCDs', 'Understand issuer profile, interest terms, maturity, credit risk and liquidity before you invest.', 'Returns and repayment depend on the issuer and instrument terms.'],
  ['03', 'Corporate Fixed Deposits', 'Compare tenure, interest payment options, issuer strength and premature withdrawal conditions.', 'Corporate deposits carry issuer and repayment risks.'],
  ['04', 'Market Linked Debentures', 'Learn how structured pay-offs, linked market variables, tenure and issuer terms work.', 'Market-linked products may involve complex risks and possible loss of capital.'],
  ['05', 'PMS & AIF', 'Understand portfolio mandates, strategy, eligibility, fees and the risks of specialised investment structures.', 'Eligibility and minimum investment requirements apply.'],
  ['06', 'Stock Market Investments', 'Build your understanding of listed securities, market participation and investment risk.', 'Market prices can rise or fall; capital is at risk.'],
  ['07', 'Insurance Solutions', 'Explore life, health and motor insurance cover based on protection needs and policy terms.', 'Coverage, exclusions and benefits depend on policy wording.'],
  ['08', 'Loan Solutions', 'Explore available loan options and understand eligibility, costs and repayment obligations.', 'Loan approval, rates and terms are subject to lender assessment.'],
];

const principles = [
  ['Clarity first', 'Understand product features, costs, risks and terms before making a decision.'],
  ['Your goals matter', 'Start with your needs, time horizon and priorities rather than a one-size-fits-all answer.'],
  ['Informed conversations', 'Ask questions and compare relevant information before taking the next step.'],
];

export default function Home() {
  return (
    <main>
      <section className="premium-hero">
        <div className="container premium-hero-grid">
          <div className="premium-hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> PRANITA FINANCIAL SERVICES</div>
            <h1>Make informed financial choices with <em>greater confidence.</em></h1>
            <p className="premium-lead">Explore investment, insurance and loan solutions with clear information, thoughtful guidance and conversations centred on your goals.</p>
            <div className="hero-actions">
              <Link className="button" href="/contact">Talk to our team <span>↗</span></Link>
              <Link className="text-link" href="#solutions">Explore solutions <span>↓</span></Link>
            </div>
            <div className="premium-hero-points"><span><i/> Clear product information</span><span><i/> Risk-aware conversations</span></div>
          </div>
          <div className="premium-visual" role="img" aria-label="Abstract illustration of financial planning and long-term goals">
            <div className="premium-visual-glow"/>
            <div className="premium-orbit premium-orbit-one"/>
            <div className="premium-orbit premium-orbit-two"/>
            <div className="premium-visual-card">
              <div className="premium-visual-top"><span>YOUR FINANCIAL JOURNEY</span><b>PF</b></div>
              <div className="premium-visual-title">Plan with purpose.</div>
              <div className="premium-chart">
                <div className="premium-chart-line"/>
                <span style={{height:'28%'}}/><span style={{height:'42%'}}/><span style={{height:'38%'}}/><span style={{height:'58%'}}/><span style={{height:'72%'}}/><span style={{height:'88%'}}/>
              </div>
              <div className="premium-visual-bottom"><span>Goals · Time · Risk</span><strong>Clarity starts here</strong></div>
            </div>
            <div className="premium-float premium-float-top"><span>✦</span> Thoughtful decisions</div>
            <div className="premium-float premium-float-bottom">A plan shaped around you</div>
          </div>
        </div>
        <div className="premium-hero-band"><div className="container"><span>INVESTMENT</span><i/><span>INSURANCE</span><i/><span>LOAN SOLUTIONS</span><i/><span>FINANCIAL EDUCATION</span></div></div>
      </section>

      <section className="section premium-solutions" id="solutions">
        <div className="container">
          <div className="section-heading"><div><div className="eyebrow">EXPLORE OUR OFFERINGS</div><h2>Solutions for your <em>financial priorities.</em></h2><p className="section-intro">Understand the choices available and the considerations that may matter to you.</p></div><Link href="/services" className="text-link">View all solutions →</Link></div>
          <div className="premium-service-grid">
            {services.map(([n,title,description,disclaimer]) => (
              <Link href="/services" className="premium-service-card" key={n}>
                <div className="premium-service-top"><span>{n}</span><b>↗</b></div>
                <h3>{title}</h3><p>{description}</p>
                <small>{disclaimer}</small>
                <span className="premium-card-link">Explore solution <b>→</b></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="premium-why">
        <div className="container premium-why-grid">
          <div><div className="eyebrow eyebrow-light">A CONSIDERED APPROACH</div><h2>Understand first.<br/><em>Decide with clarity.</em></h2><p>Financial products have different features, costs, terms and risks. We encourage informed conversations so you can consider what is relevant to your own circumstances.</p><Link href="/about" className="button button-cream">About our approach <span>↗</span></Link></div>
          <div className="premium-principles">{principles.map(([title,description],i)=><article key={title}><b>0{i+1}</b><div><h3>{title}</h3><p>{description}</p></div><span>↗</span></article>)}</div>
        </div>
      </section>

      <section className="section premium-insights">
        <div className="container">
          <div className="section-heading"><div><div className="eyebrow">INSIGHTS & INVESTOR EDUCATION</div><h2>Knowledge for <em>better decisions.</em></h2></div><Link href="/blog" className="text-link">Explore all insights →</Link></div>
          <div className="insights-grid">{articles.slice(0,3).map((article,index)=><article className="insight-card" key={article.slug}><Link href={`/blog/${article.slug}`} className={`insight-visual blog-visual-${index+1}`}><span>{article.category}</span></Link><div className="insight-content"><div className="article-meta"><span>{article.category}</span><i/><span>{article.readTime}</span></div><h3><Link href={`/blog/${article.slug}`}>{article.title}</Link></h3><p>{article.excerpt}</p><Link className="card-link" href={`/blog/${article.slug}`}>Read article <b>→</b></Link></div></article>)}</div>
        </div>
      </section>

      <section className="premium-cta"><div className="container premium-cta-inner"><div><div className="eyebrow eyebrow-light">START A CONVERSATION</div><h2>Have a financial question?</h2><p>Share your name and mobile number. Tell us which product you are interested in, and our team can get in touch.</p></div><Link href="/contact" className="button button-cream">Enquire now <span>↗</span></Link></div></section>
    </main>
  );
}
