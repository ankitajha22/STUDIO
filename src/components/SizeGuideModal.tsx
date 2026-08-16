import React, { useState } from 'react';
import { X, Ruler } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const [unit, setUnit] = useState<'cm' | 'inches'>('cm');

  if (!isOpen) return null;

  const sizeChart = [
    {
      size: 'XS',
      it: '38',
      fr: '34',
      uk: '6',
      us: '2',
      bust: unit === 'cm' ? '80 - 84 cm' : '31.5 - 33.0 in',
      waist: unit === 'cm' ? '60 - 64 cm' : '23.6 - 25.2 in',
      hips: unit === 'cm' ? '86 - 90 cm' : '33.8 - 35.4 in',
    },
    {
      size: 'S',
      it: '40',
      fr: '36',
      uk: '8',
      us: '4',
      bust: unit === 'cm' ? '84 - 88 cm' : '33.0 - 34.6 in',
      waist: unit === 'cm' ? '64 - 68 cm' : '25.2 - 26.8 in',
      hips: unit === 'cm' ? '90 - 94 cm' : '35.4 - 37.0 in',
    },
    {
      size: 'M',
      it: '42',
      fr: '38',
      uk: '10',
      us: '6',
      bust: unit === 'cm' ? '88 - 92 cm' : '34.6 - 36.2 in',
      waist: unit === 'cm' ? '68 - 72 cm' : '26.8 - 28.3 in',
      hips: unit === 'cm' ? '94 - 98 cm' : '37.0 - 38.6 in',
    },
    {
      size: 'L',
      it: '44',
      fr: '40',
      uk: '12',
      us: '8',
      bust: unit === 'cm' ? '92 - 96 cm' : '36.2 - 37.8 in',
      waist: unit === 'cm' ? '72 - 76 cm' : '28.3 - 29.9 in',
      hips: unit === 'cm' ? '98 - 102 cm' : '38.6 - 40.2 in',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 flex items-center justify-center">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          onClick={onClose}
        />

        {/* Modal Content */}
        <div className="relative bg-[#faf9f6] w-full max-w-lg p-6 sm:p-8 shadow-2xl z-10 my-8">
          <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
            <div>
              <span className="text-[10px] tracking-[0.28em] font-sans text-neutral-500 uppercase block">
                ATELIER MEASUREMENTS
              </span>
              <h3 className="font-serif-luxury text-2xl text-neutral-950 font-normal">
                Size & Fit Guide
              </h3>
            </div>
            <button
              id="btn-close-size-guide"
              onClick={onClose}
              className="p-1.5 text-neutral-600 hover:text-neutral-950 transition-colors"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Unit Toggle */}
          <div className="flex items-center justify-between my-5">
            <span className="text-xs font-sans text-neutral-600">
              Bias-cut dresses run true to Italian sizing standards.
            </span>
            <div className="flex bg-neutral-200/70 p-0.5 rounded-xs text-[11px] font-sans">
              <button
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 transition-all ${
                  unit === 'cm' ? 'bg-neutral-950 text-white font-medium shadow-xs' : 'text-neutral-700'
                }`}
              >
                CM
              </button>
              <button
                onClick={() => setUnit('inches')}
                className={`px-3 py-1 transition-all ${
                  unit === 'inches' ? 'bg-neutral-950 text-white font-medium shadow-xs' : 'text-neutral-700'
                }`}
              >
                INCHES
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto border border-black/[0.08] mb-6">
            <table className="w-full text-xs font-sans">
              <thead className="bg-[#f0ede6] text-neutral-800 text-[10px] tracking-[0.14em] uppercase border-b border-black/[0.08]">
                <tr>
                  <th className="py-2.5 px-3 text-left">Size</th>
                  <th className="py-2.5 px-3 text-left">IT</th>
                  <th className="py-2.5 px-3 text-left">Bust</th>
                  <th className="py-2.5 px-3 text-left">Waist</th>
                  <th className="py-2.5 px-3 text-left">Hips</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06] bg-white">
                {sizeChart.map((row) => (
                  <tr key={row.size} className="hover:bg-neutral-50">
                    <td className="py-2.5 px-3 font-semibold text-neutral-950">{row.size}</td>
                    <td className="py-2.5 px-3 text-neutral-600">{row.it}</td>
                    <td className="py-2.5 px-3 text-neutral-700">{row.bust}</td>
                    <td className="py-2.5 px-3 text-neutral-700">{row.waist}</td>
                    <td className="py-2.5 px-3 text-neutral-700">{row.hips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-[11px] font-sans text-neutral-500 leading-relaxed space-y-2">
            <p>
              • <strong>Need bespoke fitting?</strong> Request a private virtual session with our Milan atelier via your Client Concierge.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
