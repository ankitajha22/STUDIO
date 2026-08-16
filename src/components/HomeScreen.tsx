import React from 'react';
import { CATEGORIES } from '../data/products';
import { Product } from '../types';
import { SlidersHorizontal } from 'lucide-react';

interface HomeScreenProps {
  onShopTheLook: () => void;
  onSelectCategory: (category: string) => void;
  onViewAllCollections: () => void;
  onSelectProduct: (product: Product) => void;
  onOpenFilterDrawer: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onShopTheLook,
  onSelectCategory,
  onViewAllCollections,
  onSelectProduct,
  onOpenFilterDrawer,
}) => {
  return (
    <div id="home-screen" className="pb-28">
      {/* Hero Banner Section */}
      <section id="home-hero-banner" className="relative w-full overflow-hidden bg-[#e8ded3]">
        <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full max-w-md mx-auto">
          {/* Hero Image */}
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
            alt="The Winter Anthology Model"
            className="w-full h-full object-cover object-top"
          />
          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

          {/* Hero Typography & CTA */}
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 px-6 text-center">
            <h1
              id="hero-title"
              className="font-serif-luxury text-3xl sm:text-4xl text-white font-normal leading-tight tracking-wide drop-shadow-md mb-6 max-w-xs"
            >
              The Winter Anthology
            </h1>
            <button
              id="btn-hero-shop-look"
              onClick={onShopTheLook}
              className="bg-neutral-950 text-[#faf9f6] text-[11px] font-sans font-medium tracking-[0.25em] px-8 py-3.5 hover:bg-neutral-800 active:scale-95 transition-all shadow-md"
            >
              SHOP THE LOOK
            </button>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section id="home-collections-section" className="px-5 pt-10 pb-6 max-w-md mx-auto">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-serif-luxury text-2xl text-neutral-900 font-normal">
            Collections
          </h2>
          <button
            id="btn-collections-view-all"
            onClick={onViewAllCollections}
            className="text-[11px] tracking-[0.18em] font-sans font-medium text-neutral-900 hover:text-neutral-600 underline underline-offset-4 decoration-black/40"
          >
            VIEW ALL
          </button>
        </div>

        {/* Circular Categories Carousel */}
        <div className="flex items-start space-x-6 overflow-x-auto no-scrollbar py-2 -mx-5 px-5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              id={`collection-circle-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              className="flex flex-col items-center flex-shrink-0 group focus:outline-none"
            >
              <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-full overflow-hidden p-1 border border-neutral-300/80 group-hover:border-neutral-900 transition-colors bg-white shadow-xs">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="mt-3 text-[11px] tracking-[0.18em] font-sans font-medium text-neutral-800 group-hover:text-neutral-950">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Issue No. 04 — Essentialism Editorial Feature */}
      <section id="home-editorial-feature" className="px-5 pt-10 pb-12 max-w-md mx-auto">
        <div className="text-center mb-8">
          <span className="text-[10px] tracking-[0.28em] font-sans text-neutral-500 uppercase">
            ISSUE NO. 04 — ESSENTIALISM
          </span>
        </div>

        {/* Dual Artistic Imagery Layout */}
        <div className="grid grid-cols-12 gap-4 items-start mb-6">
          {/* Monolith Architectural Art */}
          <div className="col-span-7 bg-[#f2f1ed] aspect-[2/3] overflow-hidden shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop"
              alt="Monolith architectural study"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Monochrome Botanical Palm Frond */}
          <div className="col-span-5 flex flex-col space-y-4 pt-8">
            <div className="aspect-[1/2] bg-neutral-900 overflow-hidden shadow-xs">
              <img
                src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800&auto=format&fit=crop"
                alt="Botanical shadow study"
                className="w-full h-full object-cover grayscale contrast-125"
              />
            </div>
            <div>
              <button
                id="btn-editorial-discover"
                onClick={onViewAllCollections}
                className="text-[11px] tracking-[0.2em] font-sans font-medium text-neutral-900 underline underline-offset-4 decoration-black/40 hover:opacity-70"
              >
                DISCOVER
              </button>
            </div>
          </div>
        </div>

        {/* The Monolith Coat Description */}
        <div className="max-w-xs">
          <h3 className="font-serif-luxury text-xl text-neutral-950 font-normal mb-2">
            The Monolith Coat
          </h3>
          <p className="text-[13px] text-neutral-600 font-sans leading-relaxed">
            Structural integrity meets raw silk. A study in architectural volume for the modern nomad.
          </p>
        </div>
      </section>

      {/* Editorial Quote Section */}
      <section id="home-quote-section" className="px-6 py-14 max-w-md mx-auto text-center border-t border-black/[0.04]">
        <blockquote className="font-editorial italic text-xl sm:text-2xl text-neutral-800 leading-relaxed max-w-sm mx-auto mb-8 font-normal">
          &ldquo;Fashion is the most powerful art we have. It is how we present our souls to the world.&rdquo;
        </blockquote>
        <div className="w-[1px] h-10 bg-neutral-300 mx-auto" />
      </section>

      {/* Floating Action / Filter Button */}
      <button
        id="btn-floating-home-filter"
        onClick={onOpenFilterDrawer}
        aria-label="Filter Collection"
        className="fixed bottom-20 right-5 z-30 w-11 h-11 bg-neutral-950 text-white flex items-center justify-center shadow-lg hover:bg-neutral-800 active:scale-95 transition-all"
      >
        <SlidersHorizontal className="w-4 h-4 stroke-[1.75]" />
      </button>
    </div>
  );
};
