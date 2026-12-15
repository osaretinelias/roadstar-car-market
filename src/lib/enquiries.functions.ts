import { createServerFn } from "@tanstack/react-start";

import { carTitle, getCar } from "./cars";
import { enquirySchema } from "./enquiry-schema";

export const sendEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const car = data.carSlug ? getCar(data.carSlug) : undefined;
    const title = car ? carTitle(car) : null;
    const id = crypto.randomUUID();

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("enquiries").insert({
      id,
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      message: data.message,
      car_slug: car?.slug ?? null,
      car_title: title,
    });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false as const };
    }
    if (data.trap) return { ok: true as const }; // likely a bot: stored, not emailed

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: title ? `New enquiry about the ${title}` : "New enquiry from the website",
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone || "not given"}`,
          `Car: ${title ?? "general enquiry"}`,
          "",
          data.message,
        ].join("\n"),
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    return { ok: true as const };
  });
