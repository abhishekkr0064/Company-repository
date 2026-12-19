'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { testimonialService } from '@/services/testimonialService';
import type { CustomerReviewSubmissionPayload } from '@/types';

const INITIAL_FORM: CustomerReviewSubmissionPayload & { website_hp: string } = {
  fullName: '',
  email: '',
  company: '',
  designation: '',
  productUsed: 'Scholastica ERP',
  rating: 5,
  review: '',
  profileImageUrl: '',
  publicationConsent: false,
  website_hp: '',
};

export function CustomerReviewForm() {
  const [form, setForm] = useState<CustomerReviewSubmissionPayload & { website_hp: string }>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.publicationConsent) {
      setStatus({
        type: 'error',
        message: 'Please confirm permission to display your review after verification.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const result = await testimonialService.submitCustomerReview(form);
      setStatus({
        type: 'success',
        message:
          result.message ||
          'Thank you. Your review has been received and queued for verification prior to publication.',
      });
      setForm(INITIAL_FORM);
    } catch (error) {
      const errMessage =
        error instanceof Error && error.message
          ? error.message
          : 'Unable to reach the review submission endpoint right now.';
      setStatus({
        type: 'error',
        message: `${errMessage} Please check your details and try again, or contact us directly if the issue persists.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="review-website-hp">Leave this field empty</label>
        <input
          id="review-website-hp"
          name="website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website_hp}
          onChange={(e) => setForm((p) => ({ ...p, website_hp: e.target.value }))}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="review-name" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Full Name *
          </label>
          <input
            id="review-name"
            required
            value={form.fullName}
            onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="review-email" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Work Email *
          </label>
          <input
            id="review-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="review-company" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            School / Organisation *
          </label>
          <input
            id="review-company"
            required
            value={form.company}
            onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="review-designation" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Role / Designation *
          </label>
          <input
            id="review-designation"
            required
            value={form.designation}
            onChange={(e) => setForm((p) => ({ ...p, designation: e.target.value }))}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="review-product" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Product Used *
          </label>
          <select
            id="review-product"
            value={form.productUsed}
            onChange={(e) => setForm((p) => ({ ...p, productUsed: e.target.value }))}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          >
            <option value="Scholastica ERP">Scholastica ERP</option>
            <option value="Workventory">Workventory</option>
            <option value="Both Platforms">Both Platforms</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <span className="block text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Overall Rating *
          </span>
          <div className="flex items-center gap-1.5 pt-1.5">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setForm((p) => ({ ...p, rating: value }))}
                aria-label={`Rate ${value} out of 5 stars`}
                className="cursor-pointer rounded p-1"
              >
                <Star
                  className={`h-5 w-5 ${
                    value <= form.rating ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-[#CBD5E1]'
                  }`}
                />
              </button>
            ))}
            <span className="ml-2 text-xs text-[#667085] tabular-nums">{form.rating} / 5</span>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="review-body" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
          Your Review *
        </label>
        <textarea
          id="review-body"
          rows={4}
          required
          minLength={20}
          value={form.review}
          onChange={(e) => setForm((p) => ({ ...p, review: e.target.value }))}
          placeholder="Describe how your team uses the platform in everyday operations..."
          className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475467] dark:text-[#CBD5E1]">
        <input
          type="checkbox"
          checked={form.publicationConsent}
          onChange={(e) => setForm((p) => ({ ...p, publicationConsent: e.target.checked }))}
          className="mt-0.5 h-4 w-4 rounded border-[#D0D5DD]"
        />
        <span>
          I confirm this feedback reflects genuine experience and consent to publication on the
          AVERIQO website following verification.
        </span>
      </label>

      {status.type !== 'idle' && (
        <div
          role="alert"
          className={`rounded-lg border p-3.5 text-xs leading-relaxed ${
            status.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200'
              : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-200'
          }`}
        >
          {status.message}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg bg-[#5846E8] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4736D6] disabled:opacity-60"
      >
        {submitting ? 'Submitting Review…' : 'Submit Review for Verification'}
      </button>
    </form>
  );
}

export default CustomerReviewForm;
