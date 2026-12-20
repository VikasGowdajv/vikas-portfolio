import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({
  activeSection,
  onNavigate,
  isDark,
  onToggleTheme,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#f4f6f8]/95 dark:bg-[#090d16]/95 backdrop-blur-md border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-lg dark:shadow-black/25'
          : 'bg-[#f4f6f8]/90 dark:bg-[#090d16]/85 backdrop-blur-sm border-slate-200/80 dark:border-slate-800/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="font-bold text-xl tracking-tight text-slate-900 dark:text-white transition-colors"
          >
            {PERSONAL_INFO.brandPrefix}
            <span className="text-[#2b634b] dark:text-emerald-400">
              {PERSONAL_INFO.brandSuffix}
            </span>
          </a>

          <div className="flex items-center gap-3 sm:gap-6">
            <nav
              className="hidden md:flex items-center gap-6"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`relative py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-slate-900 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#2b634b] dark:bg-emerald-400" />
                    )}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex items-center justify-center w-9 h-9 rounded-full border shrink-0 transition-colors cursor-pointer border-slate-300 text-slate-600 hover:text-slate-900 hover:border-slate-400 bg-white/80 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white dark:hover:border-slate-500 dark:bg-slate-900"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer border-slate-300 text-slate-700 bg-white/80 hover:bg-white dark:border-slate-700 dark:text-slate-300 dark:bg-slate-900 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-[#f4f6f8] dark:bg-[#090d16] px-4 py-3 space-y-1"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-500/10 text-[#2b634b] dark:text-emerald-400'
                    : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800/70'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
