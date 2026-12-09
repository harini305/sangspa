import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="sec t-paper fit notfound" aria-labelledby="nf-title">
      <div className="wrap">
        <div className="notfound__grid fit-grow">
          <div className="notfound__ring" aria-hidden="true">
            <img src="/img/enso-ring-800.webp" alt="" width="800" height="780" loading="lazy" data-ring />
            <img src="/img/logo-mark-192.webp" alt="" width="192" height="192" loading="lazy" className="notfound__mark" />
          </div>
          <div className="notfound__text">
            <h1 id="nf-title">This Page Has Moved On</h1>
            <p className="lead">The page you were looking for is not here. Our rituals, sanctuaries and reservations are one step away.</p>
            <div className="btns">
              <Link href="/" prefetch={false} className="btn btn--forest">Home</Link>
              <Link href="/reserve" prefetch={false} className="btn btn--line">Reserve</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
