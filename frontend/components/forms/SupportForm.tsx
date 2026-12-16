'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Select, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PRODUCTS } from '@/data/products';
import { leadService } from '@/services/leadService';
import { supportFormSchema, type SupportFormValues } from '@/validations/forms';

export function SupportForm({
  products,
}: {
  products?: Array<{ slug: string; name: string }>;
}) {
  const router = useRouter();
  const [apiNotice, setApiNotice] = React.useState<string | null>(null);
  const options =
    products && products.length > 0
      ? products
      : PRODUCTS.map((p) => ({ slug: p.slug, name: p.name }));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SupportFormValues>({
    resolver: zodResolver(supportFormSchema),
    defaultValues: {
      product: options[0]?.slug ?? '',
      severity: 'normal',
    },
  });

  const mutation = useMutation({
    mutationFn: (data: SupportFormValues) => leadService.submitSupportTicket(data),
    onSuccess: (res) => {
      if (res.accepted) router.push('/thank-you?type=support');
    },
    onError: (err) => {
      setApiNotice(err instanceof Error ? err.message : 'Unable to submit support ticket.');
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
          <Label htmlFor="sup-name">Full Name *</Label>
          <Input id="sup-name" placeholder="Your name" {...register('fullName')} />
          {errors.fullName && <p className="text-xs text-rose-500">{errors.fullName.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="sup-email">Registered Email *</Label>
          <Input id="sup-email" type="email" placeholder="admin@school.edu" {...register('email')} />
          {errors.email && <p className="text-xs text-rose-500">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="sup-org">Organization or School *</Label>
          <Input id="sup-org" placeholder="Organization name" {...register('organization')} />
          {errors.organization && (
            <p className="text-xs text-rose-500">{errors.organization.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="sup-product">Platform *</Label>
          <Select id="sup-product" {...register('product')}>
            {options.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </Select>
          {errors.product && <p className="text-xs text-rose-500">{errors.product.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="sup-severity">Priority *</Label>
          <Select id="sup-severity" {...register('severity')}>
            <option value="low">Low — General question</option>
            <option value="normal">Normal — Feature or workflow guidance</option>
            <option value="high">High — Operational disruption</option>
            <option value="critical">Critical — Access or billing blocker</option>
          </Select>
          {errors.severity && <p className="text-xs text-rose-500">{errors.severity.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="sup-subject">Subject *</Label>
          <Input id="sup-subject" placeholder="Brief summary of the issue" {...register('subject')} />
          {errors.subject && <p className="text-xs text-rose-500">{errors.subject.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="sup-details">Issue Details *</Label>
        <Textarea
          id="sup-details"
          placeholder="Include affected module, user role, and steps to reproduce."
          {...register('details')}
        />
        {errors.details && <p className="text-xs text-rose-500">{errors.details.message}</p>}
      </div>

      {apiNotice && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-900 dark:text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
          <div>
            <p className="font-medium">Unable to Submit Support Request</p>
            <p className="mt-1 text-xs leading-relaxed opacity-90">{apiNotice}</p>
          </div>
        </div>
      )}

      <Button type="submit" size="lg" disabled={mutation.isPending}>
        {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>Submit Support Request</span>
      </Button>
    </form>
  );
}

export default SupportForm;
