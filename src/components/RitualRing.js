'use client';
import Link from 'next/link';
import { useState } from 'react';
import PhotoSwap from './PhotoSwap';

const R = 86;
const C = 2 * Math.PI * R;
const MAX_SEGMENTS = 7;

/** Total time shown in the centre: the menu's own duration label, or the hours in the course name. */
export function durationOf(item) {
  if (item.duration) return item.duration.toLowerCase();
  const m = item.name.match(/(\d+)\s*Hours/i);
  return m ? `${m[1]} hours` : '';
}

/** Segments from the menu's own step minutes; one full ring when the steps carry no minutes. */
export function segmentsOf(item) {
  const timed = item.steps.filter((s) => s.min);
  if (!timed.length) return [{ label: item.name, min: null, len: C, offset: 0 }];
  const total = timed.reduce((a, s) => a + s.min, 0);
  const gap = timed.length > 1 ? 7 : 0;
  let start = 0;
  return timed.map((s) => {
    const full = (s.min / total) * C;
    const seg = { label: s.label, min: s.min, len: Math.max(0, full - gap), offset: -(start + gap / 2) };
    start += full;
    return seg;
  });
}

/** The logo's enso ring around a data ring whose segments are the ritual's minutes. */
export function RitualRing({ item, active = -1, size = 'md' }) {
  const segs = segmentsOf(item);
  return (
    <div className={`ring ring--${size}`}>
      <img src="/img/enso-ring-800.webp" alt="" className="ring__enso" width="800" height="780" aria-hidden="true" />
      <svg viewBox="0 0 240 240" className="ring__svg" aria-hidden="true">
        <circle cx="120" cy="120" r={R} className="ring__track" />
        {Array.from({ length: MAX_SEGMENTS }, (_, i) => {
          const s = segs[i];
          return (
            <circle
              key={i}
              cx="120" cy="120" r={R}
              className={`ring__seg${i === active ? ' is-active' : ''}`}
              style={{ strokeDasharray: `${s ? s.len : 0} ${C}`, strokeDashoffset: s ? s.offset : 0, opacity: s ? 1 : 0 }}
            />
          );
        })}
      </svg>
      <div className="ring__centre" key={item.id}>
        <span className="ring__time">{durationOf(item)}</span>
        <span className="ring__price num">{item.price}</span>
      </div>
    </div>
  );
}

/** Photo + ring + the ritual written minute by minute + one action. Used by the home preview and both menus. */
export function RitualPanel({ item, branch, sizes = '(min-width: 1000px) 40vw, 92vw', className = '', fallbackImage }) {
  const [active, setActive] = useState(-1);
  const segs = segmentsOf(item);
  const timed = segs[0].min !== null;
  const image = item.image || fallbackImage;
  return (
    <div className={`ritual ${className}`}>
      {image ? <PhotoSwap name={image} alt={item.name} sizes={sizes} className="ritual__photo" /> : null}
      <div className="ritual__body">
        <RitualRing item={item} active={active} />
        <div className="ritual__info" aria-live="polite">
          <h3 className="ritual__name">{item.name}</h3>
          {timed ? (
            <ul className="ritual__steps">
              {segs.map((s, i) => (
                <li key={s.label + i} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(-1)} className={i === active ? 'is-active' : ''}>
                  <span>{s.label}</span>
                  <span className="num">{s.min} mins</span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="ritual__steps ritual__steps--plain">
              {item.steps.map((s) => (
                <li key={s.label}><span>{s.label}</span></li>
              ))}
            </ul>
          )}
          {item.extra?.map((x) => <p key={x} className="small soft">{x.replace(/^\u2726\s*/, '')}</p>)}
          <Link href={`/reserve?branch=${branch}&t=${item.id}`} prefetch={false} className="btn btn--gold ritual__cta">
            Reserve This Ritual
          </Link>
        </div>
      </div>
    </div>
  );
}
