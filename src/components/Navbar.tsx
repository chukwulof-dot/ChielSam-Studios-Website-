import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ChevronRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studio';
import { StudioLogo } from './StudioLogo';

interface NavbarProps {
  currentPath: string;
}

interface NavOption {
  label: string;
  href: string;
  match?: string;
  group: 'primary' | 'legal';
}

const INLINE_NAV_LINKS = [
  { label: 'HOME', href: '#/', match: '/' },
  { label: 'ABOUT US', href: '#/about', match: '/about' },
  { label: 'ANNOUNCEMENTS', href: '#/announcements', match: '/announcements' },
  { label: 'UPDATES', href: '#/updates', match: '/updates' },
  { label: 'EVENTS', href: '#/events', match: '/events' },
];

const DROPDOWN_OPTIONS: NavOption[] = [
  { label: 'HOME', href: '#/', match: '/', group: 'primary' },
  { label: 'ABOUT US', href: '#/about', match: '/about', group: 'primary' },
  { label: 'ANNOUNCEMENTS', href: '#/announcements', match: '/announcements', group: 'primary' },
  { label: 'UPDATES', href: '#/updates', match: '/updates', group: 'primary' },
  { label: 'EVENTS', href: '#/events', match: '/events', group: 'primary' },
  { label: 'CONTACT US', href: '#/contact', match: '/contact', group: 'primary' },
  { label: 'PRIVACY POLICY', href: STUDIO_CONFIG.legal.privacyPolicyUrl, group: 'legal' },
  { label: 'TERMS OF SERVICE', href: STUDIO_CONFIG.legal.termsOfServiceUrl, group: 'legal' },
  { label: 'ACCOUNT DELETION', href: `${import.meta.env.BASE_URL}account-deletion.html`, group: 'legal' },
];

export function Navbar({ currentPath }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dropdownContainerRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown automatically whenever route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  // Close when clicking outside or pressing Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const isActive = (match?: string) => {
    if (!match) return false;
    if (match === '/') return currentPath === '/';
    return currentPath === match || currentPath.startsWith(`${match}/`);
  };

  const handleToggleKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!menuOpen) {
        setMenuOpen(true);
        requestAnimationFrame(() => itemRefs.current[0]?.focus());
      } else {
        itemRefs.current[0]?.focus();
      }
    }
  };

  const handleItemKeyDown = (e: ReactKeyboardEvent<HTMLAnchorElement>, index: number) => {
    const lastIndex = DROPDOWN_OPTIONS.length - 1;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      itemRefs.current[index === lastIndex ? 0 : index + 1]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      itemRefs.current[index === 0 ? lastIndex : index - 1]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      itemRefs.current[lastIndex]?.focus();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#070709]/95 backdrop-blur-md border-b border-[#26262F]'
          : 'bg-gradient-to-b from-[#070709]/90 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8102E]"
          aria-label="CHIELSAM STUDIOS home"
        >
          <StudioLogo size="md" />
        </a>

        {/* Zone 2: Desktop inline navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {INLINE_NAV_LINKS.map((link) => {
            const active = isActive(link.match);
            return (
              <a
                key={link.label}
                href={link.href}
                className={`relative py-1 text-xs font-semibold tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active ? 'text-[#F4F4F6]' : 'text-[#A4A4B0] hover:text-[#F4F4F6]'
                }`}
              >
                {link.label}
                {active && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C8102E]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Top-right Hamburger Dropdown Trigger & Floating Menu */}
        <div ref={dropdownContainerRef} className="relative flex items-center shrink-0">
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            onKeyDown={handleToggleKeyDown}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-controls="studio-nav-dropdown"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`group relative inline-flex h-11 w-11 items-center justify-center bg-[#070709] border transition-all duration-200 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${
              menuOpen
                ? 'border-[#C8102E] shadow-[0_0_20px_rgba(200,16,46,0.42)]'
                : 'border-[#C8102E]/65 hover:border-[#C8102E] hover:shadow-[0_0_18px_rgba(200,16,46,0.34)]'
            }`}
          >
            {/* Subtle crimson top accent line */}
            <span
              className="pointer-events-none absolute top-0 left-1.5 right-1.5 h-[1.5px] bg-[#C8102E] opacity-85"
              aria-hidden="true"
            />

            {/* Three crisp white horizontal bars morphing into an X */}
            <span className="relative flex h-4 w-5 flex-col justify-between" aria-hidden="true">
              <span
                className={`block h-[2px] w-full bg-[#F4F4F6] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${
                  menuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[2px] w-full bg-[#F4F4F6] transition-opacity duration-150 ${
                  menuOpen ? 'opacity-0' : 'opacity-100 group-hover:bg-white'
                }`}
              />
              <span
                className={`block h-[2px] w-full bg-[#F4F4F6] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${
                  menuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>

          {/* Compact, non-intrusive top-right dropdown panel */}
          <div
            id="studio-nav-dropdown"
            role="menu"
            aria-label="CHIELSAM STUDIOS navigation menu"
            aria-hidden={!menuOpen}
            className={`absolute right-0 top-[calc(100%+12px)] z-50 w-[min(320px,calc(100vw-2rem))] sm:w-[340px] max-h-[calc(100svh-5.5rem)] overflow-y-auto origin-top-right bg-[#0B0B10]/98 backdrop-blur-xl border border-[#2C2C38] shadow-[0_24px_64px_rgba(0,0,0,0.88),0_0_28px_rgba(200,16,46,0.12)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              menuOpen
                ? 'pointer-events-auto opacity-100 translate-y-0 scale-100'
                : 'pointer-events-none opacity-0 -translate-y-2 scale-[0.97]'
            }`}
          >
            {/* Top crimson accent strip */}
            <div
              className="h-[2px] w-full bg-gradient-to-r from-[#C8102E] via-[#E01A3C] to-transparent"
              aria-hidden="true"
            />

            <div className="px-4 py-3 border-b border-[#1E1E27] flex items-center justify-between">
              <span className="font-display text-xs font-semibold tracking-[0.12em] text-[#A4A4B0]">
                NAVIGATION
              </span>
              <span className="font-mono text-[11px] text-[#767684]">ESC</span>
            </div>

            <div className="py-2">
              {DROPDOWN_OPTIONS.map((item, idx) => {
                const active = isActive(item.match);
                const isFirstLegal =
                  item.group === 'legal' && DROPDOWN_OPTIONS[idx - 1]?.group !== 'legal';

                return (
                  <div key={item.label}>
                    {isFirstLegal && (
                      <div className="my-2 border-t border-[#1E1E27] pt-2 px-5">
                        <span className="font-display text-[11px] font-semibold tracking-[0.12em] text-[#767684]">
                          LEGAL &amp; PRIVACY
                        </span>
                      </div>
                    )}
                    <a
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      role="menuitem"
                      tabIndex={menuOpen ? 0 : -1}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      onKeyDown={(e) => handleItemKeyDown(e, idx)}
                      className={`group flex min-h-[46px] items-center justify-between gap-3 px-5 py-2.5 text-sm font-semibold tracking-[0.06em] transition-colors duration-150 focus-visible:outline-none focus-visible:bg-[#191116] focus-visible:text-white ${
                        active
                          ? 'bg-[#181014] text-white'
                          : item.group === 'legal'
                          ? 'text-[#C5C5D0] hover:bg-[#151116] hover:text-white'
                          : 'text-[#E4E4EA] hover:bg-[#181015] hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`h-1.5 w-1.5 transition-colors duration-150 ${
                            active
                              ? 'bg-[#C8102E]'
                              : 'bg-[#343440] group-hover:bg-[#C8102E] group-focus-visible:bg-[#C8102E]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform duration-150 ${
                          active
                            ? 'text-[#C8102E]'
                            : 'text-[#5D5D6A] group-hover:text-[#C8102E] group-hover:translate-x-0.5'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
