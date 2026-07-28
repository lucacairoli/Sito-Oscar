import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Facebook, Instagram, Linkedin, ArrowDown } from 'lucide-react';
import { EditableText } from '@/components/EditableText';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial states
      gsap.set([titleRef.current, subtitleRef.current, ctaRef.current, socialRef.current], {
        opacity: 0,
        y: 40,
      });
      gsap.set(imageRef.current, {
        opacity: 0,
        scale: 1.1,
      });

      // Entrance timeline
      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(imageRef.current, {
        opacity: 1,
        scale: 1,
        duration: 1.4,
        ease: 'power3.out',
      })
        .to(titleRef.current, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
        }, '-=1')
        .to(subtitleRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        }, '-=0.6')
        .to(ctaRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'back.out(1.7)',
        }, '-=0.4')
        .to(socialRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
        }, '-=0.3');

      // Scroll parallax for image
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          if (imageRef.current) {
            gsap.to(imageRef.current, {
              y: self.progress * 150,
              duration: 0.1,
            });
          }
        },
      });

      // Fade out content on scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '50% top',
        scrub: true,
        onUpdate: (self) => {
          if (contentRef.current) {
            gsap.to(contentRef.current, {
              opacity: 1 - self.progress,
              filter: `blur(${self.progress * 10}px)`,
              duration: 0.1,
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToServices = () => {
    const servicesSection = document.getElementById('servizi');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#f2f3f6]"
    >
      {/* Background Image */}
      <div
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#f2f3f6] via-[#f2f3f6]/80 to-transparent z-10" />
        <img
          src="/hero-painter.jpg"
          alt="Imbianchino professionista al lavoro"
          className="w-full h-full object-cover object-right"
        />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-20 min-h-screen flex items-center"
      >
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full mb-8 shadow-soft">
              <span className="w-2 h-2 bg-[#ffb9a3] rounded-full animate-pulse" />
              <EditableText
                contentKey="hero-badge"
                as="span"
                className="text-sm font-medium text-[#272e48]"
              />
            </div>

            {/* Title */}
            <h1
              ref={titleRef}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#272e48] leading-tight mb-6"
            >
              <EditableText
                contentKey="hero-title"
                as="span"
                className="text-gradient italic"
              />
            </h1>

            {/* Subtitle */}
            <p
              ref={subtitleRef}
              className="text-lg md:text-xl text-[#272e48]/70 mb-10 max-w-lg leading-relaxed"
            >
              <EditableText
                contentKey="hero-subtitle"
                as="span"
              />
            </p>

            {/* CTA */}
            <div ref={ctaRef} className="flex flex-wrap gap-4 mb-12">
              <Button
                onClick={scrollToServices}
                size="lg"
                className="bg-[#272e48] hover:bg-[#272e48]/90 text-white px-8 py-6 text-base rounded-full shadow-soft hover:shadow-glow transition-all duration-300"
              >
                <EditableText
                  contentKey="hero-cta-primary"
                  as="span"
                />
                <ArrowDown className="ml-2 w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-[#272e48]/20 text-[#272e48] hover:bg-[#272e48]/5 px-8 py-6 text-base rounded-full"
                onClick={() => document.getElementById('contatti')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <EditableText
                  contentKey="hero-cta-secondary"
                  as="span"
                />
              </Button>
            </div>

            {/* Social Links */}
            <div ref={socialRef} className="flex items-center gap-6">
              <EditableText
                contentKey="hero-social-label"
                as="span"
                className="text-sm text-[#272e48]/50"
              />
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#272e48] hover:bg-[#ffb9a3] hover:text-white transition-all duration-300 shadow-soft"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#272e48] hover:bg-[#ffb9a3] hover:text-white transition-all duration-300 shadow-soft"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#272e48] hover:bg-[#ffb9a3] hover:text-white transition-all duration-300 shadow-soft"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f2f3f6] to-transparent z-30" />
      
      {/* Floating Paint Drop */}
      <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-[#ffb9a3] rounded-full opacity-60 animate-float z-20" />
      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-[#ffb9a3] rounded-full opacity-40 animate-float z-20" style={{ animationDelay: '1s' }} />
    </section>
  );
}
