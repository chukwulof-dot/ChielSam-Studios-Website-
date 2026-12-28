import { useState, type FormEvent } from 'react';
import { Phone, MessageSquare, ArrowUpRight, Copy, Check } from 'lucide-react';
import { ENQUIRY_TYPES, STUDIO_CONFIG, type EnquiryTypeId } from '../data/studio';

export function ContactPage() {
  const [enquiryType, setEnquiryType] = useState<EnquiryTypeId>('business');
  const [senderName, setSenderName] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [draftReady, setDraftReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedEnquiry = ENQUIRY_TYPES.find((item) => item.id === enquiryType) || ENQUIRY_TYPES[0];

  const buildFormattedMessage = () => {
    const lines = [
      `Hello ${STUDIO_CONFIG.name},`,
      `Enquiry Type: ${selectedEnquiry.label}`,
      `Name: ${senderName.trim()}`,
    ];
    if (organization.trim()) {
      lines.push(`Organization / Game: ${organization.trim()}`);
    }
    lines.push('', message.trim());
    return lines.join('\n');
  };

  const whatsappComposeHref = `${STUDIO_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    buildFormattedMessage()
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim()) {
      setError('Please enter your name before preparing your message.');
      setDraftReady(false);
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a short message (at least 10 characters).');
      setDraftReady(false);
      return;
    }
    setError('');
    setDraftReady(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="pt-16">
      <section className="border-b border-[#26262F] bg-[#070709] crimson-ambient py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-sm text-[#A4A4B0] mb-3">Direct Contact Channels</p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-[0.02em] text-[#F4F4F6]">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#A4A4B0] leading-relaxed">
            Connect directly with ChielSam Studios for business enquiries, partnerships, general
            questions, or game support using our official phone and WhatsApp channels.
          </p>
        </div>
      </section>

      <section className="bg-[#070709] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Official Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border border-[#26262F] bg-[#101015] p-7 space-y-6">
              <div>
                <p className="text-xs text-[#767684] mb-1">Official Contact Number</p>
                <p className="font-display text-4xl font-bold tracking-[0.03em] text-[#F4F4F6] tabular-nums">
                  {STUDIO_CONFIG.contact.phoneLocal}
                </p>
                <p className="text-sm text-[#A4A4B0] mt-1 tabular-nums">
                  International: {STUDIO_CONFIG.contact.phoneInternational}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
                <a
                  href={STUDIO_CONFIG.contact.telHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#C8102E] px-6 text-sm font-semibold text-white hover:bg-[#E01A3C] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call {STUDIO_CONFIG.contact.phoneInternational}
                </a>
                <a
                  href={STUDIO_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#343440] bg-[#15151C] px-6 text-sm font-medium text-[#F4F4F6] hover:border-[#F4F4F6] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
                  Chat on WhatsApp
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Editable Placeholders */}
            <div className="border-t border-[#26262F] pt-6 space-y-5 text-sm">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#F4F4F6] mb-1">
                  Official Email (Editable Placeholder)
                </h2>
                <p className="text-[#A4A4B0]">
                  {STUDIO_CONFIG.contact.email || STUDIO_CONFIG.contact.emailPlaceholderLabel}
                </p>
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#F4F4F6] mb-2">
                  Social Media Channels (Placeholders)
                </h2>
                <ul className="space-y-1.5 text-[#767684]">
                  {STUDIO_CONFIG.socialLinks.map((social) => (
                    <li key={social.id} className="flex items-center justify-between gap-4 border-b border-[#1A1A22] pb-1.5">
                      <span className="text-[#C9C9D2]">{social.label}</span>
                      <span className="text-xs">
                        {social.url ? (
                          <a
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#F4F4F6] underline"
                          >
                            Visit Channel
                          </a>
                        ) : (
                          social.handlePlaceholder
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Enquiry Composer (No backend required — drafts directly for WhatsApp/copy) */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[0.02em] text-[#F4F4F6] mb-3">
              Prepare an Enquiry
            </h2>
            <p className="text-sm text-[#A4A4B0] mb-8 max-w-xl">
              Because this site runs cleanly without a paid backend server, this form formats your
              enquiry for instant delivery via WhatsApp or clipboard copy.
            </p>

            {/* Enquiry Type Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8" role="radiogroup" aria-label="Enquiry type">
              {ENQUIRY_TYPES.map((type) => {
                const active = enquiryType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setEnquiryType(type.id);
                      setDraftReady(false);
                    }}
                    className={`text-left p-4 border transition-colors ${
                      active
                        ? 'border-[#C8102E] bg-[#171014]'
                        : 'border-[#26262F] bg-[#0D0D12] hover:border-[#3A3A48]'
                    }`}
                  >
                    <span className="block font-semibold text-sm text-[#F4F4F6]">
                      {type.label}
                    </span>
                    <span className="block text-xs text-[#A4A4B0] mt-1">{type.summary}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#C9C9D2] mb-2">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      setDraftReady(false);
                    }}
                    placeholder="Full name"
                    className="w-full min-h-[46px] bg-[#0D0D12] border border-[#2C2C38] px-4 text-sm text-[#F4F4F6] placeholder:text-[#5D5D6A] focus:border-[#C8102E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-org" className="block text-xs font-medium text-[#C9C9D2] mb-2">
                    Organization or Game Title (Optional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => {
                      setOrganization(e.target.value);
                      setDraftReady(false);
                    }}
                    placeholder="Company, press outlet, or game"
                    className="w-full min-h-[46px] bg-[#0D0D12] border border-[#2C2C38] px-4 text-sm text-[#F4F4F6] placeholder:text-[#5D5D6A] focus:border-[#C8102E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#C9C9D2] mb-2">
                  Message Details *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setDraftReady(false);
                  }}
                  placeholder={`Write your ${selectedEnquiry.label.toLowerCase()} details here...`}
                  className="w-full bg-[#0D0D12] border border-[#2C2C38] p-4 text-sm text-[#F4F4F6] placeholder:text-[#5D5D6A] focus:border-[#C8102E] focus:outline-none resize-y"
                />
              </div>

              {error && (
                <p className="text-sm text-[#FF6B81]" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center justify-center bg-[#C8102E] px-7 text-sm font-semibold text-white hover:bg-[#E01A3C] transition-colors"
              >
                Prepare Enquiry Message
              </button>
            </form>

            {draftReady && (
              <div className="mt-8 border border-[#343440] bg-[#101015] p-6 space-y-4">
                <p className="text-sm font-semibold text-[#F4F4F6]">
                  Enquiry formatted and ready to send
                </p>
                <pre className="whitespace-pre-wrap font-mono text-xs text-[#C9C9D2] bg-[#070709] border border-[#26262F] p-4 leading-relaxed">
                  {buildFormattedMessage()}
                </pre>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappComposeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#C8102E] px-5 text-sm font-semibold text-white hover:bg-[#E01A3C]"
                  >
                    Send via WhatsApp
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#343440] px-5 text-sm font-medium text-[#F4F4F6] hover:border-[#F4F4F6]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        Copy Message
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
