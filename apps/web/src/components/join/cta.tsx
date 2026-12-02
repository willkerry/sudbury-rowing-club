import { IconArrowDown, IconArrowRight } from "@tabler/icons-react";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { ScrollLink } from "@/components/utils/scroll-link";
import { cn } from "@/lib/utils";

type ButtonVariant = VariantProps<typeof buttonVariants>["variant"];

export const ctaCardClassName =
  "group flex rounded-sm transition-[background-color,scale] duration-150 ease-out focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 focus-visible:outline-hidden active:scale-[0.99] motion-reduce:active:scale-100";

const arrows = {
  down: { Icon: IconArrowDown, nudge: "group-hover:translate-y-0.5" },
  right: { Icon: IconArrowRight, nudge: "group-hover:translate-x-0.5" },
};

export const CtaCardButton = ({
  children,
  arrow,
  variant,
}: {
  children: React.ReactNode;
  arrow: keyof typeof arrows;
  variant?: ButtonVariant;
}) => {
  const { Icon, nudge } = arrows[arrow];

  return (
    <span className={cn(buttonVariants({ size: "lg", variant }), "gap-2 px-6")}>
      {children}
      <Icon
        aria-hidden
        className={cn(
          "size-4 transition-transform duration-150 ease-out motion-reduce:transition-none",
          nudge,
        )}
      />
    </span>
  );
};

export const LearnToRowCtaSection = ({
  to,
  variant,
  title,
  buttonText,
  children,
}: {
  to: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  title: string;
  buttonText: string;
}) => (
  <ScrollLink
    className={cn(
      ctaCardClassName,
      "cursor-pointer flex-col items-center bg-gray-50 p-8 text-center hover:bg-gray-100 sm:p-10",
    )}
    duration={300}
    href={`#${to}`}
    offset={-30}
    smooth
    to={to}
  >
    <span className="text-xl font-medium text-gray-900">{title}</span>
    <span className="mt-1 mb-6 text-gray-600">{children}</span>
    <CtaCardButton arrow="down" variant={variant}>
      {buttonText}
    </CtaCardButton>
  </ScrollLink>
);

export const LearnToRowCta = ({
  className,
  ...rest
}: React.ComponentProps<"div">) => (
  <div className={cn("grid gap-6 md:grid-cols-2", className)} {...rest} />
);
