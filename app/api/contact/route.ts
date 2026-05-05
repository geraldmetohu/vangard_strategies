import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { buildMailtoUrl, siteConfig } from "@/app/lib/site";

const contactSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email(),
  address: z.string().max(200).optional().or(z.literal("")),
  message: z.string().min(10).max(5000),
});

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = contactSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields correctly." },
        { status: 400 }
      );
    }

    const { fullName, email, address, message } = result.data;
    const mailtoUrl = buildMailtoUrl({ name: fullName, email, address, message });
    const transporter = getTransporter();

    if (!transporter) {
      return NextResponse.json({
        ok: true,
        delivery: "mailto",
        mailtoUrl,
      });
    }

    const fromEmail = process.env.CONTACT_FROM_EMAIL ?? process.env.SMTP_USER ?? siteConfig.email;
    const toEmail = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;

    await transporter.sendMail({
      from: `"${siteConfig.name} Website" <${fromEmail}>`,
      to: toEmail,
      replyTo: email,
      subject: `Website enquiry from ${fullName}`,
      text: [
        `Name: ${fullName}`,
        `Email: ${email}`,
        address ? `Address: ${address}` : "Address: Not provided",
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true, delivery: "smtp" });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong while sending your enquiry." },
      { status: 500 }
    );
  }
}
