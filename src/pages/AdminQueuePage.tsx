import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Info,
  RefreshCw,
  Check,
  X,
  MessageCircle,
  Trash2,
  ArrowLeft,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import {
  clearDemoReservations,
  formatReadableDate,
  getReservationMode,
  listReservations,
  updateReservationStatus,
} from '../lib/reservations';
import { buildWhatsAppUrl } from '../data/restaurant';
import type { ReservationRecord, ReservationStatus } from '../types/reservation';

const statusBadge: Record<ReservationStatus, string> = {
  pending: 'border-[#B38642] bg-[#FBF4E7] text-[#7D571D]',
  confirmed: 'border-[#2C6E49] bg-[#EBF5EF] text-[#1D4E32]',
  declined: 'border-[#A63A2B] bg-[#FDF1EF] text-[#7A271B]',
  cancelled: 'border-[#8E867B] bg-[#EFE9DD] text-[#4E4840]',
};

export function AdminQueuePage() {
  const mode = getReservationMode();
  const [records, setRecords] = useState<ReservationRecord[]>([]);
  const [filter, setFilter] = useState<'all' | ReservationStatus>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listReservations();
      setRecords(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load reservation requests. In production, ensure Supabase Auth is enabled for staff.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    if (filter === 'all') return records;
    return records.filter((r) => r.status === filter);
  }, [records, filter]);

  const handleStatusChange = async (id: string, status: ReservationStatus) => {
    try {
      const next = await updateReservationStatus(id, status);
      setRecords(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status update failed.');
    }
  };

  const handleClearDemo = () => {
    clearDemoReservations();
    setRecords([]);
  };

  const counts = useMemo(
    () => ({
      all: records.length,
      pending: records.filter((r) => r.status === 'pending').length,
      confirmed: records.filter((r) => r.status === 'confirmed').length,
      declined: records.filter((r) => r.status === 'declined').length,
    }),
    [records]
  );

  return (
    <>
      <PageMeta
        title="Staff Reservation Queue — Millo (मिलो)"
        description="Internal reservation request management queue for Millo staff."
      />

      <section className="border-b border-[#DDD4C4] bg-[#EFE9DD] pt-32 pb-12 sm:pt-36">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <Link
            to="/reserve"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F5137] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Reservation Form
          </Link>
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-serif text-4xl text-[#1C3126] sm:text-5xl">
                Staff Reservation Queue
              </h1>
              <p className="mt-2 text-sm text-[#5C564D]">
                Review incoming pending requests and update booking status after confirming with
                the guest.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void load()}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#1C3126] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C3126] hover:bg-[#1C3126] hover:text-[#F8F4EC]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </button>
              {mode === 'demo' && records.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearDemo}
                  className="inline-flex cursor-pointer items-center gap-2 border border-[#A63A2B]/50 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A271B] hover:bg-[#FDF1EF]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear Demo Data
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-10">
        {mode === 'demo' && (
          <div className="mb-8 flex items-start gap-3 border border-[#C9B38D] bg-[#FBF4E7] px-5 py-4 text-xs leading-relaxed text-[#4E4232]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8F5137]" />
            <p>
              <strong>Demo Mode Storage:</strong> Entries shown here are stored only in this
              browser’s <code className="bg-[#EFE9DD] px-1">localStorage</code>. For production,
              connect Supabase credentials and gate this route behind Supabase Auth so only
              authorised Millo staff can read or update guest reservations.
            </p>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {(
            [
              { key: 'all', label: `All (${counts.all})` },
              { key: 'pending', label: `Pending (${counts.pending})` },
              { key: 'confirmed', label: `Confirmed (${counts.confirmed})` },
              { key: 'declined', label: `Declined (${counts.declined})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`cursor-pointer border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                filter === tab.key
                  ? 'border-[#1C3126] bg-[#1C3126] text-[#F8F4EC]'
                  : 'border-[#DDD4C4] bg-[#FCFBF8] text-[#3C3730] hover:border-[#1C3126]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-6 border border-[#A63A2B]/40 bg-[#FDF1EF] px-4 py-3 text-sm text-[#7A271B]">
            {error}
          </div>
        )}

        {loading ? (
          <p className="py-12 text-center text-sm text-[#5C564D]">Loading requests...</p>
        ) : filtered.length === 0 ? (
          <div className="border border-dashed border-[#C9BDAA] bg-[#FCFBF8] px-6 py-16 text-center">
            <p className="font-serif text-2xl text-[#1C3126]">No reservation requests yet</p>
            <p className="mt-2 text-sm text-[#5C564D]">
              Submit a request from the reservation page to test the workflow.
            </p>
            <Link
              to="/reserve"
              className="mt-6 inline-block bg-[#1C3126] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F4EC]"
            >
              Open Reservation Form
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => {
              const confirmMsg = `Hello ${item.customerName}, your table request at Millo (${item.referenceCode}) for ${formatReadableDate(item.bookingDate)} at ${item.bookingTime} (${item.guestCount} guests) has been reviewed.`;
              return (
                <article
                  key={item.id}
                  className="border border-[#DDD4C4] bg-[#FCFBF8] p-5 sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#EFE9DD] pb-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-[#8F5137]">
                          {item.referenceCode}
                        </span>
                        <span
                          className={`border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${statusBadge[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <h2 className="mt-2 font-serif text-2xl text-[#1C3126]">
                        {item.customerName}
                      </h2>
                      <p className="text-xs text-[#5C564D]">
                        {item.mobileNumber}
                        {item.email ? ` · ${item.email}` : ''}
                      </p>
                    </div>

                    <div className="text-sm text-[#22201C] sm:text-right">
                      <p className="font-medium">{formatReadableDate(item.bookingDate)}</p>
                      <p className="text-xs text-[#5C564D]">
                        {item.bookingTime} · {item.guestCount}{' '}
                        {item.guestCount === 1 ? 'Guest' : 'Guests'}
                      </p>
                    </div>
                  </div>

                  {item.specialRequests && (
                    <p className="mt-3 text-xs leading-relaxed text-[#5C564D]">
                      <strong className="text-[#22201C]">Note:</strong> {item.specialRequests}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleStatusChange(item.id, 'confirmed')}
                      className="inline-flex cursor-pointer items-center gap-1.5 border border-[#2C6E49] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1D4E32] hover:bg-[#EBF5EF]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Mark Confirmed
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleStatusChange(item.id, 'declined')}
                      className="inline-flex cursor-pointer items-center gap-1.5 border border-[#A63A2B] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A271B] hover:bg-[#FDF1EF]"
                    >
                      <X className="h-3.5 w-3.5" />
                      Decline
                    </button>
                    <a
                      href={buildWhatsAppUrl(confirmMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#DDD4C4] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1C3126] hover:border-[#1C3126]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Message Guest
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
