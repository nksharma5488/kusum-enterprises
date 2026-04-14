import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  const formData = await request.formData();
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !phone || !message) {
    return redirectToContactStatus("error", request.url);
  }
  const host = String(process.env.SMTP_HOST ?? "").trim();
  const port = Number(String(process.env.SMTP_PORT ?? "587").trim());
  const user = String(process.env.SMTP_USER ?? "").trim();
  const pass = String(process.env.SMTP_PASS ?? "")
    .trim()
    .replace(/\s+/g, "");
  const from = String(process.env.SMTP_FROM_EMAIL ?? user).trim();
  const to = String(process.env.CONTACT_TO_EMAIL ?? user).trim();

  if (!host || !user || !pass || !from || !to) {
    return redirectToContactStatus("config-error", request.url);
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to,
      replyTo: from,
      subject: `New enquiry from ${name}`,
      text: [
        "New enquiry received from website contact form",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <h2>New website enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
      `,
    });

    return redirectToContactStatus("success", request.url);
  } catch (error) {
    console.error("Contact email send failed:", error);
    return redirectToContactStatus("smtp-error", request.url);
  }
}

function redirectToContactStatus(status: "success" | "error" | "config-error" | "smtp-error", requestUrl: string) {
  // Use 303 after form POST so browser performs a GET to /contact.
  return NextResponse.redirect(new URL(`/contact?status=${status}`, requestUrl), 303);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
