import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-20 dark:bg-[#0B1120]">
      <div className="max-w-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5846E8] dark:text-[#8979FF]">
          Error 404
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#101828] dark:text-[#F8FAFC] sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1] sm:text-base">
          The page you requested could not be located or may have moved within AVERIQO TECHNOLOGIES.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild className="bg-[#5846E8] text-white hover:bg-[#4736D6]">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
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
