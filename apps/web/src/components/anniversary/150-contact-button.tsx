import Link from "next/link";
import { Button, type ButtonProps } from "@/components/ui/button";
import { getContactHref } from "@/lib/contact-href";

export const HundredAndFiftyContactButton = ({
  children,
  message,
  ...props
}: ButtonProps & { message?: string }) => (
  <Button asChild {...props}>
    <Link href={getContactHref(["website"], { message })}>
      {children || "Message us"}
    </Link>
  </Button>
);
