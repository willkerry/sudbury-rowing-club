import { env as workerEnv } from "cloudflare:workers";
import { TRPCError } from "@trpc/server";
import Bowser from "bowser";
import { tryit } from "radashi";
import { Resend } from "resend";
import { filterXSS } from "xss";
import { BugReportSchema } from "@/app/bugs/BugReportSchema";
import { MessageSchema } from "@/components/contact/Message";
import { env } from "@/env";
import { checkHeadersForSpam } from "@/lib/akismet";
import { CONTACT_FORM_TAG, SENDER } from "@/lib/constants";
import { getOfficer } from "@/lib/get-officer";
import { storeInflightContact } from "@/lib/inflight-contact";
import { renderEmail } from "@/lib/server/render-email";
import { trackServerEvent } from "@/lib/server/track";
// import { checkHeadersForTurnstileToken } from "@/lib/turnstile";
import { rateLimitedProcedure, router } from "../init";

const resend = new Resend(env.RESEND_API_KEY);

const formatName = (email: string, name: string) => {
  if (name) return `${name} <${email}>`;

  return email;
};

const parseToJSON = (value: string) => {
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};

export const commsRouter = router({
  bug: rateLimitedProcedure
    .input(BugReportSchema)
    .mutation(async ({ input, ctx }) => {
      if (!env.BUG_RECIPIENT_EMAIL) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "BUG_RECIPIENT_EMAIL not set.",
        });
      }

      const [spamError, isSpam] = await tryit(checkHeadersForSpam)(
        ctx.headers,
        {
          ...input,
          message: input.description,
        },
      );

      if (spamError) {
        throw new TRPCError({
          cause: spamError,
          code: "INTERNAL_SERVER_ERROR",
          message: "Could not connect to spam checking service.",
        });
      }

      if (isSpam) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "The spam filter has blocked this request.",
        });
      }

      const response = await resend.emails.send({
        from: `${input.name} <${SENDER.email}>`,
        replyTo: `${input.name} <${input.email}>`,
        subject: "Bug Report from sudburyrowingclub.org.uk",
        text: `DESCRIPTION: ${input.description}\n\nREPORTER: ${input.name} <${SENDER.email}>\n\nDATA: ${JSON.stringify(
          {
            additionalInformation: parseToJSON(
              input.additionalInformation ?? "",
            ),
            description: input.description,
            parsedUserAgent: Bowser.parse(input.userAgent),
            sha: workerEnv.GIT_COMMIT_SHA || undefined,
            userAgent: input.userAgent,
            versionId: workerEnv.CF_VERSION_METADATA?.id,
          },
          null,
          2,
        )}`,
        to: env.BUG_RECIPIENT_EMAIL,
      });

      if (response.error) {
        trackServerEvent("bug_report_external_api_failure", {
          error_message: response.error.message,
          error_name: response.error.name,
          service: "resend",
        });

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: `Failed to send bug report: ${response.error.message}`,
        });
      }

      return { success: true };
    }),
  send: rateLimitedProcedure
    .input(MessageSchema)
    .mutation(async ({ input, ctx }) => {
      // TODO: Re-enable Turnstile verification
      // const [turnstileError, turnstileResponse] = await tryit(
      //   checkHeadersForTurnstileToken,
      // )(ctx.headers, { token: input.token });
      //
      // if (turnstileError) {
      //   throw new TRPCError({
      //     cause: turnstileError.message,
      //     code: "INTERNAL_SERVER_ERROR",
      //     message: "Could not connect to verification service.",
      //   });
      // }
      //
      // if (!turnstileResponse.success) {
      //   throw new TRPCError({
      //     cause: turnstileResponse.messages?.join(", "),
      //     code: "FORBIDDEN",
      //     message: "The verification service has blocked this request.",
      //   });
      // }

      const [spamError, isSpam] = await tryit(checkHeadersForSpam)(
        ctx.headers,
        input,
      );

      if (spamError) {
        throw new TRPCError({
          cause: spamError,
          code: "INTERNAL_SERVER_ERROR",
          message: "Could not connect to spam checking service.",
        });
      }

      if (isSpam) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message:
            "Your message has been flagged as spam. Please contact us directly.",
        });
      }

      const [officerError, officer] = await tryit(getOfficer)(input.to);

      if (officerError) {
        throw new TRPCError({
          cause: officerError,
          code: "NOT_FOUND",
          message: officerError.message,
        });
      }

      const [ccError, ccOfficer] = input.cc
        ? await tryit(getOfficer)(input.cc)
        : [];

      if (ccError) console.error("Could not copy in officer", ccError);

      const { email: toEmail, name: toName, role: toRole } = officer;
      const sanitizedMessage = filterXSS(input.message, {
        stripIgnoreTagBody: ["script", "style"],
      });

      const createEmailResponse = await resend.emails.send({
        cc: ccOfficer ? formatName(ccOfficer.email, ccOfficer.role) : undefined,
        from: formatName(SENDER.email, SENDER.name),
        html: await renderEmail("contactForm", {
          fromEmail: input.email,
          fromName: input.name,
          message: sanitizedMessage,
          toEmail,
          toName,
          toRole,
        }),
        replyTo: formatName(input.email, input.name),
        subject: `${input.name} via SRC Contact`,
        tags: [CONTACT_FORM_TAG],
        text: sanitizedMessage,
        to: formatName(toEmail, toRole),
      });

      if (createEmailResponse.error) {
        trackServerEvent("contact_form_external_api_failure", {
          error_message: createEmailResponse.error.message,
          error_name: createEmailResponse.error.name,
          service: "resend",
        });

        throw new TRPCError({
          code: "BAD_GATEWAY",
          message: `A third party service returned an error: ${createEmailResponse.error.message}`,
        });
      }

      const messageId = createEmailResponse.data?.id ?? null;

      if (messageId) {
        const [storeError] = await tryit(storeInflightContact)(messageId, {
          fromEmail: input.email,
          fromName: input.name,
          message: sanitizedMessage,
          toName,
          toRole,
        });

        if (storeError) {
          trackServerEvent("contact_form_inflight_store_failure", {
            error_message: storeError.message,
            error_name: storeError.name,
          });
        }
      }

      return {
        messageId,
      };
    }),
});
