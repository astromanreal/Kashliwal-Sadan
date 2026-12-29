import { Clock, MapPin } from 'lucide-react';
import { IMAGES, PROPERTY_INFO, VISITOR_TIPS } from '../data/siteData';
import { SiteImage } from './SiteImage';

export function AboutAndTravel() {
  return (
    <section id="about" className="border-b border-[#E5E3DE] bg-[#F9F8F6] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Scenic Hill Photo */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E5E3DE] bg-white">
              <div className="flex-1 overflow-hidden bg-[#EDEBE6]">
                <SiteImage
                  src={IMAGES.parasnathHill}
                  alt="Morning sunrise mist over the forested hills of Parasnath near Madhuban, Jharkhand"
                  fallbackTitle="Parasnath Hill Corridor"
                  className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
                />
              </div>
              <div className="border-t border-[#E5E3DE] px-5 py-4">
                <p className="text-xs font-medium text-[#1C1B19]">
                  Parasnath / Madhuban Pilgrimage Corridor
                </p>
                <p className="mt-1 text-xs text-[#6E6A63]">
                  Quiet base in Birangara (Giridih District) suited for early morning yatra departures.
                </p>
              </div>
            </div>
          </div>

          {/* Overview & Visitor Tips */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.015em] text-[#1C1B19]">
              About Kashliwal Sadan &amp; Travel Information
            </h2>

            <p className="mt-4 text-base leading-[1.7] text-[#57534E]">
              Situated in Birangara along the approach to Parasnath Hill and Madhuban,
              Kashliwal Sadan is a straightforward, family-friendly guest house built
              for travellers seeking a calm place to rest. Whether you are visiting
              with senior family members, arriving by private car, or travelling in a
              small group, our focus is clean shelter and honest, unhurried hospitality.
            </p>

            {/* Inquiry Hours & Address strip */}
            <div className="mt-6 grid gap-4 border-y border-[#E5E3DE] py-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-[#1F4A38] shrink-0 stroke-[1.75]" aria-hidden="true" />
                <div>
                  <div className="text-xs font-medium text-[#6E6A63]">Listed Inquiry Hours</div>
                  <div className="mt-0.5 text-sm font-semibold text-[#1C1B19] tabular-nums">
                    {PROPERTY_INFO.inquiryHours}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#1F4A38] shrink-0 stroke-[1.75]" aria-hidden="true" />
                <div>
                  <div className="text-xs font-medium text-[#6E6A63]">Location</div>
                  <div className="mt-0.5 text-sm font-semibold text-[#1C1B19] tabular-nums">
                    Birangara, Jharkhand {PROPERTY_INFO.pinCode}
                  </div>
                </div>
              </div>
            </div>

            {/* Visitor Tips */}
            <h3 className="mt-7 font-serif text-lg font-semibold text-[#1C1B19]">
              Helpful Tips for Visitors
            </h3>
            <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {VISITOR_TIPS.map((tip) => (
                <div key={tip.title}>
                  <dt className="text-sm font-semibold text-[#1C1B19]">{tip.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#57534E]">
                    {tip.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
