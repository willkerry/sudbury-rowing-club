import { IconThumbUp } from "@tabler/icons-react";
import Image from "next/image";
import NextLink from "next/link";
import { useId } from "react";
import JoinImage from "@/assets/join/l2r.jpg";
import {
  L2RCallToAction,
  L2RStages,
  Overview,
  SectionHeading,
} from "@/components/join";
import { LearnToRowCta, LearnToRowCtaSection } from "@/components/join/cta";
import { Container } from "@/components/layouts/container";
import { Label } from "@/components/stour/label";
import { Link } from "@/components/stour/link";
import { Button } from "@/components/ui/button";
import { l2rStages, overview } from "@/data/join/";
import { getContactHref } from "@/lib/contact-href";
import { createMetadata } from "@/lib/create-metadata";
import { scrapeRatesTable } from "@/lib/scrapeRatesTable";
import { NextCourse } from "./next-course";

export const metadata = createMetadata({
  description:
    "Join Sudbury Rowing Club – learn to row courses for beginners, plus direct membership for experienced rowers. Based on the River Stour in Sudbury, Suffolk.",
  title: "Start rowing at Sudbury Rowing Club",
  image: {
    title: "Start rowing 👍",
  },
});

const getLearnToRowCourseCost = async () => {
  const rates = await scrapeRatesTable();

  if (!rates.ok) {
    return null;
  }

  const learnToRowCourse = rates.data
    .filter((rate) => rate.Name.toLowerCase().includes("learn"))
    .sort((a, b) => a.Cost.InclTax.Value - b.Cost.InclTax.Value)
    .reverse()[0];

  if (!learnToRowCourse) return null;

  const learnToRowCourseCost = learnToRowCourse.Cost.InclTax.Value;

  if (!learnToRowCourseCost) return null;

  return Intl.NumberFormat("en-GB", {
    currency: "GBP",
    style: "currency",
  }).format(learnToRowCourseCost);
};

const templateLearnToRowCourseCost = (cost: string | null) =>
  cost
    ? `The programme costs ${cost} and for its duration, you’ll be a club member.`
    : "For the duration of the programme, you’ll be a club member.";

const Join = async () => {
  // oxlint-disable-next-line react/rules-of-hooks -- useId is safe in server components
  const learnToRowId = useId();
  // oxlint-disable-next-line react/rules-of-hooks -- useId is safe in server components
  const experienceId = useId();

  return (
    <>
      {/* Big hero */}
      <Container className="py-16 text-center text-gray-900 sm:py-24">
        <Label className="sm:mb-3">Join Sudbury Rowing Club</Label>
        <h1 className="relative z-10 text-6xl font-semibold tracking-tighter text-green-500 drop-shadow-xl sm:text-8xl">
          Start rowing with us{" "}
          <IconThumbUp className="inline h-12 w-12 rotate-3 text-blue-400 sm:h-16 sm:w-16" />
        </h1>
        <div className="z-0 mx-auto flex max-h-[160px] max-w-[240px] -rotate-2 overflow-hidden rounded-sm shadow-xl">
          <Image
            alt="Trainee rowers on the water during on learn to row course."
            height={160}
            placeholder="blur"
            src={JoinImage}
            width={240}
          />
        </div>
        <div className="mx-auto prose mt-12 mb-16 max-w-xl text-left">
          <p className="lead">
            Sudbury Rowing Club welcomes new members
            <span className="whitespace-nowrap"> –</span> whether you’ve never
            rowed before and are seeking a new activity, or have rowed in the
            past and would like to return to the sport.
          </p>
          <p>
            We have two routes to club membership and only one essential
            criterion – that you can swim 50m.
          </p>
        </div>
        <LearnToRowCta>
          <LearnToRowCtaSection
            buttonText="Learn to Row"
            title="New to the sport?"
            to={learnToRowId}
            variant="secondary"
          >
            Our Learn to Row programme is for you.
          </LearnToRowCtaSection>

          <LearnToRowCtaSection
            buttonText="How to join"
            title="Already an active rower?"
            to={experienceId}
          >
            Contact a vice-captain for more information.
          </LearnToRowCtaSection>
        </LearnToRowCta>
      </Container>

      <Container id={experienceId}>
        <SectionHeading
          label="Join as an experienced rower"
          title="Have you rowed before?"
        />
        <div className="mb-12 grid gap-12 sm:mb-20 md:grid-cols-2">
          <div className="prose">
            <p className="lead">
              If you’ve rowed before, you can join the club immediately.
            </p>
            <p>
              You’ll need to complete a short application form on our membership
              portal. We offer a considerable variety of membership rates (e.g.
              short term, student, family, etc.) and you can find out more about
              these{" "}
              <Link href="/members/membership-rates">
                on our membership page
              </Link>
              .
            </p>
            <p className="font-medium">
              Your first step should be to contact the club captain.
            </p>
          </div>
          <div className="flex items-center rounded-sm border border-gray-200 bg-gray-50 p-4 text-center">
            <div className="w-full">
              <div className="mb-2 text-lg font-medium">
                Contact the club captain
              </div>
              <Button asChild size="lg">
                <NextLink
                  href={getContactHref(["captain"], { cc: "secretary" })}
                >
                  Contact
                </NextLink>
              </Button>
            </div>
          </div>
        </div>
      </Container>

      <Container className="my-16 flex items-center sm:my-40">
        <div className="grow border-t border-gray-300" />
        <div className="mb-px px-4 text-lg leading-none font-medium">or</div>
        <div className="grow border-t border-gray-300" />
      </Container>

      {/* About the L2R course */}
      <div className="my-12 sm:my-24" id={learnToRowId}>
        <Container>
          <SectionHeading
            label="Learn to row with us"
            title="Getting started in rowing couldn’t be easier"
          />

          <div className="mb-12 grid gap-12 sm:mb-20 md:grid-cols-2">
            <div className="prose">
              <p className="lead">
                Our Learn to Row programme starts with a taster session. After
                that, you can apply for a place on a course – six weekly
                sessions – where you’ll learn the basics of sculling (rowing
                with an oar in each hand).
              </p>
              <p>
                We run the Learn to Row programme in groups throughout the year.
                Attending a taster session is an opportunity to find out about
                rowing and the course. You don’t have to make a commitment to
                the course until after the taster session when you can apply for
                a place on one of the upcoming courses. Subject to availability
                you will be allocated a start date along with a number of other
                participants at a similar level. Juniors (under 18) will be
                separately invited to programmed courses.
              </p>
              <p>
                {templateLearnToRowCourseCost(await getLearnToRowCourseCost())}{" "}
                The programme fee includes your first month’s adult membership
                to the club after which you will be given the option to continue
                your membership at the adult rate of £32 per month.
              </p>
            </div>
            <div className="flex items-center">
              <NextCourse />
            </div>
          </div>

          <L2RStages stages={l2rStages} />
          <L2RCallToAction />
        </Container>
      </div>
      <Container className="text-gray-800">
        <SectionHeading
          label="What to expect"
          title="What can you do at Sudbury Rowing Club?"
        />
        <Overview items={overview} />
        <L2RCallToAction />
      </Container>
    </>
  );
};

export default Join;
