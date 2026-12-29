import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { MilloWordmark } from './MilloWordmark';
import { buildWhatsAppUrl, restaurantInfo } from '../data/restaurant';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#16261E] text-[#F8F4EC]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <MilloWordmark tone="light" size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F8F4EC]/75">
              Contemporary global vegetarian dining at Kamala Mills, Lower Parel, Mumbai.
              Warm interiors, thoughtful presentation, and flavours drawn from across the table.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                to="/reserve"
                className="border border-[#D8B98D] bg-[#D8B98D] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#16261E] transition-colors hover:bg-[#F8F4EC] hover:border-[#F8F4EC]"
              >
                Reserve a Table
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#F8F4EC]/30 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F8F4EC] transition-colors hover:border-[#D8B98D] hover:text-[#D8B98D]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8B98D]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#F8F4EC]/80">
              <li>
                <Link to="/" className="transition-colors hover:text-[#D8B98D]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="transition-colors hover:text-[#D8B98D]">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/menu" className="transition-colors hover:text-[#D8B98D]">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-[#D8B98D]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/reserve" className="transition-colors hover:text-[#D8B98D]">
                  Reservations
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#D8B98D]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit & Contact column */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8B98D]">
              Visit Us
            </h3>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-[#F8F4EC]/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D8B98D]" />
                <span>{restaurantInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D8B98D]" />
                <a
                  href={restaurantInfo.phoneHref}
                  className="transition-colors hover:text-[#D8B98D]"
                >
                  {restaurantInfo.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#D8B98D]" />
                <span>{restaurantInfo.openingHoursDisplay}</span>
              </li>
              <li className="flex items-center gap-3 pt-1">
                <Instagram className="h-4 w-4 shrink-0 text-[#D8B98D]" />
                {restaurantInfo.instagramUrl ? (
                  <a
                    href={restaurantInfo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition-colors hover:text-[#D8B98D]"
                  >
                    Follow Millo on Instagram
                  </a>
                ) : (
                  <span className="text-xs italic text-[#F8F4EC]/60">
                    Instagram link to be added ({restaurantInfo.instagramHandlePlaceholder})
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F8F4EC]/15 pt-8 text-xs text-[#F8F4EC]/60 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {restaurantInfo.name} ({restaurantInfo.hindiName}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <span>{restaurantInfo.rating} / 5 ({restaurantInfo.reviewCount} reviews)</span>
            <Link
              to="/admin"
              className="underline underline-offset-4 transition-colors hover:text-[#D8B98D]"
            >
              Staff Reservation Queue
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
