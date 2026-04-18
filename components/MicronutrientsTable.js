'use client';

import { useEffect, useState } from 'react';

const NUTRIENTS = [
  { key: 'vitamin_a_mcg', label: 'Vitamin A', unit: 'mcg', dv: 900 },
  { key: 'vitamin_c_mg', label: 'Vitamin C', unit: 'mg', dv: 90 },
  { key: 'vitamin_d_mcg', label: 'Vitamin D', unit: 'mcg', dv: 20 },
  { key: 'iron_mg', label: 'Iron', unit: 'mg', dv: 18 },
  { key: 'calcium_mg', label: 'Calcium', unit: 'mg', dv: 1300 },
  { key: 'potassium_mg', label: 'Potassium', unit: 'mg', dv: 4700 },
  { key: 'sodium_mg', label: 'Sodium', unit: 'mg', dv: 2300 },
];

export default function MicronutrientsTable({ micronutrients }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="animate-slide-up" style={{ animationDelay: '400ms' }}>
      <h3 className="text-text-muted text-xs uppercase tracking-wide font-medium mb-3">
        Vitamins &amp; Minerals
      </h3>

      <div className="flex flex-col gap-3">
        {NUTRIENTS.map(({ key, label, unit, dv }) => {
          const value = micronutrients[key] ?? 0;
          const pct = Math.min(Math.round((value / dv) * 100), 100);

          return (
            <div key={key}>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-text-primary text-sm">{label}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-text-primary text-sm font-medium">
                    {value} {unit}
                  </span>
                  <span className="text-text-muted text-xs w-14 text-right">{pct}% DV</span>
                </div>
              </div>

              {/* Progress bar */}
              <div
                className="h-1.5 rounded-full bg-border overflow-hidden"
                role="progressbar"
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${label}: ${pct}% of daily value`}
              >
                <div
                  className="h-full rounded-full bg-accent"
                  style={{
                    width: animated ? `${pct}%` : '0%',
                    transition: 'width 600ms ease-out',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-text-muted text-xs mt-4 leading-relaxed">
        Estimates based on visual analysis. Portion sizes may vary.
      </p>
    </div>
  );
}
