import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
  ArrowRight,
  Instagram,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { buildWhatsAppUrl, restaurantInfo } from '../data/restaurant';

export function ContactPage() {
  return (
    <>
      <PageMeta
        title="Contact — Millo (मिलो) | Times Tower, Kamala Mills, Mumbai"
        description="Contact Millo (मिलो) at Ground Floor, Times Tower, Kamala Mills Compound, Lower Parel, Mumbai. Call +91 98088 06806, open daily until 12:00 AM."
      />

      <section className="border-b border-[#DDD4C4] bg-[#EFE9DD] pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F5137]">
            Reach Us
          </p>
          <h1 className="mt-3 font-serif text-5xl leading-[1.08] text-[#1C3126] sm:text-6xl">
            Contact & Location
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C564D] sm:text-base">
            We are located on the ground floor of Times Tower in Kamala Mills Compound, Lower
            Parel, Mumbai. Reach out by phone, WhatsApp, or submit a table reservation request.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:col-span-5">
            <div className="divide-y divide-[#DDD4C4] border-y border-[#DDD4C4]">
              <div className="flex items-start gap-4 py-6">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#8F5137]" />
                <div>
                  <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C564D]">
                    Address
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#22201C]">
                    {restaurantInfo.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-6">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#8F5137]" />
                <div>
                  <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C564D]">
                    Phone
                  </h2>
                  <a
                    href={restaurantInfo.phoneHref}
                    className="mt-1.5 inline-block text-lg font-medium text-[#1C3126] underline-offset-4 hover:underline"
                  >
                    {restaurantInfo.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-6">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#8F5137]" />
                <div>
                  <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C564D]">
                    Opening Hours
                  </h2>
                  <p className="mt-1.5 text-sm text-[#22201C]">
                    {restaurantInfo.openingHoursDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-6">
                <Instagram className="mt-1 h-5 w-5 shrink-0 text-[#8F5137]" />
                <div>
                  <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C564D]">
                    Instagram
                  </h2>
                  {restaurantInfo.instagramUrl ? (
                    <a
                      href={restaurantInfo.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-block text-sm font-medium text-[#1C3126] underline underline-offset-4"
                    >
                      Follow Millo on Instagram
                    </a>
                  ) : (
                    <p className="mt-1.5 text-xs italic text-[#5C564D]">
                      {restaurantInfo.instagramHandlePlaceholder} — update in{' '}
                      <code className="bg-[#EFE9DD] px-1 py-0.5 text-[11px]">
                        src/data/restaurant.ts
                      </code>
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={restaurantInfo.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-[#1C3126] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F4EC] transition-colors hover:bg-[#8F5137]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#1C3126] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C3126] transition-colors hover:border-[#2C6E49] hover:bg-[#2C6E49] hover:text-[#F8F4EC]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
              <a
                href={restaurantInfo.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#DDD4C4] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C3126] transition-colors hover:border-[#1C3126]"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
              <Link
                to="/reserve"
                className="inline-flex items-center justify-center gap-2 bg-[#D8B98D] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#16261E] transition-colors hover:bg-[#C6A26F]"
              >
                Reserve a Table
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden border border-[#DDD4C4] bg-[#EFE9DD]">
              <iframe
                title="Map of Millo at Ground Floor, Times Tower, Kamala Mills Compound, Lower Parel, Mumbai"
                src={restaurantInfo.mapsEmbedUrl}
                className="h-[400px] w-full grayscale-[20%] sm:h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] overflow-hidden border border-[#DDD4C4] bg-[#EFE9DD]">
                <img
                  src="/images/exterior-arch-entrance.jpg"
                  alt="Millo arched entrance at Times Tower"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden border border-[#DDD4C4] bg-[#EFE9DD]">
                <img
                  src="/images/exterior-night-festive.jpg"
                  alt="Millo illuminated exterior at night in Kamala Mills"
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
