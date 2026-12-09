'use client';
import { useState } from 'react';
import PhotoSwap from './PhotoSwap';

/** A list of places; hover, focus or tap swaps one shared photo frame (opacity crossfade only). */
export default function HoverSwapList({ items }) {
  const [i, setI] = useState(0);
  return (
    <div className="hswap">
      <ul className="hswap__list" data-reveal>
        {items.map((it, k) => (
          <li key={it.name} data-r>
            <button
              type="button"
              className={`hswap__row${k === i ? ' is-on' : ''}`}
              aria-pressed={k === i}
              onMouseEnter={() => setI(k)}
              onFocus={() => setI(k)}
              onClick={() => setI(k)}
            >
              <span className="hswap__name">{it.name}</span>
              <span className="hswap__line">{it.line}</span>
            </button>
          </li>
        ))}
      </ul>
      <PhotoSwap name={items[i].image} alt={`${items[i].name}: ${items[i].line}`} sizes="(min-width: 900px) 55vw, 92vw" className="hswap__frame" />
    </div>
  );
}
