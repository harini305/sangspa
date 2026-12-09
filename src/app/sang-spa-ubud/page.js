import Link from 'next/link';
import HeadingStub from '@/components/HeadingStub';
import TagTiles from '@/components/TagTiles';
import MenuExplorer from '@/components/MenuExplorer';
import DragStrip from '@/components/DragStrip';
import VisitCard from '@/components/VisitCard';
import menus from '@/data/menus.json';
import { ubud, contact } from '@/data/site';

export const metadata = {
  title: 'Sang Spa Ubud',
  description: 'Sang Spa Ubud on Jl. Jembawan: a calm space to rest, recharge, and reset in Ubud. Full treatment menu with prices, facilities and location.',
};

export default function UbudPage() {
  const b = contact.branches.ubud;
  return (
    <>
      <HeadingStub
        title={ubud.title}
        lead={ubud.lead}
        next="var(--forest)"
        side={
          <>
            <p className="stub__addr">{b.address}</p>
            <Link href="/reserve?branch=ubud" prefetch={false} className="btn btn--forest">Reserve at Ubud</Link>
          </>
        }
      />

      <section className="sec t-forest ubud-sanct" aria-labelledby="ubud-sanct-title">
        <div className="wrap ubud-sanct__grid">
          <div className="ubud-sanct__text" data-reveal>
            <h2 id="ubud-sanct-title" data-r>{ubud.sanctuaryTitle}</h2>
            <p className="lead" data-r>{ubud.sanctuaryLead}</p>
            <ul className="values" data-r>
              {ubud.standard.map((v) => (
                <li key={v.title}>
                  <h3>{v.title}</h3>
                  <p className="soft">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <TagTiles
            items={ubud.facilities.map((f) => ({ image: f.image, alt: `${f.name} at Sang Spa Ubud`, name: f.name, line: f.line }))}
            cols={3}
            sizes="(min-width: 900px) 20vw, 50vw"
          />
        </div>
      </section>

      <section id="menu" className="sec t-sand menu-sec" aria-labelledby="ubud-menu-title">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="ubud-menu-title" data-r>{ubud.menuTitle}</h2>
            <p className="lead" data-r>{ubud.menuLead} Choose a ritual and the ring shows how its minutes are spent.</p>
          </div>
          <MenuExplorer menu={menus.ubud} branch="ubud" fallbackImage="ubud-dsc04054" />
        </div>
      </section>

      <section className="sec t-forest moments-sec" aria-labelledby="ubud-moments-title">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2 id="ubud-moments-title" data-r>Moments at Sang Spa</h2>
            <p className="lead soft" data-r>Drag or swipe through the sanctuary. Select a photo to see it larger.</p>
          </div>
        </div>
        <DragStrip images={ubud.moments} alts={ubud.momentsAlt} label="Photos of Sang Spa Ubud" />
      </section>

      <VisitCard branch="ubud" title={ubud.findTitle} text={ubud.findText} image="ubud-2-garden-ssy" alt="The garden at Sang Spa Ubud" side="right" />
    </>
  );
}
