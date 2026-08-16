/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { TabType, Product, CartItem, FilterState } from './types';
import { PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { ShopScreen } from './components/ShopScreen';
import { ProductDetailScreen } from './components/ProductDetailScreen';
import { WishlistScreen } from './components/WishlistScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { BagDrawer } from './components/BagDrawer';
import { MenuDrawer } from './components/MenuDrawer';
import { SizeGuideModal } from './components/SizeGuideModal';
import { FilterModal } from './components/FilterModal';
import { Check, Sparkles } from 'lucide-react';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Initial wishlist with the 4 exact items from screenshot Image 1.png
  const [wishlistIds, setWishlistIds] = useState<string[]>([
    'sculpted-silk-gown',
    'archive-clutch',
    'structured-blazer',
    'lumiere-trench',
    'fluid-silk-slip-dress',
    'the-archival-trench',
    'the-monolith-coat',
  ]);

  // Shopping Bag Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'cart-1',
      product: PRODUCTS.find((p) => p.id === 'fluid-silk-slip-dress') || PRODUCTS[0],
      size: 'S',
      quantity: 1,
      addedAt: Date.now(),
    },
  ]);

  // Modals & Drawers State
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterInitialTab, setFilterInitialTab] = useState<'size' | 'color' | 'fabric'>('size');

  // Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Filter State matching the screenshot labels (Image 5: SIZE: ALL, COLOR: MONO, FABRIC: WOOL, SILK)
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    size: 'ALL',
    color: 'MONO',
    fabric: 'WOOL, SILK',
    sortBy: 'featured',
  });

  // Filtered products for Shop screen
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (filters.category && filters.category !== 'all') {
      result = result.filter((p) => p.category === filters.category);
    }

    if (filters.color && filters.color !== 'ALL') {
      if (filters.color === 'MONO') {
        result = result.filter(
          (p) => p.color === 'Monochrome' || p.color === 'Noir' || p.color === 'Ivory'
        );
      } else {
        result = result.filter(
          (p) => p.color.toUpperCase() === filters.color.toUpperCase()
        );
      }
    }

    if (filters.size && filters.size !== 'ALL') {
      result = result.filter((p) => p.sizes.includes(filters.size));
    }

    // Sorting
    if (filters.sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [filters]);

  // Wishlist products
  const wishlistProducts = useMemo(() => {
    return wishlistIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean) as Product[];
  }, [wishlistIds]);

  // Toggle Wishlist handler
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast(`Removed from Wishlist`);
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`Added ${product.name} to Wishlist`);
        return [...prev, product.id];
      }
    });
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
    showToast(`Piece removed from Wishlist`);
  };

  // Add to Bag handler
  const handleAddToBag = (product: Product, size: string = 'S') => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: `cart-${Date.now()}`,
          product,
          size,
          quantity: 1,
          addedAt: Date.now(),
        },
      ];
    });
    showToast(`Added ${product.name} (${size}) to Bag`);
  };

  // Move from wishlist to bag
  const handleMoveToBag = (product: Product) => {
    handleAddToBag(product, product.sizes[0] || 'S');
    setIsBagOpen(true);
  };

  // Cart operations
  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveBagItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearBag = () => {
    setCartItems([]);
  };

  // Category selection handler
  const handleSelectCategory = (category: string) => {
    setFilters((prev) => ({ ...prev, category }));
    setSelectedProduct(null);
    setActiveTab('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset filters
  const handleResetFilters = () => {
    setFilters({
      category: 'all',
      size: 'ALL',
      color: 'ALL',
      fabric: 'ALL',
      sortBy: 'featured',
    });
    setIsFilterOpen(false);
  };

  const openFilterWithTab = (tab?: 'size' | 'color' | 'fabric') => {
    if (tab) setFilterInitialTab(tab);
    setIsFilterOpen(true);
  };

  const totalBagItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f3f2ee] flex justify-center selection:bg-neutral-900 selection:text-white">
      {/* Phone/App Viewport Wrapper (Centered luxury mobile frame on desktop, fluid on mobile) */}
      <div className="w-full max-w-md min-h-screen bg-[#faf9f6] text-neutral-950 shadow-2xl relative flex flex-col">
        {/* Top Header */}
        <Header
          onOpenMenu={() => setIsMenuOpen(true)}
          onOpenBag={() => setIsBagOpen(true)}
          bagCount={totalBagItemsCount}
          onLogoClick={() => {
            setSelectedProduct(null);
            setActiveTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {/* Floating Quick Toast */}
        {toastMessage && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-neutral-950 text-[#faf9f6] text-xs font-sans px-5 py-3 shadow-xl flex items-center space-x-2 animate-in fade-in slide-in-from-top-3 duration-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Main Content Areas */}
        <main className="flex-1">
          {selectedProduct ? (
            /* Product Detail Screen (Image 7.png) */
            <ProductDetailScreen
              product={selectedProduct}
              isWishlisted={wishlistIds.includes(selectedProduct.id)}
              onToggleWishlist={handleToggleWishlist}
              onAddToBag={handleAddToBag}
              onSelectProduct={(p) => {
                setSelectedProduct(p);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
              onBack={() => setSelectedProduct(null)}
              onOpenFilterDrawer={() => openFilterWithTab()}
            />
          ) : activeTab === 'home' ? (
            /* Home Screen (Image 3.jpeg) */
            <HomeScreen
              onShopTheLook={() => {
                const dress = PRODUCTS.find((p) => p.id === 'fluid-silk-slip-dress') || PRODUCTS[0];
                setSelectedProduct(dress);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectCategory={handleSelectCategory}
              onViewAllCollections={() => {
                setFilters((prev) => ({ ...prev, category: 'all' }));
                setActiveTab('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectProduct={(p) => {
                setSelectedProduct(p);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenFilterDrawer={() => openFilterWithTab()}
            />
          ) : activeTab === 'shop' ? (
            /* Shop / Collection Screen (Image 5.png) */
            <ShopScreen
              products={filteredProducts}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={(p) => {
                setSelectedProduct(p);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              filters={filters}
              onOpenFilterDrawer={openFilterWithTab}
            />
          ) : activeTab === 'wishlist' ? (
            /* Wishlist Screen (Image 1.png) */
            <WishlistScreen
              wishlistProducts={wishlistProducts}
              onRemoveFromWishlist={handleRemoveFromWishlist}
              onMoveToBag={handleMoveToBag}
              onSelectProduct={(p) => {
                setSelectedProduct(p);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenFilterDrawer={() => openFilterWithTab()}
              onExploreShop={() => {
                setActiveTab('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : (
            /* Profile Screen */
            <ProfileScreen />
          )}
        </main>

        {/* Bottom Navigation */}
        <BottomNav
          activeTab={selectedProduct ? 'shop' : activeTab}
          onChangeTab={(tab) => {
            setSelectedProduct(null);
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          wishlistCount={wishlistIds.length}
        />

        {/* Bag Drawer */}
        <BagDrawer
          isOpen={isBagOpen}
          onClose={() => setIsBagOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveBagItem}
          onClearBag={handleClearBag}
        />

        {/* Navigation Menu Drawer */}
        <MenuDrawer
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          onNavigate={(tab) => {
            setSelectedProduct(null);
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectCategory={handleSelectCategory}
        />

        {/* Size Guide Modal */}
        <SizeGuideModal
          isOpen={isSizeGuideOpen}
          onClose={() => setIsSizeGuideOpen(false)}
        />

        {/* Filter Drawer */}
        <FilterModal
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          filters={filters}
          onUpdateFilters={(newFilters) => setFilters((prev) => ({ ...prev, ...newFilters }))}
          onResetFilters={handleResetFilters}
          initialTab={filterInitialTab}
        />
      </div>
    </div>
  );
}
