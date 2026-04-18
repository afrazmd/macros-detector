'use client';

import { useState, useEffect } from 'react';

const MACRO_ITEMS = [
  { key: 'calories', label: 'Calories', icon: '🔥', unit: 'kcal' },
  { key: 'protein_g', label: 'Protein', icon: '💪', unit: 'g' },
  { key: 'carbs_g', label: 'Carbs', icon: '🌾', unit: 'g' },
  { key: 'fat_g', label: 'Fat', icon: '🥑', unit: 'g' },
];

export default function MacrosCard({ macros, foodsBreakdown }) {
  const [selected, setSelected] = useState(null);
  const hasBreakdown = foodsBreakdown?.length > 0;

  // Close on Escape
  useEffect(() => {
    if (!selected) return;
    const handler = (e) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selected]);

  const selectedMacro = MACRO_ITEMS.find((m) => m.key === selected);

  return (
    <div>
      {/* 2×2 grid */}
      <div className="grid grid-cols-2 gap-3">
        {MACRO_ITEMS.map(({ key, label, icon, unit }, index) => (
          <button
            key={key}
            onClick={() => hasBreakdown && setSelected(key)}
            className={`
              animate-slide-up bg-surface rounded-xl p-4 flex flex-col gap-1 text-left
              transition-colors duration-150
              ${hasBreakdown ? 'hover:bg-[#e5dfd3] cursor-pointer group' : 'cursor-default'}
            `}
            style={{ animationDelay: `${index * 80}ms` }}
            aria-label={hasBreakdown ? `View ${label} breakdown` : label}
          >
            <div className="flex items-center justify-between">
              <span className="text-xl" aria-hidden="true">{icon}</span>
              {hasBreakdown && (
                <span className="text-text-muted text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  breakdown ↗
                </span>
              )}
            </div>
            <span className="text-text-muted text-xs uppercase tracking-wide font-medium">
              {label}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-3xl text-text-primary">
                {macros[key] ?? '—'}
              </span>
              <span className="text-text-muted text-sm">{unit}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Fiber */}
      {macros.fiber_g != null && (
        <div
          className="animate-slide-up bg-surface rounded-xl p-3 flex items-center gap-3 mt-3"
          style={{ animationDelay: '320ms' }}
        >
          <span className="text-base" aria-hidden="true">🌿</span>
          <span className="text-text-muted text-sm">Fiber</span>
          <span className="ml-auto text-text-primary font-medium">
            {macros.fiber_g}
            <span className="text-text-muted font-normal text-xs ml-1">g</span>
          </span>
        </div>
      )}

      {/* Breakdown modal */}
      {selected && selectedMacro && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(30,26,20,0.4)' }}
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-bg rounded-2xl p-6 w-full max-w-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-xl text-text-primary">
                {selectedMacro.icon} {selectedMacro.label} breakdown
              </h3>
              <button
                onClick={() => setSelected(null)}
                className="text-text-muted hover:text-text-primary text-lg leading-none"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Per-food rows */}
            <div className="flex flex-col gap-4">
              {foodsBreakdown.map((item, i) => {
                const value = item.macros?.[selectedMacro.key] ?? 0;
                const total = macros[selectedMacro.key] || 1;
                const pct = Math.min(Math.round((value / total) * 100), 100);

                return (
                  <div key={i}>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-text-primary text-sm">{item.food}</span>
                      <span className="text-text-primary text-sm font-medium">
                        {value}
                        <span className="text-text-muted font-normal text-xs ml-0.5">
                          {selectedMacro.unit}
                        </span>
                      </span>
                    </div>
                    <div
                      className="h-1.5 rounded-full bg-border overflow-hidden"
                      role="progressbar"
                      aria-valuenow={pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-text-muted text-xs mt-0.5 text-right">{pct}% of total</p>
                  </div>
                );
              })}
            </div>

            {/* Total */}
            <div className="mt-5 pt-4 border-t border-border flex justify-between">
              <span className="text-text-muted text-sm">Total</span>
              <span className="text-text-primary text-sm font-medium">
                {macros[selectedMacro.key]} {selectedMacro.unit}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
