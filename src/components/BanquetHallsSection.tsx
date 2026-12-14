import { useState } from 'react';
import { Building2, Check } from 'lucide-react';
import { HALL_SPACES, IMAGES } from '../data/restaurantData';

interface BanquetHallsSectionProps {
  onSelectHall: (hallName: string) => void;
}

export default function BanquetHallsSection({
  onSelectHall,
}: BanquetHallsSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="banquet"
      className="border-b border-stone-200 bg-[#FAF9F6] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Asymmetric Intro + Banquet Visual */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-amber-800">
              Banquet Hall &amp; Event Catering · Dholka
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl [text-wrap:balance]">
              Book Our AC Banquet &amp; Celebration Halls
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              From intimate birthday dinners of 40 guests to grand wedding
              receptions for 450+ guests, Saubhagya offers spacious air-conditioned
              halls, floral decor coordination, and full pure-vegetarian catering in
              Dholka.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-stone-200 pt-5 text-sm">
              <div>
                <p className="text-xs text-stone-500">Per-Plate Packages</p>
                <p className="mt-0.5 font-semibold text-stone-900 tabular-nums">
                  From ₹320 / guest
                </p>
              </div>
              <div>
                <p className="text-xs text-stone-500">Jain &amp; Swaminarayan</p>
                <p className="mt-0.5 font-semibold text-stone-900">
                  Separate Prep Available
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-stone-200 bg-stone-900">
              {!imgError ? (
                <img
                  src={IMAGES.banquetHall}
                  alt="Saubhagya AC Banquet Hall decorated with chandeliers and floral centerpieces"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-stone-900 p-8 text-center text-stone-100">
                  <Building2 className="h-10 w-10 text-amber-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-xl font-semibold">
                    Saubhagya Grand Banquet Hall
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-sm font-semibold">
                  Saubhagya Grand AC Banquet Hall
                </p>
                <p className="text-xs text-stone-200">
                  Chandelier Lighting · Mandap &amp; Stage Setup · Ample Parking
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Hall & Catering Package Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {HALL_SPACES.map((hall) => (
            <article
              key={hall.id}
              className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs font-semibold text-amber-800 tabular-nums">
                    {hall.code}. {hall.capacity}
                  </span>
                  <span className="text-xs font-semibold text-stone-700 tabular-nums">
                    {hall.startingPrice}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-stone-900">
                  {hall.name}
                </h3>
                <p className="mt-1.5 text-sm text-stone-600">{hall.idealFor}</p>

                <ul className="mt-5 space-y-2.5 border-t border-stone-100 pt-4">
                  {hall.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-stone-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectHall(hall.name)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Select &amp; Book This Hall
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
