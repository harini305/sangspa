'use client';
import Link from 'next/link';
import { useState } from 'react';
import PhotoSwap from './PhotoSwap';

/** Editorial list: hovering or focusing a story shows its own photo in one shared frame. */
export default function JournalList({ articles }) {
  const [i, setI] = useState(0);
  const a = articles[i];
  return (
    <div className="journal__grid fit-grow">
      <div className="journal__lead">
        <h1 id="journal-title">Stories of Wellbeing</h1>
        <PhotoSwap name={a.cover} alt={a.title} sizes="(min-width: 900px) 46vw, 92vw" className="journal__frame" priority />
      </div>
      <ol className="journal__list" data-reveal>
        {articles.map((x, k) => (
          <li key={x.slug} data-r>
            <Link
              href={`/blog/${x.slug}`}
              prefetch={false}
              className={`journal__row${k === i ? ' is-on' : ''}`}
              onMouseEnter={() => setI(k)}
              onFocus={() => setI(k)}
            >
              <span className="journal__meta small"><span>{x.date}</span><span>{x.readTime}</span></span>
              <span className="journal__title">{x.title}</span>
              <span className="journal__desc soft">{x.description}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
