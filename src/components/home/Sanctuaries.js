import Link from 'next/link';
import Img from '../Img';
import { home, contact } from '@/data/site';

/** Two sanctuaries side by side; hover or focus crossfades each to its second photo. */
export default function Sanctuaries() {
  return (
    <section className="sec t-forest sanct" aria-labelledby="sanct-title">
      <h2 id="sanct-title" className="sr-only">Our two sanctuaries</h2>
      <div className="sanct__grid" data-reveal>
        {home.sanctuaries.map((s) => {
          const b = contact.branches[s.key];
          return (
            <Link key={s.key} href={b.route} prefetch={false} className="sanct__panel" data-r>
              <span className="sanct__media">
                <Img name={s.images[0]} alt={s.alts[0]} sizes="(min-width: 900px) 50vw, 100vw" className="sanct__img" />
                <Img name={s.images[1]} alt="" sizes="(min-width: 900px) 50vw, 100vw" className="sanct__img sanct__img--alt" aria-hidden="true" />
              </span>
              <span className="sanct__text">
                <span className="sanct__name">{s.name}</span>
                <span className="sanct__addr">{b.addressShort}</span>
                <span className="sanct__line">{s.line}</span>
                <span className="btn btn--paper sanct__btn">Explore {s.name}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
