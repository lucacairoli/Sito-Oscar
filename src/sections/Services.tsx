import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Home, Building2, Layers, SprayCan, Palette, Sparkles } from 'lucide-react';
import { EditableText } from '@/components/EditableText';

gsap.registerPlugin(ScrollTrigger);

const serviceIcons = [Home, Building2, Layers, SprayCan, Palette, Sparkles];

const services = [
  {
    id: 'interni',
    image: '/service-interni.jpg',
    features: ['Preparazione superfici', 'Tinteggiatura', 'Finiture speciali', 'Carta da parati'],
  },
  {
    id: 'esterni',
    image: '/service-esterni.jpg',
    features: ['Facciate', 'Balconi', 'Ringhiere', 'Impermeabilizzazione'],
  },
  {
    id: 'cartongesso',
    image: '/service-cartongesso.jpg',
    features: ['Controsoffitti', 'Pareti divisorie', 'Nicchie', 'Illuminazione'],
  },
  {
    id: 'verniciatura',
    image: '/service-verniciatura.jpg',
    features: ['Infissi', 'Porte', 'Mobili', 'Ringhiere'],
  },
  {
    id: 'stucchi',
    image: '/service-stucchi.jpg',
    features: ['Stucco veneziano', 'Effetto materico', 'Rasante', 'Spatolato'],
  },
  {
    id: 'decorazioni',
    image: '/service-decorazioni.jpg',
    features: ['Affreschi', 'Stencil', 'Effetti speciali', 'Design personalizzato'],
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Horizontal scroll
      const track = trackRef.current;
      if (!track) return;

      const cards = track.querySelectorAll('.service-card');
      const totalWidth = track.scrollWidth - window.innerWidth + 100;

      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Card hover effects
      cards.forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out',
          });
          cards.forEach((c) => {
            if (c !== card) {
              gsap.to(c, {
                opacity: 0.5,
                duration: 0.3,
              });
            }
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out',
          });
          cards.forEach((c) => {
            gsap.to(c, {
              opacity: 1,
              duration: 0.3,
            });
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="servizi" className="relative bg-[#f2f3f6]">
      {/* Title Section */}
      <div ref={titleRef} className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <EditableText
          contentKey="services-label"
          as="span"
          className="inline-block text-sm font-semibold text-[#ffb9a3] uppercase tracking-wider mb-4"
        />
        <h2 className="text-4xl md:text-5xl font-bold text-[#272e48] mb-4">
          <EditableText
            contentKey="services-title"
            as="span"
          />
        </h2>
        <p className="text-lg text-[#272e48]/70 max-w-2xl">
          <EditableText
            contentKey="services-subtitle"
            as="span"
          />
        </p>
      </div>

      {/* Horizontal Scroll Container */}
      <div ref={triggerRef} className="relative h-screen">
        <div
          ref={trackRef}
          className="absolute top-0 left-0 h-full flex items-center gap-8 px-12"
          style={{ willChange: 'transform' }}
        >
          {services.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <div
                key={service.id}
                className="service-card relative flex-shrink-0 w-[80vw] md:w-[60vw] lg:w-[40vw] h-[70vh] rounded-3xl overflow-hidden shadow-soft group cursor-pointer"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.id}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#272e48] via-[#272e48]/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  {/* Number */}
                  <span className="absolute top-6 right-6 text-6xl font-bold text-white/10">
                    0{index + 1}
                  </span>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-[#ffb9a3] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-[#272e48]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    <EditableText
                      contentKey={`service-${service.id}-title`}
                      as="span"
                    />
                  </h3>

                  {/* Description */}
                  <p className="text-white/80 mb-4 line-clamp-2">
                    <EditableText
                      contentKey={`service-${service.id}-desc`}
                      as="span"
                    />
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm text-white"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          {/* End CTA Card */}
          <div className="service-card flex-shrink-0 w-[40vw] h-[70vh] rounded-3xl overflow-hidden bg-[#272e48] flex items-center justify-center p-8">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-4">
                <EditableText
                  contentKey="services-cta-title"
                  as="span"
                />
              </h3>
              <p className="text-white/70 mb-8">
                <EditableText
                  contentKey="services-cta-subtitle"
                  as="span"
                />
              </p>
              <button
                onClick={() =>
                  document
                    .getElementById('contatti')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-8 py-4 bg-[#ffb9a3] text-[#272e48] rounded-full font-semibold hover:bg-[#ff9a7e] transition-colors"
              >
                <EditableText
                  contentKey="services-cta-button"
                  as="span"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
