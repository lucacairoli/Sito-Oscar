import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MoveHorizontal } from 'lucide-react';
import { EditableText } from '@/components/EditableText';

gsap.registerPlugin(ScrollTrigger);

const comparisons = [
  { id: 1, beforeImage: '/before-wall.jpg', afterImage: '/after-wall.jpg' },
  { id: 2, beforeImage: '/before-wall.jpg', afterImage: '/after-wall.jpg' },
  { id: 3, beforeImage: '/before-wall.jpg', afterImage: '/after-wall.jpg' },
];

function ComparisonSlider({
  beforeImage,
  afterImage,
  index,
}: {
  beforeImage: string;
  afterImage: string;
  index: number;
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <div className="relative">
      {/* Title */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-[#272e48]">
          <EditableText
            contentKey={`project-${index}-title`}
            as="span"
          />
        </h3>
        <p className="text-sm text-[#272e48]/60">
          <EditableText
            contentKey={`project-${index}-desc`}
            as="span"
          />
        </p>
      </div>

      {/* Slider Container */}
      <div
        ref={containerRef}
        className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden cursor-ew-resize shadow-soft select-none"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
      >
        {/* After Image (Background) */}
        <div className="absolute inset-0">
          <img
            src={afterImage}
            alt="Dopo"
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute top-4 right-4 px-3 py-1 bg-[#ffb9a3] text-[#272e48] text-sm font-semibold rounded-full">
            <EditableText
              contentKey="beforeafter-after-label"
              as="span"
            />
          </div>
        </div>

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt="Prima"
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute top-4 left-4 px-3 py-1 bg-[#272e48] text-white text-sm font-semibold rounded-full">
            <EditableText
              contentKey="beforeafter-before-label"
              as="span"
            />
          </div>
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-[#ffb9a3] animate-pulse-glow" />

          {/* Handle Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
            <MoveHorizontal className="w-5 h-5 text-[#272e48]" />
          </div>
        </div>
      </div>

      {/* Instructions */}
      <p className="text-center text-sm text-[#272e48]/50 mt-3">
        <EditableText
          contentKey="beforeafter-drag-hint"
          as="span"
        />
      </p>
    </div>
  );
}

export function BeforeAfter() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const slidersRef = useRef<HTMLDivElement>(null);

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

      // Sliders animation
      gsap.fromTo(
        slidersRef.current?.children || [],
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: slidersRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="prima-dopo"
      className="relative py-24 lg:py-32 bg-[#f2f3f6] overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#ffb9a3]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#272e48]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-16">
          <EditableText
            contentKey="beforeafter-label"
            as="span"
            className="inline-block text-sm font-semibold text-[#ffb9a3] uppercase tracking-wider mb-4"
          />
          <h2 className="text-4xl md:text-5xl font-bold text-[#272e48] mb-4">
            <EditableText
              contentKey="beforeafter-title"
              as="span"
            />
          </h2>
          <p className="text-lg text-[#272e48]/70 max-w-2xl mx-auto">
            <EditableText
              contentKey="beforeafter-subtitle"
              as="span"
            />
          </p>
        </div>

        {/* Sliders Grid */}
        <div
          ref={slidersRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {comparisons.map((comparison, idx) => (
            <ComparisonSlider
              key={comparison.id}
              beforeImage={comparison.beforeImage}
              afterImage={comparison.afterImage}
              index={idx + 1}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-[#272e48]/70 mb-4">
            <EditableText
              contentKey="beforeafter-cta-text"
              as="span"
            />
          </p>
          <button
            onClick={() =>
              document
                .getElementById('contatti')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="px-8 py-4 bg-[#272e48] text-white rounded-full font-semibold hover:bg-[#272e48]/90 transition-colors shadow-soft hover:shadow-glow"
          >
            <EditableText
              contentKey="beforeafter-cta-button"
              as="span"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
