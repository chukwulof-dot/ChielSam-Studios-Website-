import { ArrowRight, ArrowUpRight, Bell, Calendar, Phone, RefreshCw, MessageSquare } from 'lucide-react';
import { ANNOUNCEMENTS, EVENTS, UPDATES } from '../data/communications';
import { STUDIO_CONFIG, STUDIO_HERO_IMAGE } from '../data/studio';
import { GooglePlaySection } from '../components/GooglePlaySection';

export function HomePage() {
  const latestAnnouncements = ANNOUNCEMENTS.slice(0, 3);
  const latestUpdates = UPDATES.slice(0, 3);
  const upcomingEvents = EVENTS.slice(0, 3);

  return (
    <div>
      {/* 1. Full-screen cinematic corporate hero */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-[#070709]">
        <img
          src={STUDIO_HERO_IMAGE}
          alt="CHIELSAM STUDIOS atmospheric basalt citadel beneath crimson horizon light"
          referrerPolicy="no-referrer"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
        />
        <div className="absolute inset-0 hero-scrim" aria-hidden="true" />
        <div className="absolute inset-0 crimson-corner-glow pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 pt-28 pb-16 sm:pb-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.08em] text-[#A4A4B0] mb-5">
              {STUDIO_CONFIG.name} · {STUDIO_CONFIG.tagline}
            </p>
            <h1
              className="font-display font-bold text-[#F4F4F6] leading-[0.96] tracking-[0.015em] text-balance"
              style={{ fontSize: 'clamp(2.9rem, 6.8vw, 5.6rem)' }}
            >
              WE CREATE WORLDS.
              <br />
              <span className="text-[#E2E2E8]">YOU EXPERIENCE THEM.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-[#C9C9D2] leading-relaxed">
              The official corporate headquarters of ChielSam Studios—sharing our identity,
              official announcements, studio updates, scheduled events, and direct communication channels.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#/announcements"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#C8102E] px-7 text-sm font-semibold tracking-[0.04em] text-white transition-colors duration-150 hover:bg-[#E01A3C] whitespace-nowrap shrink-0"
              >
                Official Announcements
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#/contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#3E3E4B] bg-[#0B0B10]/70 backdrop-blur-sm px-7 text-sm font-medium tracking-[0.03em] text-[#F4F4F6] transition-colors duration-150 hover:border-[#F4F4F6] whitespace-nowrap shrink-0"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Identity & Introduction */}
      <section className="relative border-t border-[#26262F] bg-[#0B0B0F] crimson-ambient py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm text-[#A4A4B0] mb-3">Company Identity</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[0.02em] text-[#F4F4F6] text-balance leading-[1.02]">
                A Studio Dedicated to Craft, Atmosphere, and Trust
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-lg text-[#D4D4DC] leading-relaxed">
                ChielSam Studios is an independent video game development company focused on
                designing original interactive worlds and memorable player experiences. This website
                serves as our official public hub for studio notices, major updates, upcoming events,
                and legal transparency.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#26262F]">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[0.03em] text-[#F4F4F6] mb-1.5">
                    01. Original Worlds
                  </h3>
                  <p className="text-sm text-[#A4A4B0] leading-relaxed">
                    Every project begins with strong visual direction and purposeful interactive design.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[0.03em] text-[#F4F4F6] mb-1.5">
                    02. Verified Notices
                  </h3>
                  <p className="text-sm text-[#A4A4B0] leading-relaxed">
                    Official releases, updates, and events are published here only when confirmed.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[0.03em] text-[#F4F4F6] mb-1.5">
                    03. Public Policies
                  </h3>
                  <p className="text-sm text-[#A4A4B0] leading-relaxed">
                    Open Privacy Policy and Terms of Service documentation accessible without login.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F4F4F6] border-b border-[#343440] pb-1 hover:border-[#C8102E] hover:text-[#FF4D6A] transition-colors"
                >
                  Discover Our Studio Story &amp; Values
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Prominent Announcements Section */}
      <section className="border-t border-[#26262F] bg-[#070709] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm text-[#A4A4B0] mb-2">Official Communications</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[0.02em] text-[#F4F4F6]">
                Announcements
              </h2>
            </div>
            <a
              href="#/announcements"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#F4F4F6] border-b border-[#C8102E] pb-1 hover:text-[#E01A3C] transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              Announcement Centre
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {latestAnnouncements.length === 0 ? (
            <div className="border border-[#26262F] bg-[#0E0E14] p-10 sm:p-16 text-center">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center border border-[#2E2E3A] bg-[#14141C]">
                <Bell className="w-5 h-5 text-[#C8102E]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[0.04em] text-[#F4F4F6]">
                NO ANNOUNCEMENTS YET
              </h3>
              <p className="mt-3 mx-auto max-w-xl text-sm sm:text-base text-[#A4A4B0] leading-relaxed">
                Stay connected with ChielSam Studios. Official announcements and important news will
                appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#26262F] border-t border-b border-[#26262F]">
              {latestAnnouncements.map((item) => (
                <a
                  key={item.id}
                  href="#/announcements"
                  className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 items-start hover:bg-[#0D0D12] px-2 -mx-2 transition-colors"
                >
                  <div className="md:col-span-3 text-xs text-[#A4A4B0]">
                    <span>{item.date}</span>
                    <span className="mx-2 text-[#595966]" aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F6] group-hover:text-[#FF4D6A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#A4A4B0] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="md:col-span-1 flex md:justify-end pt-1">
                    <ArrowRight className="w-5 h-5 text-[#767684] group-hover:text-[#C8102E]" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Latest Updates & Events Split Row */}
      <section className="border-t border-[#26262F] bg-[#09090D] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
          {/* Latest Updates */}
          <div className="flex flex-col border border-[#26262F] bg-[#0E0E14] p-8 sm:p-10">
            <div className="flex items-end justify-between gap-4 pb-6 border-b border-[#22222B]">
              <div>
                <p className="text-xs text-[#A4A4B0] mb-1.5">Studio &amp; Gaming Bulletins</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[0.02em] text-[#F4F4F6]">
                  Latest Updates
                </h2>
              </div>
              <a
                href="#/updates"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F4F6] hover:text-[#FF4D6A] transition-colors whitespace-nowrap"
              >
                View All
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {latestUpdates.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
                <RefreshCw className="w-5 h-5 text-[#C8102E] mb-4" aria-hidden="true" />
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[#F4F4F6]">
                  NO NEW UPDATES
                </h3>
                <p className="mt-2.5 max-w-sm text-sm text-[#A4A4B0] leading-relaxed">
                  Whenever there is something important to share, you will find it here.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#1E1E26] mt-2">
                {latestUpdates.map((item) => (
                  <a key={item.id} href="#/updates" className="block py-5 group">
                    <p className="text-xs text-[#767684] mb-1">
                      {item.date} · {item.category}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#F4F4F6] group-hover:text-[#FF4D6A]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#A4A4B0]">{item.summary}</p>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Events */}
          <div className="flex flex-col border border-[#26262F] bg-[#0E0E14] p-8 sm:p-10">
            <div className="flex items-end justify-between gap-4 pb-6 border-b border-[#22222B]">
              <div>
                <p className="text-xs text-[#A4A4B0] mb-1.5">Showcases &amp; Occasions</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[0.02em] text-[#F4F4F6]">
                  Events
                </h2>
              </div>
              <a
                href="#/events"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F4F6] hover:text-[#FF4D6A] transition-colors whitespace-nowrap"
              >
                View All
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {upcomingEvents.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
                <Calendar className="w-5 h-5 text-[#C8102E] mb-4" aria-hidden="true" />
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[#F4F4F6]">
                  NO UPCOMING EVENTS
                </h3>
                <p className="mt-2.5 max-w-sm text-sm text-[#A4A4B0] leading-relaxed">
                  Check back later for official ChielSam Studios events and activities.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#1E1E26] mt-2">
                {upcomingEvents.map((ev) => (
                  <a key={ev.id} href="#/events" className="block py-5 group">
                    <p className="text-xs text-[#767684] mb-1">
                      {ev.date} · {ev.locationOrFormat}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#F4F4F6] group-hover:text-[#FF4D6A]">
                      {ev.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#A4A4B0]">{ev.summary}</p>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Get Our Games — Google Play Store CTA */}
      <GooglePlaySection />

      {/* 6. Direct Studio Contact Strip */}
      <section className="border-t border-[#26262F] bg-[#070709] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-xl">
            <p className="text-sm text-[#A4A4B0] mb-3">Business · Partnerships · General · Support</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[0.02em] text-[#F4F4F6] text-balance">
              Get in Touch With ChielSam Studios
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A4A4B0] leading-relaxed">
              Reach us directly by telephone or WhatsApp, or open our Contact Us page to format a
              business, partnership, general, or player support enquiry.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="#/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#C8102E] px-6 text-sm font-semibold text-white hover:bg-[#E01A3C] transition-colors whitespace-nowrap"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={STUDIO_CONFIG.contact.telHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#343440] bg-[#101015] px-5 text-sm font-medium text-[#F4F4F6] hover:border-[#F4F4F6] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
              <span className="tabular-nums">{STUDIO_CONFIG.contact.phoneLocal}</span>
            </a>
            <a
              href={STUDIO_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#343440] bg-[#101015] px-5 text-sm font-medium text-[#F4F4F6] hover:border-[#F4F4F6] transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
              WhatsApp
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
