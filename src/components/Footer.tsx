import { RESTAURANT_INFO } from '../data/restaurantData';

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-950 pb-20 pt-12 text-stone-300 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold text-white">
              {RESTAURANT_INFO.shortName}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-400">
              Pure vegetarian family dining, online food ordering, and AC
              banquet &amp; celebration hall in Dholka, Gujarat.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wide text-stone-400">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  Order Food Online
                </a>
              </li>
              <li>
                <a href="#banquet" className="hover:text-white transition-colors">
                  Banquet &amp; Party Hall
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#enquiry" className="hover:text-white transition-colors">
                  WhatsApp Enquiry
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-stone-400">
              Contact Dholka
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={RESTAURANT_INFO.telHref}
                  className="font-semibold text-amber-300 hover:underline tabular-nums"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </li>
              <li className="text-stone-400 tabular-nums">
                {RESTAURANT_INFO.hours}
              </li>
              <li>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-200 underline underline-offset-4 hover:text-white"
                >
                  Open in Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-stone-800 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}, Dholka. All
            rights reserved.
          </p>
          <p>Pure Vegetarian Family Dining &amp; Banquet Celebrations</p>
        </div>
      </div>
    </footer>
  );
}
