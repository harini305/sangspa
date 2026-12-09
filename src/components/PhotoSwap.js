'use client';
import { useEffect, useRef, useState } from 'react';
import Img from './Img';

/**
 * Crossfades between photos without loading every option up front:
 * the old photo stays underneath until the new one has loaded, then the new one fades in (opacity only).
 */
export default function PhotoSwap({ name, alt, sizes, className = '', priority = false }) {
  const [layers, setLayers] = useState([{ name, alt, id: 0, shown: true }]);
  const nextId = useRef(1);

  useEffect(() => {
    setLayers((ls) => (ls[ls.length - 1].name === name ? ls : [...ls.slice(-1), { name, alt, id: nextId.current++, shown: false }]));
  }, [name, alt]);

  const reveal = (id) => setLayers((ls) => ls.map((l) => (l.id === id ? { ...l, shown: true } : l)));
  const cleanup = (id) => setLayers((ls) => (ls[ls.length - 1].id === id && ls.length > 1 ? ls.slice(-1) : ls));

  return (
    <div className={`swap ${className}`}>
      {layers.map((l, i) =>
        l.name ? (
          <Img
            key={l.id}
            name={l.name}
            alt={i === layers.length - 1 ? l.alt : ''}
            aria-hidden={i === layers.length - 1 ? undefined : true}
            sizes={sizes}
            priority={priority && l.id === 0}
            className={`swap__img${l.shown ? ' is-shown' : ''}`}
            ref={(el) => {
              if (el && !l.shown && el.complete && el.naturalWidth) requestAnimationFrame(() => reveal(l.id));
            }}
            onLoad={() => !l.shown && reveal(l.id)}
            onTransitionEnd={() => cleanup(l.id)}
          />
        ) : null
      )}
    </div>
  );
}
