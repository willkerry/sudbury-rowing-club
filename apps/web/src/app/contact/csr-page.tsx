"use client";

import { Obfuscate } from "@south-paw/react-obfuscate-ts";
import type { fetchOfficerNames, OfficerResponse } from "@sudburyrc/api";
import { useQuery } from "@tanstack/react-query";
import { parseAsArrayOf, parseAsString, useQueryStates } from "nuqs";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact";
import { Container } from "@/components/layouts/container";
import { PageHeader } from "@/components/stour/hero/page-header";
import { Loading } from "@/components/stour/loading";
import { getBrowserClient, OFFICERS_INDEX_NAME } from "@/lib/algolia";
import { removeNullValues } from "@/lib/helpers/removeNullValues";

const ContactPage = ({
  officers,
}: {
  officers: Awaited<ReturnType<typeof fetchOfficerNames>>;
}) => {
  const [{ cc, q, to, ...initialValues }] = useQueryStates({
    cc: parseAsString,
    email: parseAsString,
    message: parseAsString,
    name: parseAsString,
    q: parseAsArrayOf(parseAsString),
    to: parseAsArrayOf(parseAsString),
  });

  const findOfficer = (id: string) => officers.find((o) => o._id === id);

  const linkedRecipient = to?.map(findOfficer).find(Boolean);

  const { data: guessedRecipient } = useQuery({
    enabled: !!q && !linkedRecipient,
    queryKey: ["officers", q],
    staleTime: Number.POSITIVE_INFINITY,
    queryFn: () =>
      getBrowserClient().searchForHits<OfficerResponse>({
        requests: (q ?? []).map((query) => ({
          indexName: OFFICERS_INDEX_NAME,
          query,
        })),
      }),
    select: (data) => data.results.flatMap((d) => d.hits)?.[0],
  });

  const initialRecipient = linkedRecipient ?? guessedRecipient;

  const copiedOfficer = cc ? findOfficer(cc) : undefined;

  return (
    <>
      <PageHeader
        prose
        title={
          initialRecipient
            ? `Contact ${initialRecipient.name}`
            : "Contact a club officer"
        }
      />
      <Container className="max-w-lg pt-6 pb-12 sm:pt-12">
        <div className="mx-auto prose pb-10">
          {initialRecipient ? null : (
            <p>
              We’re a volunteer-run club. Selecting the right person below helps
              us get back to you faster.
            </p>
          )}
          {copiedOfficer && (
            <p>We’ll also send a copy to the {copiedOfficer.role}.</p>
          )}
        </div>
        <ContactForm
          contacts={officers}
          initialValues={removeNullValues({
            ...initialValues,
            cc: copiedOfficer?._id ?? null,
            to: initialRecipient?._id ?? null,
          })}
        />
        <div className="prose mt-16 text-sm text-gray-500">
          Alternatively, mail{" "}
          <Obfuscate email="enquiries@sudburyrowingclub.org.uk" /> for general
          enquiries, or <Obfuscate email="regatta@sudburyrowingclub.org.uk" />{" "}
          for regatta-related enquiries.
        </div>
      </Container>
    </>
  );
};

export const CSRContactPage = ({
  officers,
}: {
  officers: Awaited<ReturnType<typeof fetchOfficerNames>>;
}) => (
  <Suspense fallback={<Loading />}>
    <ContactPage officers={officers} />
  </Suspense>
);
