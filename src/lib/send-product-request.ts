import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { POLISHER_VARIANTS } from "./polisher-details";

const requestMailbox = "info@otopolish.com";
const cloudflareAccount = "d323ab5614b387a186b5172ce44a1437";
const destinations = ["rezayat.ha@gmail.com", "nahidi.arash@gmail.com"];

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
    const apiKey = process.env["CLOUDFLARE_EMAIL_API_TOKEN"]?.trim();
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
    try {
      const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${cloudflareAccount}/email/sending/send`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: { name: "OTO Polish", address: requestMailbox },
          to: destinations,
          reply_to: data.email,
          subject: `OTO product request: ${data.model}`,
          text: textContent,
        }),
        signal: AbortSignal.timeout(10_000),
      });

      const result = z.object({
        success: z.boolean(),
        errors: z.array(z.object({ code: z.number() })).optional(),
        result: z.object({
          delivered: z.array(z.string()).optional(),
          queued: z.array(z.string()).optional(),
        }).nullable().optional(),
      }).safeParse(await response.json());
      const delivery = result.data?.result;
      const accepted = new Set([...(delivery?.delivered ?? []), ...(delivery?.queued ?? [])]);
      const ok = response.ok && result.data?.success === true && destinations.every((address) => accepted.has(address));
      if (!ok) console.error("OTO Cloudflare email was not accepted for both inboxes", response.status, result.data?.errors?.map(({ code }) => code));
      return { ok };
    } catch {
      console.error("OTO request email provider could not be reached");
      return { ok: false };
    }
  });
