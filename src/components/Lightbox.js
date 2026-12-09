'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { imgSrc } from './Img';
import images from '@/data/images.json';

/**
 * Native <dialog> lightbox: focus is trapped by the browser, Esc closes,
 * Left/Right keys and swipe step through, Previous/Next are text buttons (no arrow symbols).
 */
export function useLightbox(items) {
  const [index, setIndex] = useState(-1);
  const open = useCallback((i) => setIndex(i), []);
  const close = useCallback(() => setIndex(-1), []);
  const view = <LightboxView items={items} index={index} setIndex={setIndex} onClose={close} />;
  return { open, view };
}

function LightboxView({ items, index, setIndex, onClose }) {
  const ref = useRef(null);
  const touch = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index >= 0 && !d.open) {
      openerRef.current = document.activeElement;
      d.showModal();
    }
    if (index < 0 && d.open) {
      d.close();
      openerRef.current?.focus?.();
    }
  }, [index]);

  const step = (dir) => setIndex((i) => (i + dir + items.length) % items.length);
  const item = index >= 0 ? items[index] : null;

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Photo viewer"
      onClose={onClose}
      onCancel={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      {item ? (
        <figure className="lightbox__fig">
          <img key={item.image} src={imgSrc(item.image, 1600)} alt={item.alt} className="lightbox__img" width={images[item.image]?.w} height={images[item.image]?.h} />
          <figcaption className="lightbox__cap">
            <span>{item.caption || item.alt}</span>
            <span className="num">{index + 1} / {items.length}</span>
          </figcaption>
        </figure>
      ) : null}
      {items.length > 1 ? (
        <div className="lightbox__nav">
          <button type="button" className="btn btn--line" onClick={() => step(-1)}>Previous</button>
          <button type="button" className="btn btn--line" onClick={() => step(1)}>Next</button>
        </div>
      ) : null}
      <button type="button" className="btn btn--paper lightbox__close" onClick={onClose}>Close</button>
    </dialog>
  );
}
