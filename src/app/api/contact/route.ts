import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const { nom, email, message } = await req.json();

    if (!nom || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const mail = {
      from: `${nom} <${email}>`,
      to: process.env.CONTACT_TO || "(not-configured)",
      subject: `Nouveau message depuis le formulaire — ${nom}`,
      text: `Nom: ${nom}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `<p><strong>Nom:</strong> ${nom}</p>` +
        `<p><strong>Email:</strong> ${email}</p><hr/>` +
        `<p>${message.replace(/\n/g, "<br/>")}</p>`,
      receivedAt: new Date().toISOString(),
    };

    // Ensure directory exists at project root
    const outDir = path.join(process.cwd(), "sent_emails");
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }

    const fileName = `${Date.now()}-${sanitizeFileName(nom || "anonymous")}.json`;
    const filePath = path.join(outDir, fileName);

    fs.writeFileSync(filePath, JSON.stringify(mail, null, 2), "utf8");

    return NextResponse.json({ success: true, savedTo: `/sent_emails/${fileName}` });
  } catch (err) {
    console.error("Error saving email to file:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

function sanitizeFileName(name: string) {
  return name.replace(/[^a-z0-9-_]/gi, "_").slice(0, 50);
}