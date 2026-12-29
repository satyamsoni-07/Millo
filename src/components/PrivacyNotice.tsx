import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const CONSENT_KEY = 'millo_privacy_consent_v1';

export function PrivacyNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(CONSENT_KEY)) {
        return;
      }
    } catch {
      // Ignore storage errors
    }

    const onScroll = () => {
      if (window.scrollY > 280) {
        setVisible(true);
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const choose = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Privacy and cookie preferences"
      className="fixed right-4 bottom-20 left-4 z-30 border border-[#DDD4C4] bg-[#FCFBF8] p-4 shadow-xl animate-fade-in sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-sm sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C3126]">
          Privacy Preference
        </p>
        <button
          type="button"
          onClick={() => choose('essential')}
          aria-label="Dismiss privacy notice"
          className="cursor-pointer text-[#5C564D] hover:text-[#1C3126]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[#5C564D]">
        This site uses essential storage for reservation requests and is ready for optional
        analytics only with your consent.
      </p>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="cursor-pointer bg-[#1C3126] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F8F4EC] transition-colors hover:bg-[#8F5137]"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose('essential')}
          className="cursor-pointer border border-[#DDD4C4] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#3C3730] transition-colors hover:border-[#1C3126]"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
