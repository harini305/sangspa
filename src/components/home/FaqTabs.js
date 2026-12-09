'use client';
import { useId, useRef, useState } from 'react';
import PhotoSwap from '../PhotoSwap';
import { faq } from '@/data/site';

const PHOTOS = [
  { name: 'trop-fac-1-loby-sst', alt: 'The reception at Sang Spa Tropical' },
  { name: 'moment-dsc05895', alt: 'A therapist massaging a guest’s back' },
  { name: 'ubud-4-single-room-ssy', alt: 'A private treatment room prepared with fresh linen' },
  { name: 'trop-fac-4-single-room-sst', alt: 'A treatment room at Sang Spa Tropical' },
  { name: 'home-menu-traditional-balinese-massage-1', alt: 'A smiling guest during a massage' },
];

/** Questions filed like index cards: tabs step along the card's top edge; one card open at a time. */
export default function FaqTabs() {
  const [i, setI] = useState(0);
  const uid = useId();
  const refs = useRef([]);
  const onKey = (e) => {
    let n = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % faq.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + faq.length) % faq.length;
    if (n !== null) {
      e.preventDefault();
      setI(n);
      refs.current[n]?.focus();
    }
  };
  return (
    <div className="faqtabs">
      <div className="faqtabs__tabs" role="tablist" aria-label="Questions" onKeyDown={onKey}>
        {faq.map((f, k) => (
          <button
            key={f.topic}
            ref={(el) => (refs.current[k] = el)}
            type="button"
            role="tab"
            id={`${uid}-t${k}`}
            aria-selected={i === k}
            aria-controls={`${uid}-p`}
            tabIndex={i === k ? 0 : -1}
            className="faqtabs__tab"
            onClick={() => setI(k)}
          >
            {f.topic}
          </button>
        ))}
      </div>
      <div id={`${uid}-p`} role="tabpanel" aria-labelledby={`${uid}-t${i}`} className="faqtabs__card">
        <div className="faqtabs__text" key={i}>
          <h3>{faq[i].q}</h3>
          <p>{faq[i].a}</p>
        </div>
        <PhotoSwap name={PHOTOS[i].name} alt={PHOTOS[i].alt} sizes="(min-width: 900px) 30vw, 90vw" className="faqtabs__photo" />
      </div>
    </div>
  );
}
