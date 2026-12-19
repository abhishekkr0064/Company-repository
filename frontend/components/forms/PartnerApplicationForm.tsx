'use client';

import React, { useState } from 'react';
import { PARTNER_CATEGORIES } from '@/data/enterprise';
import { partnerService } from '@/services/partnerService';
import type { PartnerApplicationPayload, PartnerCategory } from '@/types';

const PRODUCT_OPTIONS = ['Scholastica ERP', 'Workventory'];

const INITIAL_FORM: PartnerApplicationPayload & { website_hp: string } = {
  fullName: '',
  organizationName: '',
  businessEmail: '',
  phoneNumber: '',
  country: '',
  website: '',
  partnershipType: 'Implementation Partners',
  industryExperience: '',
  interestedProducts: ['Scholastica ERP'],
  proposal: '',
  website_hp: '',
};

export function PartnerApplicationForm() {
  const [form, setForm] = useState<PartnerApplicationPayload & { website_hp: string }>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });

  function toggleProduct(product: string) {
    setForm((prev) => {
      const exists = prev.interestedProducts.includes(product);
      const next = exists
        ? prev.interestedProducts.filter((p) => p !== product)
        : [...prev.interestedProducts, product];
      return { ...prev, interestedProducts: next };
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (form.interestedProducts.length === 0) {
      setStatus({
        type: 'error',
        message: 'Select at least one product you are interested in partnering on.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const res = await partnerService.submitPartnerApplication(form);
      setStatus({
        type: 'success',
        message:
          res.message ||
          'Your partner application has been submitted. Our partnerships team will review and respond.',
      });
      setForm(INITIAL_FORM);
    } catch (error) {
      const errMessage =
        error instanceof Error && error.message
          ? error.message
          : 'Unable to reach the partner application endpoint right now.';
      setStatus({
        type: 'error',
        message: `${errMessage} Please verify your details and try again, or reach out via Contact Us if the issue persists.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="partner-website-hp">Leave this field empty</label>
        <input
          id="partner-website-hp"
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
          <label htmlFor="partner-name" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Full Name *
          </label>
          <input
            id="partner-name"
            required
            value={form.fullName}
            onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="partner-org" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Organisation Name *
          </label>
          <input
            id="partner-org"
            required
            value={form.organizationName}
            onChange={(e) => setForm((p) => ({ ...p, organizationName: e.target.value }))}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="partner-email" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Business Email *
          </label>
          <input
            id="partner-email"
            type="email"
            required
            value={form.businessEmail}
            onChange={(e) => setForm((p) => ({ ...p, businessEmail: e.target.value }))}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="partner-phone" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Phone Number *
          </label>
          <input
            id="partner-phone"
            required
            value={form.phoneNumber}
            onChange={(e) => setForm((p) => ({ ...p, phoneNumber: e.target.value }))}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="partner-country" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Country / Region *
          </label>
          <input
            id="partner-country"
            required
            value={form.country}
            onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="partner-website" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Website (optional)
          </label>
          <input
            id="partner-website"
            type="url"
            placeholder="https://"
            value={form.website}
            onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="partner-type" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Partnership Type *
          </label>
          <select
            id="partner-type"
            value={form.partnershipType}
            onChange={(e) =>
              setForm((p) => ({ ...p, partnershipType: e.target.value as PartnerCategory }))
            }
            className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
          >
            {PARTNER_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <span className="block text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            Interested Products *
          </span>
          <div className="flex flex-wrap gap-3 pt-2">
            {PRODUCT_OPTIONS.map((product) => {
              const checked = form.interestedProducts.includes(product);
              return (
                <label
                  key={product}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#344054] dark:text-[#CBD5E1]"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleProduct(product)}
                    className="h-4 w-4 rounded border-[#D0D5DD]"
                  />
                  <span>{product}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="partner-exp" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
          Industry Experience *
        </label>
        <input
          id="partner-exp"
          required
          placeholder="e.g., 5 years implementing ERP systems for schools and SMBs"
          value={form.industryExperience}
          onChange={(e) => setForm((p) => ({ ...p, industryExperience: e.target.value }))}
          className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="partner-proposal" className="text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
          Partnership Proposal *
        </label>
        <textarea
          id="partner-proposal"
          rows={4}
          required
          minLength={20}
          value={form.proposal}
          onChange={(e) => setForm((p) => ({ ...p, proposal: e.target.value }))}
          placeholder="Tell us about your market reach, team capabilities and collaboration goals..."
          className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#101828] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
        />
      </div>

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
        {submitting ? 'Submitting Application…' : 'Submit Partner Application'}
      </button>
    </form>
  );
}

export default PartnerApplicationForm;
