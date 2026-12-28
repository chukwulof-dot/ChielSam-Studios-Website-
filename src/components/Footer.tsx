import { Phone, MessageSquare, ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studio';
import { StudioLogo } from './StudioLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#26262F] bg-[#050507]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#/" className="inline-flex">
              <StudioLogo size="lg" />
            </a>
            <p className="font-display text-lg font-semibold tracking-[0.06em] text-[#F4F4F6] max-w-xs">
              {STUDIO_CONFIG.slogan}
            </p>
            <p className="text-sm text-[#A4A4B0] leading-relaxed max-w-sm">
              Independent video game development studio crafting immersive worlds and sharing
              official announcements, updates, and events.
            </p>

            <div className="pt-2 space-y-2.5 text-sm">
              <a
                href={STUDIO_CONFIG.contact.telHref}
                className="flex items-center gap-2.5 text-[#F4F4F6] hover:text-[#E01A3C] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {STUDIO_CONFIG.contact.phoneLocal} · {STUDIO_CONFIG.contact.phoneInternational}
                </span>
              </a>
              <a
                href={STUDIO_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#A4A4B0] hover:text-[#F4F4F6] transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
                <span>WhatsApp Official Line</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Website Navigation */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-base font-semibold tracking-[0.06em] text-[#F4F4F6] mb-4">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-[#A4A4B0]">
              <li><a href="#/" className="hover:text-[#F4F4F6] transition-colors">Home</a></li>
              <li><a href="#/about" className="hover:text-[#F4F4F6] transition-colors">About Us</a></li>
              <li><a href="#/announcements" className="hover:text-[#F4F4F6] transition-colors">Announcements</a></li>
              <li><a href="#/updates" className="hover:text-[#F4F4F6] transition-colors">Updates</a></li>
              <li><a href="#/events" className="hover:text-[#F4F4F6] transition-colors">Events</a></li>
              <li><a href="#/contact" className="hover:text-[#F4F4F6] transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-base font-semibold tracking-[0.06em] text-[#F4F4F6] mb-4">
              Legal &amp; Privacy
            </h2>
            <ul className="space-y-2.5 text-sm text-[#A4A4B0]">
              <li>
                <a
                  href={STUDIO_CONFIG.legal.privacyPolicyUrl}
                  className="hover:text-[#F4F4F6] transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONFIG.legal.termsOfServiceUrl}
                  className="hover:text-[#F4F4F6] transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONFIG.legal.accountDeletionUrl}
                  className="hover:text-[#F4F4F6] transition-colors"
                >
                  Account Deletion
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONFIG.legal.gamePrivacyTemplateUrl}
                  className="hover:text-[#F4F4F6] transition-colors"
                >
                  Android Policy Template
                </a>
              </li>
              <li>
                <a
                  href="#/privacy-builder"
                  className="hover:text-[#F4F4F6] transition-colors"
                >
                  Policy File Builder
                </a>
              </li>
            </ul>
          </div>

          {/* Social Placeholders */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-base font-semibold tracking-[0.06em] text-[#F4F4F6] mb-4">
              Channels
            </h2>
            <ul className="space-y-2.5 text-sm text-[#767684]">
              {STUDIO_CONFIG.socialLinks.map((social) => (
                <li key={social.id}>
                  {social.url ? (
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A4A4B0] hover:text-[#F4F4F6] transition-colors inline-flex items-center gap-1"
                    >
                      {social.label}
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span>
                      {social.label} <span className="text-xs text-[#595966]">(Pending)</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quiet copyright row */}
        <div className="mt-14 pt-6 border-t border-[#1C1C24] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#767684]">
          <p>&copy; {STUDIO_CONFIG.copyrightYear} {STUDIO_CONFIG.name}. All rights reserved.</p>
          <p>
            Official email placeholder: {STUDIO_CONFIG.contact.email || 'Unconfigured — editable in studio settings'}
          </p>
        </div>
      </div>
    </footer>
  );
}
