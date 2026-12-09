import Link from 'next/link';
import Img from './Img';
import { contact } from '@/data/site';

/** Full-bleed photo of the place carrying one paper visit card. Sized as the last section (fits with the footer). */
export default function VisitCard({ branch, title, text, image, alt, side = 'right' }) {
  const b = contact.branches[branch];
  return (
    <section className={`sec visit visit--${side} fit`} aria-labelledby={`visit-${branch}`}>
      <Img name={image} alt={alt} sizes="100vw" className="visit__bg" />
      <div className="wrap">
        <div className="visit__card sheet" data-reveal>
          <h2 id={`visit-${branch}`} data-r>{title}</h2>
          <p data-r>{text}</p>
          <dl className="visit__dl" data-r>
            <div><dt>Address</dt><dd>{b.address}</dd></div>
            <div><dt>Hours</dt><dd>{contact.hoursNote}, {contact.hours}</dd></div>
            <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${b.wa}`} className="text-link">{b.phone}</a></dd></div>
          </dl>
          <div className="visit__map" data-r>
            <iframe title={`Map of ${b.name}`} src={b.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
          <div className="btns" data-r>
            <Link href={`/reserve?branch=${branch}`} prefetch={false} className="btn btn--forest">Reserve at {b.short}</Link>
            <a href={`https://wa.me/${b.wa}`} className="btn btn--line">WhatsApp {b.short}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
