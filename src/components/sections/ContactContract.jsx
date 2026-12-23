import React, { useState } from 'react';
import { Check, Copy, Loader2, Send, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

function SocialLogoIcon({ id }) {
  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.52.1.72-.23.72-.5 0-.25-.01-1.08-.01-1.96-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.05.08 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.11-.27-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10.03 10.03 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.51.1 2.78.67.73 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.71.97.71 1.95 0 1.41-.01 2.55-.01 2.89 0 .28.19.61.72.5A10.51 10.51 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.95V17.34H8.34M7.15 9.19C7.92 9.19 8.54 8.56 8.54 7.79C8.54 7.03 7.92 6.4 7.15 6.4C6.38 6.4 5.76 7.03 5.76 7.79C5.76 8.56 6.38 9.19 7.15 9.19M18.05 17.34V13.4C18.05 11.3 16.93 10.01 15.14 10.01C13.79 10.01 13.09 10.75 12.74 11.3V10.17H10.36C10.39 10.89 10.36 17.34 10.36 17.34H12.74V13.34C12.74 13.12 12.76 12.91 12.82 12.76C12.99 12.33 13.39 11.89 14.05 11.89C14.92 11.89 15.27 12.55 15.27 13.52V17.34H18.05Z" />
      </svg>
    );
  }
  return null;
}

export function ContactContract() {
  const { meta, contact } = portfolioData;

  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    scope: contact.projectTypes[0],
    brief: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(meta.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email.';
    }
    if (form.brief.trim().length < 10) {
      next.brief = 'Share a short note (10+ characters).';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 450);
  };

  return (
    <footer id="contact" className="px-3 sm:px-6 lg:px-8 pt-6 pb-24 sm:pb-24">
      <div className="surface-vox-dark mx-auto max-w-[1440px] rounded-[24px] sm:rounded-[34px] px-6 sm:px-12 lg:px-20 pt-24 pb-10 sm:pt-32 sm:pb-12">
        {/* Authentic Vox Layered Dark Archival Backdrop */}
        <div className="surface-vox-dark-bg" aria-hidden="true" />
        <div className="surface-vox-dark-vignette" aria-hidden="true" />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Iconic Centered Headline + Circular Portrait + Vox Yellow Word */}
          <h2 className="font-sans-editorial text-5xl sm:text-7xl lg:text-[6.25rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f3efe7]">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2">
              <span>Get in</span>
              <span className="inline-block h-14 w-14 sm:h-20 sm:w-20 lg:h-24 lg:w-24 overflow-hidden rounded-full border-2 border-[#f3efe7]/25 bg-[#262523] align-middle">
                <img
                  src={meta.portraitSrc}
                  alt={meta.name}
                  className="h-full w-full object-cover object-top scale-110"
                />
              </span>
            </span>
            <span className="block font-serif-editorial italic text-[#f2b705] mt-1">
              Touch
            </span>
          </h2>

          {/* Copyable Email Pill + Quiet Note Toggle */}
          <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-pill btn-pill-accent !px-6 !py-3.5 !text-sm sm:!text-base"
            >
              <span>{meta.email}</span>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setFormOpen((v) => !v);
                if (status === 'success') setStatus('idle');
              }}
              className="btn-pill !px-5 !py-3.5 !text-sm border border-[#f3efe7]/20 text-[#f3efe7] hover:bg-[#f3efe7]/10"
            >
              {formOpen ? (
                <>
                  <X className="h-4 w-4" />
                  <span>Close note</span>
                </>
              ) : (
                <span>Send a quick note</span>
              )}
            </button>
          </div>

          {copied && (
            <p className="mt-3 font-mono-archive text-xs text-[#f2b705]">
              Email copied to clipboard
            </p>
          )}

          {/* Clean Optional Expandable Quick Brief Drawer */}
          {formOpen && (
            <div className="mt-10 w-full max-w-xl rounded-[18px] border border-[#f3efe7]/14 bg-[#1c1c20]/90 p-6 sm:p-8 text-left backdrop-blur-md">
              {status === 'success' ? (
                <div className="py-6 text-center">
                  <div className="stamp-animate inline-block rounded-[4px] border-2 border-[#f2b705] px-4 py-1.5 font-mono-archive text-sm font-bold tracking-widest text-[#f2b705]">
                    RECEIVED · 2026
                  </div>
                  <p className="mt-4 text-sm text-[#f3efe7]/85">
                    Thanks, {form.name}. Your note for <strong>{form.scope}</strong> is logged.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setForm({
                        name: '',
                        email: '',
                        scope: contact.projectTypes[0],
                        brief: '',
                      });
                    }}
                    className="btn-pill mt-5 border border-[#f3efe7]/20 text-xs text-[#f3efe7] hover:bg-[#f3efe7]/10"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="quick-name" className="block text-xs text-[#a6a096] mb-1.5">
                        Name
                      </label>
                      <input
                        id="quick-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, name: e.target.value }));
                          if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                        }}
                        placeholder="Your name"
                        className="w-full rounded-[10px] border border-[#f3efe7]/15 bg-[#141416] px-3.5 py-2.5 text-sm text-[#f3efe7] placeholder:text-[#787269]"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#f2b705]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quick-email" className="block text-xs text-[#a6a096] mb-1.5">
                        Email
                      </label>
                      <input
                        id="quick-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, email: e.target.value }));
                          if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                        }}
                        placeholder="you@domain.com"
                        className="w-full rounded-[10px] border border-[#f3efe7]/15 bg-[#141416] px-3.5 py-2.5 text-sm text-[#f3efe7] placeholder:text-[#787269]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#f2b705]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {contact.projectTypes.map((type) => {
                      const active = form.scope === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, scope: type }))}
                          className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#f2b705] text-[#171615]'
                              : 'bg-[#141416] text-[#a6a096] hover:text-[#f3efe7]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label htmlFor="quick-brief" className="block text-xs text-[#a6a096] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="quick-brief"
                      rows={3}
                      value={form.brief}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, brief: e.target.value }));
                        if (errors.brief) setErrors((err) => ({ ...err, brief: undefined }));
                      }}
                      placeholder="Share details about the role, research collaboration, or publication..."
                      className="w-full rounded-[10px] border border-[#f3efe7]/15 bg-[#141416] px-3.5 py-2.5 text-sm text-[#f3efe7] placeholder:text-[#787269]"
                    />
                    {errors.brief && (
                      <p className="mt-1 text-xs text-[#f2b705]">{errors.brief}</p>
                    )}
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-pill btn-pill-accent"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send note</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Quiet Single-Line Colophon Bottom Strip */}
          <div className="mt-24 sm:mt-32 flex w-full flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#f3efe7]/12 pt-6 text-xs text-[#a6a096]">
            <div>
              © 2026 {meta.name} · Indonesia
            </div>
            <div className="flex items-center gap-3">
              {meta.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={soc.label}
                  title={soc.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#f3efe7]/18 bg-[#f3efe7]/6 text-[#f3efe7] transition-all duration-150 hover:border-[#f2b705] hover:bg-[#f2b705] hover:text-[#171615] active:scale-[0.96]"
                >
                  <SocialLogoIcon id={soc.id} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
