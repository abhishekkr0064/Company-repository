import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5846E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFC] dark:focus-visible:ring-[#8979FF] dark:focus-visible:ring-offset-[#08090D] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[#5846E8] text-white hover:bg-[#4B3AD1] dark:bg-[#8979FF] dark:text-[#08090D] dark:hover:bg-[#9C8FFF]',
        primaryDark:
          'bg-[#101114] text-white hover:bg-[#23262F] dark:bg-[#F5F6F8] dark:text-[#08090D] dark:hover:bg-[#E2E4EB]',
        secondary:
          'bg-[#F2F3F7] text-[#101114] hover:bg-[#E7E8EE] dark:bg-[#161922] dark:text-[#F5F6F8] dark:hover:bg-[#1E222E]',
        outline:
          'border border-[#D5D7E1] bg-transparent text-[#101114] hover:bg-[#F2F3F7] dark:border-[#242730] dark:text-[#F5F6F8] dark:hover:border-[#323643] dark:hover:bg-[#161922]',
        ghost:
          'text-[#626875] hover:bg-[#F2F3F7] hover:text-[#101114] dark:text-[#9CA3AF] dark:hover:bg-[#161922] dark:hover:text-[#F5F6F8]',
        blue:
          'bg-[#407BFF] text-white hover:bg-[#2E6AEF]',
        cyan:
          'bg-[#407BFF] text-white hover:bg-[#2E6AEF]',
        emerald:
          'bg-[#059669] text-white hover:bg-[#047857] dark:bg-[#10B981] dark:text-[#08090D] dark:hover:bg-[#34D399]',
      },
      size: {
        default: 'h-10 px-4.5 py-2',
        sm: 'h-9 px-3.5 text-xs',
        lg: 'h-11 px-5.5 text-sm',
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
