import Link from 'next/link';
import HeadingStub from '@/components/HeadingStub';
import EnsoPlate from '@/components/EnsoPlate';
import Img from '@/components/Img';
import HoverSwapList from '@/components/HoverSwapList';
import MenuExplorer from '@/components/MenuExplorer';
import StoneStack from '@/components/StoneStack';
import VisitCard from '@/components/VisitCard';
import menus from '@/data/menus.json';
import { tropical, contact } from '@/data/site';

export const metadata = {
  title: 'Sang Spa Tropical',
  description: 'Sang Spa Tropical in Pengosekan: your tropical escape to relax, unwind, and recharge. Nature’s Menu with prices, facilities and location.',
};

export default function TropicalPage() {
  const b = contact.branches.tropical;
  return (
    <>
      <HeadingStub
        title={tropical.title}
        lead={tropical.lead}
        next="var(--forest)"
        side={
          <>
            <p className="stub__addr">{b.address}</p>
            <Link href="/reserve?branch=tropical" prefetch={false} className="btn btn--forest">Reserve at Tropical</Link>
          </>
        }
      />

      <section className="sec t-forest escape" aria-labelledby="escape-title">
        <div className="wrap escape__grid">
          <div className="escape__media">
            <EnsoPlate name="trop-tropical" alt="The flowering garden walkway at Sang Spa Tropical" sizes="(min-width: 900px) 38vw, 80vw" />
            <Img name="trop-moment-feb" alt="The entrance to Sang Spa Tropical" sizes="(min-width: 900px) 16vw, 40vw" className="escape__inset" />
          </div>
          <div className="escape__text" data-reveal>
            <h2 id="escape-title" data-r>{tropical.escapeTitle}</h2>
            <p className="lead" data-r>{tropical.escapeText}</p>
            <ul className="escape__points">
              {tropical.escapePoints.map((p) => (
                <li key={p.title} data-r>
                  <h3>{p.title}</h3>
                  <p className="soft">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec t-paper trop-fac" aria-labelledby="trop-fac-title">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="trop-fac-title" data-r>{tropical.facilitiesTitle}</h2>
            <p className="lead soft" data-r>{tropical.facilitiesLead}</p>
          </div>
          <HoverSwapList items={tropical.facilities} />
        </div>
      </section>

      <section id="menu" className="sec t-forest menu-sec menu-sec--dark" aria-labelledby="trop-menu-title">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="trop-menu-title" data-r>{tropical.menuTitle}</h2>
            <p className="lead soft" data-r>{tropical.menuLead} Choose a ritual and the ring shows how its minutes are spent.</p>
          </div>
          <MenuExplorer menu={menus.tropical} branch="tropical" fallbackImage="trop-fac-2-garden-sst" />
        </div>
      </section>

      <section className="sec t-sand promise" aria-labelledby="promise-title">
        <div className="wrap promise__grid">
          <StoneStack stones={tropical.promises.map((p) => ({ image: p.image, alt: p.alt }))} />
          <div className="promise__text" data-reveal>
            <h2 id="promise-title" data-r>{tropical.promiseTitle}</h2>
            <p className="lead" data-r>{tropical.promiseLead}</p>
            <ul className="promise__list">
              {tropical.promises.map((p) => (
                <li key={p.title} data-r>
                  <h3>{p.title}</h3>
                  <p className="soft">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <VisitCard branch="tropical" title={tropical.findTitle} text={tropical.findText} image="trop-moment-escape-into-the-wild" alt="The jungle path at Sang Spa Tropical" side="left" />
    </>
  );
}
