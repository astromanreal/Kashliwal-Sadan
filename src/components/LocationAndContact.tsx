import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PROPERTY_INFO } from '../data/siteData';

export function LocationAndContact() {
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [preference, setPreference] = useState('AC Room');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    phone: string;
    preference: string;
    checkIn: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = guestName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (!cleanedName) {
      setError('Please enter your name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');
    setSubmittedData({
      name: cleanedName,
      phone: phone.trim(),
      preference,
      checkIn,
    });
  };

  return (
    <section id="location" className="bg-[#F9F8F6] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.015em] text-[#1C1B19]">
            Location &amp; Contact
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57534E]">
            Located in Birangara near Parasnath and Madhuban. Call directly or send a
            callback request below and we will get back to you during inquiry hours.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Map & Direct Contact Column */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[#E5E3DE] bg-[#EDEBE6]">
              <iframe
                title="Google Maps location of Kashliwal Sadan, Birangara, Jharkhand 825329"
                src={PROPERTY_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0 sm:h-[360px]"
                allowFullScreen
              />
            </div>

            <div className="grid gap-5 rounded-xl border border-[#E5E3DE] bg-white p-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#1F4A38] shrink-0 stroke-[1.75]" aria-hidden="true" />
                <div>
                  <div className="text-xs font-medium text-[#6E6A63]">Address</div>
                  <p className="mt-1 text-sm leading-relaxed text-[#1C1B19]">
                    {PROPERTY_INFO.fullAddress}
                  </p>
                  <a
                    href={PROPERTY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#1F4A38] hover:underline underline-offset-4"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 text-[#1F4A38] shrink-0 stroke-[1.75]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#6E6A63]">Phone</div>
                    <a
                      href={PROPERTY_INFO.phoneHref}
                      className="mt-1 block text-base font-semibold text-[#1C1B19] hover:text-[#1F4A38] tabular-nums"
                    >
                      {PROPERTY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 text-[#1F4A38] shrink-0 stroke-[1.75]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#6E6A63]">Inquiry Hours</div>
                    <p className="mt-1 text-sm text-[#1C1B19] tabular-nums">
                      {PROPERTY_INFO.inquiryHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Simple Callback / Inquiry Form */}
          <div className="flex flex-col rounded-xl border border-[#E5E3DE] bg-white p-6 lg:col-span-5">
            <h3 className="font-serif text-xl font-semibold text-[#1C1B19]">
              Request a Callback
            </h3>
            <p className="mt-1 text-sm text-[#57534E]">
              Leave your details for room availability or tariff inquiries.
            </p>

            {submittedData ? (
              <div
                role="status"
                className="mt-6 flex flex-1 flex-col justify-between rounded-lg border border-[#C9DBD2] bg-[#EDF3F0] p-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#163629] font-semibold">
                    <CheckCircle2 className="h-5 w-5 text-[#1F4A38] shrink-0" aria-hidden="true" />
                    <span>Inquiry Noted</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1C1B19]">
                    Thank you, <span className="font-semibold">{submittedData.name}</span>. We
                    have noted your request for <span className="font-semibold">{submittedData.preference}</span>
                    {submittedData.checkIn ? ` (check-in: ${submittedData.checkIn})` : ''}.
                    For the fastest confirmation of rates and rooms, please call or message us directly.
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={PROPERTY_INFO.phoneHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1F4A38] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#163629] tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Call {PROPERTY_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={PROPERTY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#C9DBD2] bg-white px-4 py-2 text-sm font-semibold text-[#1C1B19] transition-colors hover:border-[#1F4A38] hover:text-[#1F4A38]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setGuestName('');
                      setPhone('');
                      setCheckIn('');
                      setMessage('');
                    }}
                    className="mt-1 min-h-[40px] text-xs font-medium text-[#57534E] hover:text-[#1C1B19] underline underline-offset-4"
                  >
                    Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-1 flex-col space-y-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-medium text-[#1C1B19]"
                  >
                    Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#D4D1CA] bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#8A857C] focus:border-[#1F4A38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F4A38]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-sm font-medium text-[#1C1B19]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#D4D1CA] bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#8A857C] tabular-nums focus:border-[#1F4A38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F4A38]/15"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-room"
                      className="block text-sm font-medium text-[#1C1B19]"
                    >
                      Room Preference
                    </label>
                    <select
                      id="inquiry-room"
                      value={preference}
                      onChange={(e) => setPreference(e.target.value)}
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#D4D1CA] bg-[#F9F8F6] px-3 py-2.5 text-sm text-[#1C1B19] focus:border-[#1F4A38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F4A38]/15"
                    >
                      <option value="AC Room">AC Room</option>
                      <option value="Non-AC Room">Non-AC Room</option>
                      <option value="Family / Group Stay">Family / Group Stay</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-date"
                      className="block text-sm font-medium text-[#1C1B19]"
                    >
                      Expected Date
                    </label>
                    <input
                      id="inquiry-date"
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#D4D1CA] bg-[#F9F8F6] px-3 py-2.5 text-sm text-[#1C1B19] tabular-nums focus:border-[#1F4A38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F4A38]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-sm font-medium text-[#1C1B19]"
                  >
                    Message <span className="font-normal text-[#6E6A63]">(Optional)</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Number of guests, parking need, or wheelchair-access request"
                    className="mt-1.5 block w-full rounded-lg border border-[#D4D1CA] bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#8A857C] focus:border-[#1F4A38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F4A38]/15"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#8B2C24]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-auto inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#1F4A38] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163629] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4A38]"
                >
                  Request Callback
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
