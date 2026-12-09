import Link from 'next/link';
import HeadingStub from '@/components/HeadingStub';
import Img from '@/components/Img';
import EnsoPlate from '@/components/EnsoPlate';
import { retreat } from '@/data/site';

export const metadata = {
  title: 'Healing Retreat',
  description: 'The Healing Retreat: a half-day sacred journey to restore your body, mind & spirit. Intention, gentle yoga, sound bath, Melukat purification and a sattvic meal.',
};

export default function RetreatPage() {
  const cta = '/reserve?topic=healing-retreat';
  return (
    <>
      <HeadingStub
        title={retreat.title}
        lead={retreat.lead}
        next="var(--forest)"
        side={
          <>
            <dl className="stub__facts">
              <div><dt>Price</dt><dd className="num">{retreat.price}</dd></div>
              <div><dt>Duration</dt><dd>{retreat.duration}</dd></div>
              <div><dt>Availability</dt><dd>{retreat.availability}</dd></div>
            </dl>
            <Link href={cta} prefetch={false} className="btn btn--forest">Check Availability</Link>
          </>
        }
      />

      <section className="sec t-forest exp" aria-labelledby="exp-title">
        <div className="wrap exp__grid">
          <div className="exp__text" data-reveal>
            <h2 id="exp-title" data-r>{retreat.experiencesTitle}</h2>
            <p className="lead" data-r>{retreat.experiencesLead}</p>
            <p className="soft" data-r>{retreat.whyText}</p>
            <div className="btns" data-r>
              <Link href={cta} prefetch={false} className="btn btn--gold">Check Availability</Link>
            </div>
            <Img name="retreat-moment-healing-retreat" alt="Water purification ritual in the river" sizes="(min-width: 900px) 40vw, 92vw" className="exp__img" data-r />
          </div>
          <div className="receipt exp__slip" data-print>
            <div className="exp__slip-head">
              <h3>{retreat.title}</h3>
              <p className="small soft">{retreat.duration}, {retreat.availability}</p>
            </div>
            <ol className="exp__rows">
              {retreat.steps.map((s) => (
                <li key={s.name}>
                  <span className="exp__name">{s.name}</span>
                  <span className="exp__desc">{s.text}</span>
                  <span className="exp__incl small">Included</span>
                </li>
              ))}
            </ol>
            <div className="exp__total">
              <span className="small">Total</span>
              <span className="exp__price num">{retreat.price}</span>
              <span className="small soft">{retreat.tax}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec t-paper reconnect" aria-labelledby="reconnect-title">
        <div className="wrap reconnect__grid">
          <div className="mosaic" data-reveal>
            <Img name="retreat-8" alt="Melukat purification under a sacred waterfall" sizes="(min-width: 900px) 30vw, 92vw" className="mosaic__a" data-r />
            <EnsoPlate name="retreat-moment-dsc00690-111" alt="A guest in meditation with her hands on her heart" sizes="(min-width: 900px) 18vw, 44vw" className="mosaic__b" />
            <Img name="blog-sound-chakra-crystal-healing" alt="A Tibetan singing bowl played beside a resting guest" sizes="(min-width: 900px) 18vw, 44vw" className="mosaic__c" data-r />
          </div>
          <div className="reconnect__text" data-reveal>
            <h2 id="reconnect-title" data-r>{retreat.whyTitle}</h2>
            <ul className="reconnect__list" data-r>
              {retreat.benefits.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <p className="reconnect__guides" data-r>{retreat.guides}</p>
          </div>
        </div>
      </section>

      <section className="sec t-forest2 reflect" aria-labelledby="reflect-title">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="reflect-title" data-r>{retreat.reflectionsTitle}</h2>
            <p className="lead soft" data-r>Words from guests after their retreat.</p>
          </div>
          <ul className="slips" data-reveal>
            {retreat.reflections.map((r) => (
              <li key={r.name} className="slip reflect__slip" data-r>
                <blockquote>
                  <p>“{r.quote}”</p>
                  <footer>{r.name}</footer>
                </blockquote>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec t-sand fit secure" aria-labelledby="secure-q">
        <div className="wrap">
          <div className="secure__grid fit-grow">
            <div className="secure__faq" data-reveal>
              <h2 id="secure-q" data-r>{retreat.faqTitle}</h2>
              {retreat.faq.map((f) => (
                <article key={f.q} className="qa" data-r>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </article>
              ))}
            </div>
            <div className="secure__media">
              <Img name="trop-sound-chakra-crystal-healing-1-1" alt="A sound healing session with singing bowls" sizes="(min-width: 900px) 50vw, 92vw" className="secure__img" />
              <div className="secure__card sheet" data-reveal>
                <h2 data-r>{retreat.secureTitle}</h2>
                <dl className="secure__dl" data-r>
                  <div><dt>Price</dt><dd className="num">{retreat.price} <span className="small soft">{retreat.tax}</span></dd></div>
                  <div><dt>Duration</dt><dd>{retreat.duration}</dd></div>
                  <div><dt>Availability</dt><dd>{retreat.availability}</dd></div>
                </dl>
                <Link href={cta} prefetch={false} className="btn btn--forest" data-r>Check Availability</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
