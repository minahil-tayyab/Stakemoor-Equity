'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SITE } from '../config';

const STATUS = { idle: 'idle', loading: 'loading', success: 'success', error: 'error' };

const initialFields = { firstName: '', lastName: '', email: '', bestTime: '', topic: '', consent: true };

const CALL_TIMES = ['Morning', 'Afternoon', 'Evening'];
const TOPICS = ['New account', 'Existing account', 'Deposits and withdrawals', 'Technical help', 'Report a scam'];

/**
 * Shared registration form (hero + CTA bands + callback variant), mirroring
 * the gemeostrading-au.com form's structure and rules:
 * - required first/last name, email, valid international phone, consent
 * - honeypot "website" field: bots that fill it get silently dropped
 * - phone auto-detected via ipwho.is (ipapi.co fallback), validated with libphonenumber
 * - POSTs JSON {firstName, lastName, email, phone, country, bestTime, topic, offerName,
 *   custom1, custom2, custom3} to SITE.endpoint with the phone in full international format;
 *   the custom* campaign fields are read from window.location at submit time
 */
export default function RegistrationForm({
  title = 'Create Your Free Account',
  subtitle = 'Free to register. A dedicated account manager will call you to help set things up.',
  variant,
  compact = false,
  cta = 'Create My Free Account',
  note = 'Your data is protected with 256-bit SSL encryption',
}) {
  const router = useRouter();
  const [fields, setFields] = useState(initialFields);
  const [status, setStatus] = useState(STATUS.idle);
  const [errors, setErrors] = useState({});
  const honeypotRef = useRef(null);
  const phoneInputRef = useRef(null);
  const itiRef = useRef(null);

  // intl-tel-input (with its utils) loads on demand via a dynamic import,
  // so it stays out of the initial JS bundle while the flag + dial code
  // still appear as soon as the page renders. The field starts on Australia,
  // then switches to the visitor's country once the IP lookup resolves.
  // The plugin is initialised only when the form is near the viewport.
  useEffect(() => {
    if (!phoneInputRef.current) return;
    let cancelled = false;
    let iti = null;
    let observer = null;

    const initPhone = () => {
      if (cancelled || iti) return;
      import('intl-tel-input/intlTelInputWithUtils').then(({ default: intlTelInput }) => {
        if (cancelled || !phoneInputRef.current) return;
        iti = intlTelInput(phoneInputRef.current, {
          initialCountry: 'au',
          separateDialCode: true,
          placeholderNumberPolicy: 'AGGRESSIVE', // country-specific example placeholder
          placeholderNumberType: 'MOBILE',
          // Keep the country selector as a dropdown attached to the field on
          // mobile (flips above/below) instead of the fullscreen popup, and
          // carry our dark theme wherever the selector gets rendered.
          countrySelectorMode: 'DROPDOWN',
          classNames: { countrySelector: 'phone-iti-theme' },
        });
        itiRef.current = iti;

        // Detect the visitor's country from their IP and update the field;
        // on any failure the AU default stays in place. The fallback only
        // runs if the primary lookup fails, so no CORS noise on every load.
        const lookup = () =>
          fetch('https://ipwho.is/')
            .then((r) => r.json())
            .then((d) => (d.success === false ? null : d.country_code))
            .catch(() =>
              fetch('https://ipapi.co/json/')
                .then((r) => r.json())
                .then((d) => d.country_code)
            );
        lookup()
          .then((country) => {
            const iso2 = typeof country === 'string' ? country.toLowerCase() : '';
            if (!cancelled && iso2 && iso2 !== 'au') {
              iti.setSelectedCountry(iso2);
            }
          })
          .catch(() => {
            // Lookup unavailable - keep the AU default.
          });
      });
    };

    // Init immediately when the form is (nearly) visible.
    const formCard = phoneInputRef.current.closest('.form-card');
    if (!formCard || !('IntersectionObserver' in window)) {
      initPhone();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer.disconnect();
            initPhone();
          }
        },
        { rootMargin: '600px 0px' }
      );
      observer.observe(formCard);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      iti?.destroy();
      itiRef.current = null;
    };
  }, []);

  const setField = (name) => (e) => {
    setFields((f) => ({
      ...f,
      [name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value,
    }));
    // Clear the field's error as soon as the user starts fixing it.
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Honeypot condition: silently drop submissions from bots.
    if (honeypotRef.current?.value) return;

    const errs = {};
    if (!fields.firstName.trim()) errs.firstName = 'Please enter your first name.';
    if (!fields.lastName.trim()) errs.lastName = 'Please enter your last name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email || '')) errs.email = 'Please enter a valid email address.';
    const iti = itiRef.current;
    const phone = iti?.getNumber();
    if (!phone || !iti?.isValidNumber()) {
      errs.phone = 'Please enter a valid phone number';
    }
    if (!fields.consent) errs.consent = 'Please accept to continue.';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus(STATUS.loading);
    try {
      const res = await fetch(SITE.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: fields.firstName,
          lastName: fields.lastName,
          email: fields.email,
          phone,
          country: iti?.getSelectedCountry()?.iso2 || 'au',
          bestTime: fields.bestTime || '',
          topic: fields.topic || '',
          offerName: SITE.offerName,
          // Campaign fields - read at submit time so they always reflect the
          // page the visitor actually submitted from.
          custom1: window.location.hostname,
          custom2: window.location.href,
          custom3: 'a',
        }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus(STATUS.success);
      setFields(initialFields);
      iti?.setNumber('');
      router.push('/thank-you');
    } catch {
      // Endpoint rate-limits to 3 attempts / 5 min per IP.
      setStatus(STATUS.error);
    }
  };

  const emailField = (
    <label className={`field${errors.email ? ' invalid' : ''}`}>
      <span className="field-label">Email Address *</span>
      <input
        type="email"
        name="email"
        placeholder="you@example.com"
        autoComplete="email"
        value={fields.email}
        onChange={setField('email')}
        required
        aria-invalid={!!errors.email}
      />
      {errors.email && <span className="field-error">{errors.email}</span>}
    </label>
  );

  const phoneField = (
    <div className={`field${errors.phone ? ' invalid' : ''}`}>
      <span className="field-label">Phone Number *</span>
      <div className="phone-iti">
        <input
          ref={phoneInputRef}
          type="tel"
          name="phone"
          autoComplete="tel"
          aria-label="Phone number"
          required
          aria-invalid={!!errors.phone}
        />
      </div>
      {errors.phone && <span className="field-error">{errors.phone}</span>}
    </div>
  );

  if (status === STATUS.success) {
    return (
      <div className="form-card">
        <div className="form-success">
          <span className="tick">✓</span>
          <p>Thank you! Your registration has been received. Our team will contact you shortly.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-card">
      {title && <h3>{title}</h3>}
      {subtitle && <p className="form-sub">{subtitle}</p>}
      <form className="reg-form" onSubmit={handleSubmit} noValidate>
        {/* Honeypot - hidden from real users, bots fill it and get dropped */}
        <input
          ref={honeypotRef}
          className="visually-hidden"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="form-row">
          <label className={`field${errors.firstName ? ' invalid' : ''}`}>
            <span className="field-label">First Name *</span>
            <input
              type="text"
              name="first_name"
              placeholder="Your first name"
              autoComplete="given-name"
              value={fields.firstName}
              onChange={setField('firstName')}
              required
              aria-invalid={!!errors.firstName}
            />
            {errors.firstName && <span className="field-error">{errors.firstName}</span>}
          </label>
          <label className={`field${errors.lastName ? ' invalid' : ''}`}>
            <span className="field-label">Last Name *</span>
            <input
              type="text"
              name="last_name"
              placeholder="Your last name"
              autoComplete="family-name"
              value={fields.lastName}
              onChange={setField('lastName')}
              required
              aria-invalid={!!errors.lastName}
            />
            {errors.lastName && <span className="field-error">{errors.lastName}</span>}
          </label>
        </div>

        {compact ? (
          <div className="form-row">
            {emailField}
            {phoneField}
          </div>
        ) : (
          <>
            {emailField}
            {phoneField}
          </>
        )}

        {variant === 'callback' && (
          <div className="form-row">
            <label className="field">
              <span className="field-label">Best Time to Call</span>
              <select name="bestTime" value={fields.bestTime || ''} onChange={setField('bestTime')}>
                {CALL_TIMES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span className="field-label">Topic</span>
              <select name="topic" value={fields.topic || ''} onChange={setField('topic')}>
                {TOPICS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          </div>
        )}

        <div>
          <label className="consent">
            <input
              type="checkbox"
              name="reg-consent"
              checked={fields.consent}
              onChange={setField('consent')}
              required
              aria-invalid={!!errors.consent}
            />
            <span>
              I agree to the <a href="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a> and
              understand how my data will be used. *
            </span>
          </label>
          {errors.consent && <span className="field-error">{errors.consent}</span>}
        </div>

        {status === STATUS.error && (
          <div className="form-error" role="alert">
            Something went wrong. Please try again shortly.
          </div>
        )}

        <button className="btn btn-block" type="submit" disabled={status === STATUS.loading}>
          {status === STATUS.loading ? 'Submitting…' : cta}
        </button>

        <div className="form-payments" aria-label="Accepted payment methods">
          <span className="pay pay--visa" role="img" aria-label="Visa">
            VISA
          </span>
          <span className="pay" role="img" aria-label="Mastercard">
            <svg width="26" height="16" viewBox="0 0 24 15" aria-hidden="true">
              <circle cx="9" cy="7.5" r="5.5" fill="#EB001B" />
              <circle cx="15" cy="7.5" r="5.5" fill="#F79E1B" fillOpacity="0.9" />
            </svg>
          </span>
          <span className="pay pay--paypal" role="img" aria-label="PayPal">
            <svg width="13" height="16" viewBox="0 0 13 16" aria-hidden="true">
              <path d="M3.5 1.5h2.2v13H3.5z" fill="#009CDE" />
              <path d="M5.7 1.5h3.4c1.9 0 3.1 1 3.1 2.7s-1.2 2.6-3.1 2.6H5.7z" fill="#009CDE" />
            </svg>
          </span>
          <span className="pay" role="img" aria-label="Bank transfer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 10l9-6 9 6" />
              <path d="M4 10v9M9 10v9M15 10v9M20 10v9" />
              <path d="M2.5 21h19" />
            </svg>
          </span>
        </div>

        <p className="form-trust">
          <svg width="13" height="15" viewBox="0 0 24 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="11" width="16" height="14" rx="2.5" />
            <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
          </svg>
          {note}
        </p>
      </form>
    </div>
  );
}
