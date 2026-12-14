import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/restaurantData';

export default function FloatingWhatsAppButton() {
  const href = buildWhatsAppUrl(
    'Namaste Saubhagya Restaurant Dholka, I need help with an order / banquet hall booking.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Saubhagya Restaurant Dholka"
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-emerald-700 px-4 text-sm font-semibold text-white shadow-lg hover:bg-emerald-800 active:scale-[0.97] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
