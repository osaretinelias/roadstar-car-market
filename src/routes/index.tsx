import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BatteryCharging, Fuel, Leaf, PlugZap, ShieldCheck } from "lucide-react";

import heroImage from "@/assets/hero-charging.jpg";
import { CarCard } from "@/components/car-card";
import { CarVideo } from "@/components/car-video";
import { Button } from "@/components/ui/button";
import { cars, carTitle, filterCars, formatPrice } from "@/lib/cars";

const description =
  "Northgate Motors sells checked electric and hybrid cars. Browse our stock and send an enquiry about the car you like.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Northgate Motors — Electric and hybrid cars" },
      { name: "description", content: description },
      { property: "og:title", content: "Northgate Motors — Electric and hybrid cars" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const reasons = [
  {
    icon: BatteryCharging,
    title: "Battery health checked",
    text: "We check the battery on every car before it goes on sale, and show you the result.",
  },
  {
    icon: PlugZap,
    title: "Charging made simple",
    text: "New to plugging in? We explain home and public charging in plain words.",
  },
  {
    icon: ShieldCheck,
    title: "Clear, honest prices",
    text: "The price you see is the price of the car. Ask us anything before you decide.",
  },
];

function Index() {
  const featured = filterCars(cars, {}).slice(0, 6);
  const electricCount = cars.filter((car) => car.fuel === "electric").length;
  const hybridCount = cars.length - electricCount;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-night text-primary-foreground">
        <img
          src={heroImage}
          alt=""
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
        />
        <div className="photo-scrim absolute inset-0 -z-10" />
        <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 sm:pb-16 md:min-h-[640px]">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-charge/40 bg-night/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-charge">
            <span className="size-1.5 rounded-full bg-charge" />
            Electric and hybrid only
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl font-extrabold leading-[0.95] sm:text-6xl md:text-7xl">
            Your next car <span className="text-charge">plugs in.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-primary-foreground/80 sm:text-lg">
            Hand-picked electric and hybrid cars, checked and ready to drive away. Find one you
            like and send us an enquiry.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="charge" size="lg" className="h-12 rounded-full px-7 text-base">
              <Link to="/cars">
                Browse our cars
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-primary-foreground/40 bg-transparent px-7 text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link to="/contact">Send an enquiry</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-charge-ink">
              On the forecourt now
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Latest arrivals</h2>
          </div>
          <Link
            to="/cars"
            className="inline-flex items-center gap-1 text-sm font-semibold text-charge-ink hover:underline"
          >
            See all {cars.length} cars
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((car) => (
            <CarCard key={car.slug} car={car} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-charge-ink">
          Short videos
        </p>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Take a closer look</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.slice(0, 3).map((car) => (
            <div key={car.slug}>
              <CarVideo car={car} className="rounded-2xl" />
              <Link
                to="/cars/$slug"
                params={{ slug: car.slug }}
                className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 font-semibold hover:text-charge-ink"
              >
                <span className="min-w-0 truncate">{carTitle(car)}</span>
                <span className="font-display">{formatPrice(car.price)}</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <h2 className="text-3xl font-bold sm:text-4xl">Electric or hybrid?</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Link
            to="/cars"
            search={{ fuel: "electric" }}
            className="group rounded-2xl bg-night p-7 text-primary-foreground transition-shadow hover:shadow-lift sm:p-9"
          >
            <Leaf className="size-8 text-charge" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-bold">Fully electric</h3>
            <p className="mt-2 text-primary-foreground/75">
              No fuel at all. Charge at home or on the go, and enjoy quiet, smooth driving.
            </p>
            <p className="mt-6 inline-flex items-center gap-1 font-semibold text-charge">
              {electricCount} electric cars
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </p>
          </Link>
          <Link
            to="/cars"
            search={{ fuel: "hybrid" }}
            className="group rounded-2xl border border-border bg-card p-7 transition-shadow hover:shadow-lift sm:p-9"
          >
            <Fuel className="size-8 text-charge-ink" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-bold">Hybrid</h3>
            <p className="mt-2 text-muted-foreground">
              A petrol engine and a battery working together. Nothing to plug in, far less fuel.
            </p>
            <p className="mt-6 inline-flex items-center gap-1 font-semibold text-charge-ink">
              {hybridCount} hybrid cars
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </p>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <h2 className="max-w-xl text-3xl font-bold sm:text-4xl">Why buy from Northgate Motors</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {reasons.map((reason) => (
            <div key={reason.title} className="border-t-2 border-night pt-5">
              <reason.icon className="size-7 text-charge-ink" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold">{reason.title}</h3>
              <p className="mt-2 text-muted-foreground">{reason.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <div className="rounded-3xl bg-charge p-8 text-night sm:p-12">
          <h2 className="max-w-2xl text-3xl font-extrabold sm:text-4xl">
            Not sure which car suits you? Ask us.
          </h2>
          <p className="mt-3 max-w-xl text-night/80">
            Tell us how you drive and what you need. We will suggest cars from our stock that fit.
          </p>
          <Button asChild size="lg" className="mt-7 h-12 rounded-full px-7 text-base">
            <Link to="/contact">Send an enquiry</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
