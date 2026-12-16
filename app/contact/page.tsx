import React from 'react';
import { Mail, MapPin, Clock } from 'lucide-react';
import PublicShell from '@/components/layout/PublicShell';
import ContactForm from '@/components/forms/ContactForm';
import { getPublicBootstrap } from '@/lib/server/public-data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Contact Us',
  description: 'Connect with AVERIQO TECHNOLOGIES for product licensing, institutional partnerships, or technical enquiries.',
};

export default async function ContactPage() {
  const { settings } = await getPublicBootstrap();

  return (
    <PublicShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-medium text-[#635BFF] dark:text-[#00D4FF]">Contact AVERIQO</p>
            <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
              Speak With Our Product Specialists
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Reach out for institutional rollouts of Scholastica ERP, enterprise deployments of Workventory, or partnership enquiries.
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#635BFF] mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Email</p>
                  <p className="text-slate-600 dark:text-slate-400">
                    {settings?.primaryEmail || 'contact@averiqo.com'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#635BFF] mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Business Hours</p>
                  <p className="text-slate-600 dark:text-slate-400">
                    {settings?.businessHours || 'Monday – Friday · 09:00 – 18:00'}
                  </p>
                </div>
              </div>
              {settings?.officeAddress && (
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#635BFF] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Office</p>
                    <p className="text-slate-600 dark:text-slate-400">{settings.officeAddress}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
