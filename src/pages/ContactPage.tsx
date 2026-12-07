import React, { useState } from 'react';
import { Mail, MapPin, ExternalLink, Send, Info } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { ButtonLink } from '../components/ButtonLink';
import { siteContent } from '../data/siteContent';

export const ContactPage: React.FC = () => {
  const { organization } = siteContent;
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('General Section Inquiry');
  const [message, setMessage] = useState('');

  const handleMailtoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[ASME BSACIST] ${topic}${name.trim() ? ` — ${name.trim()}` : ''}`;
    const bodyLines = [
      name.trim() ? `Name: ${name.trim()}` : '',
      `Topic: ${topic}`,
      '',
      message.trim() || '(Write your message here)',
    ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));

    const mailtoUrl = `mailto:${organization.official_email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailtoUrl;
  };

  return (
    <>
      <PageMeta
        title="Contact"
        description="Official email, verified social channels, and institutional details for the ASME BSACIST Student Section."
      />

      <PageBanner
        code="SECTION 08 // CONTACT"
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
                        href={`mailto:${organization.official_email}`}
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

            {/* Working Mailto Composer */}
            <div className="lg:col-span-7">
              <div className="rounded-sm border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
                  EMAIL COMPOSER (MAILTO)
                </span>
                <h2 className="mt-2 text-2xl font-bold text-[#0B192C]">Draft an Email Inquiry</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Submitting this form opens your default email client pre-addressed to{' '}
                  <code className="font-mono text-[#0B192C]">{organization.official_email}</code>.
                </p>

                <form onSubmit={handleMailtoSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Student or Industry Contact"
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B192C] focus:outline-none"
                    >
                      <option value="General Section Inquiry">General Section Inquiry</option>
                      <option value="Student Participation">Student Participation</option>
                      <option value="INDUSTRIX 2026 Archive / Records">
                        INDUSTRIX 2026 Archive / Records
                      </option>
                      <option value="Industry / Academic Collaboration">
                        Industry / Academic Collaboration
                      </option>
                      <option value="Project or Gallery Submission">
                        Project or Gallery Submission
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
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

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <ButtonLink type="submit" variant="primary" size="md">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Open in Email Client
                    </ButtonLink>
                  </div>
                </form>

                <div className="mt-6 flex items-start gap-2.5 rounded-sm border border-slate-200 bg-white p-3.5 text-xs text-slate-600">
                  <Info className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" aria-hidden="true" />
                  <span>
                    This static website does not collect, transmit, or store form entries on any
                    backend server. Your email client handles sending directly.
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
