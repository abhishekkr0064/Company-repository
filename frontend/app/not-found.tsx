import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-20">
      <div className="max-w-lg text-center">
        <p className="font-tech text-xs uppercase tracking-widest text-[#635BFF] dark:text-[#00D4FF]">
          Error 404
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3] sm:text-base">
          The page you requested could not be located or has moved within the AVERIQO TECHNOLOGIES
          platform directory.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/products">Explore Products</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
