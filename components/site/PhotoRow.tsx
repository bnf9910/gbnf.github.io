import Image, { type StaticImageData } from 'next/image';

interface Photo {
  src: StaticImageData;
  alt: string;
}

/**
 * A row of photographs shown at their own proportions. Each one gets a width
 * in proportion to its aspect ratio, so the row has one height and nothing is
 * cropped. On tall-and-wide screens the row is narrowed so it fits the height
 * of the window.
 */
export function PhotoRow({ photos, priority = false }: { photos: Photo[]; priority?: boolean }) {
  const ratios = photos.map((p) => p.src.width / p.src.height);
  const total = ratios.reduce((a, b) => a + b, 0);

  return (
    <div className="photo-row" style={{ '--sum': total.toFixed(4) } as React.CSSProperties}>
      {photos.map((photo, i) => (
        <figure key={photo.src.src} className="photo" style={{ '--r': ratios[i].toFixed(4) } as React.CSSProperties}>
          <Image
            src={photo.src}
            alt={photo.alt}
            sizes={`(max-width: 700px) 100vw, ${Math.ceil((ratios[i] / total) * 100)}vw`}
            placeholder="blur"
            priority={priority && i === 0}
          />
        </figure>
      ))}
    </div>
  );
}
