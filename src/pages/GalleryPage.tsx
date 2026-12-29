import { useMemo, useState } from 'react';
import { PageMeta } from '../components/PageMeta';
import { Lightbox } from '../components/Lightbox';
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from '../data/gallery';

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <PageMeta
        title="Gallery — Millo (मिलो) | Interiors, Food & Ambience"
        description="Explore real photographs of Millo's interiors, vegetarian dishes, drinks, and evening atmosphere at Kamala Mills, Mumbai."
      />

      {/* Header */}
      <section className="border-b border-[#DDD4C4] bg-[#EFE9DD] pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F5137]">
            Visual Journal
          </p>
          <h1 className="mt-3 font-serif text-5xl leading-[1.08] text-[#1C3126] sm:text-6xl">
            Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C564D] sm:text-base">
            Photographs from Millo’s dining room, arched Times Tower entrance, drinks table,
            and plated vegetarian dishes. Select any photograph to view full screen.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-20 z-30 border-b border-[#DDD4C4] bg-[#F8F4EC]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-8 lg:px-10">
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-2"
          >
            {galleryCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? 'border-[#1C3126] bg-[#1C3126] text-[#F8F4EC]'
                      : 'border-[#DDD4C4] bg-transparent text-[#3C3730] hover:border-[#1C3126]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-[#5C564D]">
            {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'photograph' : 'photographs'}
          </span>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="gallery-masonry">
          {filteredItems.map((item, idx) => (
            <figure key={item.id} className="gallery-masonry-item">
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group block w-full cursor-pointer overflow-hidden border border-[#DDD4C4] bg-[#EFE9DD] text-left"
                aria-label={`View ${item.title} full screen`}
              >
                <div className="overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 bg-[#FCFBF8] px-4 py-3">
                  <span className="font-serif text-lg text-[#1C3126]">{item.title}</span>
                  <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.16em] text-[#8F5137]">
                    {item.category}
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </section>

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
