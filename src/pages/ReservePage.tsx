import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Users,
  Phone,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Info,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { buildWhatsAppUrl, restaurantInfo } from '../data/restaurant';
import {
  createReservationRequest,
  formatReadableDate,
  getReservationMode,
  getTodayLocalISO,
  isValidEmail,
  isValidMobileNumber,
} from '../lib/reservations';
import type { ReservationRecord } from '../types/reservation';

interface FormErrors {
  customerName?: string;
  mobileNumber?: string;
  email?: string;
  bookingDate?: string;
  bookingTime?: string;
  guestCount?: string;
}

export function ReservePage() {
  const today = getTodayLocalISO();
  const mode = getReservationMode();

  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [bookingDate, setBookingDate] = useState(today);
  const [bookingTime, setBookingTime] = useState(restaurantInfo.reservationTimeSlots[7] ?? '8:00 PM');
  const [guestCount, setGuestCount] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<ReservationRecord | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (customerName.trim().length < 2) {
      next.customerName = 'Please enter your full name (at least 2 characters).';
    }

    if (!mobileNumber.trim()) {
      next.mobileNumber = 'Please enter a mobile number so Millo can confirm your request.';
    } else if (!isValidMobileNumber(mobileNumber)) {
      next.mobileNumber = 'Enter a valid 10-digit Indian mobile number or international number with +.';
    }

    if (email.trim() && !isValidEmail(email)) {
      next.email = 'Please enter a valid email address or leave this field blank.';
    }

    if (!bookingDate) {
      next.bookingDate = 'Please select a preferred date.';
    } else if (bookingDate < today) {
      next.bookingDate = 'Past dates cannot be selected. Please choose today or a future date.';
    }

    if (!bookingTime) {
      next.bookingTime = 'Please select a preferred seating time.';
    }

    if (guestCount < 1 || guestCount > restaurantInfo.maxOnlineGuests) {
      next.guestCount = `Select between 1 and ${restaurantInfo.maxOnlineGuests} guests (or call us for larger groups).`;
    }

    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return; // Prevent accidental double submission

    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const record = await createReservationRequest({
        customerName,
        mobileNumber,
        email,
        bookingDate,
        bookingTime,
        guestCount,
        specialRequests,
      });
      setSubmittedRecord(record);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not submit your reservation request. Please try WhatsApp or call us.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRecord(null);
    setSubmitError(null);
    setErrors({});
    setSpecialRequests('');
  };

  const buildDynamicWhatsAppMessage = (record?: ReservationRecord) => {
    if (record) {
      return [
        `Hello Millo! I submitted a table reservation request (Ref: ${record.referenceCode}).`,
        `Name: ${record.customerName}`,
        `Date: ${formatReadableDate(record.bookingDate)}`,
        `Time: ${record.bookingTime}`,
        `Guests: ${record.guestCount}`,
        record.specialRequests ? `Note: ${record.specialRequests}` : '',
        'Please confirm availability.',
      ]
        .filter(Boolean)
        .join('\n');
    }
    return restaurantInfo.whatsappDefaultMessage;
  };

  return (
    <>
      <PageMeta
        title="Reserve a Table — Millo (मिलो) | Kamala Mills, Mumbai"
        description="Submit a table reservation request at Millo (मिलो), Kamala Mills, Lower Parel, Mumbai, or enquire directly via WhatsApp."
      />

      {/* Page Header */}
      <section className="border-b border-[#DDD4C4] bg-[#EFE9DD] pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F5137]">
            Table Reservation Request
          </p>
          <h1 className="mt-3 font-serif text-5xl leading-[1.08] text-[#1C3126] sm:text-6xl">
            Reserve a Table
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C564D] sm:text-base">
            Submit your preferred date, time, and party size. All website bookings are saved
            as <strong className="font-semibold text-[#1C3126]">pending requests</strong> until
            confirmed directly by Millo’s team.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10 lg:py-20">
        {/* Demo mode transparency notice */}
        {mode === 'demo' && (
          <div className="mb-10 flex items-start gap-3 border border-[#C9B38D] bg-[#FBF4E7] px-5 py-4 text-xs leading-relaxed text-[#4E4232]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8F5137]" />
            <div>
              <p className="font-semibold uppercase tracking-[0.14em] text-[#8F5137]">
                Demo Mode Active
              </p>
              <p className="mt-1">
                No backend booking credentials are configured in this preview, so requests are
                saved locally in your browser as <strong>pending</strong> (and viewable in the{' '}
                <Link to="/admin" className="font-medium text-[#1C3126] underline underline-offset-2">
                  Staff Reservation Queue
                </Link>
                ). To receive an immediate live response, use the WhatsApp or phone button below.
                Supabase integration is pre-built in{' '}
                <code className="bg-[#EFE9DD] px-1 py-0.5 text-[11px]">supabase/schema.sql</code>.
              </p>
            </div>
          </div>
        )}

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Confirmation OR Form */}
          <div className="lg:col-span-8">
            {submittedRecord ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-[#C9BDAA] bg-[#FCFBF8] p-7 sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD4C4] pb-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-7 w-7 text-[#8F5137]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F5137]">
                        Request Received · Pending Confirmation
                      </p>
                      <h2 className="font-serif text-3xl text-[#1C3126] sm:text-4xl">
                        Thank you, {submittedRecord.customerName}
                      </h2>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 border border-[#B38642] bg-[#FBF4E7] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7D571D]">
                    Status: Pending
                  </span>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-[#5C564D]">
                  Your reservation request has been recorded as{' '}
                  <strong className="font-semibold text-[#1C3126]">pending</strong>. This is not
                  yet a confirmed table booking—our team will contact you at{' '}
                  <strong className="font-medium text-[#1C3126]">
                    {submittedRecord.mobileNumber}
                  </strong>{' '}
                  to confirm seating availability.
                </p>

                <dl className="mt-8 grid gap-5 border-y border-[#DDD4C4] py-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5C564D]">
                      Reference Number
                    </dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-[#1C3126]">
                      {submittedRecord.referenceCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5C564D]">
                      Party Size
                    </dt>
                    <dd className="mt-1 text-base text-[#1C3126]">
                      {submittedRecord.guestCount}{' '}
                      {submittedRecord.guestCount === 1 ? 'Guest' : 'Guests'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5C564D]">
                      Requested Date
                    </dt>
                    <dd className="mt-1 text-base text-[#1C3126]">
                      {formatReadableDate(submittedRecord.bookingDate)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5C564D]">
                      Preferred Time
                    </dt>
                    <dd className="mt-1 text-base text-[#1C3126]">
                      {submittedRecord.bookingTime}
                    </dd>
                  </div>
                  {submittedRecord.email && (
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5C564D]">
                        Email
                      </dt>
                      <dd className="mt-1 text-sm text-[#1C3126]">{submittedRecord.email}</dd>
                    </div>
                  )}
                  {submittedRecord.specialRequests && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5C564D]">
                        Special Requests
                      </dt>
                      <dd className="mt-1 text-sm text-[#1C3126]">
                        {submittedRecord.specialRequests}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(buildDynamicWhatsAppMessage(submittedRecord))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#1C3126] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F4EC] transition-colors hover:bg-[#2C6E49]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Follow Up on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="cursor-pointer border border-[#1C3126] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C3126] transition-colors hover:bg-[#1C3126] hover:text-[#F8F4EC]"
                  >
                    Submit Another Request
                  </button>
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8F5137] hover:underline"
                  >
                    View Staff Queue
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#DDD4C4] bg-[#FCFBF8] p-6 sm:p-10"
              >
                <div className="mb-8 border-b border-[#DDD4C4] pb-5">
                  <h2 className="font-serif text-3xl text-[#1C3126]">Guest Details</h2>
                  <p className="mt-1 text-xs text-[#5C564D]">
                    Fields marked with * are required. Past dates are disabled.
                  </p>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="mb-6 flex items-start gap-3 border border-[#A63A2B]/40 bg-[#FDF1EF] px-4 py-3.5 text-sm text-[#7A271B]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{submitError}</p>
                  </div>
                )}

                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3C3730]"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (errors.customerName) {
                          setErrors((prev) => ({ ...prev, customerName: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.customerName)}
                      aria-describedby={errors.customerName ? 'err-name' : undefined}
                      placeholder="Your full name"
                      className={`mt-2 w-full border bg-[#F8F4EC] px-4 py-3 text-sm text-[#22201C] placeholder:text-[#8E867B] focus:outline-none ${
                        errors.customerName
                          ? 'border-[#A63A2B]'
                          : 'border-[#DDD4C4] focus:border-[#1C3126]'
                      }`}
                    />
                    {errors.customerName && (
                      <p id="err-name" className="mt-1.5 text-xs text-[#A63A2B]">
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  {/* Mobile */}
                  <div>
                    <label
                      htmlFor="res-mobile"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3C3730]"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="res-mobile"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={mobileNumber}
                      onChange={(e) => {
                        setMobileNumber(e.target.value);
                        if (errors.mobileNumber) {
                          setErrors((prev) => ({ ...prev, mobileNumber: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.mobileNumber)}
                      aria-describedby={errors.mobileNumber ? 'err-mobile' : undefined}
                      placeholder="+91 98XXXXXXXX"
                      className={`mt-2 w-full border bg-[#F8F4EC] px-4 py-3 text-sm text-[#22201C] placeholder:text-[#8E867B] focus:outline-none ${
                        errors.mobileNumber
                          ? 'border-[#A63A2B]'
                          : 'border-[#DDD4C4] focus:border-[#1C3126]'
                      }`}
                    />
                    {errors.mobileNumber && (
                      <p id="err-mobile" className="mt-1.5 text-xs text-[#A63A2B]">
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>

                  {/* Email optional */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3C3730]"
                    >
                      Email Address{' '}
                      <span className="font-normal text-[#8E867B]">(Optional)</span>
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      placeholder="you@example.com"
                      className={`mt-2 w-full border bg-[#F8F4EC] px-4 py-3 text-sm text-[#22201C] placeholder:text-[#8E867B] focus:outline-none ${
                        errors.email
                          ? 'border-[#A63A2B]'
                          : 'border-[#DDD4C4] focus:border-[#1C3126]'
                      }`}
                    />
                    {errors.email && (
                      <p id="err-email" className="mt-1.5 text-xs text-[#A63A2B]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Date */}
                  <div>
                    <label
                      htmlFor="res-date"
                      className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3C3730]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#8F5137]" />
                      Preferred Date *
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      min={today}
                      value={bookingDate}
                      onChange={(e) => {
                        setBookingDate(e.target.value);
                        if (errors.bookingDate) {
                          setErrors((prev) => ({ ...prev, bookingDate: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.bookingDate)}
                      aria-describedby={errors.bookingDate ? 'err-date' : undefined}
                      className={`mt-2 w-full border bg-[#F8F4EC] px-4 py-3 text-sm text-[#22201C] focus:outline-none ${
                        errors.bookingDate
                          ? 'border-[#A63A2B]'
                          : 'border-[#DDD4C4] focus:border-[#1C3126]'
                      }`}
                    />
                    {errors.bookingDate && (
                      <p id="err-date" className="mt-1.5 text-xs text-[#A63A2B]">
                        {errors.bookingDate}
                      </p>
                    )}
                  </div>

                  {/* Time */}
                  <div>
                    <label
                      htmlFor="res-time"
                      className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3C3730]"
                    >
                      <Clock className="h-3.5 w-3.5 text-[#8F5137]" />
                      Preferred Time *
                    </label>
                    <select
                      id="res-time"
                      required
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="mt-2 w-full border border-[#DDD4C4] bg-[#F8F4EC] px-4 py-3 text-sm text-[#22201C] focus:border-[#1C3126] focus:outline-none"
                    >
                      {restaurantInfo.reservationTimeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Guest count */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-guests"
                      className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3C3730]"
                    >
                      <Users className="h-3.5 w-3.5 text-[#8F5137]" />
                      Number of Guests *
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((count) => {
                        const active = guestCount === count;
                        return (
                          <button
                            key={count}
                            type="button"
                            onClick={() => setGuestCount(count)}
                            className={`h-11 min-w-[3.25rem] cursor-pointer border px-3 text-sm transition-colors ${
                              active
                                ? 'border-[#1C3126] bg-[#1C3126] text-[#F8F4EC]'
                                : 'border-[#DDD4C4] bg-[#F8F4EC] text-[#22201C] hover:border-[#1C3126]'
                            }`}
                          >
                            {count}
                          </button>
                        );
                      })}
                      <select
                        id="res-guests"
                        aria-label="Choose exact number of guests"
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="h-11 border border-[#DDD4C4] bg-[#F8F4EC] px-3 text-sm text-[#22201C] focus:border-[#1C3126] focus:outline-none"
                      >
                        {Array.from(
                          { length: restaurantInfo.maxOnlineGuests },
                          (_, i) => i + 1
                        ).map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className="mt-2 text-xs text-[#5C564D]">
                      For parties larger than {restaurantInfo.maxOnlineGuests}, please call{' '}
                      <a href={restaurantInfo.phoneHref} className="underline">
                        {restaurantInfo.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>

                  {/* Special Requests */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-requests"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3C3730]"
                    >
                      Special Requests{' '}
                      <span className="font-normal text-[#8E867B]">(Optional)</span>
                    </label>
                    <textarea
                      id="res-requests"
                      rows={3}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Occasion, seating preference, dietary notes, or accessibility needs..."
                      className="mt-2 w-full border border-[#DDD4C4] bg-[#F8F4EC] px-4 py-3 text-sm text-[#22201C] placeholder:text-[#8E867B] focus:border-[#1C3126] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-[#DDD4C4] pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#5C564D]">
                    Submitting creates a <strong>pending request</strong> — confirmation comes
                    from Millo’s team.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 bg-[#1C3126] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F8F4EC] transition-colors hover:bg-[#8F5137] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting Request...
                      </>
                    ) : (
                      'Request Reservation'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right column: Direct WhatsApp & Restaurant info */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="bg-[#16261E] p-7 text-[#F8F4EC]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8B98D]">
                Prefer Instant Messaging?
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#F8F4EC]">
                Enquire on WhatsApp
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F4EC]/78">
                Reach Millo directly on WhatsApp to check same-day seating or group
                availability.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2.5 bg-[#D8B98D] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#16261E] transition-colors hover:bg-[#F8F4EC]"
              >
                <MessageCircle className="h-4 w-4" />
                Reserve via WhatsApp
              </a>
              <a
                href={restaurantInfo.phoneHref}
                className="mt-3 flex w-full items-center justify-center gap-2.5 border border-[#F8F4EC]/30 px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F4EC] transition-colors hover:border-[#D8B98D] hover:text-[#D8B98D]"
              >
                <Phone className="h-4 w-4" />
                Call {restaurantInfo.phoneDisplay}
              </a>
            </div>

            <div className="overflow-hidden border border-[#DDD4C4] bg-[#FCFBF8]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/interior-evening-nook.jpg"
                  alt="Millo evening dining table beneath backlit shelves and geometric chandelier"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 text-xs leading-relaxed text-[#5C564D]">
                <p className="font-semibold uppercase tracking-[0.16em] text-[#1C3126]">
                  {restaurantInfo.openingHoursDisplay}
                </p>
                <p className="mt-1.5">{restaurantInfo.address}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
