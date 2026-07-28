import { useState, useEffect } from 'react';
import { useBookings } from '@/hooks/useBookings';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {
  Lock,
  LogOut,
  Eye,
  Trash2,
  Calendar,
  User,
  Mail,
  Phone,
  Package,
  MessageSquare,
  CheckCircle,
  Clock,
  XCircle,
  CheckCircle2,
  Bell,
  Check,
  Info,
  AlertCircle,
} from 'lucide-react';
import type { Booking } from '@/types';
import { EMAILJS_SETUP_INSTRUCTIONS } from '@/services/emailService';

const statusConfig = {
  pending: {
    label: 'In Attesa',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    icon: Clock,
  },
  confirmed: {
    label: 'Confermata',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    icon: CheckCircle,
  },
  completed: {
    label: 'Completata',
    color: 'bg-green-100 text-green-800 border-green-200',
    icon: CheckCircle2,
  },
  cancelled: {
    label: 'Annullata',
    color: 'bg-red-100 text-red-800 border-red-200',
    icon: XCircle,
  },
};

export function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showEmailSetup, setShowEmailSetup] = useState(false);

  const { 
    bookings, 
    notifications, 
    unreadCount,
    isLoaded, 
    verifyAdminPassword, 
    updateBookingStatus, 
    deleteBooking,
    markNotificationAsRead,
    markAllNotificationsAsRead,
  } = useBookings();

  // Check if already authenticated
  useEffect(() => {
    const auth = sessionStorage.getItem('admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyAdminPassword(password)) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
      setError('');
    } else {
      setError('Password non corretta');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_auth');
    setPassword('');
  };

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsDialogOpen(true);
  };

  const handleStatusChange = (bookingId: string, status: Booking['status']) => {
    updateBookingStatus(bookingId, status);
    if (selectedBooking && selectedBooking.id === bookingId) {
      setSelectedBooking({ ...selectedBooking, status });
    }
  };

  const handleDeleteBooking = (bookingId: string) => {
    if (confirm('Sei sicuro di voler eliminare questa prenotazione?')) {
      deleteBooking(bookingId);
      if (selectedBooking && selectedBooking.id === bookingId) {
        setIsDialogOpen(false);
        setSelectedBooking(null);
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('it-IT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Adesso';
    if (minutes < 60) return `${minutes} min fa`;
    if (hours < 24) return `${hours} ore fa`;
    if (days < 7) return `${days} giorni fa`;
    return formatDate(dateString);
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#f2f3f6] flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-soft p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-[#272e48] flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8 text-[#ffb9a3]" />
              </div>
              <h1 className="text-2xl font-bold text-[#272e48] mb-2">
                Area Riservata
              </h1>
              <p className="text-[#272e48]/60">
                Inserisci la password per accedere alle prenotazioni
              </p>
            </div>

            <form onSubmit={handleLogin}>
              <div className="space-y-4">
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="border-[#272e48]/10 focus:border-[#ffb9a3] focus:ring-[#ffb9a3] rounded-xl py-6"
                />
                {error && (
                  <p className="text-red-500 text-sm text-center">{error}</p>
                )}
                <Button
                  type="submit"
                  className="w-full bg-[#272e48] hover:bg-[#272e48]/90 text-white py-6 rounded-full"
                >
                  Accedi
                </Button>
              </div>
            </form>

            <div className="mt-8 text-center">
              <a
                href="/"
                className="text-sm text-[#272e48]/60 hover:text-[#ffb9a3] transition-colors"
              >
                Torna al Sito
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-[#f2f3f6]">
      {/* Header */}
      <header className="bg-white shadow-soft sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#272e48] flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#ffb9a3]" />
              </div>
              <div>
                <h1 className="font-bold text-[#272e48]">Area Admin</h1>
                <p className="text-xs text-[#272e48]/60">
                  {bookings.length} prenotazioni totali
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative w-10 h-10 rounded-full bg-[#f2f3f6] flex items-center justify-center hover:bg-[#ffb9a3]/20 transition-colors"
                >
                  <Bell className="w-5 h-5 text-[#272e48]" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#ffb9a3] text-[#272e48] text-xs font-bold rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-soft z-50 overflow-hidden">
                    <div className="flex items-center justify-between p-4 border-b">
                      <h3 className="font-semibold text-[#272e48]">Notifiche</h3>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllNotificationsAsRead}
                          className="text-xs text-[#ffb9a3] hover:text-[#ff9a7e]"
                        >
                          Segna tutte come lette
                        </button>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center text-[#272e48]/60">
                          <Info className="w-8 h-8 mx-auto mb-2 opacity-50" />
                          <p className="text-sm">Nessuna notifica</p>
                        </div>
                      ) : (
                        notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-4 border-b hover:bg-[#f2f3f6] transition-colors cursor-pointer ${
                              !notification.read ? 'bg-[#ffb9a3]/5' : ''
                            }`}
                            onClick={() => {
                              markNotificationAsRead(notification.id);
                              const booking = bookings.find(b => b.id === notification.bookingId);
                              if (booking) {
                                handleViewBooking(booking);
                              }
                              setShowNotifications(false);
                            }}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                notification.type === 'new_booking' 
                                  ? 'bg-green-100 text-green-600' 
                                  : 'bg-blue-100 text-blue-600'
                              }`}>
                                {notification.type === 'new_booking' ? (
                                  <CheckCircle className="w-4 h-4" />
                                ) : (
                                  <AlertCircle className="w-4 h-4" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-[#272e48] text-sm">
                                  {notification.title}
                                </p>
                                <p className="text-[#272e48]/60 text-xs truncate">
                                  {notification.message}
                                </p>
                                <p className="text-[#272e48]/40 text-xs mt-1">
                                  {formatRelativeTime(notification.createdAt)}
                                </p>
                              </div>
                              {!notification.read && (
                                <span className="w-2 h-2 bg-[#ffb9a3] rounded-full flex-shrink-0" />
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Email Setup Button */}
              <button
                onClick={() => setShowEmailSetup(true)}
                className="w-10 h-10 rounded-full bg-[#f2f3f6] flex items-center justify-center hover:bg-[#ffb9a3]/20 transition-colors"
                title="Configura Notifiche Email"
              >
                <Mail className="w-5 h-5 text-[#272e48]" />
              </button>

              <a
                href="/"
                className="text-sm text-[#272e48]/60 hover:text-[#ffb9a3] transition-colors"
              >
                Torna al Sito
              </a>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="rounded-full"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Esci
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
        {!isLoaded ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-[#272e48]/30 border-t-[#272e48] rounded-full animate-spin" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-soft p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-[#f2f3f6] flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-10 h-10 text-[#272e48]/30" />
            </div>
            <h2 className="text-xl font-bold text-[#272e48] mb-2">
              Nessuna Prenotazione
            </h2>
            <p className="text-[#272e48]/60">
              Le prenotazioni appariranno qui quando i clienti le invieranno.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-soft overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-semibold text-[#272e48]">
                    Data
                  </TableHead>
                  <TableHead className="font-semibold text-[#272e48]">
                    Nome
                  </TableHead>
                  <TableHead className="font-semibold text-[#272e48]">
                    Servizio
                  </TableHead>
                  <TableHead className="font-semibold text-[#272e48]">
                    Stato
                  </TableHead>
                  <TableHead className="text-right font-semibold text-[#272e48]">
                    Azioni
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((booking) => {
                  const status = statusConfig[booking.status];
                  return (
                    <TableRow key={booking.id} className="group">
                      <TableCell className="text-[#272e48]/70">
                        {formatDate(booking.createdAt)}
                      </TableCell>
                      <TableCell className="font-medium text-[#272e48]">
                        {booking.name}
                      </TableCell>
                      <TableCell className="text-[#272e48]/70">
                        {booking.service}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`${status.color} flex items-center gap-1 w-fit`}
                        >
                          <status.icon className="w-3 h-3" />
                          {status.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewBooking(booking)}
                            className="rounded-full"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteBooking(booking.id)}
                            className="rounded-full text-red-500 hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </main>

      {/* Booking Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-[#272e48]">
              Dettaglio Prenotazione
            </DialogTitle>
            <DialogDescription>
              Prenotazione del{' '}
              {selectedBooking && formatDate(selectedBooking.createdAt)}
            </DialogDescription>
          </DialogHeader>

          {selectedBooking && (
            <div className="space-y-6">
              {/* Status */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#272e48]/60">Stato</span>
                <Select
                  value={selectedBooking.status}
                  onValueChange={(value) =>
                    handleStatusChange(
                      selectedBooking.id,
                      value as Booking['status']
                    )
                  }
                >
                  <SelectTrigger className="w-40 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">In Attesa</SelectItem>
                    <SelectItem value="confirmed">Confermata</SelectItem>
                    <SelectItem value="completed">Completata</SelectItem>
                    <SelectItem value="cancelled">Annullata</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#ffb9a3]/10 flex items-center justify-center">
                    <User className="w-5 h-5 text-[#ffb9a3]" />
                  </div>
                  <div>
                    <div className="text-sm text-[#272e48]/60">Nome</div>
                    <div className="font-medium text-[#272e48]">
                      {selectedBooking.name}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#ffb9a3]/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#ffb9a3]" />
                  </div>
                  <div>
                    <div className="text-sm text-[#272e48]/60">Email</div>
                    <div className="font-medium text-[#272e48]">
                      {selectedBooking.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#ffb9a3]/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#ffb9a3]" />
                  </div>
                  <div>
                    <div className="text-sm text-[#272e48]/60">Telefono</div>
                    <div className="font-medium text-[#272e48]">
                      {selectedBooking.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#ffb9a3]/10 flex items-center justify-center">
                    <Package className="w-5 h-5 text-[#ffb9a3]" />
                  </div>
                  <div>
                    <div className="text-sm text-[#272e48]/60">Servizio</div>
                    <div className="font-medium text-[#272e48]">
                      {selectedBooking.service}
                    </div>
                  </div>
                </div>

                {selectedBooking.date && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#ffb9a3]/10 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-[#ffb9a3]" />
                    </div>
                    <div>
                      <div className="text-sm text-[#272e48]/60">
                        Data Preferita
                      </div>
                      <div className="font-medium text-[#272e48]">
                        {new Date(selectedBooking.date).toLocaleDateString(
                          'it-IT'
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {selectedBooking.message && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#ffb9a3]/10 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-5 h-5 text-[#ffb9a3]" />
                    </div>
                    <div>
                      <div className="text-sm text-[#272e48]/60">Messaggio</div>
                      <div className="font-medium text-[#272e48]">
                        {selectedBooking.message}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  variant="outline"
                  className="flex-1 rounded-full"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Chiudi
                </Button>
                <Button
                  variant="destructive"
                  className="rounded-full"
                  onClick={() => handleDeleteBooking(selectedBooking.id)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Elimina
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Email Setup Dialog */}
      <Dialog open={showEmailSetup} onOpenChange={setShowEmailSetup}>
        <DialogContent className="max-w-2xl rounded-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#272e48]">
              Configura Notifiche Email
            </DialogTitle>
            <DialogDescription>
              Ricevi una notifica via email quando arriva una nuova prenotazione
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div className="bg-[#f2f3f6] rounded-2xl p-6">
              <h4 className="font-semibold text-[#272e48] mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-[#ffb9a3]" />
                Istruzioni di Configurazione
              </h4>
              <pre className="text-sm text-[#272e48]/80 whitespace-pre-wrap font-mono bg-white p-4 rounded-xl overflow-x-auto">
                {EMAILJS_SETUP_INSTRUCTIONS}
              </pre>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={() => setShowEmailSetup(false)}
                className="rounded-full bg-[#272e48] hover:bg-[#272e48]/90"
              >
                <Check className="w-4 h-4 mr-2" />
                Ho Capito
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Click outside to close notifications */}
      {showNotifications && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowNotifications(false)}
        />
      )}
    </div>
  );
}
