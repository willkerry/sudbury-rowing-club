import { clampString, getInitials } from "@sudburyrc/helpers";
import { IconArrowRight } from "@tabler/icons-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { Identity } from "./identity";

type FromAndToRouteProps = {
  isOpen: boolean;
  cc?: {
    name: string;
    role: string;
  };
  from: {
    name: string;
    email: string;
    isPlaceholder: boolean;
  };
  to?: {
    name?: string;
    role?: string;
    avatar?: {
      _id: string;
      lqip: string;
    };
  };
};

export const FromAndTo = ({ isOpen, cc, from, to }: FromAndToRouteProps) => {
  const reducedMotion = useReducedMotion() ?? false;
  const collapsed = reducedMotion ? {} : { height: 0 };

  const fromEmailIsValid =
    from.email === "Placeholder" || !!z.email().safeParse(from.email).success;

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          animate={{
            height: "auto",
            opacity: 1,
            scale: 1,
          }}
          className="col-span-2 origin-top"
          exit={{ ...collapsed, opacity: 0 }}
          initial={{
            ...collapsed,
            opacity: 0,
            scale: reducedMotion ? 1 : 0.95,
          }}
          key="identity"
          transition={{ type: "spring", duration: 0.3, bounce: 0 }}
        >
          <div className="mb-4 overflow-hidden rounded-sm border bg-gray-50">
            <div
              aria-hidden
              className="flex items-center justify-between gap-4 p-2"
            >
              <Identity
                className={cn(from?.isPlaceholder && "opacity-50")}
                description={clampString(from?.email, 20)}
                fallback={getInitials(from?.name)}
                highlightDescription={!fromEmailIsValid}
                name={from?.name}
              />

              <div className="flex items-center justify-center">
                <IconArrowRight
                  aria-hidden
                  className={cn("h-4 w-4", "text-gray-400")}
                />
              </div>

              <Identity
                className="self-start"
                description={to?.role}
                fallback={getInitials(to?.name)}
                imageId={to?.avatar?._id || undefined}
                key={to?.avatar?._id}
                lqip={to?.avatar?.lqip}
                name={to?.name}
              />
            </div>
            {cc && (
              <p className="border-t px-2 py-1.5 text-xs font-medium text-gray-500">
                Cc: {cc.name}, {cc.role}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
