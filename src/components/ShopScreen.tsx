import React from 'react';
import { Product, FilterState } from '../types';
import { Heart, ChevronDown, SlidersHorizontal } from 'lucide-react';

interface ShopScreenProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  filters: FilterState;
  onOpenFilterDrawer: (initialTab?: 'size' | 'color' | 'fabric') => void;
}

export const ShopScreen: React.FC<ShopScreenProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  filters,
  onOpenFilterDrawer,
}) => {
  return (
    <div id="shop-screen" className="pb-36">
      {/* Editorial Header Section */}
      <section className="px-5 pt-8 pb-6 max-w-md mx-auto">
        <span className="text-[10px] tracking-[0.28em] font-sans text-neutral-500 uppercase block mb-2">
          COLLECTION 004 / L&apos;ESSENCE
        </span>
        <h1
          id="shop-editorial-title"
          className="font-serif-luxury text-3xl sm:text-4xl text-neutral-950 font-normal leading-[1.18] tracking-tight max-w-xs"
        >
          Quiet Elegance in Monochrome.
        </h1>
      </section>

      {/* Product List Feed */}
      <section id="shop-product-feed" className="px-5 max-w-md mx-auto space-y-12">
        {products.map((product) => {
          const isWishlisted = wishlistIds.includes(product.id);

          return (
            <article
              key={product.id}
              id={`shop-product-card-${product.id}`}
              className="group cursor-pointer"
            >
              {/* Product Image Container */}
              <div
                className="relative aspect-[3/4] sm:aspect-[4/5] bg-[#f2f1ee] overflow-hidden mb-4 transition-all duration-300"
                onClick={() => onSelectProduct(product)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Wishlist Heart Button */}
                <button
                  id={`btn-wishlist-toggle-${product.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(product);
                  }}
                  aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                  className="absolute top-3 right-3 w-9 h-9 bg-white/90 hover:bg-white text-neutral-900 flex items-center justify-center shadow-xs transition-all active:scale-90"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      isWishlisted
                        ? 'fill-neutral-950 stroke-neutral-950'
                        : 'stroke-neutral-900 stroke-[1.75]'
                    }`}
                  />
                </button>
              </div>

              {/* Product Meta Details */}
              <div
                className="flex items-start justify-between"
                onClick={() => onSelectProduct(product)}
              >
                <div>
                  <h3 className="font-serif-luxury text-lg text-neutral-950 font-normal group-hover:opacity-75 transition-opacity">
                    {product.name}
                  </h3>
                  {product.subtitle && (
                    <p className="text-[10px] tracking-[0.18em] font-sans text-neutral-500 uppercase mt-0.5">
                      {product.subtitle}
                    </p>
                  )}
                </div>
                <span className="font-sans text-sm font-medium text-neutral-900 tracking-tight">
                  ${product.price.toLocaleString()}
                </span>
              </div>
            </article>
          );
        })}

        {/* Discover More CTA */}
        <div className="pt-6 pb-4">
          <button
            id="btn-shop-discover-more"
            onClick={() => onOpenFilterDrawer()}
            className="w-full bg-neutral-950 text-[#faf9f6] text-[11px] font-sans font-medium tracking-[0.25em] py-4 hover:bg-neutral-800 active:scale-[0.99] transition-all text-center"
          >
            DISCOVER MORE
          </button>
        </div>
      </section>

      {/* Floating Filter Button */}
      <button
        id="btn-floating-shop-filter"
        onClick={() => onOpenFilterDrawer()}
        aria-label="Open Filters"
        className="fixed bottom-28 right-5 z-30 w-11 h-11 bg-neutral-950 text-white flex items-center justify-center shadow-lg hover:bg-neutral-800 active:scale-95 transition-all"
      >
        <SlidersHorizontal className="w-4 h-4 stroke-[1.75]" />
      </button>

      {/* Bottom Filter Strip (Above Bottom Nav) */}
      <div
        id="shop-filter-strip"
        className="fixed bottom-16 left-0 right-0 z-30 bg-[#faf9f6]/95 backdrop-blur-md border-t border-black/[0.06] py-3 px-5"
      >
        <div className="max-w-md mx-auto flex items-center justify-between text-[10px] tracking-[0.14em] font-sans text-neutral-700">
          {/* Size Filter */}
          <button
            id="filter-trigger-size"
            onClick={() => onOpenFilterDrawer('size')}
            className="flex items-center space-x-1 hover:text-neutral-950 transition-colors uppercase"
          >
            <span>SIZE: <strong className="font-semibold text-neutral-950">{filters.size}</strong></span>
            <ChevronDown className="w-3 h-3 stroke-[2]" />
          </button>

          {/* Color Filter */}
          <button
            id="filter-trigger-color"
            onClick={() => onOpenFilterDrawer('color')}
            className="flex items-center space-x-1.5 hover:text-neutral-950 transition-colors uppercase"
          >
            <span>COLOR:</span>
            <span className="inline-block w-2.5 h-2.5 bg-neutral-950 rounded-[1px]" />
            <strong className="font-semibold text-neutral-950">{filters.color}</strong>
            <ChevronDown className="w-3 h-3 stroke-[2]" />
          </button>

          {/* Fabric Filter */}
          <button
            id="filter-trigger-fabric"
            onClick={() => onOpenFilterDrawer('fabric')}
            className="flex items-center space-x-1 hover:text-neutral-950 transition-colors uppercase"
          >
            <span>FABRIC: <strong className="font-semibold text-neutral-950">{filters.fabric}</strong></span>
            <ChevronDown className="w-3 h-3 stroke-[2]" />
          </button>
        </div>
      </div>
    </div>
  );
};
