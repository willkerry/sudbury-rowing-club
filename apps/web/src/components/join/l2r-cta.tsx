import Link from "next/link";
import { getContactHref } from "@/lib/contact-href";
import { cn } from "@/lib/utils";
import { CtaCardButton, ctaCardClassName } from "./cta";

const rowClassName = cn(
  ctaCardClassName,
  "flex-wrap items-center justify-between gap-4 p-6 font-medium text-gray-800",
);

export const L2RCallToAction = () => (
  <div className="my-20 grid gap-6 sm:my-36 md:grid-cols-2">
    <Link
      className={cn(rowClassName, "bg-green-50 hover:bg-green-100")}
      href="/join/apply"
    >
      Send your application form now
      <CtaCardButton arrow="right" variant="success">
        Apply
      </CtaCardButton>
    </Link>
    <Link
      className={cn(rowClassName, "bg-gray-50 hover:bg-gray-100")}
      href={getContactHref(["learnToRow", "captain"])}
    >
      Contact the Learn to Row coordinator
      <CtaCardButton arrow="right">Contact</CtaCardButton>
    </Link>
  </div>
);
