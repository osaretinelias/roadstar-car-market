import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { EnquiryForm } from "@/components/enquiry-form";
import { business } from "@/lib/business";

const description =
  "Send Northgate Motors an enquiry about an electric or hybrid car, or find our address, phone number and opening hours.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Northgate Motors" },
      { name: "description", content: description },
      { property: "og:title", content: "Contact — Northgate Motors" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
      <p className="text-sm font-semibold uppercase tracking-widest text-charge-ink">Contact</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-6xl">Send us an enquiry</h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        Ask about a car, your budget or charging. Leave your details and we will get back to you.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <EnquiryForm />
        <div className="space-y-6 rounded-2xl bg-night p-7 text-primary-foreground sm:p-9">
          <div className="flex gap-4">
            <MapPin className="mt-0.5 size-5 shrink-0 text-charge" aria-hidden="true" />
            <div className="min-w-0">
              <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-charge">
                Visit us
              </h2>
              <p className="mt-1">{business.address}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Phone className="mt-0.5 size-5 shrink-0 text-charge" aria-hidden="true" />
            <div className="min-w-0">
              <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-charge">
                Call us
              </h2>
              <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="mt-1 block hover:text-charge">
                {business.phone}
              </a>
            </div>
          </div>
          <div className="flex gap-4">
            <Mail className="mt-0.5 size-5 shrink-0 text-charge" aria-hidden="true" />
            <div className="min-w-0">
              <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-charge">
                Email
              </h2>
              <a href={`mailto:${business.email}`} className="mt-1 block break-all hover:text-charge">
                {business.email}
              </a>
            </div>
          </div>
          <div className="flex gap-4">
            <Clock className="mt-0.5 size-5 shrink-0 text-charge" aria-hidden="true" />
            <div className="min-w-0">
              <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-charge">
                Opening hours
              </h2>
              <ul className="mt-1 space-y-1">
                {business.hours.map((row) => (
                  <li key={row.days}>
                    {row.days}: {row.time}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
