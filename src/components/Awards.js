'use client';
import Img from './Img';
import { useLightbox } from './Lightbox';

/** Award certificates shown at their native size on paper mats (the originals are only ~230px wide). Static: no marquee. */
export default function Awards({ ids }) {
  const { open, view } = useLightbox(ids.map((id) => ({ image: id, alt: 'Sang Spa award certificate' })));
  return (
    <>
      <ul className="awards" data-reveal>
        {ids.map((id, i) => (
          <li key={id} data-r>
            <button type="button" className="awards__mat" onClick={() => open(i)} aria-label={`View award certificate ${i + 1}`}>
              <Img name={id} alt="Sang Spa award certificate" sizes="160px" className="awards__img" />
            </button>
          </li>
        ))}
      </ul>
      {view}
    </>
  );
}
