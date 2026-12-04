import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles } from '@/lib/blog';
export function generateStaticParams(){ return articles.map((article)=>({slug:article.slug})); }
export async function generateMetadata({params}:{params: Promise<{slug:string}>}){
  const {slug}=await params;
  const article=articles.find((item)=>item.slug===slug);
  return article ? {title:`${article.title} | Pranita Financial Services`,description:article.excerpt} : {};
}
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const article=articles.find((item)=>item.slug===slug);
  if(!article) notFound();
  return <main>
    <section className="article-hero"><div className="container article-hero-inner"><Link href="/blog" className="back-link">← All insights</Link><div className="eyebrow">{article.category.toUpperCase()}</div><h1>{article.title}</h1><p>{article.excerpt}</p><div className="article-byline"><span>{article.author}</span><i/><span>{article.readTime}</span></div></div></section>
    <section className="article-body-section"><article className="article-body">{article.paragraphs.map((p,i)=><p key={i}>{p}</p>)}<div className="article-disclaimer"><strong>Important information</strong><p>This article is for general educational and informational purposes only. It is not investment advice, a recommendation or a promise of returns. Investments are subject to market risks. Please read all relevant scheme and product documents carefully and consider your individual circumstances before making an investment decision.</p></div><Link href="/blog" className="text-link">← Back to all articles</Link></article><aside className="article-aside"><div className="aside-card"><div className="eyebrow">EXPLORE MORE</div><h3>Continue learning.</h3><p>Browse more financial education articles and investor-awareness topics.</p><Link href="/blog" className="button">Explore the blog ↗</Link></div><div className="aside-card aside-contact"><strong>Have a question?</strong><p>Share your query with our team.</p><Link href="/contact" className="text-link">Get in touch →</Link></div></aside></section>
  </main>
}
