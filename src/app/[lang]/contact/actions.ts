"use server";

// Sends the contact form as an email via Resend (https://resend.com).
// Needed in .env.local or in the Vercel project settings:
//   RESEND_API_KEY      your Resend API key
//   CONTACT_TO_EMAIL    where the messages should go (your inbox)
//   CONTACT_FROM_EMAIL  optional sender, e.g. "E-Kart Website <kontakt@your-domain.de>"
//                       Without your own domain, Resend's test sender is used,
//                       which can only send to the email of your Resend account.
import { Resend } from "resend";
import { z } from "zod";

export type Field = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  fieldErrors?: Field[];
  formError?: "server" | "config";
  values?: Record<Field, string>;
};

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  message: z.string().trim().min(10).max(5000),
});

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors = [...new Set(parsed.error.issues.map((i) => i.path[0] as Field))];
    return { status: "error", fieldErrors, values };
  }

  // Spam protection: bots fill the hidden field or send the form within a second.
  // They get a normal "sent" answer, but nothing is sent.
  const startedAt = Number(formData.get("startedAt") ?? 0);
  if (formData.get("website") || (startedAt && Date.now() - startedAt < 1500)) {
    return { status: "success" };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "E-Kart Website <onboarding@resend.dev>";
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is missing");
    return { status: "error", formError: "config", values };
  }

  const { name, email, message } = parsed.data;
  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    replyTo: email,
    subject: `E-Kart website: message from ${name}`,
    text: `${message}\n\n${name} <${email}>`,
  });

  if (error) {
    console.error("Contact form: Resend error", error);
    return { status: "error", formError: "server", values };
  }
  return { status: "success" };
}
