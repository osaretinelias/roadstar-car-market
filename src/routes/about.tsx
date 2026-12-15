import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

const description =
  "Northgate Motors is a car dealer that sells only electric and hybrid cars, with plain advice on range, charging and running costs.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us — Northgate Motors" },
      { name: "description", content: description },
      { property: "og:title", content: "About us — Northgate Motors" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const steps = [
  { title: "Find a car you like", text: "Browse our stock and open any car to see its details and price." },
  { title: "Send an enquiry", text: "Fill in the short form on the car's page with your questions." },
  { title: "We get back to you", text: "We answer your questions and arrange for you to see the car." },
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
      <p className="text-sm font-semibold uppercase tracking-widest text-charge-ink">About us</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-extrabold sm:text-6xl">
        We only sell cars with a battery in them.
      </h1>
      <div className="mt-8 grid gap-6 text-lg text-muted-foreground md:grid-cols-2">
        <p>
          Northgate Motors is a car dealer with one focus: electric and hybrid cars. That focus
          means we know these cars well, from how far they really go on a charge to what to look
          for in a used battery.
        </p>
        <p>
          Buying your first electric or hybrid car raises questions. Where do I charge? How far
          can I drive? What does it cost to run? We answer them in plain words, so you can choose
          with confidence.
        </p>
      </div>

      <section className="pt-16 sm:pt-20">
        <h2 className="text-3xl font-bold sm:text-4xl">How buying works</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="flex size-10 items-center justify-center rounded-full bg-night font-display text-lg font-bold text-charge">
                {index + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <Button asChild variant="charge" size="lg" className="h-12 rounded-full px-7 text-base">
          <Link to="/cars">Browse our cars</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="h-12 rounded-full px-7 text-base">
          <Link to="/contact">Contact us</Link>
        </Button>
      </div>
    </div>
  );
}
