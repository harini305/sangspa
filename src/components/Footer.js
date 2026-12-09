import Link from 'next/link';
import Logo from './Logo';
import { contact, footerLinks } from '@/data/site';

const Ig = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" /></svg>
);
const Tt = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M14.5 3c.4 2.4 1.8 3.9 4.3 4.1v3.1c-1.6 0-3-.5-4.2-1.3v6.4a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v3.2a2.4 2.4 0 1 0 1.5 2.2V3h3z" fill="currentColor" /></svg>
);

export default function Footer() {
  const { ubud, tropical } = contact.branches;
  return (
    <footer className="footer">
      <div className="footer__scallop" aria-hidden="true" />
      <div className="footer__row">
        <Logo />
        <nav className="footer__links" aria-label="Footer">
          {footerLinks.map((l) => (
            <Link key={l.href} href={l.href} prefetch={false}>{l.label}</Link>
          ))}
        </nav>
        <span className="footer__social">
          <a href={contact.instagram} aria-label="Sang Spa on Instagram"><Ig /></a>
          <a href={contact.tiktok} aria-label="Sang Spa on TikTok"><Tt /></a>
        </span>
      </div>
      <div className="footer__base">
        <div className="footer__contact">
          <a href={`https://wa.me/${ubud.wa}`}>Ubud {ubud.phone}</a>
          <a href={`https://wa.me/${tropical.wa}`}>Tropical {tropical.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span className="footer__hours">{contact.hoursNote} {contact.hours}</span>
        </div>
        <div className="footer__legal">
          <span>© 2026 SangSpa Botanical Spa, Part of Eling Group</span>
        </div>
      </div>
    </footer>
  );
}
