'use client';
import React, { forwardRef, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRightIcon, CheckIcon } from '@heroicons/react/24/solid';
import { contactSchema } from '@/lib/contactSchema';
import { SOCIAL_LINKS } from '@/lib/siteConfig';
import SectionTitle from './SectionTitle';

const FALLBACK_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_FALLBACK_EMAIL || 'dhia.bejaoui.db@gmail.com';

const inputClasses =
  'w-full rounded-[3px] border-2 border-ink bg-paper px-3.5 py-3 text-base text-ink placeholder:text-muted focus:border-cobalt aria-[invalid=true]:bg-shade';

const Caution = () => (
  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true">
    <path d="M12 2 23 21H1Z" className="fill-signal stroke-ink" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M12 9v5m0 3v.4" className="stroke-ink" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

// forwardRef so react-hook-form can focus the first invalid field.
const Field = forwardRef(function Field({ id, label, error, as: Control = 'input', ...props }, ref) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">
        {label}
      </label>
      <Control
        id={id}
        ref={ref}
        required
        className={`${inputClasses} ${Control === 'textarea' ? 'resize-y' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-2 text-sm font-semibold">
          <Caution />
          {error.message}
        </p>
      )}
    </div>
  );
});

const EmailSection = () => {
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'success' | 'error'
  // The form's height, which the confirmation keeps so the page does not jump.
  const [formHeight, setFormHeight] = useState();
  const honeypot = useRef(null);
  const confirmation = useRef(null);

  // The form is replaced on success, so focus moves to what replaced it.
  useEffect(() => {
    if (submitState === 'success') confirmation.current?.focus();
  }, [submitState]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  });

  const onSubmit = async (data, event) => {
    const form = event.target;
    setSubmitState('idle');
    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, hp_field: honeypot.current?.value }),
      });
      const result = await response.json();

      if (response.ok && result.ok) {
        setFormHeight(form.offsetHeight);
        setSubmitState('success');
        reset();
      } else {
        setSubmitState('error');
      }
    } catch {
      setSubmitState('error');
    }
  };

  return (
    <section id="contact" className="on-cobalt scroll-mt-16 bg-cobalt py-20 text-paper lg:py-28">
      <div className="wrap">
        <SectionTitle n={4}>
          Let&apos;s build something that lasts.
        </SectionTitle>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
          <div>
            <p className="max-w-[40ch] text-xl leading-relaxed">
              I&apos;m open to new roles and freelance work. Send a note about what you&apos;re
              building and I&apos;ll reply, the inbox is always open.
            </p>
            <ul className="mt-8 border-t border-paper">
              {[
                ['GitHub', SOCIAL_LINKS.github],
                ['LinkedIn', SOCIAL_LINKS.linkedin],
              ].map(([name, url]) => (
                <li key={name} className="border-b border-paper">
                  <a href={url} target="_blank" rel="noopener" className="flex items-center justify-between py-4 text-lg font-bold hover:underline">
                    {name}
                    <ArrowUpRightIcon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* The reply card at the back of the manual */}
          <div className="reveal on-paper rounded-[3px] bg-paper text-ink">
            <div className="flex items-center gap-3 border-b-2 border-dashed border-ink px-6 py-4 sm:px-9">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="6" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <path d="M8.5 8 21 18M8.5 16 21 6" />
              </svg>
              <p className="text-lg font-extrabold" style={{ fontVariationSettings: "'wdth' 112" }}>
                Reply card
              </p>
            </div>

            <div className="p-6 sm:p-9">
              {submitState === 'success' ? (
                <div
                  className="success-in flex flex-col items-start justify-center gap-4"
                  style={{ minHeight: formHeight }}
                  role="status">
                  <span className="success-check flex h-20 w-20 items-center justify-center rounded-full bg-cobalt text-paper">
                    <CheckIcon className="h-10 w-10" aria-hidden="true" />
                  </span>
                  <p ref={confirmation} tabIndex={-1} className="head">
                    Message sent
                  </p>
                  <p className="text-lg">Thanks for reaching out, I&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
                  <p className="text-sm">All three fields are required.</p>
                  {/* Honeypot: people never see it, form-filling bots do. */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="hp_field">Leave this empty</label>
                    <input ref={honeypot} id="hp_field" name="hp_field" type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                  <Field
                    id="email"
                    label="Your email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    error={errors.email}
                    {...register('email')}
                  />
                  <Field
                    id="subject"
                    label="Subject"
                    type="text"
                    placeholder="What is this about?"
                    error={errors.subject}
                    {...register('subject')}
                  />
                  <Field
                    id="message"
                    label="Message"
                    as="textarea"
                    rows={5}
                    placeholder="Tell me about the role or the project"
                    error={errors.message}
                    {...register('message')}
                  />
                  {submitState === 'error' && (
                    <p className="flex items-start gap-2 text-sm font-semibold" role="alert">
                      <Caution />
                      <span>
                        The message did not send. Please email me directly at{' '}
                        <a href={`mailto:${FALLBACK_EMAIL}`} className="break-all text-cobalt underline">
                          {FALLBACK_EMAIL}
                        </a>
                        .
                      </span>
                    </p>
                  )}
                  <button
                    type="submit"
                    aria-disabled={isSubmitting}
                    onClick={(event) => isSubmitting && event.preventDefault()}
                    className="btn btn-cobalt mt-1 w-full">
                    {isSubmitting ? 'Sending…' : 'Send message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmailSection;
