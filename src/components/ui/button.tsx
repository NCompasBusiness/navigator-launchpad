import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold font-heading ring-offset-background transition-all duration-300 ease-collaborative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-medium-blue focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Primary: Deep navy background, white text, soft glow on hover
        default:
          "bg-deep-navy text-white shadow-md hover:shadow-lg hover:shadow-light-cyan/20 hover:bg-deep-navy/90 active:scale-[0.98]",
        // Destructive: For delete/remove actions
        destructive:
          "bg-destructive text-destructive-foreground shadow-md hover:bg-destructive/90 active:scale-[0.98]",
        // Outline: Medium blue border, hover fills with light cyan
        outline:
          "border-2 border-medium-blue bg-transparent text-medium-blue hover:bg-light-cyan/10 hover:border-light-cyan hover:text-deep-navy active:scale-[0.98]",
        // Secondary: Light cyan/gray background for softer emphasis
        secondary:
          "bg-cool-gray text-deep-navy shadow-sm hover:bg-light-cyan/20 hover:shadow-md active:scale-[0.98]",
        // Ghost: Minimal, for navigation-style buttons
        ghost:
          "text-cool-gray-foreground hover:bg-cool-gray/50 hover:text-deep-navy",
        // Link: Underlined text style
        link: "text-medium-blue underline-offset-4 hover:underline hover:text-deep-navy",
        // Accent: Gradient accent for CTAs
        accent:
          "gradient-accent text-white shadow-md hover:shadow-lg hover:shadow-light-cyan/30 active:scale-[0.98]",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-md px-4 text-xs",
        lg: "h-12 rounded-lg px-8 text-base",
        xl: "h-14 rounded-xl px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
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
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
