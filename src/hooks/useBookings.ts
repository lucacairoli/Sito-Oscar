import { useState, useEffect, useCallback } from 'react';
import type { Booking } from '@/types';
import { sendBookingNotification, sendClientConfirmation } from '@/services/emailService';

const STORAGE_KEY = 'painter_bookings';
const NOTIFICATIONS_KEY = 'painter_notifications';
const ADMIN_PASSWORD = 'admin123'; // In produzione usare autenticazione vera

export interface Notification {
  id: string;
  type: 'new_booking' | 'status_change';
  title: string;
  message: string;
  bookingId: string;
  read: boolean;
  createdAt: string;
}

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load bookings from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setBookings(parsed);
      } catch (e) {
        console.error('Failed to parse bookings:', e);
      }
    }
    
    // Load notifications
    const storedNotifications = localStorage.getItem(NOTIFICATIONS_KEY);
    if (storedNotifications) {
      try {
        const parsed = JSON.parse(storedNotifications);
        setNotifications(parsed);
      } catch (e) {
        console.error('Failed to parse notifications:', e);
      }
    }
    
    setIsLoaded(true);
  }, []);

  // Save bookings to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    }
  }, [bookings, isLoaded]);

  // Save notifications to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
    }
  }, [notifications, isLoaded]);

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [newNotification, ...prev]);
    return newNotification;
  }, []);

  const markNotificationAsRead = useCallback((notificationId: string) => {
    setNotifications(prev =>
      prev.map(n =>
        n.id === notificationId ? { ...n, read: true } : n
      )
    );
  }, []);

  const markAllNotificationsAsRead = useCallback(() => {
    setNotifications(prev =>
      prev.map(n => ({ ...n, read: true }))
    );
  }, []);

  const deleteNotification = useCallback((notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  }, []);

  const getUnreadCount = useCallback(() => {
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  const addBooking = useCallback(async (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    
    setBookings(prev => [newBooking, ...prev]);
    
    // Add notification
    addNotification({
      type: 'new_booking',
      title: 'Nuova Prenotazione',
      message: `${newBooking.name} ha richiesto ${newBooking.service}`,
      bookingId: newBooking.id,
      read: false,
    });
    
    // Send email notification
    try {
      await sendBookingNotification(newBooking);
      await sendClientConfirmation(newBooking);
    } catch (error) {
      console.error('Failed to send email notifications:', error);
    }
    
    return newBooking;
  }, [addNotification]);

  const updateBookingStatus = useCallback((id: string, status: Booking['status']) => {
    const booking = bookings.find(b => b.id === id);
    
    setBookings(prev =>
      prev.map(b =>
        b.id === id ? { ...b, status } : b
      )
    );
    
    // Add notification for status change
    if (booking) {
      const statusLabels: Record<Booking['status'], string> = {
        pending: 'In Attesa',
        confirmed: 'Confermata',
        completed: 'Completata',
        cancelled: 'Annullata',
      };
      
      addNotification({
        type: 'status_change',
        title: 'Stato Aggiornato',
        message: `La prenotazione di ${booking.name} è ora ${statusLabels[status]}`,
        bookingId: id,
        read: false,
      });
    }
  }, [bookings, addNotification]);

  const deleteBooking = useCallback((id: string) => {
    setBookings(prev => prev.filter(booking => booking.id !== id));
    // Also delete related notifications
    setNotifications(prev => prev.filter(n => n.bookingId !== id));
  }, []);

  const getBookingById = useCallback((id: string) => {
    return bookings.find(booking => booking.id === id);
  }, [bookings]);

  const verifyAdminPassword = useCallback((password: string) => {
    return password === ADMIN_PASSWORD;
  }, []);

  return {
    bookings,
    notifications,
    isLoaded,
    unreadCount: getUnreadCount(),
    addBooking,
    updateBookingStatus,
    deleteBooking,
    getBookingById,
    verifyAdminPassword,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification,
  };
}
