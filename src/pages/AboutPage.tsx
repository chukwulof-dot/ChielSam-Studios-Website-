import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT, STUDIO_CONFIG, STUDIO_HERO_IMAGE } from '../data/studio';
import { GooglePlaySection } from '../components/GooglePlaySection';

export function AboutPage() {
  return (
    <div className="pt-16">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-[#26262F] bg-[#070709] py-20 sm:py-28">
        <img
          src={STUDIO_HERO_IMAGE}
          alt="ChielSam Studios atmospheric environment backdrop"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 hero-scrim" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-sm text-[#A4A4B0] mb-3">
            {STUDIO_CONFIG.name} · {STUDIO_CONFIG.slogan}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-[0.02em] text-[#F4F4F6] max-w-3xl text-balance leading-[0.98]">
            About ChielSam Studios
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#C9C9D2] leading-relaxed">
            {ABOUT_CONTENT.whoWeAre}
          </p>
        </div>
      </section>

      {/* Our Story & Who We Are */}
      <section className="border-b border-[#26262F] bg-[#070709] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-sm text-[#A4A4B0] mb-2">Studio Identity</p>
            <h2 className="font-display text-4xl font-bold tracking-[0.02em] text-[#F4F4F6]">
              Our Story
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-base text-[#D4D4DC] leading-relaxed max-w-3xl">
            {ABOUT_CONTENT.story.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-b border-[#26262F] bg-[#0B0B0F] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-[#26262F] bg-[#101015] p-8 sm:p-10">
            <p className="text-xs text-[#C8102E] font-medium mb-3">01. Direction</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[0.02em] text-[#F4F4F6] mb-4">
              Our Vision
            </h2>
            <p className="text-base text-[#C9C9D2] leading-relaxed">
              {ABOUT_CONTENT.vision}
            </p>
          </div>
          <div className="border border-[#26262F] bg-[#101015] p-8 sm:p-10">
            <p className="text-xs text-[#C8102E] font-medium mb-3">02. Purpose</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[0.02em] text-[#F4F4F6] mb-4">
              Our Mission
            </h2>
            <p className="text-base text-[#C9C9D2] leading-relaxed">
              {ABOUT_CONTENT.mission}
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="border-b border-[#26262F] bg-[#070709] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm text-[#A4A4B0] mb-2">Guiding Principles</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[0.02em] text-[#F4F4F6]">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_CONTENT.values.map((val) => (
              <div key={val.index} className="border-t border-[#2E2E3A] pt-6">
                <span className="font-mono text-xs text-[#C8102E] tabular-nums">{val.index}</span>
                <h3 className="font-display text-2xl font-bold tracking-[0.02em] text-[#F4F4F6] mt-2 mb-2.5">
                  {val.title}
                </h3>
                <p className="text-sm text-[#A4A4B0] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Game Development Philosophy */}
      <section className="border-b border-[#26262F] bg-[#0B0B0F] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm text-[#A4A4B0] mb-2">How We Build</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[0.02em] text-[#F4F4F6]">
              Game Development Philosophy
            </h2>
          </div>

          <div className="divide-y divide-[#26262F] border-t border-b border-[#26262F]">
            {ABOUT_CONTENT.philosophy.map((item) => (
              <div
                key={item.index}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 items-start"
              >
                <span className="md:col-span-1 font-mono text-sm text-[#C8102E] tabular-nums">
                  {item.index}
                </span>
                <h3 className="md:col-span-4 font-display text-2xl sm:text-3xl font-bold text-[#F4F4F6]">
                  {item.title}
                </h3>
                <p className="md:col-span-7 text-base text-[#A4A4B0] leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="bg-[#070709] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm text-[#A4A4B0] mb-2">Looking Ahead</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[0.02em] text-[#F4F4F6]">
              Our Future Goals
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A4A4B0] leading-relaxed">
              Clear priorities guiding ChielSam Studios as we grow our published catalog and serve
              players worldwide.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ul className="space-y-5">
              {ABOUT_CONTENT.futureGoals.map((goal, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-4 pb-5 border-b border-[#1E1E26] last:border-b-0"
                >
                  <span className="font-mono text-xs text-[#C8102E] mt-1 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-base text-[#D4D4DC] leading-relaxed">{goal}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#/announcements"
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#C8102E] px-6 text-sm font-semibold text-white hover:bg-[#E01A3C] transition-colors"
              >
                View Announcements
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#/contact"
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#343440] px-6 text-sm font-medium text-[#F4F4F6] hover:border-[#F4F4F6] transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <GooglePlaySection />
    </div>
  );
}
