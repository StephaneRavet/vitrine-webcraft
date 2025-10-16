import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: Number(process.env.SMTP_PORT) === 465, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(req: NextRequest) {
  try {
    const { nom, email, message } = await req.json();

    if (!nom || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const mail = {
      from: `${nom} <${email}>`,
      to: process.env.CONTACT_TO,
      subject: `Nouveau message depuis le formulaire — ${nom}`,
      text: `Nom: ${nom}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `<p><strong>Nom:</strong> ${nom}</p>
             <p><strong>Email:</strong> ${email}</p>
             <hr/>
             <p>${message.replace(/\n/g, "<br/>")}</p>`,
    };

    await transporter.sendMail(mail);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error sending email:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}