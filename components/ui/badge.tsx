import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden border-[3px] border-ink px-2 py-0.5 font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap [&>svg]:size-3 [&>svg]:pointer-events-none focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ink aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-yellow text-on-accent",
        secondary: "bg-soft text-ink",
        destructive: "bg-orange text-on-accent",
        outline: "bg-paper text-ink [a&]:hover:bg-soft",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
