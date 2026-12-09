'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { scrollToHash } from '@/lib/scrollToHash';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Global motion + layout system, re-run on every route:
 * - [data-reveal] groups: their [data-r] children rise 24px + fade in, staggered 70ms, once.
 *   Content is visible without JS; a 2s failsafe forces anything on screen visible.
 * - [data-ring]: the enso ring settles (rotate + fade) once.
 * - [data-drift]: a photo drifts slightly with scroll (transform only).
 * - [data-print]: receipt rows unmask top-down once (clip-path).
 * - Measures the real footer height into --footer-h for the "last section + footer = one screen" rule.
 */
export default function Motion() {
  const pathname = usePathname();

  // Reload starts at the top; route changes land at the top or at the hash target.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    const footer = document.querySelector('.footer');
    const setH = () => {
      if (footer) document.documentElement.style.setProperty('--footer-h', `${Math.round(footer.getBoundingClientRect().height)}px`);
    };
    setH();
    document.fonts?.ready.then(() => { setH(); ScrollTrigger.refresh(); });
    const ro = new ResizeObserver(() => {
      setH();
      ScrollTrigger.refresh();
    });
    if (footer) ro.observe(footer);
    return () => ro.disconnect();
  }, [pathname]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-reveal]').forEach((group) => {
          const items = group.querySelectorAll('[data-r]');
          if (!items.length) return;
          gsap.from(items, {
            y: 24,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.07,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: group, start: 'top 85%', once: true },
          });
        });
        gsap.utils.toArray('[data-ring]').forEach((ring) => {
          gsap.from(ring, { rotate: -40, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: ring, start: 'top 85%', once: true } });
        });
        gsap.utils.toArray('[data-drift]').forEach((img) => {
          gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
        });
        gsap.utils.toArray('[data-print]').forEach((slip) => {
          gsap.fromTo(slip, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: slip, start: 'top 80%', once: true } });
        });
      });

      // Pinned gallery: the section holds while its photos travel back to their places.
      // The first photo starts covering the whole gallery and shrinks into its slot;
      // the others fly in from further out and settle. Scrubbed to scroll (transform + opacity only).
      mm.add('(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-assemble]').forEach((section) => {
          const grid = section.querySelector('.tags');
          const tiles = gsap.utils.toArray(grid.children);
          if (!tiles.length) return;
          const from = (i) => {
            const g = grid.getBoundingClientRect();
            const r = tiles[i].getBoundingClientRect();
            const dx = g.left + g.width / 2 - (r.left + r.width / 2);
            const dy = g.top + g.height / 2 - (r.top + r.height / 2);
            return { dx, dy, cover: Math.max(g.width / r.width, g.height / r.height) };
          };
          const tl = gsap.timeline({
            defaults: { ease: 'power2.inOut' },
            scrollTrigger: { trigger: section, start: 'top top', end: '+=110%', pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
          });
          tl.from(tiles[0], { x: () => from(0).dx, y: () => from(0).dy, scale: () => from(0).cover, zIndex: 5, duration: 1 }, 0);
          tl.from(tiles.slice(1), {
            x: (i) => -from(i + 1).dx * 0.9,
            y: (i) => -from(i + 1).dy * 0.9,
            scale: 1.35,
            opacity: 0,
            duration: 0.8,
            stagger: 0.05,
          }, 0.25);
          tl.from(grid.querySelectorAll('.tag__strip'), { opacity: 0, duration: 0.3, stagger: 0.03 }, 0.75);
        });
      });

      // Failsafe: nothing on screen may stay hidden (first load, odd layouts, slow devices).
      const t = setTimeout(() => {
        document.querySelectorAll('[data-r], [data-ring], [data-print]').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0 && Number(getComputedStyle(el).opacity) < 1) gsap.set(el, { opacity: 1, y: 0, rotate: 0, clipPath: 'none' });
        });
        ScrollTrigger.refresh();
      }, 2000);
      document.documentElement.classList.add('js-motion');
      return () => {
        clearTimeout(t);
        mm.revert();
      };
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  // Route change: go to top, or to the hash target under the header.
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && document.getElementById(decodeURIComponent(hash.slice(1)))) {
      // Arriving on a section: jump there, and once more after layout settles (fonts, router scroll).
      requestAnimationFrame(() => scrollToHash(hash, 'instant'));
      const t = setTimeout(() => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        const top = el?.getBoundingClientRect().top ?? 0;
        if (Math.abs(top) > 120) scrollToHash(hash, 'instant');
      }, 450);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
