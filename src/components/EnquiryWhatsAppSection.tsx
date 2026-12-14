import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  HALL_SPACES,
  RESTAURANT_INFO,
  buildWhatsAppUrl,
} from '../data/restaurantData';

export type EnquiryMode = 'hall' | 'catering';

interface EnquiryWhatsAppSectionProps {
  selectedHall: string;
  enquiryMode: EnquiryMode;
  onModeChange: (mode: EnquiryMode) => void;
}

export default function EnquiryWhatsAppSection({
  selectedHall,
  enquiryMode,
  onModeChange,
}: EnquiryWhatsAppSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [hallOrService, setHallOrService] = useState(
    selectedHall || HALL_SPACES[0].name
  );
  const [eventDate, setEventDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Evening / Dinner (7:00 PM – 11:00 PM)');
  const [guests, setGuests] = useState('150');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [preparedText, setPreparedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedHall) {
      setHallOrService(selectedHall);
    }
  }, [selectedHall]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const heading =
      enquiryMode === 'hall'
        ? '*Banquet / Party Hall Booking Enquiry — Saubhagya Dholka*'
        : '*Table / Bulk Food & Catering Enquiry — Saubhagya Dholka*';

    const messageLines = [
      heading,
      `Name: ${cleanName}`,
      `Mobile: ${phone.trim()}`,
      `Selection: ${hallOrService}`,
      eventDate ? `Preferred Date: ${eventDate}` : 'Preferred Date: Flexible / To Discuss',
      `Time Slot: ${timeSlot}`,
      `Estimated Guests: ${guests || 'Not specified'}`,
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ].filter(Boolean);

    const fullMessage = messageLines.join('\n');
    setPreparedText(fullMessage);
    setPreparedUrl(buildWhatsAppUrl(fullMessage));
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="enquiry" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: WhatsApp Enquiry & Hall Booking Form */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-amber-800">
              Instant WhatsApp Enquiry · Zero Waiting
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl [text-wrap:balance]">
              Hall Booking &amp; Catering Enquiry Form
            </h2>
            <p className="mt-3 text-base text-stone-600">
              Fill in your details below to generate a complete booking or food
              enquiry message that opens directly on our WhatsApp (
              <span className="font-semibold text-stone-900 tabular-nums">
                {RESTAURANT_INFO.phoneDisplay}
              </span>
              ).
            </p>

            {/* Mode Switch */}
            <div
              role="tablist"
              aria-label="Enquiry Type"
              className="mt-6 inline-flex rounded-lg bg-stone-100 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={enquiryMode === 'hall'}
                onClick={() => {
                  onModeChange('hall');
                  setPreparedUrl(null);
                }}
                className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  enquiryMode === 'hall'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Book Banquet / Party Hall
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={enquiryMode === 'catering'}
                onClick={() => {
                  onModeChange('catering');
                  setPreparedUrl(null);
                }}
                className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  enquiryMode === 'catering'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Table / Bulk Food Enquiry
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-4 rounded-xl border border-stone-200 bg-[#FAF9F6] p-5 sm:p-6"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enq-name"
                    className="block text-xs font-semibold text-stone-800"
                  >
                    Your Full Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Rameshbhai Patel"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-stone-300 bg-white px-3.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enq-phone"
                    className="block text-xs font-semibold text-stone-800"
                  >
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., 98250 12345"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-stone-300 bg-white px-3.5 text-sm text-stone-900 placeholder:text-stone-400 tabular-nums focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enq-service"
                    className="block text-xs font-semibold text-stone-800"
                  >
                    {enquiryMode === 'hall'
                      ? 'Select Hall / Event Space'
                      : 'Select Dining / Catering Option'}
                  </label>
                  <select
                    id="enq-service"
                    value={hallOrService}
                    onChange={(e) => setHallOrService(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-stone-300 bg-white px-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                  >
                    {HALL_SPACES.map((hall) => (
                      <option key={hall.id} value={hall.name}>
                        {hall.name} ({hall.capacity})
                      </option>
                    ))}
                    <option value="Family AC Table Reservation">
                      Family AC Table Reservation
                    </option>
                    <option value="Bulk Thali / Parcel Order">
                      Bulk Thali / Parcel Order (15+ Boxes)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enq-guests"
                    className="block text-xs font-semibold text-stone-800"
                  >
                    Estimated Guests / Plates
                  </label>
                  <input
                    id="enq-guests"
                    type="number"
                    min={1}
                    max={2000}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-stone-300 bg-white px-3.5 text-sm text-stone-900 tabular-nums focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enq-date"
                    className="block text-xs font-semibold text-stone-800"
                  >
                    Event / Visit Date
                  </label>
                  <input
                    id="enq-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-stone-300 bg-white px-3.5 text-sm text-stone-900 tabular-nums focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enq-slot"
                    className="block text-xs font-semibold text-stone-800"
                  >
                    Preferred Time Slot
                  </label>
                  <select
                    id="enq-slot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-stone-300 bg-white px-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                  >
                    <option>Morning / Lunch (11:00 AM – 3:30 PM)</option>
                    <option>Evening / Dinner (7:00 PM – 11:00 PM)</option>
                    <option>Full Day Function (9:00 AM – 10:30 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enq-notes"
                  className="block text-xs font-semibold text-stone-800"
                >
                  Menu Preferences / Decoration Notes (Optional)
                </label>
                <textarea
                  id="enq-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Engagement ceremony, Jain counter needed, Punjabi + Gujarati thali menu..."
                  className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white p-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-800"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 active:scale-[0.99] transition-all cursor-pointer"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Prepare WhatsApp Enquiry Message</span>
              </button>

              {preparedUrl && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <p className="text-sm font-semibold text-emerald-950">
                    Your enquiry message is ready to send on WhatsApp:
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap rounded-lg border border-emerald-200 bg-white p-3 font-sans text-xs leading-relaxed text-stone-800">
                    {preparedText}
                  </pre>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send on WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-100 cursor-pointer whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right: Dholka Location, Google Maps & Direct Call Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-stone-200 bg-stone-900 p-6 text-white sm:p-8">
              <div>
                <p className="text-xs font-semibold tracking-wide text-amber-300">
                  Visit Us in Dholka
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  {RESTAURANT_INFO.name}
                </h3>

                <div className="mt-6 space-y-5 border-t border-stone-800 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">Address</p>
                      <p className="mt-0.5 leading-relaxed text-stone-300">
                        {RESTAURANT_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">
                        Order &amp; Banquet Desk
                      </p>
                      <a
                        href={RESTAURANT_INFO.telHref}
                        className="mt-0.5 block text-base font-bold text-amber-300 hover:underline tabular-nums"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">Opening Hours</p>
                      <p className="mt-0.5 text-stone-300 tabular-nums">
                        {RESTAURANT_INFO.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps + Call Action Buttons */}
              <div className="mt-8 space-y-3 border-t border-stone-800 pt-6">
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-amber-600 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-700 transition-colors"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Open in Google Maps (Dholka)</span>
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={RESTAURANT_INFO.telHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-stone-700 bg-stone-800 px-3 py-2.5 text-sm font-semibold text-white hover:bg-stone-700 transition-colors whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Namaste Saubhagya Restaurant Dholka, please share location & hall availability.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
