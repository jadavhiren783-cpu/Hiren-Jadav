import { useEffect, useState } from 'react';
import { Camera, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/restaurantData';

function GalleryTileImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-stone-200 p-6 text-center text-stone-600">
        <Camera className="h-8 w-8 text-stone-500" aria-hidden="true" />
        <span className="mt-2 text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export default function GallerySection() {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePhoto]);

  return (
    <section
      id="gallery"
      className="border-b border-stone-200 bg-[#FAF9F6] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-amber-800">
            Photo Gallery · Dining, Dishes &amp; Banquet Hall
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl [text-wrap:balance]">
            Inside Saubhagya Restaurant &amp; Hall
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Explore our family dining room, grand celebration hall setup, and
            freshly plated signature dishes. Click any photo to view full screen.
          </p>
        </div>

        {/* Asymmetric 12-Col Bento Photo Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClass =
              idx === 0
                ? 'sm:col-span-2 lg:col-span-7 aspect-[16/10]'
                : idx === 1
                  ? 'lg:col-span-5 aspect-[4/3] lg:aspect-auto'
                  : 'lg:col-span-4 aspect-[4/3]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActivePhoto(item)}
                className={`group relative overflow-hidden rounded-xl border border-stone-200 bg-stone-900 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${spanClass}`}
              >
                <GalleryTileImage src={item.image} alt={item.title} />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-xs font-medium text-amber-200">
                    {item.category}
                  </p>
                  <p className="mt-0.5 text-base font-semibold">{item.title}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-stone-700 bg-stone-900 text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-stone-950/80 text-white hover:bg-stone-800 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="aspect-[16/10] w-full bg-stone-950">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-amber-300">
                {activePhoto.category}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-sm text-stone-300">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
