import React, { createContext, useContext, useState, useCallback } from 'react';

interface EditableContextType {
  isEditMode: boolean;
  toggleEditMode: () => void;
  content: Record<string, string>;
  updateContent: (key: string, value: string) => void;
}

const EditableContext = createContext<EditableContextType | undefined>(undefined);

const STORAGE_KEY = 'site_content';

const defaultContent: Record<string, string> = {
  // Hero
  'hero-badge': 'Professionista dal 2014',
  'hero-title': 'Imbianchino Professionista',
  'hero-subtitle': 'Trasformiamo i tuoi spazi con precisione e cura artigianale. Dalla preparazione alla finitura, ogni dettaglio conta.',
  'hero-cta-primary': 'Scopri i Servizi',
  'hero-cta-secondary': 'Richiedi Preventivo',
  'hero-social-label': 'Seguimi su:',
  
  // About
  'about-label': 'Chi Sono',
  'about-title': 'Arte e Precisione in Ogni Pennellata',
  'about-p1': 'Con oltre 10 anni di esperienza nel settore, porto passione e precisione in ogni progetto. La mia filosofia è semplice: ogni spazio merita attenzione ai dettagli e finiture impeccabili.',
  'about-p2': "Dalla preparazione delle superfici all'applicazione delle finiture decorative, utilizzo solo materiali di prima qualità e tecniche all'avanguardia per garantire risultati che durano nel tempo.",
  'about-p3': "La soddisfazione del cliente è la mia priorità. Ogni lavoro è un'opera d'arte, curata nei minimi dettagli e consegnata con puntualità e professionalità.",
  'about-cta': 'Contattami',
  
  // Stats
  'stat-1-value': '10+',
  'stat-1-label': 'Anni di Esperienza',
  'stat-2-value': '500+',
  'stat-2-label': 'Clienti Soddisfatti',
  'stat-3-value': '1000+',
  'stat-3-label': 'Progetti Completati',
  'stat-4-value': '100%',
  'stat-4-label': 'Qualità Garantita',
  
  // Services
  'services-label': 'Servizi',
  'services-title': 'Cosa Offro',
  'services-subtitle': 'Dalla semplice imbiancatura alle decorazioni più elaborate, ogni servizio è eseguito con la massima cura e professionalità.',
  'services-cta-title': 'Hai un progetto in mente?',
  'services-cta-subtitle': 'Contattami per un preventivo gratuito e senza impegno.',
  'services-cta-button': 'Richiedi Preventivo',
  
  // Service Cards
  'service-interni-title': 'Imbiancatura Interni',
  'service-interni-desc': 'Trasformiamo gli interni della tua casa o ufficio con finiture impeccabili. Dalla preparazione alla pittura finale, curiamo ogni dettaglio.',
  'service-esterni-title': 'Imbiancatura Esterni',
  'service-esterni-desc': 'Proteggiamo e abbelliamo le facciate esterne con prodotti resistenti alle intemperie e di lunga durata.',
  'service-cartongesso-title': 'Cartongesso',
  'service-cartongesso-desc': 'Realizziamo pareti, controsoffitti e mensole in cartongesso per rinnovare gli spazi con soluzioni moderne.',
  'service-verniciatura-title': 'Verniciatura',
  'service-verniciatura-desc': 'Verniciatura professionale di infissi, porte, mobili e altre superfici in legno e metallo.',
  'service-stucchi-title': 'Stucchi e Rasanti',
  'service-stucchi-desc': "Applicazione di stucchi decorativi e rasanti per pareti con effetti materici e texture eleganti.",
  'service-decorazioni-title': 'Decorazioni',
  'service-decorazioni-desc': 'Decorazioni personalizzate, affreschi, stencil e effetti speciali per ambienti unici.',
  
  // Before/After
  'beforeafter-label': 'Risultati',
  'beforeafter-title': 'Prima e Dopo',
  'beforeafter-subtitle': 'Scorri per vedere la trasformazione. Ogni progetto è una nuova sfida che affrontiamo con passione e dedizione.',
  'beforeafter-cta-text': 'Vuoi vedere più lavori completati?',
  'beforeafter-cta-button': 'Richiedi la Galleria Completa',
  'beforeafter-drag-hint': 'Trascina per vedere la differenza',
  'beforeafter-before-label': 'Prima',
  'beforeafter-after-label': 'Dopo',
  
  // Projects
  'project-1-title': 'Parete Soggiorno',
  'project-1-desc': 'Trasformazione completa con preparazione superficie e pittura',
  'project-2-title': 'Camera da Letto',
  'project-2-desc': 'Rinnovamento con tinteggiatura e finitura opaca',
  'project-3-title': 'Cucina',
  'project-3-desc': 'Imbiancatura con vernice lavabile specifica per cucine',
  
  // Testimonials
  'testimonials-label': 'Testimonianze',
  'testimonials-title': 'Cosa Dicono di Me',
  'testimonials-subtitle': 'La soddisfazione dei clienti è la mia migliore pubblicità.',
  
  // Testimonial 1
  'testimonial-1-name': 'Maria Rossi',
  'testimonial-1-role': 'Proprietaria di Casa',
  'testimonial-1-content': 'Marco ha fatto un lavoro eccezionale nella mia casa. La cura dei dettagli e la precisione sono state impeccabili. Consigliatissimo!',
  
  // Testimonial 2
  'testimonial-2-name': 'Luca Bianchi',
  'testimonial-2-role': 'Architetto',
  'testimonial-2-content': 'Collaboro con Marco da anni per i miei progetti. La sua professionalità e la qualità dei suoi lavori sono sempre di altissimo livello.',
  
  // Testimonial 3
  'testimonial-3-name': 'Giulia Verdi',
  'testimonial-3-role': 'Interior Designer',
  'testimonial-3-content': 'Un vero artista. Ha trasformato completamente gli spazi del mio studio con le sue decorazioni personalizzate.',
  
  // Testimonial 4
  'testimonial-4-name': 'Roberto Ferrari',
  'testimonial-4-role': 'Responsabile Ufficio',
  'testimonial-4-content': 'Ha imbiancato tutto il nostro ufficio in tempi record e con risultati eccellenti. Persona seria e professionale.',
  
  // Testimonial 5
  'testimonial-5-name': 'Anna Conti',
  'testimonial-5-role': 'Proprietaria di Casa',
  'testimonial-5-content': 'Ho apprezzato molto la puntualità e la pulizia durante i lavori. Il risultato finale ha superato le mie aspettative.',
  
  // Contact
  'contact-label': 'Contatti',
  'contact-title': 'Prenota una Consulenza',
  'contact-subtitle': 'Compila il form per richiedere un preventivo gratuito. Ti risponderò entro 24 ore.',
  'contact-form-name-label': 'Nome e Cognome *',
  'contact-form-name-placeholder': 'Mario Rossi',
  'contact-form-email-label': 'Email *',
  'contact-form-email-placeholder': 'mario@email.it',
  'contact-form-phone-label': 'Telefono *',
  'contact-form-phone-placeholder': '+39 333 123 4567',
  'contact-form-date-label': 'Data Preferita',
  'contact-form-service-label': 'Servizio Richiesto *',
  'contact-form-service-placeholder': 'Seleziona un servizio',
  'contact-form-message-label': 'Messaggio',
  'contact-form-message-placeholder': 'Descrivi il tuo progetto...',
  'contact-form-submit': 'Invia Richiesta',
  'contact-form-submitting': 'Invio in corso...',
  'contact-success-title': 'Richiesta Inviata!',
  'contact-success-message': 'Ti contatterò presto per discutere il tuo progetto.',
  
  // Contact Info
  'contact-phone-label': 'Telefono',
  'contact-phone-value': '+39 333 123 4567',
  'contact-email-label': 'Email',
  'contact-email-value': 'info@imbianchinopro.it',
  'contact-address-label': 'Indirizzo',
  'contact-address-value': 'Via Roma 123, Milano',
  'contact-hours-label': 'Orari',
  'contact-hours-value': 'Lun-Ven: 8:00 - 18:00',
  'contact-map-text': 'Milano e Provincia',
  
  // Footer
  'footer-brand': 'Imbianchino Pro',
  'footer-since': 'Dal 2014',
  'footer-description': 'Trasformiamo i tuoi spazi con precisione e cura artigianale. Qualità garantita in ogni pennellata.',
  'footer-nav-title': 'Navigazione',
  'footer-services-title': 'Servizi',
  'footer-contact-title': 'Contatti',
  'footer-admin': 'Area Riservata',
  'footer-copyright': `© ${new Date().getFullYear()} Imbianchino Pro. Tutti i diritti riservati.`,
  'footer-privacy': 'Privacy Policy',
  'footer-cookies': 'Cookie Policy',
};

export function EditableProvider({ children }: { children: React.ReactNode }) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [content, setContent] = useState<Record<string, string>>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return { ...defaultContent, ...JSON.parse(stored) };
      } catch {
        return defaultContent;
      }
    }
    return defaultContent;
  });

  const toggleEditMode = useCallback(() => {
    setIsEditMode((prev) => !prev);
  }, []);

  const updateContent = useCallback((key: string, value: string) => {
    setContent((prev) => {
      const newContent = { ...prev, [key]: value };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newContent));
      return newContent;
    });
  }, []);

  return (
    <EditableContext.Provider
      value={{ isEditMode, toggleEditMode, content, updateContent }}
    >
      {children}
    </EditableContext.Provider>
  );
}

export function useEditable() {
  const context = useContext(EditableContext);
  if (context === undefined) {
    throw new Error('useEditable must be used within an EditableProvider');
  }
  return context;
}

export { defaultContent };
