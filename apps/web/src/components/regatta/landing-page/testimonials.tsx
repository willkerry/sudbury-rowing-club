import { ordinal } from "@sudburyrc/helpers";
import { IconChevronDown } from "@tabler/icons-react";
import { Label } from "@/components/stour/label";
import { Masonry } from "@/components/stour/masonry";
import {
  Testimonial,
  type TestimonialType,
} from "@/components/stour/testimonial";
import { DateFormatter } from "@/components/utils/date-formatter";
import { cn } from "@/lib/utils";

type Regatta = {
  _id: string;
  number: number;
  date: string;
  testimonials: TestimonialType[] | null;
};

type RegattaWithTestimonials = Regatta & { testimonials: TestimonialType[] };

const YearHeading = ({
  regatta,
  className,
}: {
  regatta: Regatta;
  className?: string;
}) => (
  <div className={className}>
    <h3 className="text-xl font-medium">
      Praise for the {ordinal(regatta.number)} regatta
    </h3>
    <Label>
      <DateFormatter dateString={regatta.date} format="long" />
    </Label>
  </div>
);

const hasTestimonials = (
  regatta: Regatta,
): regatta is RegattaWithTestimonials => !!regatta.testimonials?.length;

export const Testimonials = ({ regattas }: { regattas: Regatta[] }) => {
  const [latest, ...earlier] = regattas.filter(hasTestimonials);

  if (!latest) return null;

  return (
    <>
      <div className="mb-12 sm:mb-24">
        <Masonry>
          <YearHeading className="py-8 sm:py-24" regatta={latest} />
          {latest.testimonials.map((testimonial) => (
            <Testimonial key={testimonial._key} {...testimonial} />
          ))}
        </Masonry>
      </div>

      {earlier.length > 0 && (
        <div className="mb-12 divide-y divide-gray-200 border-y border-gray-200 sm:mb-24">
          {earlier.map((regatta) => (
            <details className="group" key={regatta._id}>
              <summary
                className={cn(
                  "flex cursor-pointer list-none items-center justify-between gap-4 py-5",
                  "[&::-webkit-details-marker]:hidden",
                )}
              >
                <YearHeading regatta={regatta} />
                <span className="flex shrink-0 items-center gap-2 text-sm text-gray-500 tabular-nums">
                  {regatta.testimonials.length}{" "}
                  {regatta.testimonials.length === 1 ? "comment" : "comments"}
                  <IconChevronDown
                    aria-hidden
                    className="size-4 transition-transform duration-200 ease-out-strong group-open:rotate-180 motion-reduce:transition-none"
                  />
                </span>
              </summary>
              <div className="pb-8">
                <Masonry>
                  {regatta.testimonials.map((testimonial) => (
                    <Testimonial key={testimonial._key} {...testimonial} />
                  ))}
                </Masonry>
              </div>
            </details>
          ))}
        </div>
      )}
    </>
  );
};
