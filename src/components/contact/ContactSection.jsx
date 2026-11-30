import { useState, useRef } from 'react';
import { PERSONAL } from '../../data/siteData';
import mailboxImg from '../../assets/images/contact-mailbox.png';

export default function ContactSection({ onOpenResume }) {
  const [copyStatus, setCopyStatus] = useState('COPY →');
  const timeoutRef = useRef(null);

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PERSONAL.email).catch(() => { });
    }
    setCopyStatus('COPIED!');
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopyStatus('COPY →'), 2000);
  };

  return (
    <section id="contact" className="py-gutter-xl flex flex-col items-center text-center gap-gutter-lg scroll-mt-20">
      <header className="flex flex-col items-center gap-gutter-xs max-w-lg">
        <h2 className="font-headline text-headline-lg text-on-surface">
          Let's keep in touch! <span aria-hidden="true">✉️</span>
        </h2>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          Drop a message for connecting and project collaborations.
        </p>
      </header>

      {/* Pixel-Art Starlight Mailbox */}
      <div className="w-44 h-44 rounded bg-surface-container border border-outline p-gutter-xs overflow-hidden">
        <img
          src={mailboxImg}
          alt="Pixel-art starlight mailbox with a glowing golden envelope"
          className="w-full h-full object-cover rounded-sm block pixel-art"
          loading="lazy"
        />
      </div>

      {/* Centered Contact Stack */}
      <div className="w-full max-w-md flex flex-col gap-gutter-sm">
        {/* Email Row */}
        <div className="w-full rounded bg-surface-container border border-outline px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
          <span className="flex items-center gap-gutter-sm font-label text-label-sm text-on-surface uppercase min-w-0">
            <svg className="w-4 h-4 fill-current text-primary shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            <span className="truncate">{PERSONAL.email.toUpperCase()}</span>
          </span>
          <button
            id="copy-email-btn"
            type="button"
            onClick={handleCopy}
            aria-label="Copy email address"
            className="px-gutter-sm py-gutter-xs rounded-xs border border-accent-pink/50 font-label text-label-sm text-accent-pink uppercase hover:bg-accent-pink/15 hover:border-accent-pink focus:outline-none focus:ring-1 focus:ring-accent-pink transition-colors duration-state-change cursor-pointer active:scale-95 shrink-0"
          >
            {copyStatus}
          </button>
        </div>

        {/* GitHub Row */}
        <div className="w-full rounded bg-surface-container border border-outline px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
          <span className="flex items-center gap-gutter-sm font-label text-label-sm text-on-surface uppercase min-w-0">
            <svg className="w-4 h-4 fill-current text-accent-green shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span className="truncate">github.com/nishthagupta09</span>
          </span>
          <a
            href={PERSONAL.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GitHub profile in a new tab"
            className="px-gutter-sm py-gutter-xs rounded-xs border border-accent-green/50 font-label text-label-sm text-accent-green uppercase hover:bg-accent-green/15 hover:border-accent-green focus:outline-none focus:ring-1 focus:ring-accent-green transition-colors duration-state-change cursor-pointer active:scale-95 shrink-0"
          >
            OPEN ↗
          </a>
        </div>

        {/* LinkedIn Row */}
        <div className="w-full rounded bg-surface-container border border-outline px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
          <span className="flex items-center gap-gutter-sm font-label text-label-sm text-on-surface uppercase min-w-0">
            <svg className="w-4 h-4 fill-current text-accent-cyan shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
            <span className="truncate">linkedin.com/in/nishthagupta</span>
          </span>
          <a
            href={PERSONAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Connect on LinkedIn in a new tab"
            className="px-gutter-sm py-gutter-xs rounded-xs border border-accent-cyan/50 font-label text-label-sm text-accent-cyan uppercase hover:bg-accent-cyan/15 hover:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-colors duration-state-change cursor-pointer active:scale-95 shrink-0"
          >
            CONNECT ↗
          </a>
        </div>

        {/* X (formerly Twitter) Row */}
        <div className="w-full rounded bg-surface-container border border-outline px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
          <span className="flex items-center gap-gutter-sm font-label text-label-sm text-on-surface uppercase min-w-0">
            <svg className="w-4 h-4 fill-current text-primary shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span className="truncate">X.com/nish_codes09</span>
          </span>
          <a
            href={PERSONAL.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow on X in a new tab"
            className="px-gutter-sm py-gutter-xs rounded-xs border border-primary/50 font-label text-label-sm text-primary uppercase hover:bg-primary/15 hover:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors duration-state-change cursor-pointer active:scale-95 shrink-0"
          >
            FOLLOW ↗
          </a>
        </div>

        {/* Resume Row */}
        <div className="w-full rounded bg-gradient-to-r from-accent-amber via-accent-pink to-primary px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md text-on-primary font-bold shadow-pixel">
          <span className="flex items-center gap-2 font-label text-label-sm uppercase min-w-0">
            <span className="material-symbols-outlined text-label-md shrink-0" aria-hidden="true">description</span>
            <span className="truncate">DOWNLOAD RESUME (PDF)</span>
          </span>
          <a
            href={PERSONAL.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="contact-resume-btn"
            aria-label="View Resume PDF in a new tab"
            className="px-gutter-sm py-gutter-xs rounded-xs bg-surface/20 hover:bg-surface/35 font-label text-label-sm uppercase text-on-primary transition-colors duration-state-change cursor-pointer focus:outline-none focus:ring-1 focus:ring-white active:scale-95 shrink-0"
          >
            VIEW ↗
          </a>
        </div>
      </div>

      <p className="font-label text-label-sm text-on-surface-variant uppercase pt-gutter-xs">
        CRAFTED WITH CURIOSITY &amp; COFFEE ☕ ✨
      </p>
    </section>
  );
}
