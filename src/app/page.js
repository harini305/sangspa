import Hero from '@/components/home/Hero';
import Sanctuaries from '@/components/home/Sanctuaries';
import Offers from '@/components/home/Offers';
import RitualPreview from '@/components/home/RitualPreview';
import Membership from '@/components/home/Membership';
import FaqTabs from '@/components/home/FaqTabs';
import StoneStack from '@/components/StoneStack';
import TagTiles from '@/components/TagTiles';
import EnsoPlate from '@/components/EnsoPlate';
import Link from 'next/link';
import menus from '@/data/menus.json';
import { home, gallery, membership } from '@/data/site';

// Re-render hourly so the dated campaign disappears on time.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="sec t-paper intro" aria-labelledby="intro-title">
        <div className="wrap intro__grid">
          <div className="intro__text" data-reveal>
            <h2 id="intro-title" data-r>{home.introTitle}</h2>
            <p className="lead" data-r>{home.introText}</p>
            <dl className="facts" data-r>
              {home.facts.map((f) => (
                <div key={f.big} className="fact">
                  <dt>{f.big}</dt>
                  <dd className="small soft">{f.small}</dd>
                </div>
              ))}
            </dl>
          </div>
          <StoneStack
            stones={[
              { image: 'moment-dsc03041', alt: 'Jars of herbs and flowers used in the rituals' },
              { image: 'moment-dsc02383', alt: 'A therapist pressing the sole of a guest’s foot' },
              { image: 'gal-moment-dsc06009', alt: 'A guest relaxing in a flower bath' },
            ]}
          />
        </div>
      </section>

      <Sanctuaries />

      <Offers />

      <section id="rituals" className="sec t-paper rituals" aria-labelledby="rituals-title">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="rituals-title" data-r>Your Ubud Reset, Start Here</h2>
            <p className="lead soft" data-r>Choose a ritual and the ring shows how its minutes are spent. {menus.ubud.intro}</p>
          </div>
          <RitualPreview category={menus.ubud.categories[0]} branch="ubud" />
        </div>
      </section>

      {/* Plain wrapper: GSAP pinning moves the section into a pin-spacer, so React must
          remove this div (whose parent never changes) when leaving the page, or navigation crashes. */}
      <div>
        <section className="sec t-forest moments" aria-labelledby="moments-title" data-assemble>
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <h2 id="moments-title" data-r>Moments at Sang Spa</h2>
              <p className="lead soft" data-r>Each photograph is a treatment on our menu, with its time and price.</p>
            </div>
            <TagTiles items={gallery} cols={4} reveal={false} className="moments__tags" />
          </div>
        </section>
      </div>

      <section id="membership" className="sec t-paper membership" aria-labelledby="member-title">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="member-title" data-r>{membership.title}</h2>
            <p className="lead soft" data-r>{membership.lead}</p>
          </div>
          <Membership />
        </div>
      </section>

      <section id="faq" className="sec t-sand fit faq" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="faq__grid fit-grow">
            <div className="pin-panel faq__panel" data-reveal>
              <h2 id="faq-title" data-r>The Experience Guide</h2>
              <div className="enso-box">
                <EnsoPlate name="ubud-2-garden-ssy" alt="The garden at Sang Spa Ubud" sizes="(min-width: 900px) 28vw, 70vw" />
              </div>
              <div className="btns" data-r>
                <Link href="/reserve" prefetch={false} className="btn btn--gold">Reserve</Link>
                <Link href="/terms-conditions" prefetch={false} className="btn btn--line">Terms & Conditions</Link>
              </div>
            </div>
            <FaqTabs />
          </div>
        </div>
      </section>
    </>
  );
}
