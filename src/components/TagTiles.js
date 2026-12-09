'use client';
import Img from './Img';
import { useLightbox } from './Lightbox';

/**
 * Photos with a swing-tag label strip attached (name + one real fact). Every tile shares one size;
 * strips rotate through palette pairs. Click opens the lightbox.
 */
export default function TagTiles({ items, cols = 4, sizes = '(min-width: 900px) 25vw, 50vw', className = '', reveal = true }) {
  const { open, view } = useLightbox(items.map((t) => ({ image: t.image, alt: t.alt, caption: t.name })));
  return (
    <>
      <ul className={`tags tags--${cols} ${className}`} data-reveal={reveal ? true : undefined}>
        {items.map((t, i) => (
          <li key={t.image + i} className="tag" data-r>
            <button type="button" className="tag__btn" onClick={() => open(i)} aria-label={`View photo: ${t.alt}`}>
              <span className="tag__media"><Img name={t.image} alt={t.alt} sizes={sizes} /></span>
              <span className="tag__strip">
                <span className="tag__name">{t.name}</span>
                {t.dur || t.price ? (
                  <span className="tag__meta num"><span>{t.dur}</span><span>{t.price}</span></span>
                ) : (
                  <span className="tag__meta tag__meta--line">{t.line}</span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {view}
    </>
  );
}
