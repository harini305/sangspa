'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { nav } from '@/data/site';
import { scrollToHash } from '@/lib/scrollToHash';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  // Hide the header once the footer is on screen (her rule: header hides at the footer).
  useEffect(() => {
    const footer = document.querySelector('.footer');
    if (!footer) return;
    let footerIn = false;
    const update = () => setHidden(footerIn && window.scrollY > 40);
    const io = new IntersectionObserver(([e]) => { footerIn = e.isIntersecting; update(); }, { threshold: 0 });
    io.observe(footer);
    window.addEventListener('scroll', update, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', update); };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    menuRef.current?.querySelector('a')?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Mobile menu links: close the menu first, then scroll (an open menu locks page scrolling).
  const onMenuLink = (e, href) => {
    setOpen(false);
    const [path, hash] = href.split('#');
    if (hash && (path || '/') === pathname) {
      e.preventDefault();
      history.pushState(null, '', href);
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash('#' + hash, 'instant')));
    }
  };

  const isActive = (href) => (href.startsWith('/#') ? false : pathname === href || pathname.startsWith(href + '/'));

  return (
    <>
      <header className={`header${hidden && !open ? ' header--hidden' : ''}`}>
        <div className="header__pill">
          <Logo onClick={() => setOpen(false)} />
          <nav className="header__nav" aria-label="Main">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} prefetch={false} className={`header__link${isActive(item.href) ? ' is-active' : ''}`} aria-current={isActive(item.href) ? 'page' : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/reserve" prefetch={false} className="btn btn--forest header__cta">
            Reserve
          </Link>
          <button
            ref={btnRef}
            type="button"
            className="header__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span className="header__bars" aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="mobile-menu" ref={menuRef} className={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open ? true : undefined}>
        <nav aria-label="Mobile">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} prefetch={false} onClick={(e) => onMenuLink(e, item.href)} className="mobile-menu__link">
              {item.label}
            </Link>
          ))}
          <Link href="/blog" prefetch={false} onClick={() => setOpen(false)} className="mobile-menu__link">
            Wisdom
          </Link>
        </nav>
        <Link href="/reserve" prefetch={false} onClick={() => setOpen(false)} className="btn btn--gold mobile-menu__cta">
          Reserve
        </Link>
      </div>
    </>
  );
}
