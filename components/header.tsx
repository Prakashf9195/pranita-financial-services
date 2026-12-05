import Link from 'next/link';

export function Header() {
  return (
    <header className="header">
      <div className="container nav">
        <Link href="/" className="brand" aria-label="Pranita Financial Services home">
          <span className="brand-mark">PF</span>
          <span><b>PRANITA FINANCIAL SERVICES</b><small>Guidance for your financial journey</small></span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/services">Products &amp; Solutions</Link>
          <Link href="/blog">Insights &amp; Blog</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link className="button button-small" href="/contact">Talk to our team <span>↗</span></Link>
      </div>
    </header>
  );
}
