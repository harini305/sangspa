'use client';
import Link from 'next/link';
import { useState } from 'react';
import { RitualPanel, durationOf } from '../RitualRing';

/** Home preview of the Ritual Ring with the Ubud menu's first category. */
export default function RitualPreview({ category, branch }) {
  const [sel, setSel] = useState(category.items[0].id);
  const item = category.items.find((i) => i.id === sel);
  return (
    <div className="preview">
      <RitualPanel item={item} branch={branch} className="preview__panel" sizes="(min-width: 1000px) 34vw, 92vw" />
      <div className="preview__list sheet" data-reveal>
        <h3 className="preview__cat" data-r>{category.name}</h3>
        <ul>
          {category.items.map((it) => (
            <li key={it.id} data-r>
              <button
                type="button"
                className={`preview__row${it.id === sel ? ' is-on' : ''}`}
                aria-pressed={it.id === sel}
                onClick={() => setSel(it.id)}
                onMouseEnter={() => setSel(it.id)}
                onFocus={() => setSel(it.id)}
              >
                <span className="preview__name">{it.name}</span>
                <span className="num">{durationOf(it)}</span>
                <span className="num preview__price">{it.price}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="preview__links" data-r>
          <Link href="/sang-spa-ubud#menu" prefetch={false} className="btn btn--forest">Sang Spa Ubud Menu</Link>
          <Link href="/sang-spa-tropical#menu" prefetch={false} className="btn btn--line">Sang Spa Tropical Menu</Link>
        </div>
      </div>
    </div>
  );
}
