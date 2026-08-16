import React from 'react';
import { Home, Store, Heart, User } from 'lucide-react';
import { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  wishlistCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChangeTab,
  wishlistCount,
}) => {
  const tabs = [
    { id: 'home' as TabType, label: 'HOME', icon: Home },
    { id: 'shop' as TabType, label: 'SHOP', icon: Store },
    { id: 'wishlist' as TabType, label: 'WISHLIST', icon: Heart, badge: wishlistCount },
    { id: 'profile' as TabType, label: 'PROFILE', icon: User },
  ];

  return (
    <nav
      id="bottom-app-navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#faf9f6]/95 backdrop-blur-lg border-t border-black/[0.06] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-md mx-auto grid grid-cols-4 h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              onClick={() => onChangeTab(tab.id)}
              className={`flex flex-col items-center justify-center relative transition-colors ${
                isActive ? 'text-neutral-950 font-semibold' : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              <div className="relative mb-1">
                <Icon
                  className={`w-[18px] h-[18px] transition-transform ${
                    isActive ? 'stroke-[2.2] scale-105' : 'stroke-[1.5]'
                  } ${tab.id === 'wishlist' && isActive ? 'fill-neutral-950 text-neutral-950' : ''}`}
                />
                {tab.badge !== undefined && tab.badge > 0 && tab.id === 'wishlist' && (
                  <span
                    id="nav-wishlist-badge"
                    className="absolute -top-1 -right-2 w-3.5 h-3.5 bg-neutral-950 text-[#faf9f6] text-[8px] font-sans rounded-full flex items-center justify-center"
                  >
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] tracking-[0.08em] font-sans font-medium">
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1 w-4 h-[1.5px] bg-neutral-950 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
