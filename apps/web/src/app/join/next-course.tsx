import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export const NextCourse = () => (
  <Alert variant="success">
    <AlertTitle>Next adult Learn to Row course</AlertTitle>
    <AlertDescription>
      <ul className="my-2 list-disc space-y-1 pl-5">
        <li>
          <strong>Taster session:</strong> Saturday 30 January 2027, 11am–1pm
        </li>
        <li>
          <strong>Course:</strong> six weekly sessions, Saturday 6 February to
          Saturday 13 March 2027 inclusive, 11am–2pm
        </li>
        <li>
          <strong>Cost:</strong> £145, including your first month’s membership
          after the course
        </li>
      </ul>
      <Link className="underline" href="join/apply">
        Apply now
      </Link>{" "}
      and our Learn to Row coordinator will contact you to arrange your taster
      session.
    </AlertDescription>
  </Alert>
);
