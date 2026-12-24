import { CheckCircle2, Loader2, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { submitBooking } from '../../api/bookings';
import { ApiError } from '../../api/client';
import { homeContent } from '../../content/homeContent';
import { useSettings } from '../../context/SettingsContext';
import { enquirySchema } from '../../lib/enquirySchema';

export function EnquiryForm() {
  const { settings } = useSettings();
  const { form } = homeContent.closingCta;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [careNeeded, setCareNeeded] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');
    setFieldErrors({});

    const parsed = enquirySchema.safeParse({ name, phone, careNeeded });
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitBooking({
        source: 'contact',
        family_name: parsed.data.name,
        phone: parsed.data.phone.replace(/\D/g, ''),
        message: parsed.data.careNeeded,
      });
      setReferenceId(result.reference_id);
      setName('');
      setPhone('');
      setCareNeeded('');
    } catch (error) {
      setSubmitError((error as ApiError).message || 'We could not send your enquiry. Please call us instead.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'mt-2 min-h-[52px] w-full rounded-xl border border-line bg-white px-4 text-lg text-ink placeholder:text-muted/70 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30';
  const labelClass = 'block text-lg font-semibold text-teal';
  const errorClass = 'mt-1.5 text-lg font-medium text-coral-ink';

  if (referenceId) {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-2xl border border-teal/30 bg-white p-6 sm:p-8"
      >
        <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-teal" aria-hidden="true" />
        <div>
          <h3 className="text-2xl font-bold text-teal">Thank you — we received your enquiry</h3>
          <p className="mt-2 text-lg leading-relaxed text-muted">
            Your reference is <strong className="text-ink">{referenceId}</strong>. Our team will get
            in touch using the number you provided.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <h3 className="text-2xl font-bold text-teal">{form.title}</h3>

      {settings.phone_display && (
        <p className="mt-3 text-lg leading-relaxed text-muted">
          Prefer to speak now?{' '}
          <a
            href={settings.phone_href || `tel:${settings.phone_display.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-1.5 font-semibold text-teal underline decoration-coral decoration-2 underline-offset-4 hover:text-coral-ink"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {settings.phone_display}
          </a>
        </p>
      )}

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            {form.nameLabel}
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={form.namePlaceholder}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'enquiry-name-error' : undefined}
            className={inputClass}
          />
          {fieldErrors.name && (
            <p id="enquiry-name-error" className={errorClass}>
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className={labelClass}>
            {form.phoneLabel}
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="numeric"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder={form.phonePlaceholder}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? 'enquiry-phone-error' : undefined}
            className={inputClass}
          />
          {fieldErrors.phone && (
            <p id="enquiry-phone-error" className={errorClass}>
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-care" className={labelClass}>
            {form.careLabel}
          </label>
          <textarea
            id="enquiry-care"
            name="careNeeded"
            rows={4}
            value={careNeeded}
            onChange={(event) => setCareNeeded(event.target.value)}
            placeholder={form.carePlaceholder}
            aria-invalid={Boolean(fieldErrors.careNeeded)}
            aria-describedby={fieldErrors.careNeeded ? 'enquiry-care-error' : undefined}
            className={`${inputClass} min-h-[120px] resize-y py-3`}
          />
          {fieldErrors.careNeeded && (
            <p id="enquiry-care-error" className={errorClass}>
              {fieldErrors.careNeeded}
            </p>
          )}
        </div>
      </div>

      {submitError && (
        <p role="alert" className="mt-5 text-lg font-medium text-coral-ink">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-7 inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal px-8 py-3.5 text-lg font-semibold text-white transition-colors hover:bg-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-ink disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
        {submitting ? form.submittingLabel : form.submitLabel}
      </button>
    </form>
  );
}
