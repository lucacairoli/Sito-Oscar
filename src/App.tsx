import { useEffect, useState } from 'react';
import { Navigation } from '@/sections/Navigation';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Services } from '@/sections/Services';
import { BeforeAfter } from '@/sections/BeforeAfter';
import { Testimonials } from '@/sections/Testimonials';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';
import { Admin } from '@/sections/Admin';
import { EditableProvider } from '@/contexts/EditableContext';
import { EditModeToggle } from '@/components/EditableText';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(false);

  useEffect(() => {
    // Check if we're on the admin route
    setIsAdminRoute(window.location.pathname === '/admin');

    // Handle route changes
    const handleRouteChange = () => {
      setIsAdminRoute(window.location.pathname === '/admin');
    };

    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  useEffect(() => {
    if (!isAdminRoute) {
      // Initialize smooth scroll behavior
      ScrollTrigger.defaults({
        toggleActions: 'play none none reverse',
      });

      // Refresh ScrollTrigger on load
      ScrollTrigger.refresh();

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    }
  }, [isAdminRoute]);

  // Admin route
  if (isAdminRoute) {
    return <Admin />;
  }

  // Main website
  return (
    <EditableProvider>
      <div className="relative">
        <Navigation />
        <main>
          <Hero />
          <About />
          <Services />
          <BeforeAfter />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <EditModeToggle />
      </div>
    </EditableProvider>
  );
}

export default App;
