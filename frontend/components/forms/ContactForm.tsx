'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Select, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { leadService } from '@/services/leadService';
import { contactFormSchema, type ContactFormValues } from '@/validations/forms';

export function ContactForm() {
  const router = useRouter();
  const [apiNotice, setApiNotice] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      topic: 'Product Inquiry',
      privacyConsent: false,
    },
  });

  const mutation = useMutation({
    mutationFn: (data: ContactFormValues) => leadService.submitContactForm(data),
    onSuccess: (res) => {
      if (res.accepted) router.push('/thank-you?type=contact');
    },
    onError: (err) => {
      setApiNotice(err instanceof Error ? err.message : 'Unable to send inquiry.');
    },
  });

  return (
    <form
      onSubmit={handleSubmit((vals) => {
        setApiNotice(null);
        mutation.mutate(vals);
      })}
      noValidate
      className="space-y-5"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-fullName">Full Name *</Label>
          <Input id="contact-fullName" placeholder="Jordan Taylor" {...register('fullName')} />
          {errors.fullName && <p className="text-xs text-rose-500">{errors.fullName.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-email">Work Email *</Label>
          <Input id="contact-email" type="email" placeholder="name@company.com" {...register('email')} />
          {errors.email && <p className="text-xs text-rose-500">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-org">Organization or School *</Label>
          <Input id="contact-org" placeholder="Organization name" {...register('organization')} />
          {errors.organization && (
            <p className="text-xs text-rose-500">{errors.organization.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-topic">Inquiry Topic *</Label>
          <Select id="contact-topic" {...register('topic')}>
            <option value="Product Inquiry">Product Inquiry</option>
            <option value="Scholastica ERP">Scholastica ERP</option>
            <option value="Workventory">Workventory</option>
            <option value="Partnerships">Institutional Partnerships</option>
            <option value="Media & Press">Media & General Inquiries</option>
          </Select>
          {errors.topic && <p className="text-xs text-rose-500">{errors.topic.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">Message *</Label>
        <Textarea
          id="contact-message"
          placeholder="How can AVERIQO TECHNOLOGIES assist your team?"
          {...register('message')}
        />
        {errors.message && <p className="text-xs text-rose-500">{errors.message.message}</p>}
      </div>

      <div className="space-y-2">
        <label className="flex items-start gap-3 text-sm text-slate-700 dark:text-[#A1ABC3] cursor-pointer">
          <input
            type="checkbox"
            {...register('privacyConsent')}
            className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#635BFF]"
          />
          <span>
            I agree to the{' '}
            <Link href="/privacy-policy" className="underline hover:text-[#635BFF] dark:hover:text-[#00D4FF]">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="text-xs text-rose-500">{errors.privacyConsent.message}</p>
        )}
      </div>

      {apiNotice && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-900 dark:text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
          <div>
            <p className="font-medium">Unable to Send Message</p>
            <p className="mt-1 text-xs leading-relaxed opacity-90">{apiNotice}</p>
          </div>
        </div>
      )}

      <Button type="submit" size="lg" disabled={mutation.isPending}>
        {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>Send Message</span>
      </Button>
    </form>
  );
}

export default ContactForm;
