import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';
import { EVENT_CATEGORIES, EVENTS, type EventCategory } from '../data/communications';
import { GooglePlaySection } from '../components/GooglePlaySection';

export function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | EventCategory>('All');

  const visibleEvents = useMemo(() => {
    if (selectedCategory === 'All') return EVENTS;
    return EVENTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="pt-16">
      <section className="border-b border-[#26262F] bg-[#070709] crimson-ambient py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-sm text-[#A4A4B0] mb-3">Studio Calendar &amp; Special Occasions</p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-[0.02em] text-[#F4F4F6]">
            Events
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#A4A4B0] leading-relaxed">
            Scheduled ChielSam Studios showcases, livestreams, community gatherings, and special
            company occasions.
          </p>

          {EVENTS.length > 0 && (
            <div
              className="mt-10 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
              role="tablist"
              aria-label="Filter events by category"
            >
              {EVENT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[40px] px-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#C8102E] text-white'
                        : 'bg-[#121218] text-[#A4A4B0] hover:text-[#F4F4F6] hover:bg-[#1A1A22]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#070709] py-16 sm:py-24">
        <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
          {visibleEvents.length === 0 ? (
            <div className="border border-[#26262F] bg-[#0E0E14] p-10 sm:p-16 text-center">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center border border-[#2E2E3A] bg-[#14141C]">
                <Calendar className="w-6 h-6 text-[#C8102E]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[0.04em] text-[#F4F4F6]">
                NO UPCOMING EVENTS
              </h2>
              <p className="mt-4 mx-auto max-w-xl text-base text-[#A4A4B0] leading-relaxed">
                Check back later for official ChielSam Studios events and activities.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#/announcements"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#343440] bg-[#14141C] px-6 text-sm font-medium text-[#F4F4F6] hover:border-[#F4F4F6] transition-colors"
                >
                  Official Announcements
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#C8102E] px-6 text-sm font-semibold text-white hover:bg-[#E01A3C] transition-colors"
                >
                  Event &amp; Press Enquiries
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleEvents.map((ev) => (
                <article
                  key={ev.id}
                  className="border border-[#26262F] bg-[#0E0E14] p-7 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-[#A4A4B0] mb-2">
                      {ev.date} · {ev.timeOrWindow} · {ev.category}
                    </p>
                    <h2 className="font-display text-3xl font-bold text-[#F4F4F6]">{ev.title}</h2>
                    <p className="mt-2 text-xs text-[#767684]">{ev.locationOrFormat}</p>
                    <p className="mt-4 text-sm text-[#C9C9D2] leading-relaxed">{ev.summary}</p>
                  </div>
                  {ev.registrationUrl && (
                    <div className="mt-6 pt-4 border-t border-[#1F1F28]">
                      <a
                        href={ev.registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4F4F6] hover:text-[#FF4D6A]"
                      >
                        Event Details
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <GooglePlaySection />
    </div>
  );
}
