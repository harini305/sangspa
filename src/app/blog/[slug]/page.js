import Link from 'next/link';
import { notFound } from 'next/navigation';
import Img from '@/components/Img';
import articles from '@/data/articles.json';

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.description } : {};
}

/** Internal links in article text are written as [text](/route). */
function Rich({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((p, i) => {
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <Link key={i} href={m[2]} prefetch={false} className="text-link">{m[1]}</Link> : p;
  });
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const others = articles.filter((x) => x.slug !== slug).slice(0, 2);

  return (
    <>
      <article className="sec t-paper article" aria-labelledby="article-title">
        <div className="wrap article__grid">
          <header className="article__head">
            <p className="small soft"><span>{a.date}</span>, <span>{a.readTime}</span></p>
            <h1 id="article-title">{a.title}</h1>
            <Img name={a.cover} alt={a.title} sizes="(min-width: 900px) 60vw, 92vw" className="article__cover" priority />
          </header>
          <div className="article__body">
            {a.blocks.map((b, i) => {
              if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>;
              if (b.type === 'note') return <p key={i} className="small soft">{b.text}</p>;
              if (b.type === 'img') return <Img key={i} name={b.slug} alt={b.alt || ''} sizes="(min-width: 900px) 44vw, 92vw" className="article__img" />;
              if (b.type === 'list') {
                if (b.items.length === 1 && b.items[0].length < 48) return <h3 key={i}>{b.items[0]}</h3>;
                return <ul key={i}>{b.items.map((it, k) => <li key={k}><Rich text={it} /></li>)}</ul>;
              }
              return <p key={i}><Rich text={b.text} /></p>;
            })}
          </div>
          <aside className="article__aside">
            <div className="article__card sheet">
              <h2>Reserve Your Ritual</h2>
              <p className="soft">Choose Sang Spa Ubud or Sang Spa Tropical and send your request by WhatsApp or email.</p>
              <Link href="/reserve" prefetch={false} className="btn btn--forest">Reserve</Link>
            </div>
          </aside>
        </div>
      </article>

      <section className="sec t-forest fit more" aria-labelledby="more-title">
        <div className="wrap">
          <div className="more__grid fit-grow">
            <div className="more__head" data-reveal>
              <h2 id="more-title" data-r>Continue Reading</h2>
              <Link href="/blog" prefetch={false} className="btn btn--gold" data-r>All Stories</Link>
            </div>
            {others.map((o) => (
              <Link key={o.slug} href={`/blog/${o.slug}`} prefetch={false} className="more__card">
                <span className="more__media"><Img name={o.cover} alt={o.title} sizes="(min-width: 900px) 34vw, 92vw" /></span>
                <span className="more__meta small">{o.date}, {o.readTime}</span>
                <span className="more__title">{o.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
