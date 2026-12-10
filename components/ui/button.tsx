import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap border-[3px] border-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider outline-none transition-[transform,box-shadow,background-color,color] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ink disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-yellow text-on-accent shadow-brutal-sm",
        destructive: "bg-orange text-on-accent shadow-brutal-sm",
        outline: "bg-paper text-ink shadow-brutal-sm hover:bg-soft",
        secondary: "bg-soft text-ink shadow-brutal-sm",
        ghost: "border-transparent bg-transparent text-ink hover:bg-soft",
        link: "border-transparent bg-transparent p-0 text-ink underline decoration-hero decoration-[3px] underline-offset-4",
      },
      size: {
        default: "h-10",
        sm: "h-9 gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-12 px-6 has-[>svg]:px-4",
        icon: "size-10 px-0",
        "icon-sm": "size-9 px-0",
        "icon-lg": "size-12 px-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
