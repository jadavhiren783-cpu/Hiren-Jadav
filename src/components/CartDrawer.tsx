import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  MENU_ITEMS,
  RESTAURANT_INFO,
  buildWhatsAppUrl,
} from '../data/restaurantData';

type FulfillmentMode = 'delivery' | 'takeaway' | 'dine-in';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: Record<string, number>;
  onAddItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  open,
  onClose,
  cart,
  onAddItem,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [addressOrNote, setAddressOrNote] = useState('');
  const [error, setError] = useState('');
  const [orderSummary, setOrderSummary] = useState<{
    orderId: string;
    whatsappUrl: string;
    total: number;
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const cartEntries = Object.entries(cart)
    .map(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      return item && qty > 0 ? { item, qty } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = cartEntries.reduce(
    (sum, { item, qty }) => sum + item.price * qty,
    0
  );
  const deliveryFee =
    fulfillment === 'delivery' && subtotal > 0 && subtotal < RESTAURANT_INFO.freeDeliveryMin
      ? 30
      : 0;
  const grandTotal = subtotal + deliveryFee;

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (cartEntries.length === 0) {
      setError('Please add at least one dish to your order bag.');
      return;
    }

    const cleanName = customerName.trim();
    const digits = customerPhone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError('Please enter your name for the order.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (fulfillment === 'delivery' && addressOrNote.trim().length < 5) {
      setError('Please enter your Dholka delivery address or landmark.');
      return;
    }

    const orderId = `SBG-${Math.floor(1000 + Math.random() * 9000)}`;
    const modeLabel =
      fulfillment === 'delivery'
        ? 'Home Delivery (Dholka)'
        : fulfillment === 'takeaway'
          ? 'Self Pickup / Takeaway'
          : 'Dine-In Pre-Order';

    const itemsText = cartEntries
      .map(
        ({ item, qty }) =>
          `• ${item.name} x ${qty} = ₹${item.price * qty}`
      )
      .join('\n');

    const lines = [
      `*New Online Food Order (${orderId}) — Saubhagya Restaurant Dholka*`,
      `Order Type: ${modeLabel}`,
      `Customer: ${cleanName}`,
      `Mobile: ${customerPhone.trim()}`,
      addressOrNote.trim()
        ? `${fulfillment === 'delivery' ? 'Address' : 'Note'}: ${addressOrNote.trim()}`
        : '',
      '',
      '*Ordered Items:*',
      itemsText,
      '',
      `Subtotal: ₹${subtotal}`,
      deliveryFee > 0 ? `Delivery Charge: ₹${deliveryFee}` : 'Delivery Charge: Free',
      `*Total Payable (Cash / UPI): ₹${grandTotal}*`,
    ].filter((l) => l !== '');

    const text = lines.join('\n');
    setOrderSummary({
      orderId,
      whatsappUrl: buildWhatsAppUrl(text),
      total: grandTotal,
      text,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Online Food Order Bag"
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/60 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-stone-200 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-amber-700" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-stone-900">
              Your Order Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {orderSummary ? (
            <div className="space-y-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-base font-bold text-emerald-950">
                    Order {orderSummary.orderId} Ready!
                  </p>
                  <p className="mt-1 text-sm text-emerald-900">
                    Tap the button below to send your itemized order directly to
                    Saubhagya Kitchen on WhatsApp. Pay via Cash or UPI on
                    delivery/pickup.
                  </p>
                </div>
              </div>

              <pre className="whitespace-pre-wrap rounded-lg border border-emerald-200 bg-white p-3 font-sans text-xs leading-relaxed text-stone-800">
                {orderSummary.text}
              </pre>

              <a
                href={orderSummary.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  Send Order to Kitchen (₹{orderSummary.total})
                </span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setOrderSummary(null);
                  onClearCart();
                  onClose();
                }}
                className="inline-flex min-h-[42px] w-full items-center justify-center rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 cursor-pointer"
              >
                Done &amp; Clear Bag
              </button>
            </div>
          ) : cartEntries.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag
                className="h-10 w-10 text-stone-300"
                aria-hidden="true"
              />
              <p className="mt-3 text-base font-semibold text-stone-900">
                Your order bag is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-stone-600">
                Browse our Gujarati thalis, paneer dishes, and tandoor starters
                to place an online order.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-stone-900 px-5 py-2 text-sm font-semibold text-white hover:bg-stone-800"
              >
                Browse Food Menu
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-stone-500">
                    Selected Dishes ({cartEntries.length})
                  </span>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear All</span>
                  </button>
                </div>

                {cartEntries.map(({ item, qty }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-stone-200 bg-white p-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-stone-900">
                        {item.name}
                      </p>
                      <p className="text-xs text-stone-500 tabular-nums">
                        ₹{item.price} each · Line total ₹{item.price * qty}
                      </p>
                    </div>
                    <div className="inline-flex items-center rounded-md border border-stone-300 bg-[#FAF9F6] shrink-0">
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove one ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center text-stone-700 hover:bg-stone-200 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[1.5rem] text-center text-xs font-bold text-stone-900 tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddItem(item.id)}
                        aria-label={`Add one ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center text-stone-700 hover:bg-stone-200 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Type & Customer Details Form */}
              <form id="cart-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4 border-t border-stone-200 pt-5">
                <div>
                  <span className="block text-xs font-semibold text-stone-800">
                    Order Mode
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5 rounded-lg bg-stone-200/70 p-1">
                    {(
                      [
                        { id: 'delivery', label: 'Delivery' },
                        { id: 'takeaway', label: 'Takeaway' },
                        { id: 'dine-in', label: 'Dine-In' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFulfillment(opt.id)}
                        className={`min-h-[36px] rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          fulfillment === opt.id
                            ? 'bg-white text-stone-900 shadow-sm'
                            : 'text-stone-600 hover:text-stone-900'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-xs font-semibold text-stone-800"
                  >
                    Your Name *
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1 min-h-[42px] w-full rounded-lg border border-stone-300 bg-white px-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-phone"
                    className="block text-xs font-semibold text-stone-800"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="mt-1 min-h-[42px] w-full rounded-lg border border-stone-300 bg-white px-3 text-sm text-stone-900 tabular-nums focus:border-amber-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-address"
                    className="block text-xs font-semibold text-stone-800"
                  >
                    {fulfillment === 'delivery'
                      ? 'Dholka Delivery Address & Landmark *'
                      : fulfillment === 'takeaway'
                        ? 'Pickup Time / Cooking Note (Optional)'
                        : 'Arrival Time / Spice Preference (Optional)'}
                  </label>
                  <textarea
                    id="order-address"
                    rows={2}
                    value={addressOrNote}
                    onChange={(e) => setAddressOrNote(e.target.value)}
                    placeholder={
                      fulfillment === 'delivery'
                        ? 'Society / Street name, near landmark, Dholka'
                        : 'e.g., Jain prep without onion/garlic, pickup in 25 mins'
                    }
                    className="mt-1 w-full rounded-lg border border-stone-300 bg-white p-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800"
                  >
                    {error}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer Totals */}
        {cartEntries.length > 0 && !orderSummary && (
          <div className="border-t border-stone-200 bg-white p-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Item Subtotal</span>
                <span className="tabular-nums font-medium">₹{subtotal}</span>
              </div>
              {fulfillment === 'delivery' && (
                <div className="flex justify-between text-stone-600">
                  <span>
                    Dholka Delivery (Free ₹{RESTAURANT_INFO.freeDeliveryMin}+)
                  </span>
                  <span className="tabular-nums font-medium">
                    {deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-stone-100 pt-2 text-base font-bold text-stone-900">
                <span>Total Payable (Cash / UPI)</span>
                <span className="tabular-nums">₹{grandTotal}</span>
              </div>
            </div>

            <button
              type="submit"
              form="cart-checkout-form"
              className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-amber-700 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-800 transition-colors cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Confirm &amp; Send Order via WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
