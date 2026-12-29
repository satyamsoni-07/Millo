import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { MilloWordmark } from './MilloWordmark';
import { restaurantInfo } from '../data/restaurant';

interface NavItem {
  label: string;
  to: string;
  hash?: string;
}

const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Reviews', to: '/', hash: 'reviews' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeHeroTop = location.pathname === '/' && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (item: NavItem) => {
    setMobileOpen(false);
    if (item.hash) {
      if (location.pathname === '/') {
        const target = document.getElementById(item.hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        navigate(`/#${item.hash}`);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isHomeHeroTop
          ? 'bg-gradient-to-b from-[#13221A]/80 via-[#13221A]/40 to-transparent text-[#F8F4EC]'
          : 'border-b border-[#DDD4C4] bg-[#F8F4EC]/95 text-[#22201C] backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          to="/"
          aria-label="Millo Home"
          className="shrink-0 transition-opacity hover:opacity-85"
        >
          <MilloWordmark tone={isHomeHeroTop ? 'light' : 'dark'} size="md" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) =>
            item.hash ? (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`cursor-pointer text-[12px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  isHomeHeroTop
                    ? 'text-[#F8F4EC]/90 hover:text-[#D8B98D]'
                    : 'text-[#3C3730] hover:text-[#8F5137]'
                }`}
              >
                {item.label}
              </button>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-[12px] font-medium uppercase tracking-[0.16em] transition-colors ${
                    isHomeHeroTop
                      ? isActive
                        ? 'text-[#D8B98D]'
                        : 'text-[#F8F4EC]/90 hover:text-[#D8B98D]'
                      : isActive
                        ? 'text-[#8F5137]'
                        : 'text-[#3C3730] hover:text-[#8F5137]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}

          <Link
            to="/reserve"
            className={`ml-2 border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
              isHomeHeroTop
                ? 'border-[#F8F4EC] bg-[#F8F4EC] text-[#1C3126] hover:bg-[#D8B98D] hover:border-[#D8B98D]'
                : 'border-[#1C3126] bg-[#1C3126] text-[#F8F4EC] hover:bg-[#8F5137] hover:border-[#8F5137]'
            }`}
          >
            Reserve a Table
          </Link>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-3 lg:hidden">
          <Link
            to="/reserve"
            className={`hidden border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] sm:inline-block ${
              isHomeHeroTop
                ? 'border-[#F8F4EC] bg-[#F8F4EC] text-[#1C3126]'
                : 'border-[#1C3126] bg-[#1C3126] text-[#F8F4EC]'
            }`}
          >
            Reserve
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center transition-colors ${
              isHomeHeroTop ? 'text-[#F8F4EC]' : 'text-[#1C3126]'
            }`}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile full-screen drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-[#F8F4EC] text-[#22201C] animate-fade-in lg:hidden">
          <div className="mx-auto flex min-h-full max-w-md flex-col justify-between px-6 py-10">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#DDD4C4]">
              {navItems.map((item) =>
                item.hash ? (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className="py-4 text-left font-serif text-3xl text-[#1C3126] transition-colors hover:text-[#8F5137]"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="py-4 font-serif text-3xl text-[#1C3126] transition-colors hover:text-[#8F5137]"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            <div className="mt-10 space-y-5 border-t border-[#DDD4C4] pt-8">
              <Link
                to="/reserve"
                onClick={() => setMobileOpen(false)}
                className="block w-full bg-[#1C3126] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F4EC] transition-colors hover:bg-[#8F5137]"
              >
                Reserve a Table
              </Link>
              <div className="text-sm leading-relaxed text-[#5C564D]">
                <p className="font-medium text-[#22201C]">{restaurantInfo.area}</p>
                <p>{restaurantInfo.openingHoursDisplay}</p>
                <a
                  href={restaurantInfo.phoneHref}
                  className="mt-1 inline-block text-[#1C3126] underline underline-offset-4"
                >
                  {restaurantInfo.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
