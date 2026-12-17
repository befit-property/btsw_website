
"use client";

import { useState } from "react";

type Props = { src?: string; alt?: string; label?: string; tone?: string; className?: string };

/** Colour-filled tile that zooms its photo on hover. Falls back to the colour if the photo is missing. */
export function ImageTile({ src, alt = "", label, tone = "bg-brand", className = "" }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`group relative overflow-hidden ${tone} ${className}`}>
      {src && !failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
      )}
      {label && (
        <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-forest">
          {label}
        </span>
      )}
    </div>
  );
}