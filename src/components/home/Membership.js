'use client';
import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import Img from '../Img';
import { membership } from '@/data/site';

/** Eling Circle / Eling Passport tabs. Type your name and it appears on the member card. */
export default function Membership() {
  const [tab, setTab] = useState(0);
  const [name, setName] = useState('');
  const uid = useId();
  const tabsRef = useRef([]);
  const p = membership.programs[tab];

  const onKey = (e) => {
    const n = membership.programs.length;
    let next = null;
    if (e.key === 'ArrowRight') next = (tab + 1) % n;
    if (e.key === 'ArrowLeft') next = (tab - 1 + n) % n;
    if (next !== null) {
      e.preventDefault();
      setTab(next);
      tabsRef.current[next]?.focus();
    }
  };

  return (
    <div className="member">
      <div className="member__tabs" role="tablist" aria-label="Membership programme" onKeyDown={onKey}>
        {membership.programs.map((m, i) => (
          <button
            key={m.key}
            ref={(el) => (tabsRef.current[i] = el)}
            type="button"
            role="tab"
            id={`${uid}-tab-${i}`}
            aria-selected={tab === i}
            aria-controls={`${uid}-panel`}
            tabIndex={tab === i ? 0 : -1}
            className="member__tab"
            onClick={() => setTab(i)}
          >
            {m.tab}
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`} className={`member__panel member__panel--${p.key}`}>
        <div className="member__visual">
          <Img name={p.image} alt="" sizes="(min-width: 900px) 40vw, 92vw" className="member__photo" key={p.image} />
          <div className={`mcard mcard--${p.key}`} aria-label={`${p.name} member card preview`}>
            <div className="mcard__top">
              <img src="/img/logo-mark-96.webp" alt="" width="40" height="40" />
              <span className="mcard__prog">{p.name}</span>
            </div>
            <span className="mcard__type">{p.cardType}</span>
            <span className="mcard__label">Member Name</span>
            <span className="mcard__name">{name.trim() || 'Your Name Here'}</span>
            <span className="mcard__no num">{p.cardNo}</span>
          </div>
          <label className="member__input">
            <span>Type your name to see it on the card</span>
            <input type="text" name="member-name" value={name} maxLength={28} autoComplete="name" onChange={(e) => setName(e.target.value)} placeholder="Your name…" />
          </label>
        </div>

        <div className="member__tiers">
          <p className="member__quote">{p.quote}</p>
          {p.tiers.map((t) => (
            <article key={t.id} className={`tier${t.badge ? ' tier--featured' : ''}`}>
              <div className="tier__head">
                <h3>{t.name}</h3>
                <span className="tier__kind">{t.kind}{t.badge ? `, ${t.badge}` : ''}</span>
              </div>
              <p className="tier__text">{t.text}</p>
              <ul className="tier__perks">
                {t.perks.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <div className="tier__foot">
                <span className="tier__price">Price on enquiry</span>
                <Link
                  href={`/reserve?topic=membership&plan=${t.id}${name.trim() ? `&name=${encodeURIComponent(name.trim())}` : ''}`}
                  prefetch={false}
                  className={`btn ${t.badge ? 'btn--gold' : 'btn--forest'}`}
                >
                  {t.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
