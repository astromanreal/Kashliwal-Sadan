import { MessageCircle, Phone } from 'lucide-react';
import { IMAGES, PROPERTY_INFO } from '../data/siteData';
import { SiteImage } from './SiteImage';

const QUICK_FACTS = [
  { label: 'Location', value: 'Birangara, Jharkhand 825329' },
  { label: 'Corridor', value: 'Near Parasnath Hill & Madhuban' },
  { label: 'Inquiry Hours', value: PROPERTY_INFO.inquiryHours },
  { label: 'Booking & Rates', value: `Direct phone · ${PROPERTY_INFO.phoneDisplay}` },
];

export function Hero() {
  return (
    <section id="home" className="border-b border-[#E5E3DE] bg-[#F9F8F6]">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#1F4A38] mb-3">
              Birangara · Giridih District, Jharkhand 825329
            </p>

            <h1 className="font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#1C1B19]">
              A peaceful stay near Parasnath Hill and Madhuban
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.68] text-[#57534E] sm:text-lg">
              Kashliwal Sadan offers clean, quiet accommodation for families and
              pilgrims visiting the Sammed Shikharji corridor. Simple hospitality,
              convenient parking, and ground-floor accessibility in Birangara.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={PROPERTY_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#1F4A38] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163629] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4A38]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call to Book</span>
              </a>

              <a
                href={PROPERTY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#D4D1CA] bg-white px-6 py-3 text-sm font-semibold text-[#1C1B19] transition-colors hover:border-[#1F4A38] hover:text-[#1F4A38] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4A38]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>

            <p className="mt-4 text-xs text-[#6E6A63] tabular-nums">
              Direct inquiries: {PROPERTY_INFO.phoneDisplay} · Room availability and current tariffs confirmed by phone.
            </p>
          </div>

          {/* Image Column */}
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-xl border border-[#E5E3DE] bg-[#EDEBE6]">
              <SiteImage
                src={IMAGES.hero}
                alt="Kashliwal Sadan peaceful guest house courtyard with forested Parasnath hills in morning mist"
                fallbackTitle="Kashliwal Sadan, Birangara"
                loading="eager"
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column property fact strip below split */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E5E3DE] pt-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          {QUICK_FACTS.map((fact) => (
            <div key={fact.label} className="min-w-0">
              <div className="text-xs font-medium text-[#6E6A63]">{fact.label}</div>
              <div className="mt-1 text-sm font-semibold text-[#1C1B19] tabular-nums">
                {fact.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
