import { useMemo, useState } from 'react';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { UPDATE_CATEGORIES, UPDATES, type UpdateCategory } from '../data/communications';
import { GooglePlaySection } from '../components/GooglePlaySection';

export function UpdatesPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | UpdateCategory>('All');

  const visibleUpdates = useMemo(() => {
    if (selectedCategory === 'All') return UPDATES;
    return UPDATES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="pt-16">
      <section className="border-b border-[#26262F] bg-[#070709] crimson-ambient py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-sm text-[#A4A4B0] mb-3">Studio &amp; Gaming Bulletins</p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-[0.02em] text-[#F4F4F6]">
            Updates
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#A4A4B0] leading-relaxed">
            Important studio updates, release notes, platform notices, and operational bulletins from
            ChielSam Studios.
          </p>

          {UPDATES.length > 0 && (
            <div
              className="mt-10 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
              role="tablist"
              aria-label="Filter updates by category"
            >
              {UPDATE_CATEGORIES.map((category) => {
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
          {visibleUpdates.length === 0 ? (
            <div className="border border-[#26262F] bg-[#0E0E14] p-10 sm:p-16 text-center">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center border border-[#2E2E3A] bg-[#14141C]">
                <RefreshCw className="w-6 h-6 text-[#C8102E]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[0.04em] text-[#F4F4F6]">
                NO NEW UPDATES
              </h2>
              <p className="mt-4 mx-auto max-w-xl text-base text-[#A4A4B0] leading-relaxed">
                Whenever there is something important to share, you will find it here.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#/announcements"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#343440] bg-[#14141C] px-6 text-sm font-medium text-[#F4F4F6] hover:border-[#F4F4F6] transition-colors"
                >
                  View Announcements
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#/events"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#C8102E] px-6 text-sm font-semibold text-white hover:bg-[#E01A3C] transition-colors"
                >
                  View Events
                </a>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#26262F] border-t border-b border-[#26262F]">
              {visibleUpdates.map((entry) => (
                <article key={entry.id} className="py-8 sm:py-10">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A4A4B0] mb-3">
                    <span>{entry.date}</span>
                    <span className="text-[#595966]" aria-hidden="true">·</span>
                    <span>{entry.category}</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F4F6]">
                    {entry.title}
                  </h2>
                  <p className="mt-3 text-base text-[#C9C9D2] leading-relaxed max-w-3xl">
                    {entry.summary}
                  </p>
                  {entry.details.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm text-[#A4A4B0] max-w-3xl">
                      {entry.details.map((line, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-2 h-1 w-2.5 bg-[#C8102E] shrink-0" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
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
