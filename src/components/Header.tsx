'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { navigation } from '@/data/navigation';

const workPaths = ['/gallery', '/work'];

function routeKey(pathname: string) {
  if (pathname === '/') return 'Home';
  if (pathname.startsWith('/about')) return 'About';
  if (pathname.startsWith('/contact')) return 'Contact';
  if (workPaths.some((path) => pathname.startsWith(path))) return 'Work';
  return '';
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState('');

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 72);
        frame = 0;
      });
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setSection('');
  }, [pathname]);

  useEffect(() => {
    if (pathname !== '/') return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-section]'));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setSection((visible.target as HTMLElement).dataset.navSection || '');
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.2, 0.45, 0.7] },
    );
    sections.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  const active = useMemo(() => (pathname === '/' && section ? section : routeKey(pathname)), [pathname, section]);

  return (
    <header className={`site-header ${scrolled || open ? 'is-solid' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="container nav">
        <Link className="logo" href="/" onClick={() => setOpen(false)} aria-current={active === 'Home' ? 'page' : undefined}>
          Atelier Wood<small>Custom Carpentry</small>
        </Link>
        <nav className="navlinks" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={active === item.label ? 'active' : undefined} aria-current={active === item.label ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-cta" href="/contact">Start a Project <span>→</span></Link>
        </nav>
        <button className="menu" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-panel ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <Link key={item.href} href={item.href} className={active === item.label ? 'active' : undefined} onClick={() => setOpen(false)}>
              <small>{String(index + 1).padStart(2, '0')}</small>{item.label}
            </Link>
          ))}
          <Link className="mobile-cta" href="/contact" onClick={() => setOpen(false)}>Start a Project <span>→</span></Link>
          <div className="mobile-social"><a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com" target="_blank" rel="noreferrer">Facebook</a></div>
        </nav>
      </div>
    </header>
  );
}
