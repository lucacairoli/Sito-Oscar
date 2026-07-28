import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { EditableText } from '@/components/EditableText';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  { id: 1, rating: 5 },
  { id: 2, rating: 5 },
  { id: 3, rating: 5 },
  { id: 4, rating: 5 },
  { id: 5, rating: 5 },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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

      // Carousel animation
      gsap.fromTo(
        carouselRef.current,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: carouselRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getCardStyle = (index: number) => {
    const diff = index - activeIndex;
    const normalizedDiff = ((diff + testimonials.length + Math.floor(testimonials.length / 2)) % testimonials.length) - Math.floor(testimonials.length / 2);

    if (normalizedDiff === 0) {
      return {
        transform: 'translateX(0) scale(1)',
        opacity: 1,
        zIndex: 10,
        filter: 'blur(0px)',
      };
    } else if (Math.abs(normalizedDiff) === 1) {
      return {
        transform: `translateX(${normalizedDiff * 120}%) scale(0.85)`,
        opacity: 0.5,
        zIndex: 5,
        filter: 'blur(2px)',
      };
    } else {
      return {
        transform: `translateX(${normalizedDiff * 150}%) scale(0.7)`,
        opacity: 0,
        zIndex: 0,
        filter: 'blur(5px)',
      };
    }
  };

  return (
    <section
      ref={sectionRef}
      id="testimonianze"
      className="relative py-24 lg:py-32 bg-[#f2f3f6] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-16">
          <EditableText
            contentKey="testimonials-label"
            as="span"
            className="inline-block text-sm font-semibold text-[#ffb9a3] uppercase tracking-wider mb-4"
          />
          <h2 className="text-4xl md:text-5xl font-bold text-[#272e48] mb-4">
            <EditableText
              contentKey="testimonials-title"
              as="span"
            />
          </h2>
          <p className="text-lg text-[#272e48]/70 max-w-2xl mx-auto">
            <EditableText
              contentKey="testimonials-subtitle"
              as="span"
            />
          </p>
        </div>

        {/* Carousel */}
        <div ref={carouselRef} className="relative h-[400px] md:h-[350px]">
          {/* Cards */}
          <div className="absolute inset-0 flex items-center justify-center">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="absolute w-full max-w-2xl px-4 transition-all duration-500 ease-out"
                style={getCardStyle(index)}
              >
                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-soft">
                  {/* Quote Icon */}
                  <Quote className="w-10 h-10 text-[#ffb9a3] mb-6" />

                  {/* Content */}
                  <p className="text-lg md:text-xl text-[#272e48] leading-relaxed mb-8">
                    "<EditableText
                      contentKey={`testimonial-${index + 1}-content`}
                      as="span"
                    />"
                  </p>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-[#ffb9a3] text-[#ffb9a3]"
                      />
                    ))}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-salmon flex items-center justify-center text-[#272e48] font-bold text-lg">
                      <EditableText
                        contentKey={`testimonial-${index + 1}-name`}
                        as="span"
                        className="hidden"
                      />
                      <span>{['M', 'L', 'G', 'R', 'A'][index]}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-[#272e48]">
                        <EditableText
                          contentKey={`testimonial-${index + 1}-name`}
                          as="span"
                        />
                      </div>
                      <div className="text-sm text-[#272e48]/60">
                        <EditableText
                          contentKey={`testimonial-${index + 1}-role`}
                          as="span"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white shadow-soft flex items-center justify-center text-[#272e48] hover:bg-[#ffb9a3] hover:text-white transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-8 bg-[#ffb9a3]'
                      : 'bg-[#272e48]/20 hover:bg-[#272e48]/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white shadow-soft flex items-center justify-center text-[#272e48] hover:bg-[#ffb9a3] hover:text-white transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
