'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, Loader2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Select, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { JOBS } from '@/data/content';
import { leadService } from '@/services/leadService';
import { jobApplicationSchema, type JobApplicationValues } from '@/validations/forms';

export function JobApplicationForm({
  defaultRoleSlug,
  roleSlug,
  roleTitle,
}: {
  defaultRoleSlug?: string;
  roleSlug?: string;
  roleTitle?: string;
}) {
  const router = useRouter();
  const [apiNotice, setApiNotice] = React.useState<string | null>(null);
  const [resumeFile, setResumeFile] = React.useState<File | null>(null);
  const initialSlug = roleSlug || defaultRoleSlug || JOBS[0]?.slug || '';

  const roleOptions = React.useMemo(() => {
    if (roleSlug && roleTitle && !JOBS.some((j) => j.slug === roleSlug)) {
      return [{ slug: roleSlug, title: roleTitle }, ...JOBS];
    }
    return JOBS;
  }, [roleSlug, roleTitle]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JobApplicationValues>({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: {
      roleSlug: initialSlug,
      experienceYears: '3-5',
      portfolioUrl: '',
      linkedinUrl: '',
      privacyConsent: false,
    },
  });

  const mutation = useMutation({
    mutationFn: (data: JobApplicationValues) =>
      leadService.submitJobApplication({ ...data, resumeFile }),
    onSuccess: (res) => {
      if (res.accepted) router.push(`/thank-you?type=career${roleSlug ? `&role=${encodeURIComponent(roleSlug)}` : ''}`);
    },
    onError: (err) => {
      setApiNotice(err instanceof Error ? err.message : 'Unable to submit application.');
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
          <Label htmlFor="job-name">Full Name *</Label>
          <Input id="job-name" placeholder="Samira Patel" {...register('fullName')} />
          {errors.fullName && <p className="text-xs text-rose-500">{errors.fullName.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="job-email">Email Address *</Label>
          <Input id="job-email" type="email" placeholder="samira@example.com" {...register('email')} />
          {errors.email && <p className="text-xs text-rose-500">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="job-phone">Phone *</Label>
          <Input id="job-phone" type="tel" placeholder="+1 555 010 2233" {...register('phone')} />
          {errors.phone && <p className="text-xs text-rose-500">{errors.phone.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="job-location">Location *</Label>
          <Input id="job-location" placeholder="City, Country" {...register('location')} />
          {errors.location && <p className="text-xs text-rose-500">{errors.location.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="job-role">Position *</Label>
          <Select id="job-role" {...register('roleSlug')}>
            {roleOptions.map((job) => (
              <option key={job.slug} value={job.slug}>
                {job.title}
              </option>
            ))}
          </Select>
          {errors.roleSlug && <p className="text-xs text-rose-500">{errors.roleSlug.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="job-exp">Years of Experience *</Label>
          <Select id="job-exp" {...register('experienceYears')}>
            <option value="0-2">0 – 2 years</option>
            <option value="3-5">3 – 5 years</option>
            <option value="6-9">6 – 9 years</option>
            <option value="10+">10+ years</option>
          </Select>
          {errors.experienceYears && (
            <p className="text-xs text-rose-500">{errors.experienceYears.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="job-portfolio">Portfolio / GitHub URL</Label>
          <Input
            id="job-portfolio"
            type="url"
            placeholder="https://github.com/username"
            {...register('portfolioUrl')}
          />
          {errors.portfolioUrl && (
            <p className="text-xs text-rose-500">{errors.portfolioUrl.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="job-linkedin">LinkedIn Profile URL</Label>
          <Input
            id="job-linkedin"
            type="url"
            placeholder="https://linkedin.com/in/username"
            {...register('linkedinUrl')}
          />
          {errors.linkedinUrl && (
            <p className="text-xs text-rose-500">{errors.linkedinUrl.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="job-resume">Resume / CV (PDF, DOC, DOCX — Max 5MB)</Label>
        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 dark:border-white/15 bg-slate-50/70 dark:bg-[#080B16]/50 px-4 py-3 text-sm text-slate-600 dark:text-[#A1ABC3] hover:border-[#635BFF]">
          <span className="inline-flex items-center gap-2 truncate">
            <Upload className="h-4 w-4 shrink-0 text-[#635BFF] dark:text-[#00D4FF]" />
            <span>{resumeFile ? resumeFile.name : 'Choose resume file (optional)'}</span>
          </span>
          <input
            id="job-resume"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              setResumeFile(file);
            }}
          />
        </label>
      </div>

      <div className="space-y-2">
        <Label htmlFor="job-cover">Relevant Work & Motivation *</Label>
        <Textarea
          id="job-cover"
          placeholder="Tell us about systems or products you have built and why AVERIQO interests you."
          {...register('coverNote')}
        />
        {errors.coverNote && <p className="text-xs text-rose-500">{errors.coverNote.message}</p>}
      </div>

      <div className="space-y-2">
        <label className="flex items-start gap-3 text-sm text-slate-700 dark:text-[#A1ABC3] cursor-pointer">
          <input
            type="checkbox"
            {...register('privacyConsent')}
            className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#635BFF]"
          />
          <span>
            I accept the{' '}
            <Link href="/privacy-policy" className="underline hover:text-[#635BFF] dark:hover:text-[#00D4FF]">
              Privacy Policy
            </Link>{' '}
            for recruitment evaluation.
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
          <p className="text-xs leading-relaxed">{apiNotice}</p>
        </div>
      )}

      <Button type="submit" size="lg" disabled={mutation.isPending}>
        {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>Submit Application</span>
      </Button>
    </form>
  );
}

export default JobApplicationForm;
