import { useState } from 'react';
import type { GalleryItem } from '../data/gallery';

interface GalleryArtworkProps {
  item: GalleryItem;
  expanded?: boolean;
}

/**
 * Renders either the high-resolution generated studio photography
 * or bespoke precision Swiss-grid editorial vector artwork for gallery items.
 */
export function GalleryArtwork({ item, expanded = false }: GalleryArtworkProps) {
  const [imageError, setImageError] = useState(false);

  if (item.image && !imageError) {
    return (
      <img
        src={item.image}
        alt={`${item.title} — ${item.category} by Prasanna Graphic Designs`}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={`w-full h-full object-cover ${
          expanded ? 'max-h-[65vh] object-contain bg-slate-50' : ''
        }`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-slate-50 flex items-center justify-center p-6 sm:p-8 select-none ${
        expanded ? 'min-h-[340px] sm:min-h-[420px]' : ''
      }`}
    >
      {item.artworkKey === 'poster-cultural-fest' && (
        <div className="w-full max-w-[230px] aspect-[3/4] bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start text-[9px] font-mono text-slate-500">
            <span>2024 EDITION</span>
            <span>CHENNAI · KOCHI</span>
          </div>
          <div className="my-auto py-3">
            <div className="w-16 h-16 rounded-full bg-blue-600 mb-3" />
            <div className="text-lg font-bold tracking-tight text-slate-900 leading-[1.05]">
              South India Craft &amp; Design
            </div>
            <div className="mt-2 h-0.5 w-12 bg-slate-900" />
          </div>
          <div className="flex justify-between text-[8px] font-mono text-slate-500 border-t border-slate-200 pt-2">
            <span>PRINT · TYPE · SYSTEM</span>
            <span>NOV 14–16</span>
          </div>
        </div>
      )}

      {item.artworkKey === 'visiting-card-minimal' && (
        <div className="w-full max-w-[300px] space-y-3">
          {/* Front face */}
          <div className="aspect-[1.75/1] bg-zinc-900 rounded-md p-5 flex flex-col justify-between shadow-sm">
            <div className="flex justify-between items-start">
              <div className="w-6 h-6 rounded-sm bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
                P
              </div>
              <span className="text-[8px] font-mono text-slate-400">EST. 2020</span>
            </div>
            <div>
              <div className="text-xs font-semibold text-white tracking-tight">
                Prasanna Advisory
              </div>
              <div className="text-[9px] text-slate-400">Brand &amp; Legal Identity</div>
            </div>
          </div>
          {/* Back face */}
          <div className="aspect-[1.75/1] bg-white border border-slate-200 rounded-md p-5 flex flex-col justify-between shadow-sm translate-x-3">
            <div className="text-[10px] font-bold text-slate-900">K. S. Prashanth</div>
            <div className="space-y-0.5 text-[8px] font-mono text-slate-500">
              <div>+91 XXXXX XXXXX</div>
              <div>studio@prasannagraphics.in</div>
              <div className="text-blue-600">prasannagraphics.in</div>
            </div>
          </div>
        </div>
      )}

      {item.artworkKey === 'social-launch-carousel' && (
        <div className="w-full max-w-[300px] grid grid-cols-2 gap-3">
          <div className="aspect-square bg-white border border-slate-200 rounded-lg p-3.5 flex flex-col justify-between shadow-sm">
            <span className="text-[8px] font-mono text-blue-600 font-semibold">01 / LAUNCH</span>
            <div className="text-xs font-bold text-slate-900 leading-tight">
              Design systems that scale cleanly.
            </div>
            <div className="h-1 w-8 bg-blue-600" />
          </div>
          <div className="aspect-square bg-blue-600 rounded-lg p-3.5 flex flex-col justify-between shadow-sm text-white">
            <span className="text-[8px] font-mono text-blue-100">02 / METRIC</span>
            <div>
              <div className="text-xl font-bold tabular-nums leading-none">48h</div>
              <div className="text-[9px] text-blue-100 mt-1">Turnaround</div>
            </div>
            <div className="text-[8px] text-blue-200">Swipe →</div>
          </div>
        </div>
      )}

      {!item.artworkKey && (
        <div className="text-center p-6">
          <p className="text-sm font-semibold text-slate-900">{item.title}</p>
          <p className="text-xs text-slate-500 mt-1">
            {item.category} · {item.year}
          </p>
        </div>
      )}
    </div>
  );
}
