import { z } from "zod";

export const DEFAULT_VALUE = "default";

const MessageToSchema = z.string().refine((value) => value !== DEFAULT_VALUE, {
  message: "Select a recipient",
});
const MessageNameSchema = z.string().trim().min(1, "Provide your name");
const MessageEmailSchema = z
  .string()
  .trim()
  .pipe(z.email("Provide your email"));
const MessageMessageSchema = z.string().trim().min(1, "Provide a message");
// TODO: Re-enable Turnstile token validation
const MessageTokenSchema = z.string().trim();

export const MessageSchema = z.object({
  /** ID of a second officer to copy in. */
  cc: z.string().optional(),
  email: MessageEmailSchema,
  message: MessageMessageSchema,
  name: MessageNameSchema,
  to: MessageToSchema,
  token: MessageTokenSchema,
});

export type Message = z.infer<typeof MessageSchema>;
