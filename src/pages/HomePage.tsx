import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  Star,
  Navigation,
  MessageCircle,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { VegIndicator } from '../components/VegIndicator';
import { Lightbox } from '../components/Lightbox';
import {
  buildWhatsAppUrl,
  restaurantInfo,
  reviewHighlights,
} from '../data/restaurant';
import { signatureDishes } from '../data/menu';
import { galleryItems } from '../data/gallery';

const homeGallery = galleryItems.filter((item) => item.featuredOnHome);

const experiencePillars = [
  {
    number: '01',
    title: 'Warm Ambience',
    text: 'Sunlit rooms with botanical greenery by afternoon, transitioning into backlit shelving and warm chandelier light after dusk.',
  },
  {
    number: '02',
    title: 'Thoughtful Interiors',
    text: 'Curated art walls, cane and timber seating, floral inlay tables, and an arched entrance right inside Times Tower.',
  },
  {
    number: '03',
    title: 'Friends & Family',
    text: 'Designed for shared plates, celebratory dinners, and unhurried conversations across every table.',
  },
  {
    number: '04',
    title: 'Global Vegetarian Flavours',
    text: 'Contemporary vegetarian plates served on considered crockery with attention to colour, texture, and presentation.',
  },
];

export function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <PageMeta
        title="Millo (मिलो) — Global Vegetarian Dining | Kamala Mills, Mumbai"
        description="Millo (मिलो) is a premium vegetarian restaurant at Ground Floor, Times Tower, Kamala Mills Compound, Lower Parel, Mumbai. Explore global vegetarian cuisine and request a table reservation."
      />

      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#13221A] text-[#F8F4EC]">
        <img
          src="/images/pasta-broccoli-bowl.jpg"
          alt="Vegetarian pasta and roasted broccoli bowl served at Millo"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
        />
        {/* Warm deep forest scrim for refined editorial legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#13221A]/92 via-[#13221A]/52 to-[#13221A]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#13221A]/85 via-[#13221A]/40 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-36 pb-14 sm:px-8 lg:px-10 lg:pb-20">
          <div className="max-w-3xl">
            <p className="animate-fade-up flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#D8B98D] sm:text-[11px] sm:tracking-[0.26em]">
              <span className="h-px w-6 shrink-0 bg-[#D8B98D] sm:w-8" aria-hidden="true" />
              <span>{restaurantInfo.area}, Mumbai</span>
              <span aria-hidden="true">·</span>
              <span className="font-devanagari text-xs tracking-normal">
                {restaurantInfo.hindiName}
              </span>
            </p>

            <h1 className="animate-fade-up-delay-1 mt-6 font-serif text-[2.85rem] leading-[1.06] font-medium tracking-[-0.02em] text-[#F8F4EC] sm:text-[4rem] lg:text-[5rem]">
              A World of Flavours,
              <br />
              <span className="italic text-[#E9D7BC]">Made Vegetarian.</span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-sm leading-relaxed text-[#F8F4EC]/85 sm:text-base">
              Welcome to {restaurantInfo.name} ({restaurantInfo.hindiName}) — a contemporary
              vegetarian dining destination in Kamala Mills where global plates, curated
              crockery, and warm hospitality meet.
            </p>

            <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/reserve"
                className="inline-flex items-center gap-2.5 border border-[#D8B98D] bg-[#D8B98D] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#13221A] transition-colors hover:border-[#F8F4EC] hover:bg-[#F8F4EC]"
              >
                Reserve a Table
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2.5 border border-[#F8F4EC]/55 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F8F4EC] transition-colors hover:border-[#F8F4EC] hover:bg-[#F8F4EC]/10"
              >
                Explore Menu
              </Link>
            </div>
          </div>

          {/* Quiet metadata strip along bottom of hero */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#F8F4EC]/20 pt-6 text-xs text-[#F8F4EC]/80">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#D8B98D]" />
                {restaurantInfo.openingHoursDisplay}
              </span>
              <span className="inline-flex items-center gap-2">
                <Star className="h-3.5 w-3.5 fill-[#D8B98D] text-[#D8B98D]" />
                {restaurantInfo.rating} / 5 ({restaurantInfo.reviewCount} reviews)
              </span>
            </div>
            <VegIndicator
              className="rounded-none [&>span:first-child]:bg-[#FCFBF8]"
            />
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F5137]">
              Kamala Mills · Lower Parel
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.12] text-[#1C3126] sm:text-5xl">
              Contemporary vegetarian dining, rooted in warmth.
            </h2>
            <div className="mt-6 h-px w-16 bg-[#A68652]" aria-hidden="true" />
            <p className="mt-6 text-sm leading-relaxed text-[#5C564D] sm:text-[15px]">
              Located on the ground floor of Times Tower in Kamala Mills Compound, Millo brings
              together global vegetarian cuisine and an inviting, art-filled room designed for
              slow lunches and lively evenings in Mumbai.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#5C564D] sm:text-[15px]">
              From our arched terracotta doorway to our handcrafted tableware and carefully plated
              courses, every detail is shaped to feel effortless, considered, and distinctly
              Millo.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                to="/our-story"
                className="group inline-flex items-center gap-2 border-b border-[#1C3126] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C3126] transition-colors hover:border-[#8F5137] hover:text-[#8F5137]"
              >
                Read Our Story
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <span className="font-devanagari text-lg text-[#8F5137]">
                {restaurantInfo.hindiName}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-12 items-end gap-4 sm:gap-6 lg:col-span-7">
            <figure className="col-span-7 overflow-hidden bg-[#EFE9DD]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/exterior-arch-entrance.jpg"
                  alt="Millo arched entrance displaying terracotta millo lettering and glowing मिलो signage at Kamala Mills"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-2.5 text-[11px] uppercase tracking-[0.16em] text-[#5C564D]">
                Times Tower Entrance
              </figcaption>
            </figure>

            <figure className="col-span-5 mb-8 overflow-hidden bg-[#EFE9DD] sm:mb-12">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/images/interior-daylight-gallery.jpg"
                  alt="Bright daylight dining room at Millo with teal art wall, cane chairs, and indoor plants"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-2.5 text-[11px] uppercase tracking-[0.16em] text-[#5C564D]">
                Daylight Gallery
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE DISHES */}
      <section className="border-y border-[#DDD4C4] bg-[#EFE9DD]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F5137]">
                Signature Selection
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.1] text-[#1C3126] sm:text-5xl">
                Dishes Guests Return For
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C564D]">
                A preview of Millo’s signature vegetarian dishes. Official descriptions and
                pricing will be added directly from the restaurant’s menu.
              </p>
            </div>
            <Link
              to="/menu"
              className="inline-flex shrink-0 items-center gap-2 border border-[#1C3126] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C3126] transition-colors hover:bg-[#1C3126] hover:text-[#F8F4EC]"
            >
              View Full Menu
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {signatureDishes.map((dish, index) => {
              const isLast = index === signatureDishes.length - 1;
              return (
                <article
                  key={dish.id}
                  className={`group flex flex-col ${
                    isLast ? 'lg:col-span-2 lg:flex-row lg:items-stretch lg:gap-8 lg:border-b lg:border-[#D2C7B4] lg:pb-8' : ''
                  }`}
                >
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden border border-[#DDD4C4] bg-[#FCFBF8] ${
                      isLast ? 'lg:w-1/2 lg:shrink-0' : ''
                    }`}
                  >
                    {dish.image ? (
                      <img
                        src={dish.image}
                        alt={dish.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-[#1C3126] p-6 text-[#F8F4EC]">
                        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#D8B98D]">
                          <span>{String(index + 1).padStart(2, '0')}</span>
                          <span>{dish.category}</span>
                        </div>
                        <div>
                          <p className="font-serif text-2xl leading-snug text-[#F8F4EC] sm:text-[1.7rem]">
                            {dish.name}
                          </p>
                          <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-[#F8F4EC]/60">
                            Dish photograph awaiting upload
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div
                    className={`mt-4 flex flex-1 flex-col border-b border-[#D2C7B4] pb-5 ${
                      isLast ? 'lg:mt-0 lg:justify-center lg:border-b-0 lg:pb-0' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className={`font-serif text-[#1C3126] ${isLast ? 'text-2xl lg:text-4xl' : 'text-2xl'}`}>
                        {dish.name}
                      </h3>
                      <VegIndicator className="mt-2 shrink-0" />
                    </div>
                    <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-[#8F5137]">
                      {dish.category}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#5C564D] lg:text-sm">
                      {dish.description ?? 'Description awaiting official menu.'}
                    </p>
                    <p className={`pt-3 text-xs font-medium text-[#3C3730] ${isLast ? 'lg:pt-5' : 'mt-auto'}`}>
                      {dish.priceLabel ?? 'Price to be updated'}
                    </p>
                  </div>
                </article>
              );
            })}

            {/* Balanced editorial CTA card completing the 3-column grid */}
            <Link
              to="/menu"
              className="group flex flex-col justify-between border border-[#1C3126] bg-[#1C3126] p-7 text-[#F8F4EC] transition-colors hover:border-[#8F5137] hover:bg-[#8F5137]"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8B98D]">
                  Full Selection
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-snug text-[#F8F4EC]">
                  Explore the complete vegetarian menu
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#F8F4EC]/75">
                  Filter by category, search dishes, and view editable menu slots ready for
                  Millo’s official pricing.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F8F4EC]">
                View Full Menu
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. EXPERIENCE SECTION */}
      <section className="bg-[#16261E] text-[#F8F4EC]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:col-span-6">
              <div className="col-span-7 overflow-hidden">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src="/images/interior-evening-nook.jpg"
                    alt="Warm evening lighting over Millo’s floral inlay table, amber bookshelf, and chandelier"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="col-span-5 mt-10 overflow-hidden sm:mt-16">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src="/images/dining-drinks-nook.jpg"
                    alt="Chilled drinks served at Millo’s staircase dining nook"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D8B98D]">
                The Millo Experience
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.12] text-[#F8F4EC] sm:text-5xl">
                Designed for lingering tables and shared evenings.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#F8F4EC]/75">
                Whether you stop by for a sunlit lunch surrounded by artwork or gather beneath
                the sculptural chandelier after dark, Millo pairs global vegetarian dishes with
                calm Mumbai hospitality.
              </p>

              <div className="mt-10 grid gap-8 border-t border-[#F8F4EC]/15 pt-8 sm:grid-cols-2">
                {experiencePillars.map((pillar) => (
                  <div key={pillar.number}>
                    <p className="text-[11px] tracking-[0.2em] text-[#D8B98D]">
                      {pillar.number}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-[#F8F4EC]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#F8F4EC]/72">
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. GALLERY PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F5137]">
              Atmosphere & Plates
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.1] text-[#1C3126] sm:text-5xl">
              Inside Millo
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 border-b border-[#1C3126] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C3126] transition-colors hover:border-[#8F5137] hover:text-[#8F5137]"
          >
            View Full Gallery
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {homeGallery.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative cursor-pointer overflow-hidden bg-[#EFE9DD] text-left focus-visible:outline-offset-4"
              aria-label={`Open ${item.title} in lightbox`}
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#13221A]/85 via-[#13221A]/35 to-transparent px-5 pt-12 pb-4 opacity-95 transition-opacity group-hover:opacity-100">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D8B98D]">
                  {item.category}
                </p>
                <p className="mt-0.5 font-serif text-xl text-[#F8F4EC]">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS */}
      <section
        id="reviews"
        className="scroll-mt-24 border-y border-[#DDD4C4] bg-[#FCFBF8]"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F5137]">
                Guest Feedback
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.1] text-[#1C3126] sm:text-5xl">
                Loved Across Kamala Mills
              </h2>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 lg:col-span-7 lg:justify-end">
              <div className="flex items-center gap-3">
                <span className="font-serif text-6xl leading-none text-[#1C3126] sm:text-7xl">
                  {restaurantInfo.rating}
                </span>
                <div>
                  <span className="block font-serif text-xl text-[#5C564D]">/ 5</span>
                  <div className="mt-1 flex items-center gap-1" aria-label="4.3 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3.5 w-3.5 ${
                          star <= 4
                            ? 'fill-[#A68652] text-[#A68652]'
                            : 'fill-[#A68652]/35 text-[#A68652]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#5C564D]">
                Based on {restaurantInfo.reviewCount} Google reviews
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-8 border-t border-[#DDD4C4] pt-12 md:grid-cols-3">
            {reviewHighlights.map((highlight) => (
              <div key={highlight.number} className="flex flex-col">
                <span className="text-[11px] font-medium tracking-[0.22em] text-[#A68652]">
                  {highlight.number}
                </span>
                <h3 className="mt-3 font-serif text-2xl leading-snug text-[#1C3126] sm:text-[1.7rem]">
                  “{highlight.title}”
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#5C564D] sm:text-sm">
                  {highlight.summary}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-xs text-[#5C564D]">
            Highlights summarized from supplied rating information ({restaurantInfo.rating}/5
            across {restaurantInfo.reviewCount} reviews). Individual guest quotes are omitted
            rather than fabricated.
          </p>
        </div>
      </section>

      {/* 7. LOCATION & CONTACT SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F5137]">
              Find Us
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.1] text-[#1C3126] sm:text-5xl">
              Visit Millo in Lower Parel
            </h2>

            <div className="mt-8 space-y-6 border-t border-[#DDD4C4] pt-8 text-sm text-[#3C3730]">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8F5137]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C564D]">
                    Address
                  </p>
                  <p className="mt-1 leading-relaxed">{restaurantInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8F5137]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C564D]">
                    Phone
                  </p>
                  <a
                    href={restaurantInfo.phoneHref}
                    className="mt-1 inline-block font-medium text-[#1C3126] underline-offset-4 hover:underline"
                  >
                    {restaurantInfo.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8F5137]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C564D]">
                    Opening Hours
                  </p>
                  <p className="mt-1">{restaurantInfo.openingHoursDisplay}</p>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={restaurantInfo.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1C3126] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F4EC] transition-colors hover:bg-[#8F5137]"
              >
                <Navigation className="h-3.5 w-3.5" />
                Get Directions
              </a>
              <a
                href={restaurantInfo.phoneHref}
                className="inline-flex items-center gap-2 border border-[#1C3126] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C3126] transition-colors hover:bg-[#1C3126] hover:text-[#F8F4EC]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Now
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#DDD4C4] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C3126] transition-colors hover:border-[#2C6E49] hover:text-[#2C6E49]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-[#DDD4C4] bg-[#EFE9DD]">
              <iframe
                title="Google Map showing Millo at Times Tower, Kamala Mills Compound, Lower Parel, Mumbai"
                src={restaurantInfo.mapsEmbedUrl}
                className="h-[360px] w-full grayscale-[20%] sm:h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        items={homeGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
