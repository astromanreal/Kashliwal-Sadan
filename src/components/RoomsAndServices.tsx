import {
  Accessibility,
  BedDouble,
  Car,
  Compass,
  Phone,
  Users,
} from 'lucide-react';
import { PROPERTY_INFO, ROOM_OFFERINGS, type RoomOffering } from '../data/siteData';
import { SiteImage } from './SiteImage';

function OfferingIcon({ iconKey }: { iconKey: RoomOffering['iconKey'] }) {
  const cls = 'h-5 w-5 text-[#1F4A38] shrink-0 stroke-[1.75]';
  switch (iconKey) {
    case 'bed':
      return <BedDouble className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'car':
      return <Car className={cls} aria-hidden="true" />;
    case 'accessibility':
      return <Accessibility className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export function RoomsAndServices() {
  const [acRoom, familySpace, parking, wheelchair, guidance] = ROOM_OFFERINGS;

  return (
    <section id="rooms" className="border-b border-[#E5E3DE] bg-[#F1EFEA]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.015em] text-[#1C1B19]">
              Rooms &amp; Guest Services
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#57534E]">
              Thoughtful, straightforward essentials built for restful pilgrimage
              stays in Birangara—without unnecessary clutter or hidden charges.
            </p>
          </div>
          <a
            href={PROPERTY_INFO.phoneHref}
            className="inline-flex min-h-[44px] items-center gap-2 self-start md:self-auto text-sm font-semibold text-[#1F4A38] hover:underline underline-offset-4 whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Confirm Rates: {PROPERTY_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Card 1: Featured AC & Non-AC Rooms */}
          <article className="flex flex-col overflow-hidden rounded-xl border border-[#E5E3DE] bg-white lg:col-span-7">
            <div className="overflow-hidden bg-[#EDEBE6]">
              <SiteImage
                src={acRoom.image!}
                alt={acRoom.imageAlt!}
                fallbackTitle={acRoom.title}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2 text-xs text-[#6E6A63]">
                <span className="tabular-nums font-medium">{acRoom.index}</span>
                <span aria-hidden="true">·</span>
                <span>{acRoom.category}</span>
              </div>
              <div className="mt-2 flex items-center gap-2.5">
                <OfferingIcon iconKey={acRoom.iconKey} />
                <h3 className="font-serif text-2xl font-semibold text-[#1C1B19]">
                  {acRoom.title}
                </h3>
              </div>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#57534E]">
                {acRoom.description}
              </p>
              <ul className="mt-5 grid gap-2 border-t border-[#F1EFEA] pt-4 text-sm text-[#1C1B19] sm:grid-cols-2">
                {acRoom.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#1F4A38] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Card 2: Shared & Family Spaces */}
          <article className="flex flex-col overflow-hidden rounded-xl border border-[#E5E3DE] bg-white lg:col-span-5">
            <div className="overflow-hidden bg-[#EDEBE6]">
              <SiteImage
                src={familySpace.image!}
                alt={familySpace.imageAlt!}
                fallbackTitle={familySpace.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2 text-xs text-[#6E6A63]">
                <span className="tabular-nums font-medium">{familySpace.index}</span>
                <span aria-hidden="true">·</span>
                <span>{familySpace.category}</span>
              </div>
              <div className="mt-2 flex items-center gap-2.5">
                <OfferingIcon iconKey={familySpace.iconKey} />
                <h3 className="font-serif text-xl font-semibold text-[#1C1B19]">
                  {familySpace.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                {familySpace.description}
              </p>
              <ul className="mt-auto space-y-1.5 border-t border-[#F1EFEA] pt-4 text-sm text-[#1C1B19]">
                {familySpace.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#1F4A38] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Card 3: Car Parking */}
          <article className="flex flex-col rounded-xl border border-[#E5E3DE] bg-white p-6 lg:col-span-4">
            <div className="flex items-center gap-2 text-xs text-[#6E6A63]">
              <span className="tabular-nums font-medium">{parking.index}</span>
              <span aria-hidden="true">·</span>
              <span>{parking.category}</span>
            </div>
            <div className="mt-3 flex items-center gap-2.5">
              <OfferingIcon iconKey={parking.iconKey} />
              <h3 className="font-serif text-xl font-semibold text-[#1C1B19]">
                {parking.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              {parking.description}
            </p>
            <p className="mt-auto pt-4 text-xs text-[#6E6A63]">
              {parking.highlights.join(' · ')}
            </p>
          </article>

          {/* Card 4: Wheelchair Accessibility */}
          <article className="flex flex-col rounded-xl border border-[#E5E3DE] bg-white p-6 lg:col-span-4">
            <div className="flex items-center gap-2 text-xs text-[#6E6A63]">
              <span className="tabular-nums font-medium">{wheelchair.index}</span>
              <span aria-hidden="true">·</span>
              <span>{wheelchair.category}</span>
            </div>
            <div className="mt-3 flex items-center gap-2.5">
              <OfferingIcon iconKey={wheelchair.iconKey} />
              <h3 className="font-serif text-xl font-semibold text-[#1C1B19]">
                {wheelchair.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              {wheelchair.description}
            </p>
            <p className="mt-auto pt-4 text-xs text-[#6E6A63]">
              {wheelchair.highlights.join(' · ')}
            </p>
          </article>

          {/* Card 5: Local Pilgrimage Guidance */}
          <article className="flex flex-col rounded-xl border border-[#E5E3DE] bg-white p-6 lg:col-span-4">
            <div className="flex items-center gap-2 text-xs text-[#6E6A63]">
              <span className="tabular-nums font-medium">{guidance.index}</span>
              <span aria-hidden="true">·</span>
              <span>{guidance.category}</span>
            </div>
            <div className="mt-3 flex items-center gap-2.5">
              <OfferingIcon iconKey={guidance.iconKey} />
              <h3 className="font-serif text-xl font-semibold text-[#1C1B19]">
                {guidance.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              {guidance.description}
            </p>
            <p className="mt-auto pt-4 text-xs text-[#6E6A63]">
              {guidance.highlights.join(' · ')}
            </p>
          </article>
        </div>

        {/* Plain Tariff & Check-in Confirmation Notice */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#D8E2DD] bg-[#EDF3F0] p-5 sm:flex-row sm:items-center sm:px-6">
          <p className="text-sm leading-relaxed text-[#1C1B19]">
            <span className="font-semibold">Tariffs &amp; check-in rules:</span>{' '}
            Rates may vary during peak Jain pilgrimage seasons and holidays. Please call{' '}
            <a
              href={PROPERTY_INFO.phoneHref}
              className="font-semibold text-[#1F4A38] underline underline-offset-2 tabular-nums"
            >
              {PROPERTY_INFO.phoneDisplay}
            </a>{' '}
            to confirm current room pricing, occupancy limits, and check-in/out timings before travelling.
          </p>
          <a
            href={PROPERTY_INFO.phoneHref}
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#1F4A38] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#163629] whitespace-nowrap shrink-0"
          >
            Call to Confirm
          </a>
        </div>
      </div>
    </section>
  );
}
