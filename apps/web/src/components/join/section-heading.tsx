import { Label } from "@/components/stour/label";

export const SectionHeading = ({
  title,
  label,
}: {
  title: string;
  label: string;
}) => (
  <div className="my-10 text-center sm:my-16">
    <Label as="div" className="my-4">
      {label}
    </Label>
    <h2 className="text-4xl font-bold text-balance sm:text-5xl">{title}</h2>
  </div>
);
