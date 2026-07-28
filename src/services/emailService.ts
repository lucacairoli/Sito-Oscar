import emailjs from '@emailjs/browser';
import type { Booking } from '@/types';

// Configurazione EmailJS
// Per usare questo servizio, devi:
// 1. Registrarti su https://www.emailjs.com/
// 2. Creare un servizio email (Gmail, Outlook, etc.)
// 3. Creare un template per le notifiche di prenotazione
// 4. Sostituire i valori qui sotto con i tuoi

const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_your_service_id', // Sostituisci con il tuo Service ID
  TEMPLATE_ID: 'template_your_template_id', // Sostituisci con il tuo Template ID
  PUBLIC_KEY: 'your_public_key', // Sostituisci con la tua Public Key
};

export async function sendBookingNotification(booking: Booking): Promise<boolean> {
  try {
    // Verifica che la configurazione sia stata impostata
    if (
      EMAILJS_CONFIG.SERVICE_ID === 'service_your_service_id' ||
      EMAILJS_CONFIG.TEMPLATE_ID === 'template_your_template_id' ||
      EMAILJS_CONFIG.PUBLIC_KEY === 'your_public_key'
    ) {
      console.warn('EmailJS non configurato. Configura i tuoi dati in emailService.ts');
      // Simula successo per demo
      return true;
    }

    const templateParams = {
      to_email: 'info@imbianchinopro.it', // Email del gestore
      to_name: 'Gestore',
      from_name: booking.name,
      subject: 'Nuova Richiesta di Prenotazione',
      message: `Hai ricevuto una nuova richiesta di prenotazione da ${booking.name}`,
      booking_details: `
        Nome: ${booking.name}
        Email: ${booking.email}
        Telefono: ${booking.phone}
        Servizio: ${booking.service}
        Data Preferita: ${booking.date ? new Date(booking.date).toLocaleDateString('it-IT') : 'Non specificata'}
        Messaggio: ${booking.message || 'Nessun messaggio'}
      `,
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams,
      EMAILJS_CONFIG.PUBLIC_KEY
    );

    console.log('Email inviata con successo:', response);
    return true;
  } catch (error) {
    console.error('Errore nell\'invio dell\'email:', error);
    return false;
  }
}

// Funzione per inviare conferma al cliente
export async function sendClientConfirmation(booking: Booking): Promise<boolean> {
  try {
    if (
      EMAILJS_CONFIG.SERVICE_ID === 'service_your_service_id' ||
      EMAILJS_CONFIG.TEMPLATE_ID === 'template_your_template_id' ||
      EMAILJS_CONFIG.PUBLIC_KEY === 'your_public_key'
    ) {
      console.warn('EmailJS non configurato. Configura i tuoi dati in emailService.ts');
      return true;
    }

    const templateParams = {
      to_email: booking.email,
      to_name: booking.name,
      from_name: 'Imbianchino Pro',
      subject: 'Conferma Richiesta di Prenotazione',
      message: `Grazie ${booking.name} per la tua richiesta!`,
      booking_details: `
        Abbiamo ricevuto la tua richiesta per: ${booking.service}
        Ti contatteremo presto al numero: ${booking.phone}
      `,
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams,
      EMAILJS_CONFIG.PUBLIC_KEY
    );

    console.log('Email di conferma inviata:', response);
    return true;
  } catch (error) {
    console.error('Errore nell\'invio dell\'email di conferma:', error);
    return false;
  }
}

// Istruzioni per la configurazione
export const EMAILJS_SETUP_INSTRUCTIONS = `
Per ricevere notifiche email quando arrivano nuove prenotazioni:

1. Vai su https://www.emailjs.com/ e registrati gratuitamente
2. Crea un nuovo servizio email (Gmail è consigliato)
3. Crea un template email con queste variabili:
   - {{to_email}}
   - {{to_name}}
   - {{from_name}}
   - {{subject}}
   - {{message}}
   - {{booking_details}}

4. Copia il Service ID, Template ID e Public Key
5. Incollali nel file src/services/emailService.ts

Il sito inizierà automaticamente a inviare email di notifica!
`;
