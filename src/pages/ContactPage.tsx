import React, { useMemo, useState } from 'react';
import { Mail, MapPin, ExternalLink, Send, Info, Copy, Check } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { gmailComposeUrl, outlookComposeUrl, mailtoUrl } from '../lib/mail';
import { siteContent } from '../data/siteContent';

export const ContactPage: React.FC = () => {
  const { organization } = siteContent;
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('General Section Inquiry');
  const [message, setMessage] = useState('');

  const [copied, setCopied] = useState(false);

  const draft = useMemo(() => {
    const subject = `[ASME BSACIST] ${topic}${name.trim() ? ` — ${name.trim()}` : ''}`;
    const body = [
      name.trim() ? `Name: ${name.trim()}` : '',
      `Topic: ${topic}`,
      '',
      message.trim() || '(Write your message here)',
    ]
      .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
      .join('\n');
    return { to: organization.official_email, subject, body };
  }, [name, topic, message, organization.official_email]);

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${draft.to}\nSubject: ${draft.subject}\n\n${draft.body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: ignore */
    }
  };

  const btn =
    'inline-flex items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-semibold transition-colors';

  return (
    <>
      <PageMeta
        title="Contact"
        description="Official email, verified social channels, and institutional details for the ASME BSACIST Student Section."
      />

      <PageBanner
        code="CONTACT"
        title="Contact the Student Section"
        description="Reach the ASME BSACIST Student Section through our official email and verified social platforms."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Official Details */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C8102E]">
                  OFFICIAL CHANNELS
                </span>
                <h2 className="mt-2 text-2xl font-bold text-[#0B192C]">Direct Contact Details</h2>
              </div>

              <div className="space-y-4">
                <div className="rounded-sm border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-[#C8102E] mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        Official Email
                      </span>
                      <a
                        href={gmailComposeUrl({ to: organization.official_email })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block text-base font-bold text-[#0B192C] hover:text-[#125291] break-all"
                      >
                        {organization.official_email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-sm border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-[#125291] mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        Institution &amp; Department
                      </span>
                      <p className="mt-1 text-sm font-bold text-[#0B192C]">
                        {organization.department}
                      </p>
                      <p className="text-sm text-slate-700">{organization.institution}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{organization.location}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-sm border border-slate-200 bg-slate-50 p-5 space-y-3">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Verified Social Links
                  </span>
                  <div className="flex flex-col gap-2.5">
                    <a
                      href={organization.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-sm border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0B192C] hover:border-[#0B192C] transition-colors"
                    >
                      <span>LinkedIn Group</span>
                      <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    </a>
                    <a
                      href={organization.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-sm border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0B192C] hover:border-[#0B192C] transition-colors"
                    >
                      <span>Instagram (@asme_bsacist)</span>
                      <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Web-mail composer */}
            <div className="lg:col-span-7">
              <div className="rounded-sm border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-[#0B192C]">Send us a message</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Write your message and press a send button. Your own mail opens in the browser with the message ready,
                  addressed to <span className="font-semibold text-[#0B192C]">{organization.official_email}</span>. It is
                  sent from the account you are already signed into, so no mail app is needed.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Student or industry contact"
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-semibold text-slate-700">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B192C] focus:outline-none"
                    >
                      <option value="General Section Inquiry">General Section Inquiry</option>
                      <option value="Student Participation">Student Participation</option>
                      <option value="INDUSTRIX 2026 Archive / Records">INDUSTRIX 2026 Archive / Records</option>
                      <option value="Industry / Academic Collaboration">Industry / Academic Collaboration</option>
                      <option value="Guest Lecture">Guest Lecture</option>
                      <option value="Photo or Gallery Submission">Photo or Gallery Submission</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message for the ASME BSACIST Student Section..."
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={gmailComposeUrl(draft)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${btn} bg-[#C8102E] text-white hover:bg-[#a50d26]`}
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send with Gmail
                    </a>
                    <a
                      href={outlookComposeUrl(draft)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${btn} border border-slate-300 bg-white text-[#0B192C] hover:border-[#0B192C]`}
                    >
                      Send with Outlook
                    </a>
                    <button
                      type="button"
                      onClick={copyDraft}
                      className={`${btn} border border-slate-300 bg-white text-[#0B192C] hover:border-[#0B192C]`}
                    >
                      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                      {copied ? 'Copied' : 'Copy message'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-600">
                    Prefer a mail app on your device?{' '}
                    <a href={mailtoUrl(draft)} className="font-semibold text-[#125291] hover:underline">
                      Open in default mail app
                    </a>
                  </p>
                </div>

                <div className="mt-6 flex items-start gap-2.5 rounded-sm border border-slate-200 bg-white p-3.5 text-xs text-slate-600">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>
                    This website does not collect or store your message. After the mail opens, press Send there to
                    deliver it.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
