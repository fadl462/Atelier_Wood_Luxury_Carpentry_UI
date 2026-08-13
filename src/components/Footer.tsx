import Link from 'next/link';
import { craftLinks, navigation } from '@/data/navigation';

function InstagramIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1"/></svg>; }
function FacebookIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h2V4h-3c-3 0-5 2-5 5v2H6v4h2v5h4v-5h3l1-4h-4V9c0-.6.4-1 1-1h1Z"/></svg>; }

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-hero">
        <p className="eyebrow">Atelier Wood</p>
        <h2 className="display">We build<br />the vision.</h2>
        <p>Bring us the vision. We will help turn it into something tangible, precise and built to last.</p>
        <Link className="footer-cta" href="/contact">Start a Project <span>→</span></Link>
      </div>
      <div className="container footer-practical">
        <div className="footer-col">
          <h3>Work</h3>
          {navigation.filter((n) => n.href !== '/').map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </div>
        <div className="footer-col">
          <h3>Services</h3>
          {craftLinks.map((c) => <Link key={c} href="/gallery">{c}</Link>)}
        </div>
        <div className="footer-col">
          <h3>Connect</h3>
          <a className="footer-social" href="https://www.instagram.com" target="_blank" rel="noreferrer"><InstagramIcon />Instagram</a>
          <a className="footer-social" href="https://www.facebook.com" target="_blank" rel="noreferrer"><FacebookIcon />Facebook</a>
        </div>
        <div className="footer-col">
          <h3>Contact</h3>
          <a href="mailto:hello@example.com">hello@example.com</a>
          <a href="tel:+10000000000">+1 000 000 0000</a>
          <span>City, State</span>
        </div>
      </div>
      <div className="container footer-bottom"><span>© 2026 ATELIER WOOD</span><span><Link href="/">Privacy</Link><Link href="/">Terms</Link></span></div>
    </footer>
  );
}
