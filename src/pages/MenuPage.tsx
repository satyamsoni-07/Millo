import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Download, ArrowRight, Info, X } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { VegIndicator } from '../components/VegIndicator';
import { menuCategories, menuItems, type MenuCategory } from '../data/menu';
import { restaurantInfo } from '../data/restaurant';

export function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !trimmed ||
        item.name.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed) ||
        (item.description?.toLowerCase().includes(trimmed) ?? false);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <PageMeta
        title="Menu — Millo (मिलो) | Global Vegetarian Cuisine"
        description="Explore Millo's signature vegetarian dishes in Kamala Mills, Mumbai. Editable menu layout ready for official dish descriptions and pricing."
      />

      {/* Header */}
      <section className="border-b border-[#DDD4C4] bg-[#EFE9DD] pt-32 pb-14 sm:pt-36 sm:pb-18">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F5137]">
                Global Vegetarian Kitchen
              </p>
              <h1 className="mt-3 font-serif text-5xl leading-[1.08] text-[#1C3126] sm:text-6xl">
                The Menu
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C564D] sm:text-base">
                Browse Millo’s signature vegetarian dishes by category or search below.
              </p>
            </div>

            {restaurantInfo.menuPdfUrl && (
              <a
                href={restaurantInfo.menuPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 border border-[#1C3126] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C3126] transition-colors hover:bg-[#1C3126] hover:text-[#F8F4EC]"
              >
                <Download className="h-3.5 w-3.5" />
                Download Menu PDF
              </a>
            )}
          </div>

          {/* Transparent editorial note */}
          <div className="mt-8 flex items-start gap-3 border border-[#D4C8B4] bg-[#FCFBF8] px-4 py-3.5 text-xs leading-relaxed text-[#5C564D] sm:max-w-3xl">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8F5137]" />
            <p>
              <strong className="font-semibold text-[#1C3126]">Official menu pending:</strong>{' '}
              To keep this page accurate, no prices, ingredients, or dish descriptions have been
              invented. Editable fields are ready in{' '}
              <code className="bg-[#EFE9DD] px-1.5 py-0.5 text-[11px] text-[#1C3126]">
                src/data/menu.ts
              </code>{' '}
              once Millo supplies the complete menu.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="sticky top-20 z-30 border-b border-[#DDD4C4] bg-[#F8F4EC]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-wrap items-center gap-2"
          >
            {menuCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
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

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C564D]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes..."
              aria-label="Search menu dishes"
              className="w-full border border-[#DDD4C4] bg-[#FCFBF8] py-2.5 pr-9 pl-10 text-sm text-[#22201C] placeholder:text-[#8A8276] focus:border-[#1C3126] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#5C564D] hover:text-[#1C3126]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Menu List */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="mb-8 flex items-center justify-between border-b border-[#DDD4C4] pb-4 text-xs text-[#5C564D]">
          <VegIndicator label />
          <span>
            Showing {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'dish' : 'dishes'}
          </span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="border border-dashed border-[#C9BDAA] bg-[#FCFBF8] px-6 py-16 text-center">
            <p className="font-serif text-2xl text-[#1C3126]">No matching dishes found</p>
            <p className="mt-2 text-sm text-[#5C564D]">
              Try clearing your search or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="mt-6 cursor-pointer border border-[#1C3126] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C3126] hover:bg-[#1C3126] hover:text-[#F8F4EC]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-12">
            {filteredItems.map((dish, idx) => (
              <article
                key={dish.id}
                className="flex flex-col gap-5 border-b border-[#DDD4C4] pb-10 sm:flex-row sm:items-start"
              >
                {/* Dish image or honest editorial frame */}
                <div className="aspect-[4/3] w-full shrink-0 overflow-hidden border border-[#DDD4C4] bg-[#EFE9DD] sm:w-44">
                  {dish.image ? (
                    <img
                      src={dish.image}
                      alt={dish.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-[#1C3126] p-4 text-[#F8F4EC]">
                      <span className="text-[10px] tracking-[0.2em] text-[#D8B98D]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#F8F4EC]/70">
                        Photo awaiting upload
                      </span>
                    </div>
                  )}
                </div>

                {/* Dish details */}
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <VegIndicator />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F5137]">
                          {dish.category}
                        </span>
                      </div>
                      <h2 className="mt-2 font-serif text-3xl leading-tight text-[#1C3126]">
                        {dish.name}
                      </h2>
                    </div>

                    <div className="shrink-0 text-right">
                      {dish.priceLabel ? (
                        <span className="font-serif text-2xl text-[#1C3126]">
                          {dish.priceLabel}
                        </span>
                      ) : (
                        <span className="inline-block border border-[#D4C8B4] bg-[#EFE9DD] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#5C564D]">
                          Price TBD
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C564D]">
                    {dish.description ??
                      'Official dish description and ingredients will be updated here once provided by Millo.'}
                  </p>

                  {dish.photoNote && (
                    <p className="mt-3 text-[11px] italic text-[#8F5137]">
                      Note: {dish.photoNote}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Reservation CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-[#DDD4C4] bg-[#16261E] p-8 text-[#F8F4EC] sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#D8B98D]">
              Plan Your Visit
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#F8F4EC] sm:text-4xl">
              Join us at Times Tower, Kamala Mills
            </h2>
            <p className="mt-2 text-sm text-[#F8F4EC]/75">
              {restaurantInfo.openingHoursDisplay} · Call {restaurantInfo.phoneDisplay}
            </p>
          </div>
          <Link
            to="/reserve"
            className="inline-flex shrink-0 items-center gap-2 bg-[#D8B98D] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#16261E] transition-colors hover:bg-[#F8F4EC]"
          >
            Reserve a Table
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
