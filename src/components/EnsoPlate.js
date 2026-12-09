import Img from './Img';

/** A round photo framed by the logo's gold brush ring. */
export default function EnsoPlate({ name, alt, sizes = '(min-width: 900px) 36vw, 80vw', className = '' }) {
  return (
    <figure className={`enso ${className}`}>
      <Img name={name} alt={alt} sizes={sizes} className="enso__img" />
      <img src="/img/enso-ring-800.webp" alt="" className="enso__ring" width="800" height="780" aria-hidden="true" data-ring />
    </figure>
  );
}
