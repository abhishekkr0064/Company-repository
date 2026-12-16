import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#080B16] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[#635BFF] text-white hover:bg-[#534AE8] shadow-[0_0_24px_rgba(99,91,255,0.28)] hover:shadow-[0_0_32px_rgba(99,91,255,0.45)]',
        secondary:
          'bg-slate-900 text-white hover:bg-slate-800 dark:bg-[#151A2E] dark:text-white dark:border dark:border-white/12 dark:hover:border-[#00D4FF]/50 dark:hover:bg-[#1B223C]',
        outline:
          'border border-slate-300 bg-transparent text-slate-900 hover:bg-slate-100 dark:border-white/15 dark:text-white dark:hover:border-white/30 dark:hover:bg-white/5',
        ghost:
          'text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-[#A1ABC3] dark:hover:bg-white/5 dark:hover:text-white',
        cyan:
          'bg-[#00D4FF] text-[#080B16] font-semibold hover:bg-[#33DDFF]',
        emerald:
          'bg-[#10B981] text-[#080B16] font-semibold hover:bg-[#34D399]',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-9 px-3.5 text-xs',
        lg: 'h-12 px-6 text-sm',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
