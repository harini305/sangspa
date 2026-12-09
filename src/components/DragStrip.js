'use client';
import { useRef } from 'react';
import Img from './Img';
import { useLightbox } from './Lightbox';

/**
 * A strip of equal portrait photos: scroll-snap on touch and trackpad, mouse drag with momentum on desktop,
 * keyboard scroll when focused, click opens the lightbox. No arrow buttons.
 */
export default function DragStrip({ images, alts, label }) {
  const ref = useRef(null);
  const drag = useRef(null);
  const { open, view } = useLightbox(images.map((image, i) => ({ image, alt: alts[i] })));

  const onDown = (e) => {
    if (e.pointerType !== 'mouse') return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false, t: performance.now(), v: 0 };
    ref.current.classList.add('is-dragging');
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    const now = performance.now();
    d.v = (ref.current.scrollLeft - (d.left - dx)) / Math.max(1, now - d.t);
    d.t = now;
    ref.current.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    const d = drag.current;
    if (!d) return;
    ref.current.classList.remove('is-dragging');
    if (Math.abs(d.v) > 0.11) ref.current.scrollBy({ left: -d.v * 260, behavior: 'smooth' });
    setTimeout(() => (drag.current = null), 0);
  };

  return (
    <>
      <div
        ref={ref}
        className="strip"
        tabIndex={0}
        role="region"
        aria-label={label}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        data-reveal
      >
        {images.map((name, i) => (
          <button
            key={name}
            type="button"
            className="strip__item"
            data-r
            aria-label={`View photo: ${alts[i]}`}
            onClick={(e) => {
              if (drag.current?.moved) { e.preventDefault(); return; }
              open(i);
            }}
          >
            <Img name={name} alt={alts[i]} sizes="(min-width: 900px) 24vw, 66vw" draggable={false} />
          </button>
        ))}
      </div>
      {view}
    </>
  );
}
