import { Award, ShieldCheck, Sparkles } from 'lucide-react';
import { TESTIMONIALS } from '../data/restaurantData';

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: '100% Pure Vegetarian & Hygienic Kitchen',
    detail:
      'Dedicated pure-veg cooking vessels, RO-purified water preparation, and separate Jain & Swaminarayan cooking sections upon request.',
  },
  {
    icon: Sparkles,
    title: 'Fresh Ground Spices & Daily Sourcing',
    detail:
      'Every gravy, paneer batch, and Kathiyawadi farsan is prepared fresh daily in our Dholka kitchen without artificial color or shortcuts.',
  },
  {
    icon: Award,
    title: 'Trusted by Dholka Families & Hosts',
    detail:
      'Over 1,200+ family dinners, engagements, birthday parties, and community feasts hosted smoothly with punctual service.',
  },
];

export default function AboutTrustSection() {
  return (
    <section id="about" className="border-b border-stone-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* About Narrative */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-amber-800">
              About Saubhagya · Dholka
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl [text-wrap:balance]">
              Honest Hospitality &amp; Authentic Taste for Every Family
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              Saubhagya Restaurant &amp; Banquet was built for the families of
              Dholka who want reliable, flavorful pure-vegetarian dining under one
              roof—whether you are ordering a quick weeknight thali at home or
              welcoming 400 guests for a milestone celebration.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-stone-200 pt-6">
              <div>
                <dt className="text-xs text-stone-500">Events Hosted</dt>
                <dd className="mt-1 text-2xl font-bold text-stone-900 tabular-nums">
                  1,200+
                </dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500">Banquet Seating</dt>
                <dd className="mt-1 text-2xl font-bold text-stone-900 tabular-nums">
                  450
                </dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500">Pure Veg</dt>
                <dd className="mt-1 text-2xl font-bold text-stone-900 tabular-nums">
                  100%
                </dd>
              </div>
            </dl>
          </div>

          {/* 3 Trust Pillars */}
          <div className="grid grid-cols-1 gap-4 lg:col-span-7">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 rounded-xl border border-stone-200 bg-[#FAF9F6] p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-stone-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Local Guest Testimonials */}
        <div className="mt-14 border-t border-stone-200 pt-10">
          <h3 className="text-sm font-semibold text-stone-900">
            Words from Dholka Guests &amp; Event Hosts
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-[#FAF9F6] p-5"
              >
                <blockquote className="text-sm leading-relaxed text-stone-700">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-4 border-t border-stone-200 pt-3">
                  <p className="text-sm font-semibold text-stone-900">{item.name}</p>
                  <p className="text-xs text-stone-500">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
