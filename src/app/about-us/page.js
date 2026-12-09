import Link from 'next/link';
import HeadingStub from '@/components/HeadingStub';
import StoneStack from '@/components/StoneStack';
import Img from '@/components/Img';
import Awards from '@/components/Awards';
import { about, contact } from '@/data/site';

export const metadata = {
  title: 'About Us',
  description: 'It’s all about your journey. Tri Hita Karana, the mantra “Sang”, and two Sang Spa sanctuaries in Ubud: Jembawan and Pengosekan.',
};

export default function AboutPage() {
  return (
    <>
      <HeadingStub title={about.title} lead={about.lead} next="var(--forest)"
        side={<Link href="/reserve" prefetch={false} className="btn btn--forest">Reserve</Link>}
      />

      <section className="sec t-forest wisdom" aria-labelledby="wisdom-title">
        <div className="wrap wisdom__grid">
          <StoneStack stones={about.stones} withRing className="wisdom__stones" />
          <div className="wisdom__text sheet perforated-top" data-reveal>
            <h2 id="wisdom-title" data-r>{about.wisdomTitle}</h2>
            {about.wisdom.map((w) => (
              <div key={w.title} className="wisdom__item" data-r>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="care-title">
        <div className="band__media">
          <Img name="ubud-menu-intuitive-relaxing-massage" alt="A guest resting in a flower bath scattered with petals" sizes="100vw" className="band__img" data-drift />
        </div>
        <div className="band__panel sheet" data-reveal>
          <h2 id="care-title" className="sr-only">How we care</h2>
          {about.care.map((c) => (
            <div key={c.title} className="band__item" data-r>
              <h3>{c.title}</h3>
              <p className="soft">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec t-forest postcards" aria-labelledby="places-title">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="places-title" data-r>{about.sanctuariesTitle}</h2>
            <p className="lead soft" data-r>{about.sanctuariesLead}</p>
          </div>
          <div className="postcards__grid" data-reveal>
            {about.sanctuaries.map((s) => {
              const b = contact.branches[s.key];
              return (
                <Link key={s.key} href={b.route} prefetch={false} className="postcard sheet" data-r>
                  <span className="postcard__media"><Img name={s.image} alt={s.alt} sizes="(min-width: 900px) 30vw, 92vw" /></span>
                  <span className="postcard__text">
                    <span className="postcard__place">{s.place}</span>
                    <span className="postcard__name">{s.name}</span>
                    <span className="soft">{s.text}</span>
                    <span className="btn btn--forest postcard__btn">Explore Location</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec t-sand fit closing" aria-labelledby="close-title">
        <div className="wrap">
          <div className="closing__grid fit-grow">
            <div className="closing__cta" data-reveal>
              <img src="/img/logo-full-600.webp" alt="Sang Spa" width="600" height="600" className="closing__logo" data-r />
              <h2 id="close-title" data-r>{about.closeTitle}</h2>
              <p className="lead" data-r>{about.closeText}</p>
              <div className="btns" data-r>
                <Link href="/reserve" prefetch={false} className="btn btn--gold">Reserve</Link>
                <Link href="/sang-spa-ubud#menu" prefetch={false} className="btn btn--line">View Menu</Link>
              </div>
            </div>
            <div className="closing__awards">
              <h3 className="closing__awards-h">{about.awardsTitle}</h3>
              <Awards ids={about.awards} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
