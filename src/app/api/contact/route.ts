import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

const QUESTIONS = [
  "Type of business",
  "Primary goal",
  "Current website status",
  "Ideal timeline",
  "Budget range",
];

export async function POST(req: NextRequest) {
  try {
    const { name, email, answers } = await req.json();

    await resend.emails.send({
      from: "NATZAK <onboarding@resend.dev>",
      to: "oso.ahmed@gmail.com",
      subject: `New 3D Website Enquiry — ${name}`,
      html: `
        <div style="font-family: monospace; background: #000; color: #fff; padding: 32px; max-width: 600px;">
          <h1 style="color: #00D4CC; font-size: 24px; text-transform: uppercase; letter-spacing: 4px; margin-bottom: 8px;">
            NATZAK
          </h1>
          <p style="color: #666; font-size: 10px; text-transform: uppercase; letter-spacing: 3px; margin-bottom: 32px;">
            New 3D Website Enquiry
          </p>

          <div style="border: 1px solid #222; padding: 20px; margin-bottom: 24px;">
            <p style="color: #00D4CC; font-size: 10px; text-transform: uppercase; letter-spacing: 3px; margin-bottom: 16px;">Contact</p>
            <p style="color: #fff; font-size: 14px; margin-bottom: 8px;"><strong>Name:</strong> ${name}</p>
            <p style="color: #fff; font-size: 14px;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #00D4CC;">${email}</a></p>
          </div>

          <div style="border: 1px solid #222; padding: 20px;">
            <p style="color: #00D4CC; font-size: 10px; text-transform: uppercase; letter-spacing: 3px; margin-bottom: 16px;">Quiz Answers</p>
            ${QUESTIONS.map((q, i) => `
              <div style="display: flex; gap: 16px; margin-bottom: 12px; padding-bottom: 12px; border-bottom: 1px solid #111;">
                <span style="color: #00D4CC; font-size: 11px; font-weight: bold; min-width: 20px;">0${i + 1}</span>
                <div>
                  <p style="color: #666; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px;">${q}</p>
                  <p style="color: #fff; font-size: 13px; font-weight: bold; text-transform: uppercase;">${answers[i] || "—"}</p>
                </div>
              </div>
            `).join("")}
          </div>

          <p style="color: #333; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; margin-top: 24px;">
            Submitted via natzak.com · ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
