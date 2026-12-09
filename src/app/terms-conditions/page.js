import Link from 'next/link';
import HeadingStub from '@/components/HeadingStub';
import TermsTabs from '@/components/TermsTabs';
import Img from '@/components/Img';
import { terms, contact } from '@/data/site';

export const metadata = {
  title: 'Terms & Conditions',
  description: 'Sang Spa terms of service and booking policies: cancellation, arrival, communication channels, refunds and force majeure.',
};

export default function TermsPage() {
  const { ubud, tropical } = contact.branches;
  return (
    <>
      <HeadingStub title={terms.title} lead={terms.lead} next="var(--sand)" side={<p className="stub__intro">{terms.intro}</p>} />
      <section className="sec t-sand terms" aria-label="Policies">
        <div className="wrap">
          <TermsTabs />
        </div>
      </section>
      <section className="sec fit cta-band" aria-labelledby="terms-cta">
        <Img name="trop-fac-1-loby-sst" alt="The reception at Sang Spa Tropical" sizes="100vw" className="cta-band__bg" />
        <div className="wrap">
          <div className="cta-band__card sheet" data-reveal>
            <h2 id="terms-cta" data-r>Questions About a Booking?</h2>
            <p data-r>Requests about cancellations, rescheduling or our policies are recognised through our official channels.</p>
            <ul className="cta-band__list" data-r>
              <li><span>{ubud.name}</span><a className="text-link" href={`https://wa.me/${ubud.wa}`}>{ubud.phone}</a></li>
              <li><span>{tropical.name}</span><a className="text-link" href={`https://wa.me/${tropical.wa}`}>{tropical.phone}</a></li>
              <li><span>Email</span><a className="text-link" href={`mailto:${contact.email}`}>{contact.email}</a></li>
            </ul>
            <div className="btns" data-r>
              <Link href="/reserve" prefetch={false} className="btn btn--forest">Reserve</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
