import { ordinal } from "@sudburyrc/helpers";
import { Label } from "@/components/stour/label";
import { Masonry } from "@/components/stour/masonry";
import {
  Testimonial,
  type TestimonialType,
} from "@/components/stour/testimonial";
import { DateFormatter } from "@/components/utils/date-formatter";

type Regatta = {
  _id: string;
  number: number;
  date: string;
  testimonials: TestimonialType[] | null;
};

export const Testimonials = ({ regattas }: { regattas: Regatta[] }) => (
  <>
    {regattas.map(
      (year) =>
        year.testimonials && (
          <div className="mb-12 sm:mb-24" key={year._id}>
            <Masonry>
              <div className="py-8 sm:py-24">
                <h3 className="text-xl font-medium">
                  Praise for the {ordinal(year.number)} regatta
                </h3>
                <Label>
                  <DateFormatter dateString={year.date} format="long" />
                </Label>
              </div>
              {year.testimonials.map((testimonial) => (
                <Testimonial key={testimonial._key} {...testimonial} />
              ))}
            </Masonry>
          </div>
        ),
    )}
  </>
);
