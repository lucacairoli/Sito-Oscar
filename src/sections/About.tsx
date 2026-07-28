import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Award, Users, Clock, Paintbrush } from 'lucide-react';
import { EditableText } from '@/components/EditableText';

gsap.registerPlugin(ScrollTrigger);

const statIcons = [Clock, Users, Paintbrush, Award];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text animation
      gsap.fromTo(
        textRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image 1 - 3D flip reveal
      gsap.fromTo(
        image1Ref.current,
        { opacity: 0, rotateY: 15, transformPerspective: 1000 },
        {
          opacity: 1,
          rotateY: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image 2 - 3D flip reveal with delay
      gsap.fromTo(
        image2Ref.current,
        { opacity: 0, rotateY: -15, transformPerspective: 1000 },
        {
          opacity: 1,
          rotateY: 0,
          duration: 1.2,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Parallax for images
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          if (image1Ref.current) {
            gsap.to(image1Ref.current, {
              y: 100 - self.progress * 200,
              duration: 0.1,
            });
          }
          if (image2Ref.current) {
            gsap.to(image2Ref.current, {
              y: -50 + self.progress * 100,
              duration: 0.1,
            });
          }
        },
      });

      // Stats animation
      gsap.fromTo(
        statsRef.current?.children || [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 3D tilt effect on hover
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, ref: React.RefObject<HTMLDivElement | null>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    gsap.to(ref.current, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 1000,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="chi-sono"
      className="relative py-24 lg:py-32 bg-[#f2f3f6] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div ref={textRef} className="order-2 lg:order-1">
            <EditableText
              contentKey="about-label"
              as="span"
              className="inline-block text-sm font-semibold text-[#ffb9a3] uppercase tracking-wider mb-4"
            />
            <h2 className="text-4xl md:text-5xl font-bold text-[#272e48] mb-6 leading-tight">
              <EditableText
                contentKey="about-title"
                as="span"
              />
            </h2>
            <div className="space-y-4 text-[#272e48]/70 leading-relaxed mb-8">
              <p>
                <EditableText
                  contentKey="about-p1"
                  as="span"
                />
              </p>
              <p>
                <EditableText
                  contentKey="about-p2"
                  as="span"
                />
              </p>
              <p>
                <EditableText
                  contentKey="about-p3"
                  as="span"
                />
              </p>
            </div>
            <Button
              size="lg"
              className="bg-[#ffb9a3] hover:bg-[#ff9a7e] text-[#272e48] px-8 py-6 text-base rounded-full shadow-soft hover:shadow-glow transition-all duration-300"
              onClick={() => document.getElementById('contatti')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <EditableText
                contentKey="about-cta"
                as="span"
              />
            </Button>
          </div>

          {/* Images */}
          <div className="order-1 lg:order-2 relative h-[500px] lg:h-[600px]">
            <div
              ref={image1Ref}
              className="absolute top-0 right-0 w-[70%] h-[70%] rounded-2xl overflow-hidden shadow-soft cursor-pointer"
              style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
              onMouseMove={(e) => handleMouseMove(e, image1Ref)}
              onMouseLeave={() => handleMouseLeave(image1Ref)}
            >
              <img
                src="/about-1.jpg"
                alt="Imbianchino al lavoro"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#272e48]/20 to-transparent" />
            </div>
            <div
              ref={image2Ref}
              className="absolute bottom-0 left-0 w-[60%] h-[55%] rounded-2xl overflow-hidden shadow-soft cursor-pointer z-10"
              style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
              onMouseMove={(e) => handleMouseMove(e, image2Ref)}
              onMouseLeave={() => handleMouseLeave(image2Ref)}
            >
              <img
                src="/about-2.jpg"
                alt="Dettaglio lavoro di pittura"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#272e48]/20 to-transparent" />
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-4 right-1/4 w-24 h-24 bg-[#ffb9a3]/20 rounded-full blur-2xl" />
          </div>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >
          {[1, 2, 3, 4].map((index) => {
            const Icon = statIcons[index - 1];
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center shadow-soft hover:shadow-glow transition-all duration-300 group"
              >
                <Icon className="w-8 h-8 text-[#ffb9a3] mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <div className="text-3xl font-bold text-[#272e48] mb-1">
                  <EditableText
                    contentKey={`stat-${index}-value`}
                    as="span"
                  />
                </div>
                <div className="text-sm text-[#272e48]/60">
                  <EditableText
                    contentKey={`stat-${index}-label`}
                    as="span"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
