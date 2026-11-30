import Link from "next/link";
import { socials } from "@/components/nav/nav-data";

export const SocialIcons = () => (
  <>
    {socials.map((item) => (
      <Link
        className="-my-3 rounded-sm p-3 text-gray-400 transition last:-mr-3 hover:text-black focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-hidden"
        href={item.href}
        key={item.href}
      >
        <span className="sr-only">{item.name}</span>
        {item.icon && <item.icon aria-hidden className="size-4" />}
      </Link>
    ))}
  </>
);
