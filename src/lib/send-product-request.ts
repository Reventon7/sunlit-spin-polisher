import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { POLISHER_VARIANTS } from "./polisher-details";

const requestMailbox = "info@otopolish.com";

const requestSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  country: z.string().trim().min(1).max(100),
  phone: z.string().trim().max(40),
  model: z.enum(POLISHER_VARIANTS),
  notes: z.string().trim().max(2000),
});

export const sendProductRequest = createServerFn({ method: "POST" })
  .validator(requestSchema)
  .handler(async ({ data }) => {
    const apiKey = process.env["BREVO_API_KEY"];
    if (!apiKey) return { ok: false };

    const textContent = [
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Country: ${data.country}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Model: ${data.model}`,
      "",
      data.notes || "No notes provided.",
    ].join("\n");
    const escapedText = textContent.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

    try {
      const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sender: { name: "OTO Polish", email: requestMailbox },
          to: [{ email: requestMailbox }],
          replyTo: { email: data.email },
          subject: `OTO product request: ${data.model}`,
          textContent,
          htmlContent: `<pre style="white-space: pre-wrap">${escapedText}</pre>`,
        }),
        signal: AbortSignal.timeout(10_000),
      });

      if (!response.ok) {
        console.error("OTO request email provider rejected the request", response.status);
      }
      return { ok: response.ok };
    } catch {
      console.error("OTO request email provider could not be reached");
      return { ok: false };
    }
  });
