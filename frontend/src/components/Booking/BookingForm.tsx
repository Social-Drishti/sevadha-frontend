import { CheckCircle2, Loader2, PhoneCall, Printer } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { submitBooking } from '../../api/bookings';
import { ApiError } from '../../api/client';
import { useBooking } from '../../context/BookingContext';
import { useSettings } from '../../context/SettingsContext';
import type { BookingRecord } from '../../data/types';
import { bookingFormSchema } from '../../lib/bookingSchema';
import { Alert } from '../UI/Feedback';

interface BookingFormProps {
  defaultProgram?: string;
  onSuccess?: (booking: BookingRecord) => void;
  compact?: boolean;
}

const SLOT_OPTIONS = [
  'Today · 16:00 – 18:00 (Same Day)',
  'Tomorrow · 10:00 – 12:00',
  'Tomorrow · 16:00 – 18:00',
  'This Weekend · Morning',
];

const MOBILITY_OPTIONS = [
  'Independent with Cane / Walker',
  'Needs Supervision for Bathing & Walks',
  'Post-Surgery / Wheelchair Recovery',
  'Bedridden / Continuous Nursing Needed',
  'Memory / Dementia Care Support',
];

export function BookingForm({ defaultProgram, onSuccess, compact }: BookingFormProps) {
  const { options, optionsLoading } = useBooking();
  const { settings } = useSettings();

  const firstProgram = options.programs[0]?.id || '';
  const [programId, setProgramId] = useState(defaultProgram || firstProgram);
  const [zoneId, setZoneId] = useState(options.zones[0]?.id || '');
  const [familyName, setFamilyName] = useState('');
  const [seniorName, setSeniorName] = useState('');
  const [seniorAge, setSeniorAge] = useState('74');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredSlot, setPreferredSlot] = useState(SLOT_OPTIONS[1]);
  const [mobilityLevel, setMobilityLevel] = useState(MOBILITY_OPTIONS[0]);
  const [careNotes, setCareNotes] = useState('');
  const [acceptedConsent, setAcceptedConsent] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (!programId && firstProgram) setProgramId(firstProgram);
    if (!zoneId && options.zones[0]?.id) setZoneId(options.zones[0].id);
  }, [firstProgram, programId, options.zones, zoneId]);

  const selectedProgram = useMemo(
    () => options.programs.find((program) => program.id === programId),
    [options.programs, programId]
  );
  const selectedZone = useMemo(
    () => options.zones.find((zone) => zone.id === zoneId),
    [options.zones, zoneId]
  );

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError('');
    setFieldErrors({});

    if (!acceptedConsent) {
      setSubmitError('Please confirm consent for our care team to contact you directly.');
      return;
    }

    const parsed = bookingFormSchema.safeParse({
      family_name: familyName,
      senior_name: seniorName,
      senior_age: Number(seniorAge),
      phone,
      email,
      program_id: programId,
      zone_id: zoneId,
      preferred_slot: preferredSlot,
      mobility_level: mobilityLevel,
      care_notes: careNotes,
    });

    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join('.');
        if (!errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const values = parsed.data;
      const booking = await submitBooking({
        source: 'booking',
        family_name: values.family_name,
        senior_name: values.senior_name,
        senior_age: values.senior_age,
        phone: values.phone.replace(/\D/g, ''),
        email: values.email,
        program_id: values.program_id,
        program_title: selectedProgram?.title,
        zone_id: values.zone_id || undefined,
        zone_name: selectedZone?.name,
        preferred_slot: values.preferred_slot,
        mobility_level: values.mobility_level,
        care_notes: values.care_notes,
      });
      setReceipt(booking);
      onSuccess?.(booking);
    } catch (error) {
      const apiError = error as ApiError;
      if (apiError.errors?.length) {
        setFieldErrors(
          apiError.errors.reduce<Record<string, string>>((accumulator, item) => {
            if (item?.field) accumulator[item.field] = item.message;
            return accumulator;
          }, {})
        );
      }
      setSubmitError(apiError.message || 'Your request could not be submitted.');
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className={compact ? '' : 'p-6 sm:p-8'}>
        <div className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 text-emerald-950">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold">Request received for {receipt.senior_name}</p>
            <p className="mt-0.5 text-xs text-emerald-800">
              Our care supervisor will call {receipt.family_name} on {receipt.phone} within 15 minutes
              to confirm the visit.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-line bg-cream p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
            <div>
              <span className="text-xs font-medium text-muted">Visit Reference</span>
              <div className="font-mono text-xl font-semibold tabular-nums text-[#173F74]">
                {receipt.reference_id}
              </div>
            </div>
          </div>

          <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted">Care Program</dt>
              <dd className="mt-0.5 font-semibold text-[#173F74]">{receipt.program_title || '—'}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Senior & Age</dt>
              <dd className="mt-0.5 font-semibold text-[#173F74]">
                {receipt.senior_name} ({receipt.senior_age} yrs)
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Preferred Visit Window</dt>
              <dd className="mt-0.5 font-semibold text-[#173F74]">{receipt.preferred_slot || '—'}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Neighborhood Sector</dt>
              <dd className="mt-0.5 text-[#173F74]">{receipt.zone_name || '—'}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-md border border-line px-4 py-2 text-sm font-medium text-[#173F74] transition-colors hover:bg-cream-deep"
            >
              <Printer className="h-4 w-4" aria-hidden="true" /> Print Visit Summary
            </button>
            <button
              type="button"
              onClick={() => {
                setReceipt(null);
                setFamilyName('');
                setSeniorName('');
                setPhone('');
                setEmail('');
                setCareNotes('');
                setAcceptedConsent(false);
              }}
              className="inline-flex min-h-[48px] cursor-pointer items-center rounded-md bg-[#173F74] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0F2C52]"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    'mt-1.5 min-h-[48px] w-full rounded-md border border-line bg-white px-3 text-sm text-[#173F74] focus:border-[#173F74] focus:outline-none';
  const labelClass = 'block text-xs font-semibold text-muted';
  const errorClass = 'mt-1 text-xs text-coral-ink';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? '' : 'p-6 sm:p-8'}>
      {settings.phone_display && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-cream px-4 py-2.5 text-sm">
          <span className="text-muted">Prefer to speak right away? Call our care coordinator:</span>
          <a
            href={settings.phone_href || `tel:${settings.phone_display}`}
            className="inline-flex items-center gap-1.5 font-mono font-semibold text-teal hover:underline"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            {settings.phone_display}
          </a>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-program" className={labelClass}>
            Care Program Needed
          </label>
          <select
            id="book-program"
            value={programId}
            onChange={(event) => setProgramId(event.target.value)}
            disabled={optionsLoading || options.programs.length === 0}
            className={inputClass}
          >
            {options.programs.length === 0 && <option value="">No programs available</option>}
            {options.programs.map((program) => (
              <option key={program.id} value={program.id}>
                {program.title}
              </option>
            ))}
          </select>
          {fieldErrors.program_id && <p className={errorClass}>{fieldErrors.program_id}</p>}
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-family" className={labelClass}>
            Family Contact Name
          </label>
          <input
            id="book-family"
            type="text"
            value={familyName}
            onChange={(event) => setFamilyName(event.target.value)}
            placeholder="e.g., Meera Kulkarni"
            className={inputClass}
          />
          {fieldErrors.family_name && <p className={errorClass}>{fieldErrors.family_name}</p>}
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2">
            <label htmlFor="book-senior" className={labelClass}>
              Senior's Name
            </label>
            <input
              id="book-senior"
              type="text"
              value={seniorName}
              onChange={(event) => setSeniorName(event.target.value)}
              placeholder="e.g., Ramesh Kulkarni"
              className={inputClass}
            />
            {fieldErrors.senior_name && <p className={errorClass}>{fieldErrors.senior_name}</p>}
          </div>
          <div>
            <label htmlFor="book-age" className={labelClass}>
              Age
            </label>
            <input
              id="book-age"
              type="number"
              min={55}
              max={110}
              value={seniorAge}
              onChange={(event) => setSeniorAge(event.target.value)}
              className={inputClass}
            />
            {fieldErrors.senior_age && <p className={errorClass}>{fieldErrors.senior_age}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="book-phone" className={labelClass}>
            10-Digit Mobile Number
          </label>
          <input
            id="book-phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="98201XXXXX"
            className={inputClass}
          />
          {fieldErrors.phone && <p className={errorClass}>{fieldErrors.phone}</p>}
        </div>

        <div>
          <label htmlFor="book-email" className={labelClass}>
            Family Email Address
          </label>
          <input
            id="book-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="family@example.com"
            className={inputClass}
          />
          {fieldErrors.email && <p className={errorClass}>{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="book-zone" className={labelClass}>
            Neighborhood Sector
          </label>
          <select
            id="book-zone"
            value={zoneId}
            onChange={(event) => setZoneId(event.target.value)}
            disabled={options.zones.length === 0}
            className={inputClass}
          >
            {options.zones.length === 0 && <option value="">Coverage details coming soon</option>}
            {options.zones.map((zone) => (
              <option key={zone.id} value={zone.id}>
                {zone.zoneCode} — {zone.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="book-slot" className={labelClass}>
            Preferred Visit Window
          </label>
          <select
            id="book-slot"
            value={preferredSlot}
            onChange={(event) => setPreferredSlot(event.target.value)}
            className={inputClass}
          >
            {SLOT_OPTIONS.map((slot) => (
              <option key={slot}>{slot}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="book-mobility" className={labelClass}>
            Current Mobility & Daily Needs
          </label>
          <select
            id="book-mobility"
            value={mobilityLevel}
            onChange={(event) => setMobilityLevel(event.target.value)}
            className={inputClass}
          >
            {MOBILITY_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="book-notes" className={labelClass}>
            Preferred Language or Special Notes (Optional)
          </label>
          <input
            id="book-notes"
            type="text"
            value={careNotes}
            onChange={(event) => setCareNotes(event.target.value)}
            placeholder="e.g., Marathi/Hindi speaking female nurse preferred"
            className={inputClass}
          />
        </div>
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted">
        <input
          type="checkbox"
          checked={acceptedConsent}
          onChange={(event) => setAcceptedConsent(event.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-line accent-[#173F74]"
        />
        <span>
          I request a direct call from Sevadha's in-house supervising nurse to arrange a
          home visit. No third-party agencies are involved.
        </span>
      </label>

      {submitError && <Alert className="mt-4">{submitError}</Alert>}

      <div className="mt-6 flex flex-wrap items-center justify-end gap-4 border-t border-line pt-5">
        <button
          type="submit"
          disabled={submitting || optionsLoading}
          className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-md bg-teal px-7 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0F2C52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93A3C] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {submitting ? 'Submitting...' : 'Request a home visit'}
        </button>
      </div>
    </form>
  );
}
