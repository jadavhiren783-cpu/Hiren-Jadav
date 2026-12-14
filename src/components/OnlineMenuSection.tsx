import { useState } from 'react';
import { Minus, Plus, Search, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/restaurantData';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface OnlineMenuSectionProps {
  cart: Record<string, number>;
  onAddItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onOpenCart: () => void;
}

function DishImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-stone-100 text-stone-500">
        <UtensilsCrossed className="h-8 w-8 text-amber-700/70" aria-hidden="true" />
        <span className="mt-2 text-xs font-medium text-stone-600">{alt}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export default function OnlineMenuSection({
  cart,
  onAddItem,
  onRemoveItem,
  onOpenCart,
}: OnlineMenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredSignatureItems = MENU_ITEMS.filter((item) => item.signature && item.image);

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCat =
      selectedCategory === 'All' || item.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query.length === 0 ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  const totalCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const totalAmount = Object.entries(cart).reduce((sum, [id, qty]) => {
    const found = MENU_ITEMS.find((m) => m.id === id);
    return sum + (found ? found.price * qty : 0);
  }, 0);

  return (
    <section id="menu" className="border-b border-stone-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-amber-800">
              Online Food Ordering · Dine-In, Takeaway &amp; Dholka Delivery
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl [text-wrap:balance]">
              Order Fresh Pure-Veg Dishes Online
            </h2>
            <p className="mt-3 text-base text-stone-600">
              Add dishes to your order bag and send your complete order directly to
              our kitchen on WhatsApp—no app download or hidden fees.
            </p>
          </div>

          {totalCount > 0 && (
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex min-h-[46px] items-center justify-center gap-3 rounded-lg bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                View Order Bag ({totalCount}) · ₹{totalAmount}
              </span>
            </button>
          )}
        </div>

        {/* Featured Chef Signatures (3-Column Photo Grid) */}
        <div className="mt-10">
          <h3 className="text-sm font-semibold text-stone-900">
            House Signatures in Dholka
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSignatureItems.map((dish) => {
              const qty = cart[dish.id] || 0;
              return (
                <article
                  key={dish.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-[#FAF9F6] transition-shadow hover:shadow-md"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    {dish.image && <DishImage src={dish.image} alt={dish.name} />}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                      <span>{dish.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dish.spiceNote}</span>
                    </div>
                    <h4 className="mt-1.5 text-lg font-semibold text-stone-900">
                      {dish.name}
                    </h4>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-stone-600">
                      {dish.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-200 pt-4">
                      <div>
                        <p className="text-lg font-bold text-stone-900 tabular-nums">
                          ₹{dish.price}
                        </p>
                        <p className="text-xs text-stone-500">{dish.serving}</p>
                      </div>
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddItem(dish.id)}
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      ) : (
                        <div className="inline-flex min-h-[42px] items-center rounded-lg border border-stone-300 bg-white">
                          <button
                            type="button"
                            onClick={() => onRemoveItem(dish.id)}
                            aria-label={`Decrease quantity of ${dish.name}`}
                            className="flex h-10 w-10 items-center justify-center text-stone-700 hover:bg-stone-100 rounded-l-lg cursor-pointer"
                          >
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <span className="min-w-[2rem] text-center text-sm font-bold text-stone-900 tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAddItem(dish.id)}
                            aria-label={`Increase quantity of ${dish.name}`}
                            className="flex h-10 w-10 items-center justify-center text-stone-700 hover:bg-stone-100 rounded-r-lg cursor-pointer"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Full Interactive Menu Controls */}
        <div className="mt-12 border-t border-stone-200 pt-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Menu Categories"
              className="flex flex-wrap items-center gap-1.5 rounded-lg bg-stone-100 p-1"
            >
              {MENU_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search Menu */}
            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search paneer, thali, naan..."
                aria-label="Search menu dishes"
                className="min-h-[42px] w-full rounded-lg border border-stone-300 bg-white pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
              />
            </div>
          </div>

          {/* Menu Items Grid */}
          {filteredItems.length === 0 ? (
            <div className="mt-8 rounded-xl border border-stone-200 bg-[#FAF9F6] p-8 text-center">
              <p className="text-base font-semibold text-stone-900">
                No dishes matched “{searchQuery}”
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Try clearing the search or choosing another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-100 cursor-pointer"
              >
                Reset Menu Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredItems.map((item) => {
                const qty = cart[item.id] || 0;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-stone-200 bg-[#FAF9F6] p-4 sm:flex-row sm:items-center sm:p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.serving}</span>
                      </div>
                      <h4 className="mt-1 text-base font-semibold text-stone-900">
                        {item.name}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-stone-600">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-stone-200 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0 shrink-0">
                      <p className="text-base font-bold text-stone-900 tabular-nums">
                        ₹{item.price}
                      </p>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddItem(item.id)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-900 hover:border-stone-900 hover:bg-stone-900 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add to Order</span>
                        </button>
                      ) : (
                        <div className="inline-flex min-h-[40px] items-center rounded-lg border border-amber-700 bg-white">
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove one ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-stone-800 hover:bg-amber-50 rounded-l-lg cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[1.75rem] text-center text-xs font-bold text-stone-900 tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAddItem(item.id)}
                            aria-label={`Add one more ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-stone-800 hover:bg-amber-50 rounded-r-lg cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
