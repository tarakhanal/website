'use client';

import Image from 'next/image';
import { Music } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { fetchSongMetadata } from '@/lib/songMetadata';

export default function SongCover({ title, url, lookupArtist }: {
  title: string;
  url?: string | null;
  lookupArtist?: string;
}) {
  const element = useRef<HTMLSpanElement>(null);
  const [matched, setMatched] = useState('');
  const [broken, setBroken] = useState('');
  const src = url || matched;

  useEffect(() => {
    if (url || !lookupArtist || !element.current) return;
    let active = true;
    // The admin list can contain the entire playlist. Look up older songs as they scroll into view.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void fetchSongMetadata(title, lookupArtist).then(metadata => {
        if (active) setMatched(metadata?.artworkUrl || '');
      });
    });
    observer.observe(element.current);
    return () => { active = false; observer.disconnect(); };
  }, [url, title, lookupArtist]);

  return (
    <span ref={element} className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E8DDD5] bg-[#F3ECE5] shadow-sm">
      {src && broken !== src ? (
        <Image src={src} alt={`${title} album art`} width={48} height={48} sizes="48px"
          className="h-full w-full object-cover" onError={() => setBroken(src)} />
      ) : <Music className="h-4 w-4 text-[#B89B7A]" aria-hidden="true" />}
    </span>
  );
}
