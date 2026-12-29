import React, { useCallback, useEffect, useRef, useState } from 'react';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';

const Arrow = ({ direction, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={direction === 'previous' ? 'Vorige foto' : 'Volgende foto'}
    className={`flex absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 items-center justify-center rounded-full bg-white text-vat-purple border-2 border-vat-purple hover:border-vat-subtext shadow-soft transition-all duration-300 hover:scale-105 ${
      direction === 'previous' ? 'left-2 md:left-3' : 'right-2 md:right-3'
    }`}
  >
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={direction === 'previous' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'}
      />
    </svg>
  </button>
);

// Scroll positions where the row can stop: one per photo, until the last photo is in view
const getStops = (list) => {
  const maxScroll = list.scrollWidth - list.clientWidth;
  const start = list.getBoundingClientRect().left - list.scrollLeft;
  const stops = [...list.children].map((photo) =>
    Math.min(Math.round(photo.getBoundingClientRect().left - start), maxScroll)
  );
  return stops.filter((stop, index) => index === 0 || stop > stops[index - 1] + 4);
};

/**
 * Row of photos that visitors can browse with the arrows, by swiping or with the arrow keys.
 * All photos get the same height and keep their own proportions, so nothing is cropped.
 * `photos` is the `fotos` list from the CMS; without photos this renders nothing.
 */
const PhotoCarousel = ({ photos, title }) => {
  const images = (photos || []).map((photo) => photo && getImage(photo)).filter(Boolean);
  const listRef = useRef(null);
  const [scrollable, setScrollable] = useState({ previous: false, next: false });
  const [dots, setDots] = useState({ count: 0, active: 0 });

  const updateScrollable = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const previous = list.scrollLeft > 4;
    const next = list.scrollLeft + list.clientWidth < list.scrollWidth - 4;
    const stops = getStops(list);
    const active = stops.reduce(
      (nearest, stop, index) =>
        Math.abs(stop - list.scrollLeft) < Math.abs(stops[nearest] - list.scrollLeft) ? index : nearest,
      0
    );
    setDots((current) =>
      current.count === stops.length && current.active === active ? current : { count: stops.length, active }
    );
    setScrollable((current) =>
      current.previous === previous && current.next === next ? current : { previous, next }
    );
  }, []);

  useEffect(() => {
    updateScrollable();
    window.addEventListener('resize', updateScrollable);
    return () => window.removeEventListener('resize', updateScrollable);
  }, [updateScrollable, images.length]);

  if (images.length === 0) return null;

  // One photo at a time
  const scroll = (direction) => {
    const list = listRef.current;
    const stops = getStops(list);
    const target =
      direction > 0
        ? stops.find((stop) => stop > list.scrollLeft + 4)
        : stops.reverse().find((stop) => stop < list.scrollLeft - 4);
    if (target !== undefined) list.scrollTo({ left: target, behavior: 'smooth' });
  };

  const canScroll = scrollable.previous || scrollable.next;

  return (
    <div role="region" aria-label={`Foto's ${title}`}>
      <div className="relative">
        {scrollable.previous && <Arrow direction="previous" onClick={() => scroll(-1)} />}
        {scrollable.next && <Arrow direction="next" onClick={() => scroll(1)} />}

        {/* tabIndex makes the row reachable by keyboard, so the arrow keys can scroll it */}
        <ul
          ref={listRef}
          onScroll={updateScrollable}
          tabIndex={canScroll ? 0 : undefined}
          aria-label={`Foto's ${title}`}
          className="flex items-center gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [--photo-height:60vw] md:[--photo-height:400px]"
        >
          {images.map((image, index) => (
            <li
              key={index}
              className="flex-none max-w-full snap-start snap-always first:ml-auto last:mr-auto"
              style={{ width: `calc(min(var(--photo-height), ${image.height}px) * ${image.width / image.height})` }}
            >
              <GatsbyImage image={image} alt={`${title} - foto ${index + 1}`} className="block w-full" />
            </li>
          ))}
        </ul>
      </div>

      {/* One dot per step, so visitors see that there is more */}
      {canScroll && (
        <div className="flex justify-center gap-2 mt-6" aria-hidden="true">
          {Array.from({ length: dots.count }, (_, index) => (
            <span
              key={index}
              className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                index === dots.active ? 'bg-vat-purple' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default PhotoCarousel;
