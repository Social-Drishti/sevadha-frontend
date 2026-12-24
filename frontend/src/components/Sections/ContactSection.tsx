import { ArrowRight, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { submitBooking } from '../../api/bookings';
import { ApiError } from '../../api/client';
import { useSettings } from '../../context/SettingsContext';
import type { ContactData } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';

export function ContactSection({ data }: { data: ContactData }) {
  const { settings } = useSettings();
  const phoneDisplay = data.phone?.display || settings.phone_display;
  const phoneHref = data.phone?.href || settings.phone_href;
  const email = data.email || settings.email;
  const address = data.address || settings.address;
  const hours = data.hours || settings.hours;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const booking = await submitBooking({
        source: 'contact',
        family_name: name.trim() || undefined,
        phone: digits,
        message: message.trim() || undefined,
      });
      setSuccess(`Thank you. Your enquiry was received (${booking.reference_id}). We will call you back shortly.`);
      setName('');
      setPhone('');
      setMessage('');
    } catch (requestError) {
      setError((requestError as ApiError).message || 'Your message could not be sent. Please call us instead.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={data.eyebrow}
          heading={data.heading || 'Talk to Our Care Team'}
          description={data.description}
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-bold text-[#173F74]">Contact Information</h3>
            <div className="mt-5 space-y-4 text-base text-[#4A5870]">
              {address && (
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#DF5050]" aria-hidden="true" />
                  <span>{address}</span>
                </div>
              )}
              {email && (
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#DF5050]" aria-hidden="true" />
                  <a href={`mailto:${email}`} className="hover:text-[#0F2C52] hover:underline">
                    {email}
                  </a>
                </div>
              )}
              {phoneDisplay && (
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#DF5050]" aria-hidden="true" />
                  <a
                    href={phoneHref || '#'}
                    className="font-mono text-base font-semibold tabular-nums text-[#B93A3C] hover:underline"
                  >
                    {phoneDisplay}
                  </a>
                </div>
              )}
              {hours && <p className="text-sm text-[#4A5870]">{hours}</p>}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E3E9F2] bg-[#EEF3FA] p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#173F74]">
              {data.formTitle || 'Send a Care Enquiry'}
            </h3>
            {data.formDescription && (
              <p className="mt-2 text-sm leading-relaxed text-[#4A5870]">{data.formDescription}</p>
            )}

            {success ? (
              <p className="mt-5 rounded-lg border border-[#16A34A]/30 bg-[#F0FDF4] p-4 text-sm text-[#166534]">
                {success}
              </p>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="mb-1 block text-sm font-medium text-[#4A5870]">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="min-h-[48px] w-full rounded-lg border border-[#E3E9F2] bg-white px-4 text-[#173F74] placeholder:text-[#4A5870] focus:border-[#DF5050] focus:outline-none focus:ring-2 focus:ring-[#DF5050]/20"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="mb-1 block text-sm font-medium text-[#4A5870]">
                    Phone number <span className="text-[#B93A3C]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="min-h-[48px] w-full rounded-lg border border-[#E3E9F2] bg-white px-4 text-[#173F74] placeholder:text-[#4A5870] focus:border-[#DF5050] focus:outline-none focus:ring-2 focus:ring-[#DF5050]/20"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-1 block text-sm font-medium text-[#4A5870]">
                    How can we help?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    className="w-full rounded-lg border border-[#E3E9F2] bg-white px-4 py-3 text-[#173F74] placeholder:text-[#4A5870] focus:border-[#DF5050] focus:outline-none focus:ring-2 focus:ring-[#DF5050]/20"
                  />
                </div>
                {error && <p className="text-sm text-[#B93A3C]">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B93A3C] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#0F2C52] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {submitting ? 'Sending…' : 'Send Message'}
                  {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
