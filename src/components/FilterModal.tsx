import React from 'react';
import { X, Check } from 'lucide-react';
import { FilterState } from '../types';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onUpdateFilters: (filters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  initialTab?: 'size' | 'color' | 'fabric';
}

export const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  filters,
  onUpdateFilters,
  onResetFilters,
}) => {
  if (!isOpen) return null;

  const sizes = ['ALL', 'XS', 'S', 'M', 'L', 'XL'];
  const colors = ['ALL', 'MONO', 'NOIR', 'SAND', 'IVORY', 'SLATE'];
  const fabrics = ['ALL', 'WOOL, SILK', 'MULBERRY SILK', 'VIRGIN WOOL', 'CANVAS', 'CALFSKIN'];
  const sortOptions: Array<{ id: FilterState['sortBy']; label: string }> = [
    { id: 'featured', label: 'Curated Editorial Order' },
    { id: 'price-asc', label: 'Price: Low to High' },
    { id: 'price-desc', label: 'Price: High to Low' },
    { id: 'newest', label: 'Newest Additions' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-x-0 bottom-0 max-h-[85vh] bg-[#faf9f6] rounded-t-2xl shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-black/[0.06] flex items-center justify-between">
          <div>
            <span className="text-[10px] tracking-[0.28em] font-sans text-neutral-500 uppercase block">
              CURATE VIEW
            </span>
            <h3 className="font-serif-luxury text-xl text-neutral-950 font-normal">
              Filters & Specifications
            </h3>
          </div>
          <button
            id="btn-close-filters-modal"
            onClick={onClose}
            className="p-1.5 text-neutral-600 hover:text-neutral-950 transition-colors"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Filter Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Size Filter */}
          <div>
            <label className="text-[11px] font-sans tracking-[0.2em] font-medium text-neutral-900 uppercase block mb-3">
              Size
            </label>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => {
                const isSelected = (filters.size || 'ALL').toUpperCase() === s;
                return (
                  <button
                    key={s}
                    id={`filter-size-${s}`}
                    onClick={() => onUpdateFilters({ size: s })}
                    className={`px-4 py-2 text-xs font-sans tracking-wider border transition-all ${
                      isSelected
                        ? 'bg-neutral-950 text-white border-neutral-950 font-medium'
                        : 'bg-white text-neutral-800 border-neutral-300 hover:border-neutral-950'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Palette */}
          <div>
            <label className="text-[11px] font-sans tracking-[0.2em] font-medium text-neutral-900 uppercase block mb-3">
              Color Palette
            </label>
            <div className="flex flex-wrap gap-2">
              {colors.map((c) => {
                const isSelected = (filters.color || 'ALL').toUpperCase() === c;
                return (
                  <button
                    key={c}
                    id={`filter-color-${c}`}
                    onClick={() => onUpdateFilters({ color: c })}
                    className={`px-4 py-2 text-xs font-sans tracking-wider border flex items-center space-x-2 transition-all ${
                      isSelected
                        ? 'bg-neutral-950 text-white border-neutral-950 font-medium'
                        : 'bg-white text-neutral-800 border-neutral-300 hover:border-neutral-950'
                    }`}
                  >
                    {c === 'MONO' || c === 'NOIR' ? (
                      <span className="w-2.5 h-2.5 bg-neutral-950 inline-block rounded-[1px]" />
                    ) : c === 'SAND' ? (
                      <span className="w-2.5 h-2.5 bg-[#d8cca8] inline-block rounded-[1px]" />
                    ) : c === 'IVORY' ? (
                      <span className="w-2.5 h-2.5 bg-[#fcf9f2] border border-neutral-400 inline-block rounded-[1px]" />
                    ) : c === 'SLATE' ? (
                      <span className="w-2.5 h-2.5 bg-[#5e6973] inline-block rounded-[1px]" />
                    ) : null}
                    <span>{c}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fabric Specification */}
          <div>
            <label className="text-[11px] font-sans tracking-[0.2em] font-medium text-neutral-900 uppercase block mb-3">
              Fabric & Composition
            </label>
            <div className="flex flex-wrap gap-2">
              {fabrics.map((f) => {
                const isSelected = (filters.fabric || 'ALL').toUpperCase() === f;
                return (
                  <button
                    key={f}
                    id={`filter-fabric-${f}`}
                    onClick={() => onUpdateFilters({ fabric: f })}
                    className={`px-4 py-2 text-xs font-sans tracking-wider border transition-all ${
                      isSelected
                        ? 'bg-neutral-950 text-white border-neutral-950 font-medium'
                        : 'bg-white text-neutral-800 border-neutral-300 hover:border-neutral-950'
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sort Order */}
          <div>
            <label className="text-[11px] font-sans tracking-[0.2em] font-medium text-neutral-900 uppercase block mb-3">
              Sort By
            </label>
            <div className="space-y-2">
              {sortOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => onUpdateFilters({ sortBy: opt.id })}
                  className="w-full flex items-center justify-between p-3 bg-white border border-black/[0.06] text-xs font-sans text-neutral-900 text-left"
                >
                  <span>{opt.label}</span>
                  {filters.sortBy === opt.id && <Check className="w-4 h-4 text-neutral-950" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-black/[0.06] bg-white flex items-center space-x-3">
          <button
            onClick={onResetFilters}
            className="w-1/3 py-3.5 text-xs font-sans tracking-[0.18em] text-neutral-600 hover:text-neutral-950 uppercase border border-neutral-300"
          >
            RESET
          </button>
          <button
            onClick={onClose}
            className="w-2/3 py-3.5 bg-neutral-950 text-[#faf9f6] text-xs font-sans tracking-[0.2em] font-medium uppercase hover:bg-neutral-800"
          >
            APPLY CURATION
          </button>
        </div>
      </div>
    </div>
  );
};
