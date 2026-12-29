import { PROPERTY_INFO } from '../data/siteData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Rooms & Services', href: '#rooms' },
  { label: 'About & Travel', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E3DE] bg-[#F1EFEA]/70">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a
              href="#home"
              className="font-serif text-xl font-semibold text-[#1C1B19]"
            >
              {PROPERTY_INFO.name}
            </a>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Guest house &amp; pilgrimage stay in Birangara, near Parasnath Hill and
              Madhuban, Jharkhand ({PROPERTY_INFO.pinCode}).
            </p>
            <p className="mt-2 text-sm font-medium text-[#1C1B19] tabular-nums">
              Phone:{' '}
              <a
                href={PROPERTY_INFO.phoneHref}
                className="text-[#1F4A38] hover:underline underline-offset-4"
              >
                {PROPERTY_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 text-sm font-medium text-[#57534E] transition-colors hover:text-[#1F4A38] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#DFDCD5] pt-6 text-xs text-[#6E6A63] sm:flex-row sm:items-center">
          <p>
            Room availability, tariffs, and check-in rules are confirmed directly via phone ({PROPERTY_INFO.phoneDisplay}).
          </p>
          <p className="whitespace-nowrap shrink-0 tabular-nums">
            © {year} {PROPERTY_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
