export type ReservationStatus = 'pending' | 'confirmed' | 'declined' | 'cancelled';

export interface ReservationRecord {
  id: string;
  referenceCode: string;
  customerName: string;
  mobileNumber: string;
  email: string | null;
  bookingDate: string; // YYYY-MM-DD
  bookingTime: string;
  guestCount: number;
  specialRequests: string | null;
  status: ReservationStatus;
  source: 'website';
  mode: 'supabase' | 'demo';
  createdAt: string;
}

export interface CreateReservationInput {
  customerName: string;
  mobileNumber: string;
  email?: string;
  bookingDate: string;
  bookingTime: string;
  guestCount: number;
  specialRequests?: string;
}
