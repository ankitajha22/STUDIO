import React from 'react';
import { Menu, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  onOpenMenu: () => void;
  onOpenBag: () => void;
  bagCount: number;
  onLogoClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMenu,
  onOpenBag,
  bagCount,
  onLogoClick,
}) => {
  return (
    <header
      id="main-app-header"
      className="sticky top-0 z-40 bg-[#faf9f6]/95 backdrop-blur-md border-b border-black/[0.04] px-5 py-4 transition-all duration-300"
    >
      <div className="max-w-md mx-auto flex items-center justify-between">
        {/* Hamburger Menu */}
        <button
          id="btn-open-menu"
          onClick={onOpenMenu}
          aria-label="Open Navigation Menu"
          className="p-1 -ml-1 text-neutral-900 hover:opacity-60 transition-opacity active:scale-95"
        >
          <Menu className="w-5 h-5 stroke-[1.5]" />
        </button>

        {/* Brand Logo */}
        <button
          id="btn-brand-logo"
          onClick={onLogoClick}
          className="font-cinzel text-base md:text-lg tracking-[0.32em] font-semibold text-neutral-950 hover:opacity-80 transition-opacity uppercase"
        >
          L U M I È R E
        </button>

        {/* Shopping Bag Icon with Badge */}
        <button
          id="btn-open-bag"
          onClick={onOpenBag}
          aria-label="View Shopping Bag"
          className="p-1 -mr-1 text-neutral-900 hover:opacity-60 transition-opacity relative active:scale-95"
        >
          <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
          {bagCount > 0 && (
            <span
              id="bag-counter-badge"
              className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] bg-neutral-950 text-[#faf9f6] text-[9px] font-sans font-medium rounded-full flex items-center justify-center px-1"
            >
              {bagCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
