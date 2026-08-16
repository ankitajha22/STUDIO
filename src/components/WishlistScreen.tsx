import React, { useState } from 'react';
import { Product } from '../types';
import { X, ArrowRight, SlidersHorizontal, ShoppingBag } from 'lucide-react';

interface WishlistScreenProps {
  wishlistProducts: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onMoveToBag: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onOpenFilterDrawer: () => void;
  onExploreShop: () => void;
}

export const WishlistScreen: React.FC<WishlistScreenProps> = ({
  wishlistProducts,
  onRemoveFromWishlist,
  onMoveToBag,
  onSelectProduct,
  onOpenFilterDrawer,
  onExploreShop,
}) => {
  const [displayCount, setDisplayCount] = useState(4);
  const totalCount = 12; // Curated editorial wishlist counter

  const visibleProducts = wishlistProducts.slice(0, displayCount);

  const handleLoadMore = () => {
    setDisplayCount((prev) => Math.min(prev + 4, wishlistProducts.length));
  };

  return (
    <div id="wishlist-screen" className="pb-32">
      {/* Editorial Header Section */}
      <section className="px-5 pt-8 pb-6 max-w-md mx-auto">
        <span className="text-[10px] tracking-[0.28em] font-sans text-neutral-500 uppercase block mb-1">
          CURATED SELECTION
        </span>
        <h1
          id="wishlist-editorial-title"
          className="font-editorial italic text-4xl sm:text-5xl text-neutral-950 font-normal tracking-tight"
        >
          Wishlist
        </h1>
      </section>

      {/* Empty State if no products */}
      {wishlistProducts.length === 0 ? (
        <section className="px-5 py-16 text-center max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-4 text-neutral-400">
            <ShoppingBag className="w-7 h-7 stroke-[1.2]" />
          </div>
          <h2 className="font-serif-luxury text-xl text-neutral-900 mb-2 font-normal">
            Your Wishlist is Empty
          </h2>
          <p className="text-xs text-neutral-500 font-sans leading-relaxed mb-6 max-w-xs mx-auto">
            Save exquisite pieces from our seasonal anthologies to curate your personal luxury collection.
          </p>
          <button
            id="btn-wishlist-explore"
            onClick={onExploreShop}
            className="bg-neutral-950 text-[#faf9f6] text-[11px] font-sans font-medium tracking-[0.25em] px-8 py-3.5 hover:bg-neutral-800 transition-all"
          >
            EXPLORE COLLECTIONS
          </button>
        </section>
      ) : (
        /* Saved Items List */
        <section id="wishlist-items-list" className="px-5 max-w-md mx-auto space-y-12">
          {visibleProducts.map((product) => {
            return (
              <article
                key={product.id}
                id={`wishlist-item-card-${product.id}`}
                className="space-y-4"
              >
                {/* Product Image Box with [X] Remove Button */}
                <div
                  className="relative aspect-[3/4] sm:aspect-[4/5] bg-[#f2f1ee] overflow-hidden cursor-pointer group"
                  onClick={() => onSelectProduct(product)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  {/* Remove Button in Top-Right Box */}
                  <button
                    id={`btn-remove-wishlist-${product.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveFromWishlist(product.id);
                    }}
                    aria-label="Remove item from wishlist"
                    className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white text-neutral-800 flex items-center justify-center shadow-xs transition-transform active:scale-90"
                  >
                    <X className="w-4 h-4 stroke-[1.75]" />
                  </button>
                </div>

                {/* Meta Layout 1: Button on Right (e.g. Sculpted Silk Gown & Lumiere Trench) */}
                {product.id === 'sculpted-silk-gown' || product.id === 'fluid-silk-slip-dress' ? (
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2
                          onClick={() => onSelectProduct(product)}
                          className="font-serif-luxury text-xl text-neutral-950 font-normal hover:opacity-75 transition-opacity cursor-pointer"
                        >
                          {product.name}
                        </h2>
                        <p className="text-[10px] tracking-[0.18em] font-sans text-neutral-500 uppercase mt-0.5">
                          {product.subtitle || 'AUTUMN / WINTER \'24'}
                        </p>
                      </div>
                      <button
                        id={`btn-movetobag-${product.id}`}
                        onClick={() => onMoveToBag(product)}
                        className="bg-neutral-950 text-[#faf9f6] text-[10px] font-sans font-medium tracking-[0.2em] px-5 py-3 hover:bg-neutral-800 transition-all uppercase whitespace-nowrap"
                      >
                        MOVE TO BAG
                      </button>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-sans text-sm font-normal text-neutral-900">
                        ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      <button
                        id={`btn-remove-link-${product.id}`}
                        onClick={() => onRemoveFromWishlist(product.id)}
                        className="text-[10px] tracking-[0.18em] font-sans font-medium text-neutral-800 hover:text-neutral-500 underline underline-offset-4 decoration-black/40 uppercase"
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                ) : product.id === 'archive-clutch' ? (
                  /* Meta Layout 2: Arrow Link (e.g. Archive Clutch) */
                  <div className="space-y-3">
                    <div>
                      <h2
                        onClick={() => onSelectProduct(product)}
                        className="font-serif-luxury text-xl text-neutral-950 font-normal hover:opacity-75 transition-opacity cursor-pointer"
                      >
                        {product.name}
                      </h2>
                      <p className="font-sans text-sm font-normal text-neutral-900 mt-1">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="pt-2 border-b border-black/[0.08] pb-3">
                      <button
                        id={`btn-movetobag-arrow-${product.id}`}
                        onClick={() => onMoveToBag(product)}
                        className="flex items-center justify-between w-full text-[10px] tracking-[0.22em] font-sans font-medium text-neutral-950 hover:opacity-70 transition-opacity uppercase"
                      >
                        <span>MOVE TO BAG</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : product.id === 'structured-blazer' ? (
                  /* Meta Layout 3: Text Links (e.g. Structured Blazer) */
                  <div className="space-y-3">
                    <div>
                      <h2
                        onClick={() => onSelectProduct(product)}
                        className="font-serif-luxury text-xl text-neutral-950 font-normal hover:opacity-75 transition-opacity cursor-pointer"
                      >
                        {product.name}
                      </h2>
                      <p className="font-sans text-sm font-normal text-neutral-900 mt-1">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center space-x-6 pt-1">
                      <button
                        id={`btn-addtobag-link-${product.id}`}
                        onClick={() => onMoveToBag(product)}
                        className="text-[10px] tracking-[0.2em] font-sans font-medium text-neutral-950 underline underline-offset-4 decoration-black/40 hover:opacity-70 uppercase"
                      >
                        ADD TO BAG
                      </button>
                      <button
                        id={`btn-remove-link-blazer-${product.id}`}
                        onClick={() => onRemoveFromWishlist(product.id)}
                        className="text-[10px] tracking-[0.2em] font-sans font-medium text-neutral-500 hover:text-neutral-950 uppercase"
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Default / Lumiere Trench Layout */
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2
                          onClick={() => onSelectProduct(product)}
                          className="font-serif-luxury text-xl text-neutral-950 font-normal hover:opacity-75 transition-opacity cursor-pointer"
                        >
                          {product.name}
                        </h2>
                        {product.subtitle && (
                          <p className="text-[10px] tracking-[0.18em] font-sans text-neutral-500 uppercase mt-0.5">
                            {product.subtitle}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="font-sans text-sm font-normal text-neutral-900 block mb-2">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <button
                      id={`btn-movetobag-default-${product.id}`}
                      onClick={() => onMoveToBag(product)}
                      className="w-full sm:w-auto bg-neutral-950 text-[#faf9f6] text-[10px] font-sans font-medium tracking-[0.2em] px-6 py-3.5 hover:bg-neutral-800 transition-all uppercase"
                    >
                      MOVE TO BAG
                    </button>
                  </div>
                )}
              </article>
            );
          })}

          {/* Pagination & Load More Section */}
          <div className="pt-8 pb-4 text-center space-y-4 border-t border-black/[0.06]">
            <span className="text-[10px] tracking-[0.24em] font-sans text-neutral-500 uppercase block">
              VIEWING {visibleProducts.length} OF {Math.max(totalCount, wishlistProducts.length)} ITEMS
            </span>
            {visibleProducts.length < wishlistProducts.length ? (
              <button
                id="btn-load-more-wishlist"
                onClick={handleLoadMore}
                className="text-[11px] tracking-[0.22em] font-sans font-medium text-neutral-900 underline underline-offset-4 decoration-black/40 hover:opacity-70 uppercase inline-block"
              >
                LOAD MORE SAVED ITEMS
              </button>
            ) : (
              <button
                id="btn-explore-more-curated"
                onClick={onExploreShop}
                className="text-[11px] tracking-[0.22em] font-sans font-medium text-neutral-900 underline underline-offset-4 decoration-black/40 hover:opacity-70 uppercase inline-block"
              >
                EXPLORE NEW ARRIVALS
              </button>
            )}
          </div>
        </section>
      )}

      {/* Floating Filter Button */}
      <button
        id="btn-floating-wishlist-filter"
        onClick={onOpenFilterDrawer}
        aria-label="Filter Wishlist"
        className="fixed bottom-20 right-5 z-30 w-11 h-11 bg-neutral-950 text-white flex items-center justify-center shadow-lg hover:bg-neutral-800 active:scale-95 transition-all"
      >
        <SlidersHorizontal className="w-4 h-4 stroke-[1.75]" />
      </button>
    </div>
  );
};
