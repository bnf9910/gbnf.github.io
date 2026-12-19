'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface Photo {
  src: StaticImageData;
  alt: string;
}

/**
 * A sideways strip of photographs, each at its own proportions so none is
 * cropped. It scrolls by swipe, trackpad or the two buttons.
 */
export function PhotoSlider({
  photos,
  prevLabel,
  nextLabel,
}: {
  photos: Photo[];
  prevLabel: string;
  nextLabel: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: 'smooth' });
  };

  return (
    <div className="slider">
      <div className="slider-track" ref={track} tabIndex={0}>
        {photos.map((photo) => (
          <figure
            key={photo.src.src}
            className="photo slide"
            style={{ '--r': (photo.src.width / photo.src.height).toFixed(4) } as React.CSSProperties}
          >
            <Image src={photo.src} alt={photo.alt} sizes="(max-width: 700px) 90vw, 60vw" placeholder="blur" />
          </figure>
        ))}
      </div>
      <div className="slider-nav">
        <button type="button" onClick={() => move(-1)} disabled={atStart} aria-label={prevLabel}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M15 8H2M7.5 2.5 2 8l5.5 5.5" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
        <button type="button" onClick={() => move(1)} disabled={atEnd} aria-label={nextLabel}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M1 8h13M8.5 2.5 14 8l-5.5 5.5" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
