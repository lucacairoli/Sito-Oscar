import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Facebook, Instagram, Linkedin, Mail, Phone, Paintbrush } from 'lucide-react';
import { EditableText } from '@/components/EditableText';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Chi Sono', href: '#chi-sono' },
  { label: 'Servizi', href: '#servizi' },
  { label: 'Prima e Dopo', href: '#prima-dopo' },
  { label: 'Testimonianze', href: '#testimonianze' },
  { label: 'Contatti', href: '#contatti' },
];

const services = [
  'Imbiancatura Interni',
  'Imbiancatura Esterni',
  'Cartongesso',
  'Verniciatura',
  'Stucchi',
  'Decorazioni',
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo draw animation
      gsap.fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer ref={footerRef} className="relative bg-[#272e48] text-white overflow-hidden">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div ref={logoRef} className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#ffb9a3] flex items-center justify-center">
                <Paintbrush className="w-6 h-6 text-[#272e48]" />
              </div>
              <div>
                <div className="font-bold text-xl">
                  <EditableText
                    contentKey="footer-brand"
                    as="span"
                  />
                </div>
                <div className="text-sm text-white/60">
                  <EditableText
                    contentKey="footer-since"
                    as="span"
                  />
                </div>
              </div>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              <EditableText
                contentKey="footer-description"
                as="span"
              />
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#ffb9a3] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#ffb9a3] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#ffb9a3] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-lg mb-6">
              <EditableText
                contentKey="footer-nav-title"
                as="span"
              />
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-[#ffb9a3] transition-colors relative group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-[#ffb9a3] group-hover:w-full transition-all duration-300" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6">
              <EditableText
                contentKey="footer-services-title"
                as="span"
              />
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-white/70">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6">
              <EditableText
                contentKey="footer-contact-title"
                as="span"
              />
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+393331234567"
                  className="flex items-center gap-3 text-white/70 hover:text-[#ffb9a3] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  +39 333 123 4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@imbianchinopro.it"
                  className="flex items-center gap-3 text-white/70 hover:text-[#ffb9a3] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  info@imbianchinopro.it
                </a>
              </li>
            </ul>

            {/* Admin Link */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <a
                href="/admin"
                className="text-sm text-white/40 hover:text-[#ffb9a3] transition-colors"
              >
                <EditableText
                  contentKey="footer-admin"
                  as="span"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              <EditableText
                contentKey="footer-copyright"
                as="span"
              />
            </p>
            <div className="flex gap-6 text-sm text-white/50">
              <a href="#" className="hover:text-[#ffb9a3] transition-colors">
                <EditableText
                  contentKey="footer-privacy"
                  as="span"
                />
              </a>
              <a href="#" className="hover:text-[#ffb9a3] transition-colors">
                <EditableText
                  contentKey="footer-cookies"
                  as="span"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
