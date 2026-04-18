export default function ProcessingSpinner({ imagePreview }) {
  return (
    <div className="w-[480px] max-w-full aspect-square relative rounded-xl overflow-hidden">
      {/* Dimmed meal image */}
      <img
        src={imagePreview}
        alt="Meal being analyzed"
        className="w-full h-full object-cover opacity-50"
      />

      {/* Spinner overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <div
          style={{ animation: 'spin 1s linear infinite' }}
          className="w-12 h-12 rounded-full border-4 border-border border-t-accent"
          aria-hidden="true"
        />
        <p className="text-text-primary text-sm font-medium">Analyzing your meal...</p>
      </div>
    </div>
  );
}
