import { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import gsap from 'gsap';
import { personalInfo, contactData } from '../data/portfolioData';

const isEmailJsConfigured =
  contactData.serviceId !== 'service_portfolio' &&
  contactData.templateId !== 'template_contact' &&
  contactData.publicKey !== 'user_public_key';

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const [copiedField, setCopiedField] = useState(null);
  const [formStatus, setFormStatus] = useState({
    submitting: false,
    success: false,
    fallbackMailto: null,
    error: null,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from('.contact-anim', {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
          y: 20,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopy = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const buildMailtoHref = () => {
    const data = new FormData(formRef.current || undefined);
    const name = String(data.get('user_name') || '').trim();
    const email = String(data.get('user_email') || '').trim();
    const subject = String(data.get('subject') || `Portfolio Inquiry from ${name || 'Visitor'}`).trim();
    const message = String(data.get('message') || '').trim();
    const body = `${message}\n\n---\nFrom: ${name}\nReply to: ${email}`;
    return `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // When EmailJS keys are still placeholders, provide an honest mailto fallback
    if (!isEmailJsConfigured) {
      setFormStatus({
        submitting: false,
        success: false,
        fallbackMailto: buildMailtoHref(),
        error: null,
      });
      return;
    }

    setFormStatus({ submitting: true, success: false, fallbackMailto: null, error: null });

    emailjs
      .sendForm(
        contactData.serviceId,
        contactData.templateId,
        formRef.current,
        contactData.publicKey
      )
      .then(() => {
        setFormStatus({ submitting: false, success: true, fallbackMailto: null, error: null });
        formRef.current?.reset();
      })
      .catch(() => {
        setFormStatus({
          submitting: false,
          success: false,
          fallbackMailto: buildMailtoHref(),
          error: 'Direct dispatch could not be completed. Use the email link below to send your message directly.',
        });
      });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 border-b border-bone/10 relative bg-ink"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between pb-8 border-b border-bone/10 mb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-signal text-sm tracking-widest font-semibold">
              // 05
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-bold uppercase tracking-wide text-bone">
              {contactData.title}
            </h2>
          </div>
          <span className="font-mono text-xs text-dim hidden sm:inline-block tracking-widest">
            CHANNEL: DIRECT_UPLINK
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Coordinates */}
          <div className="contact-anim lg:col-span-5 flex flex-col gap-6">
            <div className="bg-panel p-6 sm:p-8 border border-bone/10 hud-frame">
              <span className="font-mono text-xs text-signal uppercase tracking-widest block mb-2">
                // DIRECT_DISPATCH
              </span>
              <h3 className="font-sans text-xl sm:text-2xl font-bold text-bone mb-4">
                {contactData.subtitle}
              </h3>
              <p className="text-dim text-sm leading-relaxed mb-6">
                {personalInfo.availabilityNote}
              </p>

              <div className="space-y-4 font-mono text-xs border-t border-bone/10 pt-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-bone/40 block">ELECTRONIC_MAIL:</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-bone hover:text-signal transition-colors text-sm break-all"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', personalInfo.email)}
                    className="px-2 py-1 border border-bone/20 text-[10px] text-dim hover:text-signal hover:border-signal transition-colors shrink-0 uppercase tracking-wider"
                  >
                    {copiedField === 'email' ? 'COPIED' : 'COPY'}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-bone/40 block">VOICE / PHONE:</span>
                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                      className="text-bone hover:text-signal transition-colors text-sm"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', personalInfo.phone)}
                    className="px-2 py-1 border border-bone/20 text-[10px] text-dim hover:text-signal hover:border-signal transition-colors shrink-0 uppercase tracking-wider"
                  >
                    {copiedField === 'phone' ? 'COPIED' : 'COPY'}
                  </button>
                </div>

                <div>
                  <span className="text-bone/40 block">COMM_STATUS:</span>
                  <span className="text-signal">{contactData.statusNote}</span>
                </div>
                <div>
                  <span className="text-bone/40 block">GEOLOCATION:</span>
                  <span className="text-bone">
                    {personalInfo.location} ({personalInfo.coordinates})
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-panel p-6 border border-bone/10 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
              <span className="text-dim">NETWORKS:</span>
              <div className="flex items-center gap-4">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-bone hover:text-signal transition-colors"
                >
                  [GITHUB]
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-bone hover:text-signal transition-colors"
                >
                  [LINKEDIN: {personalInfo.linkedinLabel.toUpperCase()}]
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Terminal Form */}
          <div className="contact-anim lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-panel p-6 sm:p-8 border border-bone/10 hud-frame space-y-6"
            >
              <div className="font-mono text-xs text-signal uppercase tracking-widest flex items-center justify-between pb-3 border-b border-bone/10">
                <span>// TRANSMISSION_CONSOLE</span>
                <span className="text-dim text-[10px]">
                  {isEmailJsConfigured ? '[EMAILJS: LIVE]' : '[DIRECT MAIL READY]'}
                </span>
              </div>

              {formStatus.success && (
                <div className="p-4 bg-signal/10 border border-signal text-signal font-mono text-xs uppercase tracking-wider">
                  SIGNAL_RECEIVED // Your message has been sent successfully.
                </div>
              )}

              {formStatus.fallbackMailto && (
                <div className="p-4 bg-signal/10 border border-signal font-mono text-xs space-y-3">
                  <p className="text-bone leading-relaxed">
                    {formStatus.error ||
                      'Draft prepared. Open your email client to send this message directly to ' +
                        personalInfo.email +
                        '.'}
                  </p>
                  <a
                    href={formStatus.fallbackMailto}
                    className="inline-block px-4 py-2 bg-signal text-ink font-semibold uppercase tracking-widest hover:bg-bone transition-colors"
                  >
                    OPEN_EMAIL_CLIENT &rarr;
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="user_name"
                    className="block font-mono text-xs text-dim uppercase tracking-wider mb-2"
                  >
                    NAME *
                  </label>
                  <input
                    id="user_name"
                    name="user_name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full bg-ink border border-bone/20 px-4 py-3 text-bone font-mono text-xs focus:outline-none focus:border-signal"
                  />
                </div>

                <div>
                  <label
                    htmlFor="user_email"
                    className="block font-mono text-xs text-dim uppercase tracking-wider mb-2"
                  >
                    EMAIL *
                  </label>
                  <input
                    id="user_email"
                    name="user_email"
                    type="email"
                    required
                    placeholder="name@domain.com"
                    className="w-full bg-ink border border-bone/20 px-4 py-3 text-bone font-mono text-xs focus:outline-none focus:border-signal"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block font-mono text-xs text-dim uppercase tracking-wider mb-2"
                >
                  SUBJECT
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Full Stack Developer Opportunity / Collaboration"
                  className="w-full bg-ink border border-bone/20 px-4 py-3 text-bone font-mono text-xs focus:outline-none focus:border-signal"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-xs text-dim uppercase tracking-wider mb-2"
                >
                  MESSAGE *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Share role details, project scope, or a quick hello..."
                  className="w-full bg-ink border border-bone/20 px-4 py-3 text-bone font-mono text-xs focus:outline-none focus:border-signal resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={formStatus.submitting}
                className="w-full sm:w-auto px-8 py-3.5 bg-signal text-ink font-mono text-xs uppercase tracking-widest font-semibold hover:bg-bone transition-colors disabled:opacity-50"
              >
                {formStatus.submitting
                  ? 'TRANSMITTING...'
                  : isEmailJsConfigured
                    ? 'DISPATCH_SIGNAL →'
                    : 'PREPARE_EMAIL →'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
