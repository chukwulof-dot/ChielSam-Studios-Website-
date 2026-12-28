import { useMemo, useState } from 'react';
import { Download, ArrowLeft, ExternalLink } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studio';

interface ToggleConfig {
  crashDiagnostics: boolean;
  analytics: boolean;
  ads: boolean;
  accounts: boolean;
  inAppPurchases: boolean;
  childrenAudience: boolean;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function PrivacyBuilderPage() {
  const [customTitle, setCustomTitle] = useState('[Insert Game Title]');
  const [packageId, setPackageId] = useState('com.chielsamstudios.gamename');
  const [effectiveDate, setEffectiveDate] = useState('YYYY-MM-DD');
  const [contactEmail, setContactEmail] = useState('[Insert Official Support Email]');
  const [permissions, setPermissions] = useState('INTERNET, ACCESS_NETWORK_STATE');
  const [retentionNote, setRetentionNote] = useState(
    'Specify exact retention duration or "Data retained only locally on the device" if verified.'
  );
  const [toggles, setToggles] = useState<ToggleConfig>({
    crashDiagnostics: false,
    analytics: false,
    ads: false,
    accounts: false,
    inAppPurchases: false,
    childrenAudience: false,
  });

  const toggleItem = (key: keyof ToggleConfig) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const generatedHtml = useMemo(() => {
    const safeTitle = escapeHtml(customTitle.trim() || 'Game Title');
    const safePkg = escapeHtml(packageId.trim() || 'com.chielsamstudios.game');
    const safeDate = escapeHtml(effectiveDate.trim() || '[Insert Date]');
    const safeEmail = escapeHtml(contactEmail.trim() || '[Insert Official Support Email]');
    const safePerms = escapeHtml(permissions.trim() || '[Verify Declared Android Permissions]');
    const safeRetention = escapeHtml(retentionNote.trim());

    const rows = [
      ['Crash Diagnostics', toggles.crashDiagnostics ? 'Used (Disclose SDK)' : 'Not Configured in Draft', toggles.crashDiagnostics ? '[List exact crash reporting SDK and data sent]' : 'Verify no crash SDK is bundled before publishing.'],
      ['Gameplay Analytics', toggles.analytics ? 'Used (Disclose SDK)' : 'Not Configured in Draft', toggles.analytics ? '[List exact analytics provider and events]' : 'Verify no analytics SDK is bundled before publishing.'],
      ['Advertising / Ad ID', toggles.ads ? 'Used (Disclose Network)' : 'Not Configured in Draft', toggles.ads ? '[List ad network, consent flow, and Ad ID usage]' : 'Verify no ad network is bundled before publishing.'],
      ['User Accounts / Cloud Saves', toggles.accounts ? 'Used' : 'Not Configured in Draft', toggles.accounts ? '[Explain sign-in fields and in-app deletion path]' : 'Verify no account or cloud save backend is used.'],
      ['In-App Purchases', toggles.inAppPurchases ? 'Used (Google Play Billing)' : 'Not Configured in Draft', toggles.inAppPurchases ? 'Transactions handled by Google Play; studio does not store raw card numbers.' : 'No in-app billing configured in draft.'],
    ]
      .map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`)
      .join('\n          ');

    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Privacy Policy — ${safeTitle} | CHIELSAM STUDIOS</title>
  <style>
    body { margin:0; font-family: system-ui, -apple-system, sans-serif; background:#070709; color:#f4f4f6; line-height:1.7; }
    .wrap { max-width:860px; margin:0 auto; padding:48px 24px 80px; }
    h1 { font-size:2.2rem; margin:0 0 8px; }
    h2 { font-size:1.35rem; margin:32px 0 10px; border-top:1px solid #26262f; padding-top:24px; }
    p, li, td { color:#d4d4dc; }
    a { color:#f4f4f6; }
    .meta { color:#a4a4b0; font-size:14px; margin-bottom:28px; }
    table { width:100%; border-collapse:collapse; margin:16px 0; font-size:14px; }
    th, td { border:1px solid #26262f; padding:10px 12px; text-align:left; vertical-align:top; }
    th { background:#111116; color:#f4f4f6; }
  </style>
</head>
<body>
  <main class="wrap">
    <p class="meta"><a href="../privacy-policy.html">&larr; Back to CHIELSAM STUDIOS Privacy Policy</a></p>
    <h1>Privacy Policy — ${safeTitle}</h1>
    <p class="meta">Publisher: CHIELSAM STUDIOS · Package ID: ${safePkg} · Effective Date: ${safeDate}</p>
    <p>This Privacy Policy applies specifically to the Android application <strong>${safeTitle}</strong> published by CHIELSAM STUDIOS. Verify every statement below against the actual production build and bundled SDKs prior to store submission.</p>

    <h2>1. Data Collection &amp; SDK Disclosures</h2>
    <table>
      <thead><tr><th>Category</th><th>Draft Status</th><th>Disclosure Details</th></tr></thead>
      <tbody>
          ${rows}
      </tbody>
    </table>

    <h2>2. Android Permissions</h2>
    <p>Declared permissions (verify against AndroidManifest.xml): <code>${safePerms}</code></p>

    <h2>3. Data Retention &amp; Deletion</h2>
    <p>${safeRetention}</p>

    <h2>4. Children&rsquo;s Privacy</h2>
    <p>${
      toggles.childrenAudience
        ? 'This title is configured as potentially accessible to children. Ensure strict compliance with Google Play Families Policy, COPPA, and applicable child privacy laws, and disable non-compliant personalized ads or identifiers.'
        : 'Confirm the target age group in Google Play Console. If this game is not directed at children under 13 (or applicable age in your region), do not knowingly collect personal information from children.'
    }</p>

    <h2>5. Contact Developer</h2>
    <p>
      <strong>CHIELSAM STUDIOS</strong><br />
      Telephone: <a href="tel:+2349069527141">09069527141 / +234 906 952 7141</a><br />
      WhatsApp: <a href="https://wa.me/2349069527141" target="_blank" rel="noopener noreferrer">https://wa.me/2349069527141</a><br />
      Support Email: ${safeEmail}
    </p>
  </main>
</body>
</html>`;
  }, [customTitle, packageId, effectiveDate, contactEmail, permissions, retentionNote, toggles]);

  const handleDownload = () => {
    const slug = (customTitle || 'game')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const blob = new Blob([generatedHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug || 'game'}-privacy-policy.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pt-16">
      <section className="border-b border-[#26262F] bg-[#070709] crimson-ambient py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <a
            href={STUDIO_CONFIG.legal.privacyPolicyUrl}
            className="inline-flex items-center gap-2 text-sm text-[#A4A4B0] hover:text-[#F4F4F6] mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Main Studio Privacy Policy
          </a>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[0.02em] text-[#F4F4F6]">
            Android Game Policy Builder
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#A4A4B0] leading-relaxed">
            Configure accurate, game-specific privacy disclosures for any published Android title and
            export a standalone HTML file ready to host at its own public URL.
          </p>
        </div>
      </section>

      <section className="bg-[#070709] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="pb-title" className="block text-xs font-medium text-[#C9C9D2] mb-2">
                  Application / Game Title
                </label>
                <input
                  id="pb-title"
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="w-full min-h-[44px] bg-[#0D0D12] border border-[#2C2C38] px-3 text-sm text-[#F4F4F6]"
                />
              </div>
              <div>
                <label htmlFor="pb-date" className="block text-xs font-medium text-[#C9C9D2] mb-2">
                  Effective Date
                </label>
                <input
                  id="pb-date"
                  type="text"
                  value={effectiveDate}
                  onChange={(e) => setEffectiveDate(e.target.value)}
                  className="w-full min-h-[44px] bg-[#0D0D12] border border-[#2C2C38] px-3 text-sm font-mono text-[#F4F4F6]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="pb-package" className="block text-xs font-medium text-[#C9C9D2] mb-2">
                Android Package ID
              </label>
              <input
                id="pb-package"
                type="text"
                value={packageId}
                onChange={(e) => setPackageId(e.target.value)}
                className="w-full min-h-[44px] bg-[#0D0D12] border border-[#2C2C38] px-3 text-sm font-mono text-[#F4F4F6]"
              />
            </div>

            <div>
              <label htmlFor="pb-email" className="block text-xs font-medium text-[#C9C9D2] mb-2">
                Game Support Email
              </label>
              <input
                id="pb-email"
                type="text"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full min-h-[44px] bg-[#0D0D12] border border-[#2C2C38] px-3 text-sm text-[#F4F4F6]"
              />
            </div>

            <div>
              <label htmlFor="pb-perms" className="block text-xs font-medium text-[#C9C9D2] mb-2">
                Declared Android Permissions
              </label>
              <input
                id="pb-perms"
                type="text"
                value={permissions}
                onChange={(e) => setPermissions(e.target.value)}
                className="w-full min-h-[44px] bg-[#0D0D12] border border-[#2C2C38] px-3 text-sm font-mono text-[#F4F4F6]"
              />
            </div>

            <fieldset className="border border-[#26262F] bg-[#0D0D12] p-5">
              <legend className="px-2 text-xs font-semibold text-[#F4F4F6]">
                Actual Build Features (Toggle Only What Is Implemented)
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 text-sm text-[#C9C9D2]">
                {(
                  [
                    ['crashDiagnostics', 'Crash Diagnostics SDK'],
                    ['analytics', 'Analytics SDK'],
                    ['ads', 'Advertising / Ad ID'],
                    ['accounts', 'User Accounts / Cloud Saves'],
                    ['inAppPurchases', 'In-App Purchases'],
                    ['childrenAudience', 'Directed at Children'],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className="flex items-center gap-3 cursor-pointer min-h-[36px]">
                    <input
                      type="checkbox"
                      checked={toggles[key]}
                      onChange={() => toggleItem(key)}
                      className="h-4 w-4 accent-[#C8102E]"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="pb-retention" className="block text-xs font-medium text-[#C9C9D2] mb-2">
                Retention &amp; Deletion Note
              </label>
              <textarea
                id="pb-retention"
                rows={3}
                value={retentionNote}
                onChange={(e) => setRetentionNote(e.target.value)}
                className="w-full bg-[#0D0D12] border border-[#2C2C38] p-3 text-sm text-[#F4F4F6]"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#C8102E] px-6 text-sm font-semibold text-white hover:bg-[#E01A3C] transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download Standalone HTML
              </button>
              <a
                href={STUDIO_CONFIG.legal.gamePrivacyTemplateUrl}
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#343440] px-5 text-sm font-medium text-[#F4F4F6] hover:border-[#F4F4F6]"
              >
                View Live Template
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#26262F] bg-[#0D0D12] h-full flex flex-col">
              <div className="px-4 py-3 border-b border-[#26262F] flex items-center justify-between text-xs text-[#A4A4B0]">
                <span>Generated HTML Source Preview</span>
                <span className="font-mono">standalone · no JS needed</span>
              </div>
              <pre className="p-4 text-xs font-mono text-[#C9C9D2] overflow-auto max-h-[680px] leading-relaxed flex-1">
                {generatedHtml}
              </pre>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
