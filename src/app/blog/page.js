import articles from '@/data/articles.json';
import JournalList from '@/components/JournalList';

export const metadata = {
  title: 'Wisdom',
  description: 'Stories of wellbeing from Sang Spa in Ubud: Balinese massage, wellness in Ubud, and rest.',
};

export default function BlogPage() {
  const excerpt = (a) => {
    if (a.description && !/^Sang Spa\s*[-–]/.test(a.description)) return a.description;
    const p = a.blocks.find((b) => b.type === 'p');
    return p ? p.text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') : '';
  };
  const list = articles.map((a) => ({ slug: a.slug, title: a.title, date: a.date, readTime: a.readTime, description: excerpt(a), cover: a.cover }));
  return (
    <section className="sec t-paper fit journal" aria-labelledby="journal-title">
      <div className="wrap">
        <JournalList articles={list} />
      </div>
    </section>
  );
}
