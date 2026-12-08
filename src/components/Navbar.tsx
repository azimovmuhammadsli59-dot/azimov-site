import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DEVELOPER_INFO, NAV_LINKS } from '../data/portfolioData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const desktopLinks = NAV_LINKS.slice(0, 4);
  const contactLink = NAV_LINKS[4];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#050505]/95 border-b border-[#292929]'
          : 'bg-[#050505]/75 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#bosh-sahifa"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('bosh-sahifa');
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
        >
          {DEVELOPER_INFO.brand}
        </a>

        {/* Zone 2: Concise single-line desktop nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Asosiy navigatsiya">
          {desktopLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className="relative text-sm font-medium text-[#A0A0A0] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-white after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop + hamburger on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`#${contactLink.id}`}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(contactLink.id);
            }}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide bg-white text-[#050505] rounded-md hover:bg-[#e5e5e5] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
          >
            {contactLink.label}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#292929] bg-[#111111] text-white hover:border-[#4a4a4a] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobil navigatsiya"
          className="md:hidden bg-[#050505] border-t border-[#292929] px-5 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#1e1e1e]">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className="flex items-center justify-between min-h-[44px] py-3 text-base font-medium text-[#e5e5e5] hover:text-white transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#666666]" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
