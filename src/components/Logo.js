import Link from 'next/link';

/** The original mark + the live "sang spa" wordmark in the logo font (as on the source site). */
export default function Logo({ tone = 'gold', onClick }) {
  return (
    <Link href="/" prefetch={false} className={`logo logo--${tone}`} aria-label="Sang Spa home" onClick={onClick}>
      <img src="/img/logo-mark-96.webp" srcSet="/img/logo-mark-96.webp 1x, /img/logo-mark-192.webp 2x" width="44" height="44" alt="" className="logo__mark" />
      <span className="logo__word" translate="no">sang spa</span>
    </Link>
  );
}
