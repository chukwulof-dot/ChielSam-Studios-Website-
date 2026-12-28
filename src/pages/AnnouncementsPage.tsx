import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Bell, ChevronDown, ChevronUp } from 'lucide-react';
import {
  ANNOUNCEMENT_CATEGORIES,
  ANNOUNCEMENTS,
  type AnnouncementCategory,
} from '../data/communications';
import { GooglePlaySection } from '../components/GooglePlaySection';

export function AnnouncementsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | AnnouncementCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(ANNOUNCEMENTS[0]?.id ?? null);

  const visibleAnnouncements = useMemo(() => {
    if (selectedCategory === 'All') return ANNOUNCEMENTS;
    return ANNOUNCEMENTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="pt-16">
      <section className="border-b border-[#26262F] bg-[#070709] crimson-ambient py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-sm text-[#A4A4B0] mb-3">Official Announcement Centre</p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-[0.02em] text-[#F4F4F6]">
            Announcements
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#A4A4B0] leading-relaxed">
            The central hub for official ChielSam Studios release notices, company developments,
            special announcements, and studio news.
          </p>

          {ANNOUNCEMENTS.length > 0 && (
            <div
              className="mt-10 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
              role="tablist"
              aria-label="Filter announcements by category"
            >
              {ANNOUNCEMENT_CATEGORIES.map((category) => {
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
          {visibleAnnouncements.length === 0 ? (
            <div className="border border-[#26262F] bg-[#0E0E14] p-10 sm:p-16 text-center">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center border border-[#2E2E3A] bg-[#14141C]">
                <Bell className="w-6 h-6 text-[#C8102E]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[0.04em] text-[#F4F4F6]">
                NO ANNOUNCEMENTS YET
              </h2>
              <p className="mt-4 mx-auto max-w-xl text-base text-[#A4A4B0] leading-relaxed">
                Stay connected with ChielSam Studios. Official announcements and important news will
                appear here.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#/updates"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#343440] bg-[#14141C] px-6 text-sm font-medium text-[#F4F4F6] hover:border-[#F4F4F6] transition-colors"
                >
                  Check Updates
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#C8102E] px-6 text-sm font-semibold text-white hover:bg-[#E01A3C] transition-colors"
                >
                  Contact Studio
                </a>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#26262F] border-t border-b border-[#26262F]">
              {visibleAnnouncements.map((entry) => {
                const isOpen = expandedId === entry.id;
                return (
                  <article key={entry.id} className="py-8 sm:py-10">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A4A4B0] mb-3">
                      <span>{entry.date}</span>
                      <span className="text-[#595966]" aria-hidden="true">·</span>
                      <span>{entry.category}</span>
                    </div>

                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[0.02em] text-[#F4F4F6]">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : entry.id)}
                        className="text-left hover:text-[#FF4D6A] transition-colors flex w-full items-start justify-between gap-4"
                        aria-expanded={isOpen}
                      >
                        <span>{entry.title}</span>
                        <span className="mt-1 shrink-0 text-[#767684]">
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-5 h-5" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    </h2>

                    <p className="mt-3 text-base text-[#C9C9D2] leading-relaxed max-w-3xl">
                      {entry.summary}
                    </p>

                    {isOpen && (
                      <div className="mt-5 pt-5 border-t border-[#1C1C24] space-y-4 text-sm sm:text-base text-[#A4A4B0] leading-relaxed max-w-3xl">
                        {entry.body.map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                        {entry.actionUrl && (
                          <div className="pt-2">
                            <a
                              href={entry.actionUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-sm font-medium text-[#F4F4F6] border-b border-[#C8102E] pb-0.5 hover:text-[#FF4D6A]"
                            >
                              {entry.actionLabel || 'Learn More'}
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* Supported publication categories reference */}
          <div className="mt-14 pt-10 border-t border-[#1E1E26]">
            <h2 className="font-display text-2xl font-semibold text-[#F4F4F6] mb-5">
              What Appears in This Announcement Centre
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm text-[#A4A4B0]">
              <div className="border-t border-[#2A2A35] pt-4">
                <span className="block font-semibold text-[#F4F4F6] mb-1">Official Game Releases</span>
                Confirmed store launch notices when new titles go live.
              </div>
              <div className="border-t border-[#2A2A35] pt-4">
                <span className="block font-semibold text-[#F4F4F6] mb-1">Important Game Updates</span>
                Major version milestones and feature rollouts for published games.
              </div>
              <div className="border-t border-[#2A2A35] pt-4">
                <span className="block font-semibold text-[#F4F4F6] mb-1">Studio Announcements</span>
                Company milestones, partnerships, and official public statements.
              </div>
              <div className="border-t border-[#2A2A35] pt-4">
                <span className="block font-semibold text-[#F4F4F6] mb-1">Company Developments</span>
                Organizational growth, platform expansion, and strategic updates.
              </div>
              <div className="border-t border-[#2A2A35] pt-4">
                <span className="block font-semibold text-[#F4F4F6] mb-1">Studio Gaming News</span>
                Verified press releases and editorial dispatches from our team.
              </div>
              <div className="border-t border-[#2A2A35] pt-4">
                <span className="block font-semibold text-[#F4F4F6] mb-1">Special Announcements</span>
                Community spotlights, policy publications, and seasonal notices.
              </div>
            </div>
          </div>
        </div>
      </section>

      <GooglePlaySection />
    </div>
  );
}
