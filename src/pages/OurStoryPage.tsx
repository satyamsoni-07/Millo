import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { restaurantInfo } from '../data/restaurant';

export function OurStoryPage() {
  return (
    <>
      <PageMeta
        title="Our Story — Millo (मिलो) | Kamala Mills, Mumbai"
        description="Discover the setting, design, and global vegetarian dining ethos behind Millo (मिलो) at Times Tower, Kamala Mills Compound, Mumbai."
      />

      {/* Page Header */}
      <section className="border-b border-[#DDD4C4] bg-[#EFE9DD] pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F5137]">
            Our Story · <span className="font-devanagari text-xs tracking-normal">{restaurantInfo.hindiName}</span>
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.08] text-[#1C3126] sm:text-6xl">
            A Gathering Place for Global Vegetarian Dining
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#5C564D] sm:text-base">
            Set on the ground floor of Times Tower in Kamala Mills, Millo was envisioned as a
            warm, contemporary vegetarian restaurant where thoughtful design and expressive
            plates bring people together.
          </p>
        </div>
      </section>

      {/* Editorial Narrative 1 */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-6">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#EFE9DD]">
              <img
                src="/images/exterior-arch-entrance.jpg"
                alt="Millo arched wooden entrance with terracotta millo lettering and glowing मिलो signage"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[#5C564D]">
              Ground Floor, Times Tower · Kamala Mills Compound
            </figcaption>
          </figure>

          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5137]">
              The Name
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.12] text-[#1C3126]">
              “Millo” — मिलो — an invitation to meet.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#5C564D] sm:text-[15px]">
              In Hindi, <span className="font-devanagari text-[#1C3126]">मिलो</span> means “to
              meet.” It reflects the simple idea behind our dining room: creating a relaxed,
              welcoming address in Lower Parel where friends, families, and colleagues can slow
              down over food made to be shared.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#5C564D] sm:text-[15px]">
              Our cuisine takes a global view of vegetarian cooking, served with careful
              presentation and curated crockery across every course—from crisp small plates and
              sushi to handcrafted thin-crust pizzas.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Narrative 2 */}
      <section className="border-y border-[#DDD4C4] bg-[#FCFBF8]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5137]">
                Two Moods, One Room
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.12] text-[#1C3126]">
                Sunlit by afternoon, intimate after dusk.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#5C564D] sm:text-[15px]">
                By day, natural light fills the dining room, highlighting framed contemporary
                artwork, cane seating, and potted greenery. As evening settles over Kamala Mills,
                amber backlighting across the staircase library and our sculptural chandelier
                shape an unhurried, intimate mood until midnight.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/reserve"
                  className="inline-flex items-center gap-2 bg-[#1C3126] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F4EC] transition-colors hover:bg-[#8F5137]"
                >
                  Reserve a Table
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 border border-[#1C3126] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C3126] transition-colors hover:bg-[#1C3126] hover:text-[#F8F4EC]"
                >
                  Browse Gallery
                </Link>
              </div>
            </div>

            <div className="order-1 grid grid-cols-2 gap-4 sm:gap-6 lg:order-2 lg:col-span-7">
              <div className="aspect-[3/4] overflow-hidden bg-[#EFE9DD]">
                <img
                  src="/images/interior-daylight-gallery.jpg"
                  alt="Millo daylight interior with framed artwork and cane chairs"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-8 aspect-[3/4] overflow-hidden bg-[#EFE9DD] sm:mt-12">
                <img
                  src="/images/interior-evening-nook.jpg"
                  alt="Millo evening staircase nook with backlit shelving and geometric chandelier"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
