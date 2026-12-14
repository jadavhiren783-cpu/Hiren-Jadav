import { useState } from 'react';
import { MapPin, MessageCircle, Phone, UtensilsCrossed } from 'lucide-react';
import {
  IMAGES,
  RESTAURANT_INFO,
  buildWhatsAppUrl,
} from '../data/restaurantData';

interface HeroSectionProps {
  onBookHallClick: () => void;
}

export default function HeroSection({ onBookHallClick }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const quickWhatsAppHref = buildWhatsAppUrl(
    'Namaste Saubhagya Restaurant Dholka, I would like to know about food ordering / banquet hall availability.'
  );

  return (
    <section id="top" className="border-b border-stone-200 bg-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        {/* Main Hero Split Frame */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-amber-800">
              Dholka, Gujarat · Pure Vegetarian Restaurant &amp; Banquet Hall
            </p>

            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12] [text-wrap:balance]">
              Authentic Flavors &amp; Grand Celebrations in Dholka
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600 sm:text-[17px]">
              Order freshly prepared Gujarati, Kathiyawadi, Punjabi, and Tandoori
              dishes straight to your doorstep, or reserve our air-conditioned
              banquet hall for weddings, engagements, and family feasts.
            </p>

            {/* Primary Dual Action Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#menu"
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-amber-700 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
              >
                Order Food Online
              </a>
              <button
                type="button"
                onClick={onBookHallClick}
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-900 hover:bg-stone-100 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
              >
                Book Banquet Hall
              </button>
            </div>

            {/* Direct WhatsApp, Call & Google Maps Action Row */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-stone-200 pt-5">
              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-900 underline-offset-4 hover:underline whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Order &amp; Enquiry</span>
              </a>

              <a
                href={RESTAURANT_INFO.telHref}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-stone-800 hover:text-amber-800 underline-offset-4 hover:underline whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-stone-700 hover:text-amber-800 underline-offset-4 hover:underline whitespace-nowrap shrink-0"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-stone-200 bg-stone-900 sm:min-h-[340px]">
              {!imgError ? (
                <img
                  src={IMAGES.heroDining}
                  alt="Warm family dining room inside Saubhagya Restaurant, Dholka"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-stone-900 to-stone-800 p-8 text-center text-stone-100">
                  <UtensilsCrossed className="h-10 w-10 text-amber-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-xl font-semibold">
                    Saubhagya Restaurant &amp; Banquet
                  </p>
                  <p className="mt-1 text-sm text-stone-300">Dholka, Gujarat</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xs font-medium text-amber-200">
                  Family Dining · Takeaway · AC Banquet Hall
                </p>
                <p className="mt-0.5 text-sm font-medium text-stone-100 tabular-nums">
                  {RESTAURANT_INFO.hours}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Hospitality Summary Strip */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-stone-200 pt-7 md:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-stone-500">Kitchen Standard</p>
            <p className="mt-1 text-base font-semibold text-stone-900">
              100% Pure Vegetarian
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">Banquet Capacity</p>
            <p className="mt-1 text-base font-semibold text-stone-900 tabular-nums">
              40 to 450+ Guests
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">Dholka Delivery</p>
            <p className="mt-1 text-base font-semibold text-stone-900 tabular-nums">
              Free Above ₹{RESTAURANT_INFO.freeDeliveryMin}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">Direct Booking Line</p>
            <a
              href={RESTAURANT_INFO.telHref}
              className="mt-1 block text-base font-semibold text-amber-800 hover:underline tabular-nums"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
