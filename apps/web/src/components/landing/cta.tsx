"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export const LandingCTA = ({ introId }: { introId: string }) => {
  const scrollTo = () => {
    const intro = document.getElementById(introId);
    const introTop = intro?.getBoundingClientRect().top;
    const offset = introTop ? introTop - 100 : 0;
    window.scrollTo({ behavior: "smooth", top: offset });
  };

  return (
    <div className="flex items-center justify-center space-x-3 pt-10 text-white sm:pt-16">
      <Button onClick={scrollTo} shadow size="lg">
        About<span className="hidden sm:inline">&nbsp;the club</span>
      </Button>
      <Button asChild shadow size="lg" variant="secondary">
        <Link href="/join">Join us</Link>
      </Button>
    </div>
  );
};
