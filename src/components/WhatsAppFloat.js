'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { contact } from '@/data/site';

/** Icon-only WhatsApp chat. Hidden over the home hero and once the footer is on screen. */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const footer = document.querySelector('.footer');
    const hero = document.querySelector('.hero');
    let footerIn = false;
    let heroIn = !!hero;
    const update = () => setHidden(footerIn || heroIn || pathname === '/reserve');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === footer) footerIn = e.isIntersecting;
        if (e.target === hero) heroIn = e.intersectionRatio > 0.35;
      });
      update();
    }, { threshold: [0, 0.35] });
    if (footer) io.observe(footer);
    if (hero) io.observe(hero);
    update();
    return () => io.disconnect();
  }, [pathname]);

  return (
    <a
      href={`https://wa.me/${contact.branches.ubud.wa}`}
      className={`wa-float${hidden ? ' is-hidden' : ''}`}
      aria-label="Chat with Sang Spa on WhatsApp"
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden}
    >
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <path fill="currentColor" d="M16 3.2A12.7 12.7 0 0 0 5.1 22.4L3.3 28.8l6.6-1.7A12.7 12.7 0 1 0 16 3.2zm0 23.2c-2 0-3.9-.5-5.5-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.5 10.5 0 1 1 16 26.4zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.6 8.6 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.8.8.6-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5-.3-.2-.6-.4z" />
      </svg>
    </a>
  );
}
