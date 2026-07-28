import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Paintbrush } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Chi Sono', href: '#chi-sono' },
  { label: 'Servizi', href: '#servizi' },
  { label: 'Prima e Dopo', href: '#prima-dopo' },
  { label: 'Testimonianze', href: '#testimonianze' },
  { label: 'Contatti', href: '#contatti' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-soft py-3'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="flex items-center gap-2"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                  isScrolled ? 'bg-[#272e48]' : 'bg-white/90 backdrop-blur-sm'
                }`}
              >
                <Paintbrush
                  className={`w-5 h-5 transition-colors ${
                    isScrolled ? 'text-[#ffb9a3]' : 'text-[#272e48]'
                  }`}
                />
              </div>
              <span
                className={`font-bold text-lg transition-colors ${
                  isScrolled ? 'text-[#272e48]' : 'text-[#272e48]'
                }`}
              >
                Imbianchino Pro
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`text-sm font-medium transition-colors relative group ${
                    isScrolled
                      ? 'text-[#272e48]/70 hover:text-[#272e48]'
                      : 'text-[#272e48]/70 hover:text-[#272e48]'
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ffb9a3] group-hover:w-full transition-all duration-300" />
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Button
                onClick={() => scrollToSection('#contatti')}
                className={`rounded-full px-6 transition-all ${
                  isScrolled
                    ? 'bg-[#272e48] text-white hover:bg-[#272e48]/90'
                    : 'bg-[#272e48] text-white hover:bg-[#272e48]/90'
                }`}
              >
                Richiedi Preventivo
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-[#272e48]" />
              ) : (
                <Menu className="w-5 h-5 text-[#272e48]" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#272e48]/50 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          className={`absolute top-20 left-4 right-4 bg-white rounded-3xl shadow-soft p-6 transition-all duration-500 ${
            isMobileMenuOpen
              ? 'translate-y-0 opacity-100'
              : '-translate-y-4 opacity-0'
          }`}
        >
          <div className="space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="w-full text-left px-4 py-3 rounded-xl text-[#272e48] hover:bg-[#f2f3f6] transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t">
            <Button
              onClick={() => scrollToSection('#contatti')}
              className="w-full bg-[#272e48] text-white rounded-full py-6"
            >
              Richiedi Preventivo
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
