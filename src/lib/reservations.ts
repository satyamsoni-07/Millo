import { isSupabaseConfigured, supabase } from './supabase';
import type {
  CreateReservationInput,
  ReservationRecord,
  ReservationStatus,
} from '../types/reservation';

const STORAGE_KEY = 'millo_reservation_requests_v1';
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000; // 5 minutes

function generateReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  return `ML-${datePart}-${suffix}`;
}

export function normalizeMobile(raw: string): string {
  return raw.replace(/[\s\-()]/g, '');
}

export function isValidMobileNumber(raw: string): boolean {
  const cleaned = normalizeMobile(raw);
  // Accepts Indian 10-digit numbers (6-9 start), +91 followed by 10 digits, or general 10-14 digit international numbers
  return /^(?:\+?91)?[6-9]\d{9}$/.test(cleaned) || /^\+\d{10,14}$/.test(cleaned);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function getTodayLocalISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function readLocalReservations(): ReservationRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ReservationRecord[]) : [];
  } catch {
    return [];
  }
}

function writeLocalReservations(records: ReservationRecord[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function getReservationMode(): 'supabase' | 'demo' {
  return isSupabaseConfigured && supabase ? 'supabase' : 'demo';
}

export async function createReservationRequest(
  input: CreateReservationInput
): Promise<ReservationRecord> {
  const cleanedMobile = normalizeMobile(input.mobileNumber);
  const cleanedName = input.customerName.trim();
  const cleanedEmail = input.email?.trim() || null;
  const cleanedRequests = input.specialRequests?.trim() || null;

  // Duplicate guard across recent local submissions
  const existingLocal = readLocalReservations();
  const now = Date.now();
  const duplicate = existingLocal.find((item) => {
    const age = now - new Date(item.createdAt).getTime();
    return (
      age < DUPLICATE_WINDOW_MS &&
      normalizeMobile(item.mobileNumber) === cleanedMobile &&
      item.bookingDate === input.bookingDate &&
      item.bookingTime === input.bookingTime &&
      item.guestCount === input.guestCount &&
      item.status === 'pending'
    );
  });

  if (duplicate) {
    throw new Error(
      `A pending request for this exact date, time, and mobile number was already submitted (Ref: ${duplicate.referenceCode}).`
    );
  }

  const referenceCode = generateReferenceCode();

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('reservations')
      .insert({
        reference_code: referenceCode,
        customer_name: cleanedName,
        mobile_number: cleanedMobile,
        email: cleanedEmail,
        booking_date: input.bookingDate,
        booking_time: input.bookingTime,
        guest_count: input.guestCount,
        special_requests: cleanedRequests,
        status: 'pending',
        source: 'website',
      })
      .select()
      .single();

    if (error) {
      throw new Error(
        error.message || 'Unable to submit your reservation request right now. Please try WhatsApp or call us.'
      );
    }

    const record: ReservationRecord = {
      id: data.id,
      referenceCode: data.reference_code,
      customerName: data.customer_name,
      mobileNumber: data.mobile_number,
      email: data.email,
      bookingDate: data.booking_date,
      bookingTime: data.booking_time,
      guestCount: data.guest_count,
      specialRequests: data.special_requests,
      status: data.status as ReservationStatus,
      source: 'website',
      mode: 'supabase',
      createdAt: data.created_at,
    };

    // Keep lightweight copy locally purely for duplicate protection
    writeLocalReservations([record, ...existingLocal.slice(0, 29)]);
    return record;
  }

  // Simulated network latency in Demo Mode so loading state is clearly visible
  await new Promise((resolve) => setTimeout(resolve, 650));

  const record: ReservationRecord = {
    id: crypto.randomUUID ? crypto.randomUUID() : `demo-${Date.now()}`,
    referenceCode,
    customerName: cleanedName,
    mobileNumber: cleanedMobile,
    email: cleanedEmail,
    bookingDate: input.bookingDate,
    bookingTime: input.bookingTime,
    guestCount: input.guestCount,
    specialRequests: cleanedRequests,
    status: 'pending',
    source: 'website',
    mode: 'demo',
    createdAt: new Date().toISOString(),
  };

  writeLocalReservations([record, ...existingLocal]);
  return record;
}

export async function listReservations(): Promise<ReservationRecord[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('reservations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []).map((row) => ({
      id: row.id,
      referenceCode: row.reference_code,
      customerName: row.customer_name,
      mobileNumber: row.mobile_number,
      email: row.email,
      bookingDate: row.booking_date,
      bookingTime: row.booking_time,
      guestCount: row.guest_count,
      specialRequests: row.special_requests,
      status: row.status as ReservationStatus,
      source: 'website',
      mode: 'supabase',
      createdAt: row.created_at,
    }));
  }

  return readLocalReservations();
}

export async function updateReservationStatus(
  id: string,
  status: ReservationStatus
): Promise<ReservationRecord[]> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('reservations')
      .update({ status })
      .eq('id', id);

    if (error) {
      throw new Error(error.message);
    }
    return listReservations();
  }

  const next = readLocalReservations().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  writeLocalReservations(next);
  return next;
}

export function clearDemoReservations(): void {
  window.localStorage.removeItem(STORAGE_KEY);
}
