'use client';

import { useState } from 'react';

type Props = { youtubeId?: string; title: string };

export function TrailerPlayer({ youtubeId, title }: Props) {
  const [playing, setPlaying] = useState(false);

  if (!youtubeId) {
    return (
      <div className="grid aspect-video w-full place-items-center rounded-2xl bg-wash text-ink-muted">
        Trailer coming soon
      </div>
    );
  }

  if (playing) {
    return (
      <iframe
        className="aspect-video w-full rounded-2xl"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
        title={`${title} trailer`}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    );
  }

  // Lite embed: the YouTube player only loads after the viewer presses play.
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title} trailer`}
      className="group relative aspect-video w-full overflow-hidden rounded-2xl bg-forest"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-brand-strong shadow-float">
          ▶
        </span>
      </span>
    </button>
  );
}