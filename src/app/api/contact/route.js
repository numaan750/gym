import nodemailer from "nodemailer";
import { verifyCaptchaChallenge } from "@/lib/contact-captcha";

const emailPattern =
  /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;

function getText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function requiredEnv(name) {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(`${name} is required.`);
  }
  return value.trim();
}

function getSmtpConfig() {
  const emailAddress = requiredEnv("EMAIL_ADDRESS");
  if (!emailPattern.test(emailAddress)) {
    throw new Error("EMAIL_ADDRESS must be a valid email address.");
  }

  return {
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    user: emailAddress,
    password: requiredEnv("EMAIL_APP_PASSWORD").replace(/\s/g, ""),
    sender: emailAddress,
    recipient: emailAddress,
  };
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function createEmailHtml(fields) {
  const rows = [
    ["Name", `${fields.firstName} ${fields.lastName}`],
    ["Email", fields.email],
    ["Phone", fields.phone],
    ["Subject", fields.subject],
    ["Message", fields.message],
  ]
    .map(
      ([label, value]) => `<tr>
        <td style="padding:12px 16px;border-bottom:1px solid #e8e8e8;color:#666;font-size:13px;font-weight:600;vertical-align:top">${label}</td>
        <td style="padding:12px 16px;border-bottom:1px solid #e8e8e8;color:#222;font-size:14px;white-space:pre-wrap;vertical-align:top">${escapeHtml(value)}</td>
      </tr>`,
    )
    .join("");

  return `<!doctype html>
    <html lang="en">
      <body style="margin:0;padding:24px;background:#f4f4f4;font-family:Arial,sans-serif;color:#222">
        <table role="presentation" style="width:100%;max-width:680px;margin:0 auto;border-collapse:collapse;background:#fff;border:1px solid #e8e8e8;border-radius:12px">
          <tr>
            <td style="padding:24px 24px 18px;border-bottom:3px solid #ab0404">
              <p style="margin:0 0 8px;color:#ab0404;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase">LiftPlan Website</p>
              <h1 style="margin:0;font-size:22px">New contact form submission</h1>
              <p style="margin:10px 0 0;color:#666;font-size:13px">A message was submitted through the LiftPlan website contact form.</p>
            </td>
          </tr>
          ${rows}
          <tr>
            <td colspan="2" style="padding:16px 24px;color:#777;font-size:12px">You can reply directly to this email to respond to the sender.</td>
          </tr>
        </table>
      </body>
    </html>`;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { message: "Please submit the form again." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json(
      { message: "Please complete all required fields." },
      { status: 400 },
    );
  }

  const fields = {
    firstName: getText(body.firstName),
    lastName: getText(body.lastName),
    email: getText(body.email),
    subject: getText(body.subject),
    phone: getText(body.phone),
    message: getText(body.message),
  };
  const limits = {
    firstName: 80,
    lastName: 80,
    email: 254,
    subject: 150,
    phone: 40,
    message: 3000,
  };

  if (
    Object.entries(fields).some(
      ([key, value]) => !value || value.length > limits[key],
    ) ||
    !emailPattern.test(fields.email) ||
    [fields.firstName, fields.lastName, fields.subject].some((value) =>
      /[\u0000-\u001f\u007f]/.test(value),
    )
  ) {
    return Response.json(
      { message: "Please check all fields and try again." },
      { status: 400 },
    );
  }

  let captchaIsValid;
  try {
    captchaIsValid = verifyCaptchaChallenge(
      body.captchaToken,
      body.captchaAnswer,
    );
  } catch (error) {
    console.error(
      "Contact form CAPTCHA verification is unavailable.",
      error instanceof Error ? error.message : "Unknown error",
    );
    return Response.json(
      { message: "The contact form is temporarily unavailable." },
      { status: 503 },
    );
  }

  if (!captchaIsValid) {
    return Response.json(
      {
        code: "CAPTCHA_INVALID",
        message: "The security code did not match. Please try the new code.",
      },
      { status: 400 },
    );
  }

  let smtpConfig;
  try {
    smtpConfig = getSmtpConfig();
  } catch (error) {
    console.error(
      "Contact form SMTP configuration is incomplete.",
      error instanceof Error ? error.message : "Unknown error",
    );
    return Response.json(
      { message: "The contact form is temporarily unavailable." },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host: smtpConfig.host,
    port: smtpConfig.port,
    secure: smtpConfig.secure,
    auth: { user: smtpConfig.user, pass: smtpConfig.password },
  });

  try {
    await transporter.sendMail({
      from: { name: "LiftPlan Website Contact Form", address: smtpConfig.sender },
      to: smtpConfig.recipient,
      replyTo: { name: `${fields.firstName} ${fields.lastName}`, address: fields.email },
      subject: "New contact form submission - LiftPlan website",
      text: [
        "A new message was submitted through the LiftPlan website contact form.",
        "",
        `Name: ${fields.firstName} ${fields.lastName}`,
        `Email: ${fields.email}`,
        `Phone: ${fields.phone}`,
        `Subject: ${fields.subject}`,
        "",
        "Message:",
        fields.message,
      ].join("\n"),
      html: createEmailHtml(fields),
    });
  } catch (error) {
    console.error(
      "Contact form email delivery failed.",
      error instanceof Error ? error.message : "Unknown SMTP error",
    );
    return Response.json(
      { message: "Your message could not be sent. Please try again later." },
      { status: 500 },
    );
  }

  return Response.json({ message: "Your message has been sent successfully." });
}
