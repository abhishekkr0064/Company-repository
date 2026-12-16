import Link from 'next/link';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { blogService } from '@/services/blogService';
import { pageService } from '@/services/pageService';
import { productService } from '@/services/productService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Sitemap',
  description: 'Complete directory of all public pages on AVERIQO TECHNOLOGIES.',
  path: '/sitemap',
});

export default async function HtmlSitemapPage() {
  const [products, solutions, posts, jobs] = await Promise.all([
    productService.getProducts(),
    productService.getSolutions(),
    blogService.getBlogs(),
    pageService.getJobs(),
  ]);

  const sections = [
    {
      title: 'Core & Company',
      links: [
        { label: 'Home', href: '/' },
        { label: 'About Us', href: '/about' },
        { label: 'Our Vision', href: '/about#vision' },
        { label: 'Technology', href: '/technology' },
        { label: 'Security', href: '/security' },
        { label: 'Careers', href: '/careers' },
        { label: 'Apply for a Role', href: '/careers/apply' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'Book a Demo', href: '/book-demo' },
      ],
    },
    {
      title: 'Products',
      links: [
        { label: 'All Products', href: '/products' },
        ...products.map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
      ],
    },
    {
      title: 'Solutions',
      links: [
        { label: 'All Solutions', href: '/solutions' },
        ...solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}` })),
      ],
    },
    {
      title: 'Resources & Legal',
      links: [
        { label: 'Blog', href: '/blog' },
        { label: 'Product Updates', href: '/product-updates' },
        { label: 'Case Studies', href: '/case-studies' },
        { label: 'FAQs', href: '/faqs' },
        { label: 'Support', href: '/support' },
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms and Conditions', href: '/terms-and-conditions' },
        { label: 'Cookie Policy', href: '/cookie-policy' },
        { label: 'XML Sitemap', href: '/sitemap.xml' },
      ],
    },
    {
      title: 'Published Articles',
      links: posts.map((post) => ({
        label: post.title,
        href: `/blog/${post.slug}`,
      })),
    },
    {
      title: 'Open Positions',
      links: jobs.map((job) => ({
        label: job.title,
        href: `/careers/${job.slug}`,
      })),
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Sitemap' }]} />

        <h1 className="font-heading text-4xl font-bold text-slate-950 dark:text-white">
          Website Sitemap
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-[#A1ABC3]">
          Directory of pages, platforms, solutions, and resources across AVERIQO TECHNOLOGIES.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/10 dark:bg-[#151A2E]"
            >
              <h2 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
                {section.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {section.links.map((l) => (
                  <li key={`${section.title}-${l.href}`}>
                    <Link
                      href={l.href}
                      className="text-slate-600 transition-colors hover:text-[#635BFF] dark:text-[#A1ABC3] dark:hover:text-[#00D4FF]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
