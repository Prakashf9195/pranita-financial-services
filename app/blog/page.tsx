import Link from 'next/link';
import { articles, categories } from '@/lib/blog';
export const metadata = { title: 'Financial Insights & Blog | Pranita Financial Services', description: 'Explore educational articles about mutual funds, SIPs, bonds, financial planning and investor awareness.' };
export default function BlogPage(){
  return <main>
    <section className="page-hero blog-hero"><div className="container"><div className="eyebrow">INSIGHTS & INVESTOR EDUCATION</div><h1>Understand more.<br/><em>Decide with clarity.</em></h1><p>Thoughtful, easy-to-follow information about investments and personal finance. Explore topics, learn the basics and make more informed decisions.</p></div></section>
    <section className="section blog-section"><div className="container">
      <div className="blog-toolbar"><div><div className="eyebrow">EXPLORE OUR ARTICLES</div><h2>Financial knowledge, <em>made clearer.</em></h2></div><span className="article-count">{articles.length} starter articles</span></div>
      <div className="category-pills">{categories.map((c,i)=><span className={i===0?'category-pill active':'category-pill'} key={c}>{c}</span>)}</div>
      <div className="blog-grid">{articles.map((a,i)=><article className="blog-card" key={a.slug}>
        <Link href={`/blog/${a.slug}`} className={`blog-visual blog-visual-${i+1}`} aria-label={`Read ${a.title}`}><span className="visual-label">{a.category}</span><span className="visual-symbol">{i===0?'01':i===1?'02':'03'}</span></Link>
        <div className="blog-card-content"><div className="article-meta"><span>{a.category}</span><i/> <span>{a.readTime}</span></div><h3><Link href={`/blog/${a.slug}`}>{a.title}</Link></h3><p>{a.excerpt}</p><Link className="card-link" href={`/blog/${a.slug}`}>Read article <b>→</b></Link></div>
      </article>)}</div>
      <div className="blog-note"><strong>New articles are on the way.</strong><span>We are building a growing library of practical financial education and investor-awareness content.</span></div>
    </div></section>
    <section className="cta-section"><div className="container cta-box"><div><div className="eyebrow">HAVE A QUESTION?</div><h2>Want to discuss a financial topic?</h2><p>Send us your question and our team can get in touch.</p></div><Link href="/contact" className="button">Contact us <span>↗</span></Link></div></section>
  </main>
}
