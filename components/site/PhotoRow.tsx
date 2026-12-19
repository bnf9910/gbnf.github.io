import Image, { type StaticImageData } from 'next/image';

interface Photo {
  src: StaticImageData;
  alt: string;
}

/**
 * A row of photographs shown at their own proportions. Each one gets a width
 * in proportion to its aspect ratio, so the row has one height and nothing is
 * cropped.
 */
export function PhotoRow({ photos, priority = false }: { photos: Photo[]; priority?: boolean }) {
  const ratios = photos.map((p) => p.src.width / p.src.height);
  const total = ratios.reduce((a, b) => a + b, 0);
  // On phones, two or more upright photos sit side by side.
  const pairTall = ratios.filter((r) => r < 1).length >= 2;

  return (
    <div className="photo-row">
      {photos.map((photo, i) => {
        const tall = ratios[i] < 1;
        return (
          <figure
            key={photo.src.src}
            className={`photo${tall && pairTall ? ' is-half' : ''}`}
            style={{ '--r': ratios[i].toFixed(4) } as React.CSSProperties}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              sizes={`(max-width: 700px) 100vw, ${Math.ceil((ratios[i] / total) * 100)}vw`}
              placeholder="blur"
              priority={priority && i === 0}
            />
          </figure>
        );
      })}
    </div>
  );
}
