import React, { useState } from 'react';
import { Product } from '../types';
import { Heart, ChevronDown, ChevronUp, ArrowLeft, SlidersHorizontal, Check } from 'lucide-react';
import { PRODUCTS } from '../data/products';

interface ProductDetailScreenProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToBag: (product: Product, size: string) => void;
  onSelectProduct: (product: Product) => void;
  onOpenSizeGuide: () => void;
  onBack?: () => void;
  onOpenFilterDrawer: () => void;
}

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onSelectProduct,
  onOpenSizeGuide,
  onBack,
  onOpenFilterDrawer,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.length > 1 ? product.sizes[1] || product.sizes[0] : product.sizes[0]
  );
  const [openAccordion, setOpenAccordion] = useState<'sustainability' | 'care' | null>(null);
  const [addedAnimation, setAddedAnimation] = useState(false);

  // Complete the look products
  const completeTheLookProducts = (product.completeTheLookIds || ['strappy-heel', 'vault-clutch'])
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  const handleAdd = () => {
    onAddToBag(product, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  const toggleAccordion = (name: 'sustainability' | 'care') => {
    setOpenAccordion(openAccordion === name ? null : name);
  };

  return (
    <div id="product-detail-screen" className="pb-28">
      {/* Top back & action navigation */}
      {onBack && (
        <div className="px-5 py-3 max-w-md mx-auto flex items-center justify-between">
          <button
            id="btn-product-back"
            onClick={onBack}
            className="flex items-center space-x-1 text-xs font-sans tracking-[0.15em] text-neutral-600 hover:text-neutral-950 uppercase"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span>BACK TO COLLECTION</span>
          </button>
        </div>
      )}

      {/* Lookbook Gallery Showcase */}
      <section className="px-5 max-w-md mx-auto space-y-4">
        {/* Main hero image */}
        <div className="relative aspect-[3/4] bg-[#f2f1ee] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Secondary detail shots (silk drape & back detail) */}
        {product.secondaryImages && product.secondaryImages.length >= 2 && (
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[4/5] bg-[#f2f1ee] overflow-hidden">
              <img
                src={product.secondaryImages[0]}
                alt="Fabric texture close-up"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-[4/5] bg-[#f2f1ee] overflow-hidden">
              <img
                src={product.secondaryImages[1]}
                alt="Garment construction detail"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        )}

        {/* Third styled model portrait shot */}
        {product.secondaryImages && product.secondaryImages[2] && (
          <div className="aspect-[16/9] sm:aspect-[3/2] bg-[#f2f1ee] overflow-hidden">
            <img
              src={product.secondaryImages[2]}
              alt="Editorial styled look"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        )}
      </section>

      {/* Product Metadata & Purchasing Section */}
      <section className="px-5 pt-8 max-w-md mx-auto">
        {/* Collection & Wishlist Header */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] tracking-[0.28em] font-sans text-neutral-500 uppercase">
            {product.collection || 'COLLECTION Nº 04'}
          </span>
          <button
            id="btn-detail-wishlist-toggle"
            onClick={() => onToggleWishlist(product)}
            aria-label="Toggle Wishlist"
            className="p-1 text-neutral-900 hover:opacity-70 transition-opacity"
          >
            <Heart
              className={`w-5 h-5 ${
                isWishlisted
                  ? 'fill-neutral-950 stroke-neutral-950'
                  : 'stroke-neutral-900 stroke-[1.5]'
              }`}
            />
          </button>
        </div>

        {/* Title & Price */}
        <h1
          id="product-detail-title"
          className="font-serif-luxury text-3xl sm:text-4xl text-neutral-950 font-normal tracking-tight mb-2"
        >
          {product.name}
        </h1>
        <p className="font-sans text-lg font-normal text-neutral-900 mb-6">
          ${product.price.toFixed(2)}
        </p>

        {/* Editorial Description */}
        <p className="text-[13px] text-neutral-700 font-sans leading-relaxed mb-8">
          {product.description}
        </p>

        {/* Material & Origin Specs */}
        <div className="space-y-3 py-4 border-t border-b border-black/[0.06] mb-8 text-[12px] font-sans">
          <div className="flex items-baseline justify-between">
            <span className="tracking-[0.18em] text-neutral-500 uppercase text-[10px]">
              MATERIAL
            </span>
            <span className="font-editorial italic text-neutral-900 text-sm font-medium">
              {product.fabric || '100% Mulberry Silk'}
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="tracking-[0.18em] text-neutral-500 uppercase text-[10px]">
              ORIGIN
            </span>
            <span className="text-neutral-900 font-medium">
              {product.origin || 'Milan, Italy'}
            </span>
          </div>
        </div>

        {/* Size Selection */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3 text-[11px] font-sans">
            <span className="tracking-[0.2em] font-medium text-neutral-900 uppercase">
              SELECT SIZE
            </span>
            <button
              id="btn-open-size-guide"
              onClick={onOpenSizeGuide}
              className="tracking-[0.16em] text-neutral-600 hover:text-neutral-950 underline underline-offset-4 decoration-black/30"
            >
              SIZE GUIDE
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {product.sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  id={`size-choice-${size}`}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 text-xs font-sans tracking-[0.15em] border transition-all ${
                    isSelected
                      ? 'bg-neutral-950 text-white border-neutral-950 font-medium shadow-xs'
                      : 'bg-white/70 text-neutral-800 border-neutral-300/80 hover:border-neutral-950'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Add to Bag CTA */}
        <div className="space-y-3 mb-10">
          <button
            id="btn-add-to-bag-cta"
            onClick={handleAdd}
            className="w-full bg-neutral-950 text-[#faf9f6] text-[11px] font-sans font-medium tracking-[0.28em] py-4 hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center space-x-2"
          >
            {addedAnimation ? (
              <>
                <Check className="w-4 h-4" />
                <span>ADDED TO BAG</span>
              </>
            ) : (
              <span>ADD TO BAG</span>
            )}
          </button>
          <p className="text-[11px] text-neutral-500 text-center font-sans">
            Free express shipping on all curated orders.
          </p>
        </div>

        {/* Accordions (Sustainability & Care) */}
        <div className="border-t border-black/[0.06] mb-14 divide-y divide-black/[0.06]">
          {/* Sustainability */}
          <div className="py-4">
            <button
              id="accordion-sustainability-toggle"
              onClick={() => toggleAccordion('sustainability')}
              className="w-full flex items-center justify-between text-[11px] font-sans tracking-[0.2em] font-medium text-neutral-900 uppercase"
            >
              <span>SUSTAINABILITY</span>
              {openAccordion === 'sustainability' ? (
                <ChevronUp className="w-4 h-4 text-neutral-600" />
              ) : (
                <ChevronDown className="w-4 h-4 text-neutral-600" />
              )}
            </button>
            {openAccordion === 'sustainability' && (
              <div className="pt-3 text-[12px] font-sans text-neutral-600 leading-relaxed">
                {product.sustainability ||
                  'Woven from 100% organic GOTS-certified mulberry silk in a carbon-neutral mill outside Lake Como. Dyed using closed-loop, non-toxic mineral dyes.'}
              </div>
            )}
          </div>

          {/* Care Instructions */}
          <div className="py-4">
            <button
              id="accordion-care-toggle"
              onClick={() => toggleAccordion('care')}
              className="w-full flex items-center justify-between text-[11px] font-sans tracking-[0.2em] font-medium text-neutral-900 uppercase"
            >
              <span>CARE INSTRUCTIONS</span>
              {openAccordion === 'care' ? (
                <ChevronUp className="w-4 h-4 text-neutral-600" />
              ) : (
                <ChevronDown className="w-4 h-4 text-neutral-600" />
              )}
            </button>
            {openAccordion === 'care' && (
              <div className="pt-3 text-[12px] font-sans text-neutral-600 leading-relaxed">
                {product.careInstructions ||
                  'Specialist dry clean only or gentle hand wash in lukewarm water with neutral silk detergent. Cool iron on reverse with protective pressing cloth.'}
              </div>
            )}
          </div>
        </div>

        {/* Complete the Look Section */}
        {completeTheLookProducts.length > 0 && (
          <section id="product-complete-look-section" className="pt-6 border-t border-black/[0.06]">
            <h2 className="font-serif-luxury text-2xl text-neutral-950 font-normal text-center mb-8">
              Complete the Look
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {completeTheLookProducts.map((item) => (
                <div
                  key={item.id}
                  id={`complete-look-item-${item.id}`}
                  onClick={() => onSelectProduct(item)}
                  className="cursor-pointer group"
                >
                  <div className="aspect-square bg-[#f2f1ee] overflow-hidden mb-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-[10px] tracking-[0.2em] font-sans font-medium text-neutral-900 uppercase group-hover:opacity-75">
                    {item.name}
                  </h3>
                  <p className="text-xs font-sans text-neutral-600 mt-0.5">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </section>

      {/* Floating Action Button */}
      <button
        id="btn-floating-detail-filter"
        onClick={onOpenFilterDrawer}
        aria-label="Filter"
        className="fixed bottom-20 right-5 z-30 w-11 h-11 bg-neutral-950 text-white flex items-center justify-center shadow-lg hover:bg-neutral-800 active:scale-95 transition-all"
      >
        <SlidersHorizontal className="w-4 h-4 stroke-[1.75]" />
      </button>
    </div>
  );
};
