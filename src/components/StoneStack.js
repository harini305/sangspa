import Img from './Img';

/** Three oval photos stacked like the logo's stones (small on top, largest at the base). */
export default function StoneStack({ stones, withRing = false, className = '' }) {
  return (
    <div className={`stones${withRing ? ' stones--ring' : ''} ${className}`} data-reveal>
      {withRing ? <img src="/img/enso-ring-800.webp" alt="" className="stones__ring" width="800" height="780" aria-hidden="true" data-ring /> : null}
      {stones.map((s, i) => (
        <figure key={s.image} className={`stone stone--${i + 1}`} data-r>
          <Img name={s.image} alt={s.alt} sizes="(min-width: 900px) 34vw, 80vw" />
          {s.label ? <figcaption className="stone__label">{s.label}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}
