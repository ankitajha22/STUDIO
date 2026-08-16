import React from 'react';
import { X, ArrowRight, MapPin, Sparkles, Phone, Compass, BookOpen, Layers } from 'lucide-react';
import { TabType } from '../types';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: TabType) => void;
  onSelectCategory: (category: string) => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSelectCategory,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 left-0 max-w-full flex pr-10">
        <div className="w-screen max-w-sm bg-[#faf9f6] shadow-2xl flex flex-col justify-between p-6">
          {/* Header */}
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-black/[0.06]">
              <span className="font-cinzel text-lg tracking-[0.32em] font-semibold text-neutral-950">
                L U M I È R E
              </span>
              <button
                id="btn-close-menu-drawer"
                onClick={onClose}
                className="p-1.5 text-neutral-600 hover:text-neutral-950 transition-colors"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Main Navigation Links */}
            <div className="py-6 space-y-6">
              <div>
                <span className="text-[10px] tracking-[0.28em] font-sans text-neutral-400 uppercase block mb-3">
                  MAISON
                </span>
                <nav className="space-y-4">
                  <button
                    onClick={() => {
                      onNavigate('home');
                      onClose();
                    }}
                    className="block w-full text-left font-serif-luxury text-2xl text-neutral-950 hover:translate-x-1 transition-transform"
                  >
                    The Winter Anthology
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('shop');
                      onClose();
                    }}
                    className="block w-full text-left font-serif-luxury text-2xl text-neutral-950 hover:translate-x-1 transition-transform"
                  >
                    Collection 004: L&apos;Essence
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('wishlist');
                      onClose();
                    }}
                    className="block w-full text-left font-serif-luxury text-2xl text-neutral-950 hover:translate-x-1 transition-transform"
                  >
                    Curated Wishlist
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('profile');
                      onClose();
                    }}
                    className="block w-full text-left font-serif-luxury text-2xl text-neutral-950 hover:translate-x-1 transition-transform"
                  >
                    Client Concierge & Profile
                  </button>
                </nav>
              </div>

              {/* Collections by Category */}
              <div className="pt-4 border-t border-black/[0.06]">
                <span className="text-[10px] tracking-[0.28em] font-sans text-neutral-400 uppercase block mb-3">
                  CATEGORIES
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs font-sans tracking-[0.16em] uppercase">
                  <button
                    onClick={() => {
                      onSelectCategory('dresses');
                      onClose();
                    }}
                    className="text-left py-1 text-neutral-700 hover:text-neutral-950 flex items-center justify-between group"
                  >
                    <span>Dresses</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <button
                    onClick={() => {
                      onSelectCategory('outerwear');
                      onClose();
                    }}
                    className="text-left py-1 text-neutral-700 hover:text-neutral-950 flex items-center justify-between group"
                  >
                    <span>Outerwear</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <button
                    onClick={() => {
                      onSelectCategory('accessories');
                      onClose();
                    }}
                    className="text-left py-1 text-neutral-700 hover:text-neutral-950 flex items-center justify-between group"
                  >
                    <span>Accessories</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <button
                    onClick={() => {
                      onSelectCategory('tailoring');
                      onClose();
                    }}
                    className="text-left py-1 text-neutral-700 hover:text-neutral-950 flex items-center justify-between group"
                  >
                    <span>Tailoring</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <div className="pt-6 border-t border-black/[0.06] space-y-3 text-[11px] font-sans text-neutral-600">
            <div className="flex items-center space-x-2">
              <MapPin className="w-3.5 h-3.5 text-neutral-900" />
              <span>Flagship: Via Montenapoleone, Milan</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-3.5 h-3.5 text-neutral-900" />
              <span>Private Concierge: +39 02 8847 900</span>
            </div>
            <p className="text-[10px] text-neutral-400 pt-2">
              © {new Date().getFullYear()} LUMIÈRE HAUTE COUTURE. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
