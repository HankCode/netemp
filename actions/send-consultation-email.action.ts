"use server";

import { Resend } from "resend";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type FormData = z.infer<typeof formSchema>;

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendConsultationEmail = async (data: FormData) => {
  try {
    const validatedData = formSchema.parse(data);

    if (!process.env.RESEND_API_KEY) {
      throw new Error("Missing RESEND_API_KEY");
    }

    await resend.emails.send({
      to: process.env.CONTACT_EMAIL || "henrik@naesmark.com",
      from: `Website <${process.env.FROM_EMAIL || "noreply@naesmark.com"}>`,
      subject: "New Contact Form Submission",
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${validatedData.name}</p>
        <p><strong>Email:</strong> ${validatedData.email}</p>
        <p><strong>Message:</strong></p>
        <p>${validatedData.message}</p>
      `,
      text: `
        New Contact Form Submission
        Name: ${validatedData.name}
        Email: ${validatedData.email}
        Message: ${validatedData.message}
      `,
    });

    return { success: true, errorMessage: "" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Email sending failed:", { error, message });
    return { success: false, errorMessage: `Failed to send email: ${message}` };
  }
};
