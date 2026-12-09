import images from '@/data/images.json';

/** Responsive <img> for a processed original asset (public/img/<name>-<size>.webp). */
export default function Img({ name, alt, sizes = '100vw', className, priority = false, style, ...rest }) {
  const meta = images[name];
  if (!meta) throw new Error(`Unknown image: ${name}`);
  const list = meta.sizes;
  const largest = list[list.length - 1];
  const srcSet = list.map((s) => `/img/${name}-${s}.webp ${Math.min(s, meta.w)}w`).join(', ');
  return (
    <img
      src={`/img/${name}-${largest}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={meta.w}
      height={meta.h}
      alt={alt}
      className={className}
      style={style}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      {...rest}
    />
  );
}

export function imgSrc(name, size = 1600) {
  const meta = images[name];
  const s = meta.sizes.includes(size) ? size : meta.sizes[meta.sizes.length - 1];
  return `/img/${name}-${s}.webp`;
}
