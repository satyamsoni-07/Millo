import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const item = items[activeIndex];
  const hasMultiple = items.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} photograph preview`}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#13221A]/95 p-4 text-[#F8F4EC] backdrop-blur-sm animate-fade-in sm:p-8"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="absolute top-0 right-0 left-0 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-[11px] uppercase tracking-[0.2em] text-[#F8F4EC]/70">
          {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          <span className="mx-2 text-[#D8B98D]">·</span>
          {item.category}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#F8F4EC]/25 text-[#F8F4EC] transition-colors hover:border-[#D8B98D] hover:text-[#D8B98D]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main image frame */}
      <div
        className="relative flex max-h-[78vh] w-full max-w-5xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photograph"
            className="mr-2 hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center border border-[#F8F4EC]/25 text-[#F8F4EC] transition-colors hover:border-[#D8B98D] hover:text-[#D8B98D] sm:mr-6 sm:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <figure className="flex flex-col items-center">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[72vh] w-auto max-w-full object-contain shadow-2xl"
          />
          <figcaption className="mt-4 text-center">
            <p className="font-serif text-xl text-[#F8F4EC] sm:text-2xl">{item.title}</p>
            <p className="mt-1 max-w-xl text-xs text-[#F8F4EC]/70">{item.alt}</p>
          </figcaption>
        </figure>

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next photograph"
            className="ml-2 hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center border border-[#F8F4EC]/25 text-[#F8F4EC] transition-colors hover:border-[#D8B98D] hover:text-[#D8B98D] sm:ml-6 sm:inline-flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Mobile prev/next controls */}
      {hasMultiple && (
        <div
          className="mt-5 flex items-center gap-4 sm:hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photograph"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F4EC]/30 text-[#F8F4EC]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next photograph"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F4EC]/30 text-[#F8F4EC]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
