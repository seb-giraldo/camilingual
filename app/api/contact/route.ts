import { Resend } from "resend";
import { createElement } from "react";
import { EmailTemplate } from "./email-template";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, language, program, level, message } = body;

    if (!name || !email || !language || !program || !message) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const data = await resend.emails.send({
      from: "CamiLingual <onboarding@resend.dev>",
      to: "camilingualbiz@gmail.com",
      replyTo: email,
      subject: `CamiLingual inquiry: ${program} – ${name}`,
      react: createElement(EmailTemplate, {
        name,
        email,
        phone: phone || undefined,
        language,
        program,
        level: level || undefined,
        message,
      }),
    });

    if (data.error) {
      console.error("Resend error:", data.error);
      return Response.json({ error: "Failed to send message" }, { status: 500 });
    }

    return Response.json({ success: true, id: data.data?.id });
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json({ error: "Failed to send message" }, { status: 500 });
  }
}
