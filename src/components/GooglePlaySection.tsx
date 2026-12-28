import { useState } from 'react';
import { ArrowUpRight, Smartphone } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studio';

export function GooglePlaySection() {
  const [noticeVisible, setNoticeVisible] = useState(false);
  const storeUrl = STUDIO_CONFIG.googlePlayStoreUrl;

  return (
    <section className="border-t border-[#26262F] bg-[#0B0B0F] py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="border border-[#26262F] bg-[#101015] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#A4A4B0] mb-3">
              <Smartphone className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
              <span>Official Storefront</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[0.02em] text-[#F4F4F6]">
              LOOKING FOR OUR GAMES?
            </h2>
            <p className="mt-4 text-base text-[#C9C9D2] leading-relaxed">
              Visit Google Play Store to discover and download games published by ChielSam Studios.
            </p>
            {noticeVisible && !storeUrl && (
              <p
                className="mt-4 text-xs text-[#E2E2E8] border border-[#343440] bg-[#070709] px-4 py-3"
                role="status"
              >
                The official Google Play Store developer URL is not yet linked. Set{' '}
                <code className="font-mono text-[#FF6B81]">googlePlayStoreUrl</code> in{' '}
                <code className="font-mono text-[#FF6B81]">src/data/studio.ts</code> when ready.
              </p>
            )}
          </div>

          <div className="shrink-0">
            {storeUrl ? (
              <a
                href={storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#C8102E] px-7 text-xs font-semibold tracking-[0.08em] text-white transition-colors duration-150 hover:bg-[#E01A3C] whitespace-nowrap"
              >
                VISIT GOOGLE PLAY STORE
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setNoticeVisible((v) => !v)}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#C8102E] px-7 text-xs font-semibold tracking-[0.08em] text-white transition-colors duration-150 hover:bg-[#E01A3C] whitespace-nowrap"
              >
                VISIT GOOGLE PLAY STORE
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
