import React, { useEffect, useState } from 'react';

const MAILCHIMP_USER = 'a50268e9d6f55dcad8b0d5de3';
const MAILCHIMP_LIST = '72cd968600';
const MAILCHIMP_HOST = 'https://komaantafel.us2.list-manage.com';

// Mailchimp's own sign-up page, used as fallback
export const NEWSLETTER_URL =
  `${MAILCHIMP_HOST}/subscribe?u=${MAILCHIMP_USER}&id=${MAILCHIMP_LIST}`;

const inputClass =
  'w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vat-subtext focus:border-vat-subtext outline-none transition-colors font-vat_smalltext';
const labelClass = 'block font-vat_smalltext text-vat-smalltext mb-2';

// Render this outside elements with a CSS transform, otherwise `fixed` is
// positioned relative to that element instead of the screen.
const NewsletterPopup = ({ email = '', name = '', message, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [firstName, ...lastName] = name.trim().split(/\s+/);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  // Mailchimp's thank-you page has a "back to the website" button. That would load
  // this site inside the popup, so close the popup instead.
  const handleResultLoad = (e) => {
    try {
      if (e.target.contentWindow.location.host === window.location.host) onClose();
    } catch (error) {
      // Still on Mailchimp: the browser doesn't let us read its address
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop: clicking next to the popup closes it */}
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} aria-hidden="true"></div>

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="newsletter-title"
        className="relative bg-white rounded-xl shadow-lg w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden"
      >
        <div className="flex items-start justify-between gap-4 p-6 pb-4">
          <div>
            <h3 id="newsletter-title" className="text-2xl font-vat text-vat-purple">
              Nieuwsbrief
            </h3>
            {message && !submitted && (
              <p className="font-vat_smalltext text-vat-smalltext mt-2">{message}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Sluiten"
            className="shrink-0 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Posts straight to Mailchimp; its answer (thank you, error or robot check)
            is shown in the iframe below. MERGE0-2 are Mailchimp's field names. */}
        <form
          action={`${MAILCHIMP_HOST}/subscribe/post`}
          method="POST"
          target="newsletter-result"
          onSubmit={() => setSubmitted(true)}
          className={submitted ? 'hidden' : 'px-6 pb-2 space-y-4 overflow-y-auto'}
        >
          <input type="hidden" name="u" value={MAILCHIMP_USER} />
          <input type="hidden" name="id" value={MAILCHIMP_LIST} />
          <div>
            <label htmlFor="newsletter-email" className={labelClass}>E-mail</label>
            <input type="email" name="MERGE0" id="newsletter-email" required defaultValue={email} className={inputClass} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="newsletter-first" className={labelClass}>Voornaam</label>
              <input type="text" name="MERGE1" id="newsletter-first" defaultValue={firstName} className={inputClass} />
            </div>
            <div>
              <label htmlFor="newsletter-last" className={labelClass}>Achternaam</label>
              <input type="text" name="MERGE2" id="newsletter-last" defaultValue={lastName.join(' ')} className={inputClass} />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-white hover:bg-gray-50 text-vat-purple border-2 border-vat-purple hover:border-vat-subtext py-3 px-6 rounded-lg font-vat text-lg transition-all duration-300"
          >
            Schrijf me in
          </button>
        </form>

        <iframe
          name="newsletter-result"
          title="Antwoord van Mailchimp"
          onLoad={handleResultLoad}
          className={submitted ? 'w-full h-[34rem] min-h-0 shrink border-0' : 'hidden'}
        />

        <p className="p-3 text-center text-sm font-vat_smalltext text-gray-600">
          Lukt het niet?{' '}
          <a href={NEWSLETTER_URL} target="_blank" rel="noopener noreferrer" className="text-vat-linktext underline">
            Open in een nieuw tabblad
          </a>
        </p>
      </div>
    </div>
  );
};

export default NewsletterPopup;
