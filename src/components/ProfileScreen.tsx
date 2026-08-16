import React, { useState } from 'react';
import { User, Package, Ruler, MapPin, Sparkles, ChevronRight, Clock, ShieldCheck, Check } from 'lucide-react';

export const ProfileScreen: React.FC = () => {
  const [activeSubtab, setActiveSubtab] = useState<'orders' | 'measurements' | 'appointments'>('orders');
  const [appointmentBooked, setAppointmentBooked] = useState(false);

  const pastOrders = [
    {
      id: 'LUM-89241',
      date: 'Aug 12, 2026',
      items: ['Fluid Silk Slip Dress (Noir / S)', 'Strappy Heel (38)'],
      total: 1310.00,
      status: 'In Transit via DHL Express Global',
      eta: 'Delivery Expected Aug 17',
    },
    {
      id: 'LUM-74102',
      date: 'Jun 28, 2026',
      items: ['The Monolith Coat (Monochrome / M)'],
      total: 2800.00,
      status: 'Delivered to Private Residence',
      eta: 'Signed by Client',
    },
  ];

  return (
    <div id="profile-screen" className="pb-32">
      {/* Editorial Header */}
      <section className="px-5 pt-8 pb-6 max-w-md mx-auto">
        <span className="text-[10px] tracking-[0.28em] font-sans text-neutral-500 uppercase block mb-1">
          CLIENT PRIVILEGES
        </span>
        <h1
          id="profile-editorial-title"
          className="font-serif-luxury text-3xl sm:text-4xl text-neutral-950 font-normal tracking-tight"
        >
          Private Account
        </h1>
      </section>

      {/* Member Card */}
      <section className="px-5 max-w-md mx-auto mb-8">
        <div className="bg-gradient-to-br from-neutral-900 to-neutral-950 text-white p-6 shadow-md">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span className="text-[10px] tracking-[0.24em] font-sans uppercase text-amber-100">
                ATELIER PATRON NO. 4821
              </span>
            </div>
            <span className="font-cinzel text-xs tracking-[0.2em] opacity-80">LUMIÈRE</span>
          </div>

          <h2 className="font-serif-luxury text-2xl font-normal tracking-wide mb-1">
            Lady Eleanor Vance
          </h2>
          <p className="text-[11px] font-sans text-neutral-400">
            eleanor.vance@maison-lumiere.com
          </p>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-sans text-neutral-300">
            <span>Dedicated Concierge: <strong>Matteo Rossi</strong></span>
            <span className="text-amber-200 text-[10px] tracking-wider uppercase">Tier 01 Private</span>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="px-5 max-w-md mx-auto mb-6">
        <div className="grid grid-cols-3 border-b border-black/[0.08] text-[11px] font-sans tracking-[0.15em] uppercase">
          <button
            onClick={() => setActiveSubtab('orders')}
            className={`py-3 text-center transition-colors ${
              activeSubtab === 'orders'
                ? 'border-b-2 border-neutral-950 font-semibold text-neutral-950'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setActiveSubtab('measurements')}
            className={`py-3 text-center transition-colors ${
              activeSubtab === 'measurements'
                ? 'border-b-2 border-neutral-950 font-semibold text-neutral-950'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            Tailoring
          </button>
          <button
            onClick={() => setActiveSubtab('appointments')}
            className={`py-3 text-center transition-colors ${
              activeSubtab === 'appointments'
                ? 'border-b-2 border-neutral-950 font-semibold text-neutral-950'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            Boutiques
          </button>
        </div>
      </section>

      {/* Tab Contents */}
      <section className="px-5 max-w-md mx-auto space-y-6">
        {activeSubtab === 'orders' && (
          <div className="space-y-4">
            {pastOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white p-5 border border-black/[0.06] shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-sans">
                  <span className="font-semibold text-neutral-950">{order.id}</span>
                  <span className="text-neutral-500">{order.date}</span>
                </div>
                <div className="space-y-1">
                  {order.items.map((item, idx) => (
                    <p key={idx} className="text-xs text-neutral-700 font-sans">
                      • {item}
                    </p>
                  ))}
                </div>
                <div className="pt-2 border-t border-black/[0.04] flex items-center justify-between text-xs font-sans">
                  <span className="text-neutral-500">{order.status}</span>
                  <span className="font-semibold text-neutral-950">
                    ${order.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSubtab === 'measurements' && (
          <div className="bg-white p-6 border border-black/[0.06] shadow-xs space-y-6">
            <div>
              <h3 className="font-serif-luxury text-lg text-neutral-950 mb-1">
                Saved Atelier Measurements
              </h3>
              <p className="text-xs text-neutral-500 font-sans">
                Used by our Milan master tailors to guarantee precise bias draping.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-sans">
              <div className="p-3 bg-[#f8f7f4] border border-black/[0.04]">
                <span className="text-[10px] tracking-wider text-neutral-400 block uppercase">Bust</span>
                <strong className="text-sm text-neutral-900">86 cm (33.8 in)</strong>
              </div>
              <div className="p-3 bg-[#f8f7f4] border border-black/[0.04]">
                <span className="text-[10px] tracking-wider text-neutral-400 block uppercase">Waist</span>
                <strong className="text-sm text-neutral-900">65 cm (25.5 in)</strong>
              </div>
              <div className="p-3 bg-[#f8f7f4] border border-black/[0.04]">
                <span className="text-[10px] tracking-wider text-neutral-400 block uppercase">High Hips</span>
                <strong className="text-sm text-neutral-900">92 cm (36.2 in)</strong>
              </div>
              <div className="p-3 bg-[#f8f7f4] border border-black/[0.04]">
                <span className="text-[10px] tracking-wider text-neutral-400 block uppercase">Total Height</span>
                <strong className="text-sm text-neutral-900">176 cm (5 ft 9 in)</strong>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-[11px] text-neutral-600 font-sans">
              <ShieldCheck className="w-4 h-4 text-neutral-800" />
              <span>Recommended Standard Ready-to-Wear Size: <strong>S (Small)</strong></span>
            </div>
          </div>
        )}

        {activeSubtab === 'appointments' && (
          <div className="space-y-4">
            <div className="bg-white p-5 border border-black/[0.06] shadow-xs space-y-3">
              <h3 className="font-serif-luxury text-base text-neutral-950">
                Milan Flagship Atelier
              </h3>
              <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                Via Montenapoleone 14, 20121 Milano MI, Italy
              </p>
              <div className="pt-2">
                {appointmentBooked ? (
                  <div className="flex items-center space-x-2 text-xs font-sans text-neutral-900 font-medium py-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Private Salon Viewing Reserved for Next Thursday</span>
                  </div>
                ) : (
                  <button
                    onClick={() => setAppointmentBooked(true)}
                    className="bg-neutral-950 text-[#faf9f6] text-[10px] font-sans font-medium tracking-[0.2em] px-4 py-2.5 uppercase hover:bg-neutral-800 transition-all"
                  >
                    RESERVE PRIVATE SALON APPOINTMENT
                  </button>
                )}
              </div>
            </div>

            <div className="bg-white p-5 border border-black/[0.06] shadow-xs space-y-2">
              <h3 className="font-serif-luxury text-base text-neutral-950">
                Paris Place Vendôme Salon
              </h3>
              <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                12 Place Vendôme, 75001 Paris, France
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
