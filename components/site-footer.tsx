import Link from 'next/link';

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell footer-inner"><div><Link href="/" className="footer-brand">UTSABLY<span>.</span></Link><p>Make every moment memorable.</p></div><div className="footer-links"><Link href="/wedding">Wedding collection</Link><a href="/wedding#how-it-works">How it works</a><a href="mailto:hello@utsably.com">Contact</a></div><span className="footer-copy">© {new Date().getFullYear()} UTSABLY. Made with care in Bangladesh.</span></div></footer>;
}
