'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const homeSections = [
  { label: 'Inicio', id: 'hero' },
  { label: 'Noticias', id: 'news' },
  { label: 'Economía', id: 'economia' },
  { label: 'Acerca de', id: 'about' },
];

const pageLinks = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Privacidad', href: '/privacy' },
  { label: 'Términos', href: '/terms' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const isActivePage = useCallback(
    (href: string) => pathname === href,
    [pathname],
  );

  useEffect(() => {
    if (pathname !== '/') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px' },
    );

    homeSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const closeMobile = () => setMobileOpen(false);

  const getHomeLinkClass = (id: string) => {
    const base =
      'px-3 py-2 rounded-lg text-sm font-medium transition-colors';
    const active =
      activeSection === id ||
      (activeSection === '' && id === 'hero');
    return `${base} ${active ? 'bg-[var(--color-accent1)]/20 text-[var(--color-accent1)]' : 'text-[var(--color-primary2)] hover:text-[var(--color-primary1)] hover:bg-[var(--color-background1)]/50'}`;
  };

  const getPageLinkClass = (href: string) => {
    const base = 'px-3 py-2 rounded-lg text-sm font-medium transition-colors';
    const active = isActivePage(href);
    return `${base} ${active ? 'bg-[var(--color-accent1)]/20 text-[var(--color-accent1)]' : 'text-[var(--color-primary2)] hover:text-[var(--color-primary1)] hover:bg-[var(--color-background1)]/50'}`;
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-background2)]/90 backdrop-blur-md border-b border-[var(--color-primary2)]/10">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <Image
src="/images/logo.webp"
               alt="Doom Perú"
               width={32}
               height={32}
               priority
              className="rounded-full"
            />
            <span className="text-lg font-bold text-[var(--color-primary1)] group-hover:text-[var(--color-accent1)] transition-colors">
              Doom Perú
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {pathname === '/' &&
              homeSections.map(({ label, id }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={getHomeLinkClass(id)}
                >
                  {label}
                </a>
              ))}
            {pathname === '/' && (
              <span className="text-[var(--color-primary2)]/30 px-1">|</span>
            )}
            {pageLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={getPageLinkClass(href)}
              >
                {label}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-[var(--color-primary1)] p-2 rounded-lg hover:bg-[var(--color-background1)]/50 transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[var(--color-primary2)]/10 bg-[var(--color-background2)]/95 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
              {pathname === '/' &&
                homeSections.map(({ label, id }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={closeMobile}
                    className={getHomeLinkClass(id)}
                  >
                    {label}
                  </a>
                ))}
              {pageLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMobile}
                  className={getPageLinkClass(href)}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
      <div className="h-14" />
    </>
  );
}
