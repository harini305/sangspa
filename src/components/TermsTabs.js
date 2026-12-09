'use client';
import { useId, useRef, useState } from 'react';
import { terms } from '@/data/site';

/** The five policy sections as a vertical tab index beside one readable panel (keeps the page to one screen). */
export default function TermsTabs() {
  const [i, setI] = useState(0);
  const uid = useId();
  const refs = useRef([]);
  const s = terms.sections[i];
  const onKey = (e) => {
    let n = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % terms.sections.length;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + terms.sections.length) % terms.sections.length;
    if (n !== null) { e.preventDefault(); setI(n); refs.current[n]?.focus(); }
  };
  return (
    <div className="terms__grid fit-grow">
      <div className="terms__index pin-panel" role="tablist" aria-orientation="vertical" aria-label="Policy sections" onKeyDown={onKey}>
        {terms.sections.map((x, k) => (
          <button
            key={x.id}
            ref={(el) => (refs.current[k] = el)}
            type="button"
            role="tab"
            id={`${uid}-t${k}`}
            aria-selected={i === k}
            aria-controls={`${uid}-p`}
            tabIndex={i === k ? 0 : -1}
            className="terms__tab"
            onClick={() => setI(k)}
          >
            <span className="num">{k + 1}.</span> {x.title}
          </button>
        ))}
      </div>
      <div id={`${uid}-p`} role="tabpanel" aria-labelledby={`${uid}-t${i}`} className="terms__panel sheet" key={s.id}>
        <h2>{i + 1}. {s.title}</h2>
        {s.text ? <p>{s.text}</p> : null}
        {s.items ? (
          <dl className="terms__items">
            {s.items.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{k === 'Email' ? <a className="text-link" href={`mailto:${v}`}>{v}</a> : k.startsWith('WhatsApp') ? <a className="text-link" href="https://wa.me/6281246113339">{v}</a> : v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {s.after ? <p className="soft">{s.after}</p> : null}
      </div>
    </div>
  );
}
