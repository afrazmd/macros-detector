'use client';

import { useState, useCallback } from 'react';
import UploadZone from '@/components/UploadZone';
import ProcessingSpinner from '@/components/ProcessingSpinner';
import MacrosCard from '@/components/MacrosCard';
import MicronutrientsTable from '@/components/MicronutrientsTable';

export default function Home() {
  // status: 'idle' | 'processing' | 'results' | 'error'
  const [status, setStatus] = useState('idle');
  const [imagePreview, setImagePreview] = useState(null);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleFile = useCallback(async (file) => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    const preview = URL.createObjectURL(file);
    setImagePreview(preview);
    setStatus('processing');
    setError(null);
    setResults(null);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const res = await fetch('/api/analyze', { method: 'POST', body: formData });
      const data = await res.json();

      if (!res.ok || data.error) throw new Error(data.error || 'API error');

      setResults(data);
      setStatus('results');
    } catch {
      setError("Couldn't read this meal, try a clearer photo.");
      setStatus('error');
    }
  }, [imagePreview]);

  const handleReset = useCallback(() => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
    setResults(null);
    setError(null);
    setStatus('idle');
  }, [imagePreview]);

  const isIdle = status === 'idle' || status === 'error';
  const isProcessing = status === 'processing';
  const isResults = status === 'results';

  return (
    <main className="min-h-screen flex flex-col lg:flex-row">
      {/* ── RIGHT PANEL — upload / image (top on mobile) ── */}
      <div className="order-1 lg:order-2 flex-1 flex flex-col items-center justify-center p-10 lg:p-16 lg:border-l border-border">
        {isIdle && <UploadZone onFile={handleFile} />}
        {isProcessing && <ProcessingSpinner imagePreview={imagePreview} />}
        {isResults && (
          <div className="w-[480px] max-w-full">
            <img
              src={imagePreview}
              alt="Uploaded meal"
              className="w-full aspect-square object-cover rounded-xl"
            />

            {/* Food tags */}
            {results?.foods_detected?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {results.foods_detected.map((food, i) => (
                  <span
                    key={i}
                    className="bg-tag-bg text-text-muted text-xs px-3 py-1 rounded-full"
                  >
                    {food}
                  </span>
                ))}
              </div>
            )}

            {/* Confidence + note */}
            {results?.confidence && (
              <p className="text-text-muted text-xs mt-3">
                Confidence:{' '}
                <span className="capitalize text-text-primary">{results.confidence}</span>
                {results.note && ` — ${results.note}`}
              </p>
            )}

            <button
              onClick={handleReset}
              className="mt-5 text-accent text-sm hover:underline focus:outline-none focus:underline"
            >
              Try another meal →
            </button>
          </div>
        )}
      </div>

      {/* ── LEFT PANEL — hero / results ── */}
      <div className="order-2 lg:order-1 flex-1 flex flex-col justify-center p-10 lg:p-16">
        {/* Idle state — hero copy */}
        {isIdle && (
          <div>
            <h1 className="font-display text-5xl lg:text-6xl text-text-primary leading-tight mb-6">
              You ate it.<br />Now let&apos;s know it.
            </h1>
            <p className="text-text-muted text-lg leading-relaxed mb-4 max-w-md">
              Snap a photo of any meal and we&apos;ll break down exactly what went into your body —
              calories, protein, carbs, fat, and the vitamins and minerals your body actually cares about.
            </p>
            <p className="text-text-muted text-lg mb-8">
              No guessing. No manual logging.<br />Just a photo.
            </p>
            <div className="flex flex-wrap gap-6">
              <span className="text-text-muted text-sm">🥩 Macros breakdown</span>
              <span className="text-text-muted text-sm">💊 Vitamins &amp; minerals</span>
              <span className="text-text-muted text-sm">⚡ Powered by GPT-4o Vision</span>
            </div>
            {error && (
              <p className="mt-6 text-accent text-sm">{error}</p>
            )}
          </div>
        )}

        {/* Processing state — faded hero */}
        {isProcessing && (
          <div className="opacity-30 transition-opacity duration-500 pointer-events-none">
            <h1 className="font-display text-5xl lg:text-6xl text-text-primary leading-tight">
              You ate it.<br />Now let&apos;s know it.
            </h1>
          </div>
        )}

        {/* Results state — nutritional breakdown */}
        {isResults && results && (
          <div className="max-h-screen overflow-y-auto pr-1">
            <MacrosCard macros={results.macros} foodsBreakdown={results.foods_breakdown} />
            <div className="mt-6">
              <MicronutrientsTable micronutrients={results.micronutrients} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
