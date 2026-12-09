import Link from 'next/link';
import { home } from '@/data/site';

/** 100svh cinematic hero: the source's own film (rice terraces → massage → scrub → flower bath) and a paper menu card. */
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero__poster"
        src="/img/hero-poster-1920.webp"
        srcSet="/img/hero-poster-960.webp 960w, /img/hero-poster-1920.webp 1920w"
        sizes="100vw"
        alt=""
        width="1920"
        height="1080"
        fetchPriority="high"
      />
      <video className="hero__video" autoPlay muted loop playsInline preload="auto" poster="/img/hero-poster-1920.webp" aria-hidden="true" tabIndex={-1}>
        <source src="/video/hero-1280.mp4" type="video/mp4" media="(max-width: 900px)" />
        <source src="/video/hero-1920.mp4" type="video/mp4" />
      </video>
      <div className="hero__card" data-reveal>
        <h1 id="hero-title" data-r>{home.title}</h1>
        <p className="lead" data-r>{home.lead}</p>
        <div className="btns" data-r>
          <Link href="/reserve" prefetch={false} className="btn btn--forest">Reserve</Link>
          <Link href="/#rituals" prefetch={false} className="btn btn--line">View Rituals</Link>
        </div>
      </div>
    </section>
  );
}
