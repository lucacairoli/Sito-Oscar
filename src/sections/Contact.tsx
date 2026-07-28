import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { useBookings } from '@/hooks/useBookings';
import { EditableText } from '@/components/EditableText';

gsap.registerPlugin(ScrollTrigger);

const services = [
  'Imbiancatura Interni',
  'Imbiancatura Esterni',
  'Cartongesso',
  'Verniciatura',
  'Stucchi e Rasanti',
  'Decorazioni',
  'Altro',
];

const contactIcons = [Phone, Mail, MapPin, Clock];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const { addBooking } = useBookings();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    date: '',
  });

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

      // Form animation
      gsap.fromTo(
        formRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Info animation
      gsap.fromTo(
        infoRef.current?.children || [],
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: infoRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Save booking
    await addBooking({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      service: formData.service,
      message: formData.message,
      date: formData.date,
    });

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
        date: '',
      });
    }, 3000);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="contatti"
      className="relative py-24 lg:py-32 bg-[#f2f3f6] overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#ffb9a3]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-16">
          <EditableText
            contentKey="contact-label"
            as="span"
            className="inline-block text-sm font-semibold text-[#ffb9a3] uppercase tracking-wider mb-4"
          />
          <h2 className="text-4xl md:text-5xl font-bold text-[#272e48] mb-4">
            <EditableText
              contentKey="contact-title"
              as="span"
            />
          </h2>
          <p className="text-lg text-[#272e48]/70 max-w-2xl mx-auto">
            <EditableText
              contentKey="contact-subtitle"
              as="span"
            />
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-soft"
            >
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#272e48] mb-2">
                    <EditableText
                      contentKey="contact-success-title"
                      as="span"
                    />
                  </h3>
                  <p className="text-[#272e48]/70">
                    <EditableText
                      contentKey="contact-success-message"
                      as="span"
                    />
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-[#272e48]">
                        <EditableText
                          contentKey="contact-form-name-label"
                          as="span"
                        />
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Mario Rossi"
                        className="border-[#272e48]/10 focus:border-[#ffb9a3] focus:ring-[#ffb9a3] rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[#272e48]">
                        <EditableText
                          contentKey="contact-form-email-label"
                          as="span"
                        />
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="mario@email.it"
                        className="border-[#272e48]/10 focus:border-[#ffb9a3] focus:ring-[#ffb9a3] rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-[#272e48]">
                        <EditableText
                          contentKey="contact-form-phone-label"
                          as="span"
                        />
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="+39 333 123 4567"
                        className="border-[#272e48]/10 focus:border-[#ffb9a3] focus:ring-[#ffb9a3] rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="date" className="text-[#272e48]">
                        <EditableText
                          contentKey="contact-form-date-label"
                          as="span"
                        />
                      </Label>
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="border-[#272e48]/10 focus:border-[#ffb9a3] focus:ring-[#ffb9a3] rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <Label htmlFor="service" className="text-[#272e48]">
                      <EditableText
                        contentKey="contact-form-service-label"
                        as="span"
                      />
                    </Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, service: value }))
                      }
                      required
                    >
                      <SelectTrigger className="border-[#272e48]/10 focus:border-[#ffb9a3] focus:ring-[#ffb9a3] rounded-xl">
                        <SelectValue placeholder="Seleziona un servizio" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2 mb-8">
                    <Label htmlFor="message" className="text-[#272e48]">
                      <EditableText
                        contentKey="contact-form-message-label"
                        as="span"
                      />
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Descrivi il tuo progetto..."
                      rows={4}
                      className="border-[#272e48]/10 focus:border-[#ffb9a3] focus:ring-[#ffb9a3] rounded-xl resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#272e48] hover:bg-[#272e48]/90 text-white py-6 rounded-full text-base font-semibold shadow-soft hover:shadow-glow transition-all duration-300 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <EditableText
                          contentKey="contact-form-submitting"
                          as="span"
                        />
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        <EditableText
                          contentKey="contact-form-submit"
                          as="span"
                        />
                      </span>
                    )}
                  </Button>
                </>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div ref={infoRef} className="lg:col-span-2 space-y-6">
            {[1, 2, 3, 4].map((index) => {
              const Icon = contactIcons[index - 1];
              return (
                <a
                  key={index}
                  href="#"
                  className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-soft hover:shadow-glow transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#ffb9a3]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#ffb9a3] transition-colors">
                    <Icon className="w-5 h-5 text-[#ffb9a3] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm text-[#272e48]/60 mb-1">
                      <EditableText
                        contentKey={`contact-${['phone', 'email', 'address', 'hours'][index - 1]}-label`}
                        as="span"
                      />
                    </div>
                    <div className="font-semibold text-[#272e48]">
                      <EditableText
                        contentKey={`contact-${['phone', 'email', 'address', 'hours'][index - 1]}-value`}
                        as="span"
                      />
                    </div>
                  </div>
                </a>
              );
            })}

            {/* Map Placeholder */}
            <div className="relative h-48 rounded-2xl overflow-hidden shadow-soft">
              <div className="absolute inset-0 bg-gradient-to-br from-[#272e48]/10 to-[#ffb9a3]/10 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-[#ffb9a3] mx-auto mb-2" />
                  <p className="text-sm text-[#272e48]/70">
                    <EditableText
                      contentKey="contact-map-text"
                      as="span"
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
