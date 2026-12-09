import Link from 'next/link';
import Img from '../Img';
import OfferExpiry from './OfferExpiry';
import { offers } from '@/data/site';

/** The source's limited-time campaign as three paper receipts. Removed automatically after the end date. */
export default function Offers() {
  if (Date.now() > new Date(offers.until).getTime()) return null;
  return (
    <OfferExpiry until={offers.until}>
      <section className="sec t-forest2 offers" aria-labelledby="offers-title">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="offers-title" data-r>{offers.title}</h2>
            <p className="lead soft" data-r>{offers.lead}</p>
          </div>
          <div className="offers__row" data-reveal>
            {offers.items.map((o) => (
              <article key={o.id} className="receipt offer" data-r>
                <Img name={o.image} alt={o.alt} sizes="(min-width: 900px) 30vw, 90vw" className="offer__img" />
                <div className="offer__body">
                  <h3>{o.title}</h3>
                  <p className="offer__sub">{o.sub}</p>
                  <ul className="offer__lines">
                    {o.lines.map((l) => <li key={l}>{l}</li>)}
                  </ul>
                  <p className="offer__hi">{o.highlight}</p>
                  <p className="small soft">{offers.where} ({offers.dates})</p>
                  <Link href={`/reserve?offer=${o.id}`} prefetch={false} className="btn btn--forest offer__btn">Reserve to Restore</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </OfferExpiry>
  );
}
