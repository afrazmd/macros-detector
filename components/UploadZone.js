'use client';

import { useRef, useState, useCallback } from 'react';

export default function UploadZone({ onFile }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFile = useCallback(
    (file) => {
      if (file && file.type.startsWith('image/')) {
        onFile(file);
      }
    },
    [onFile]
  );

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const onClick = () => inputRef.current?.click();

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      inputRef.current?.click();
    }
  };

  const onInputChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload meal photo — click or drag and drop"
      onClick={onClick}
      onKeyDown={onKeyDown}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={`
        w-[480px] max-w-full aspect-square
        flex flex-col items-center justify-center gap-4
        rounded-xl border-2 border-dashed
        cursor-pointer select-none
        transition-all duration-200
        ${
          isDragging
            ? 'border-accent bg-surface scale-[1.01]'
            : 'border-border bg-surface hover:border-accent-soft hover:bg-[#e8e2d4]'
        }
      `}
    >
      {/* Upload icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-text-muted"
        aria-hidden="true"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>

      <div className="text-center px-6">
        <p className="text-text-primary font-medium text-lg">
          {isDragging ? 'Release to analyze' : 'Drop your meal here'}
        </p>
        {!isDragging && (
          <p className="text-text-muted text-sm mt-1">or click to browse</p>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onInputChange}
        aria-hidden="true"
        tabIndex={-1}
      />
    </div>
  );
}
