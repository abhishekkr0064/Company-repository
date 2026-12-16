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
import { PRODUCTS } from '@/data/products';
import { demoService } from '@/services/demoService';
import { demoFormSchema, type DemoFormValues } from '@/validations/forms';

interface DemoProductOption {
  slug: string;
  name: string;
  category?: string;
}

export function DemoRequestForm({
  defaultProduct,
  initialProductSlug,
  products,
}: {
  defaultProduct?: string;
  initialProductSlug?: string;
  products?: DemoProductOption[];
}) {
  const router = useRouter();
  const [apiNotice, setApiNotice] = React.useState<string | null>(null);
  const options: DemoProductOption[] =
    products && products.length > 0
      ? products
      : PRODUCTS.map((p) => ({ slug: p.slug, name: p.name, category: p.category }));
  const selectedDefault = initialProductSlug || defaultProduct || options[0]?.slug || '';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DemoFormValues>({
    resolver: zodResolver(demoFormSchema),
    defaultValues: {
      productInterest: selectedDefault,
      organisationSize: '51-250',
      timeZone: 'Asia/Kolkata (IST)',
      privacyConsent: false,
    },
  });

  const mutation = useMutation({
    mutationFn: (data: DemoFormValues) => demoService.submitDemoRequest(data),
    onSuccess: (res) => {
      if (res.accepted) {
        router.push('/thank-you?type=demo');
      }
    },
    onError: (err) => {
      setApiNotice(err instanceof Error ? err.message : 'Unable to submit demo request.');
    },
  });

  const onSubmit = (values: DemoFormValues) => {
    setApiNotice(null);
    mutation.mutate(values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name *</Label>
          <Input id="fullName" placeholder="Alex Morgan" {...register('fullName')} />
          {errors.fullName && <p className="text-xs text-rose-500">{errors.fullName.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="businessEmail">Business Email *</Label>
          <Input
            id="businessEmail"
            type="email"
            placeholder="name@organization.com"
            {...register('businessEmail')}
          />
          {errors.businessEmail && (
            <p className="text-xs text-rose-500">{errors.businessEmail.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone *</Label>
          <Input id="phone" type="tel" placeholder="+1 555 234 5678" {...register('phone')} />
          {errors.phone && <p className="text-xs text-rose-500">{errors.phone.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="organizationName">Company or School Name *</Label>
          <Input
            id="organizationName"
            placeholder="Oakridge Academy / Acme Corp"
            {...register('organizationName')}
          />
          {errors.organizationName && (
            <p className="text-xs text-rose-500">{errors.organizationName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="designation">Designation *</Label>
          <Input
            id="designation"
            placeholder="Principal / HR Director / Operations Head"
            {...register('designation')}
          />
          {errors.designation && (
            <p className="text-xs text-rose-500">{errors.designation.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="productInterest">Product Interest *</Label>
          <Select id="productInterest" {...register('productInterest')}>
            {options.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.category ? `${p.name} — ${p.category}` : p.name}
              </option>
            ))}
            <option value="both">Both Platforms (Scholastica ERP + Workventory)</option>
          </Select>
          {errors.productInterest && (
            <p className="text-xs text-rose-500">{errors.productInterest.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">Country *</Label>
          <Input id="country" placeholder="India / United States / UAE" {...register('country')} />
          {errors.country && <p className="text-xs text-rose-500">{errors.country.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">State / Province *</Label>
          <Input id="state" placeholder="Maharashtra / California" {...register('state')} />
          {errors.state && <p className="text-xs text-rose-500">{errors.state.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City *</Label>
          <Input id="city" placeholder="Bengaluru / Austin" {...register('city')} />
          {errors.city && <p className="text-xs text-rose-500">{errors.city.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="organisationSize">Organisation Size *</Label>
          <Select id="organisationSize" {...register('organisationSize')}>
            <option value="1-50">1 – 50 users</option>
            <option value="51-250">51 – 250 users</option>
            <option value="251-1000">251 – 1,000 users</option>
            <option value="1001-5000">1,001 – 5,000 users</option>
            <option value="5000+">5,000+ users</option>
          </Select>
          {errors.organisationSize && (
            <p className="text-xs text-rose-500">{errors.organisationSize.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="preferredDemoDate">Preferred Demo Date *</Label>
          <Input id="preferredDemoDate" type="date" {...register('preferredDemoDate')} />
          {errors.preferredDemoDate && (
            <p className="text-xs text-rose-500">{errors.preferredDemoDate.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="preferredTime">Preferred Time *</Label>
          <Input id="preferredTime" type="time" {...register('preferredTime')} />
          {errors.preferredTime && (
            <p className="text-xs text-rose-500">{errors.preferredTime.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="timeZone">Time Zone *</Label>
        <Select id="timeZone" {...register('timeZone')}>
          <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST, UTC+05:30)</option>
          <option value="UTC">UTC (Coordinated Universal Time)</option>
          <option value="America/New_York (EST/EDT)">America/New_York (EST/EDT)</option>
          <option value="America/Los_Angeles (PST/PDT)">America/Los_Angeles (PST/PDT)</option>
          <option value="Europe/London (GMT/BST)">Europe/London (GMT/BST)</option>
          <option value="Asia/Dubai (GST)">Asia/Dubai (GST, UTC+04:00)</option>
          <option value="Asia/Singapore (SGT)">Asia/Singapore (SGT, UTC+08:00)</option>
        </Select>
        {errors.timeZone && <p className="text-xs text-rose-500">{errors.timeZone.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="requirements">Requirements *</Label>
        <Textarea
          id="requirements"
          placeholder="Describe your key workflows, number of campuses or work sites, and timeline."
          {...register('requirements')}
        />
        {errors.requirements && (
          <p className="text-xs text-rose-500">{errors.requirements.message}</p>
        )}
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
            </Link>{' '}
            and consent to AVERIQO TECHNOLOGIES contacting me regarding this product demonstration.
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
            <p className="font-medium">Unable to Submit Demo Request</p>
            <p className="mt-1 text-xs leading-relaxed opacity-90">{apiNotice}</p>
          </div>
        </div>
      )}

      <Button type="submit" size="lg" disabled={mutation.isPending} className="w-full sm:w-auto">
        {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>Request Product Demo</span>
      </Button>
    </form>
  );
}

export default DemoRequestForm;
