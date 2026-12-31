import { IconHeartHandshake } from "@tabler/icons-react";
import Link from "next/link";
import { Sponsors } from "@/components/landing/sponsors";
import { Container } from "@/components/layouts/container";
import { Label } from "@/components/stour/label";
import { Button } from "@/components/ui/button";
import { ScrollLink } from "@/components/utils/scroll-link";
import { getContactHref } from "@/lib/contact-href";

export const SponsorshipHero = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <Container className="py-16 text-center text-gray-900 sm:py-24">
    <Label className="sm:mb-3">{title}</Label>
    <h1 className="relative z-10 bg-linear-to-br from-emerald-400 to-blue-700 bg-clip-text text-6xl font-semibold text-transparent drop-shadow-xl sm:text-8xl">
      Sponsor us{" "}
      <IconHeartHandshake className="inline h-12 w-12 rotate-6 text-gray-500 drop-shadow-2xl sm:h-16 sm:w-16" />
    </h1>

    <div className="mx-auto prose mt-12 mb-16 max-w-xl text-left">
      <p className="lead">{description}</p>
    </div>

    <div className="flex justify-center gap-2 pb-12">
      <ScrollLink
        className="text-white"
        offset={-175}
        smooth
        to="sponsorship-tiers"
      >
        <Button size="lg" variant="secondary">
          Learn more
        </Button>
      </ScrollLink>
      <Button asChild size="lg">
        <Link href={getContactHref(["sponsorship", "secretary"])}>
          Enquire now
        </Link>
      </Button>
    </div>

    <Sponsors heading="Our sponsors" />
  </Container>
);
