import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";

import { CarCard } from "@/components/car-card";
import { EnquiryForm } from "@/components/enquiry-form";
import { cars, carTitle, formatKm, formatPrice, fuelLabel, getCar } from "@/lib/cars";

export const Route = createFileRoute("/cars/$slug")({
  loader: ({ params }) => {
    const car = getCar(params.slug);
    if (!car) throw notFound();
    return { car };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Car not found — Northgate Motors" }, { name: "robots", content: "noindex" }] };
    }
    const { car } = loaderData;
    const title = `${carTitle(car)} for sale — Northgate Motors`;
    const description = `${carTitle(car)}, ${fuelLabel(car.fuel).toLowerCase()}, ${formatKm(car.mileageKm)}, ${formatPrice(car.price)}. ${car.summary}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CarPage,
  notFoundComponent: CarNotFound,
  errorComponent: CarError,
});

function CarNotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">This car is no longer listed</h1>
      <p className="mt-3 text-muted-foreground">It may have been sold. Have a look at what we have now.</p>
      <Link to="/cars" className="mt-6 inline-block font-semibold text-charge-ink hover:underline">
        See all cars
      </Link>
    </div>
  );
}

function CarError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">This page didn't load</h1>
      <button
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className="mt-6 font-semibold text-charge-ink hover:underline"
      >
        Try again
      </button>
    </div>
  );
}

function CarPage() {
  const { car } = Route.useLoaderData();
  const title = carTitle(car);
  const specs: [string, string][] = [
    ["Year", String(car.year)],
    ["Mileage", formatKm(car.mileageKm)],
    ["Type", fuelLabel(car.fuel)],
    ...(car.rangeKm ? ([["Range", `${car.rangeKm} km`]] as [string, string][]) : []),
    ...(car.batteryKwh ? ([["Battery", `${car.batteryKwh} kWh`]] as [string, string][]) : []),
    ...(car.economy ? ([["Fuel use", car.economy]] as [string, string][]) : []),
    ["Body", car.body],
    ["Drive", car.drive],
    ["Seats", String(car.seats)],
    ["Colour", car.colour],
  ];
  const others = cars.filter((other) => other.slug !== car.slug && other.fuel === car.fuel).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
      <Link
        to="/cars"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        All cars
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        <div>
          <img
            src={car.image}
            alt={`${title} in ${car.colour.toLowerCase()}`}
            fetchPriority="high"
            width={1200}
            height={900}
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
          <div className="mt-8">
            <h2 className="text-2xl font-bold">About this car</h2>
            <p className="mt-3 text-lg text-muted-foreground">{car.summary}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {car.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-charge-ink" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <p className="inline-flex rounded-full bg-night px-3 py-1 text-xs font-semibold uppercase tracking-widest text-charge">
            {fuelLabel(car.fuel)}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 font-display text-4xl font-bold text-charge-ink">{formatPrice(car.price)}</p>

          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border">
            {specs.map(([label, value]) => (
              <div key={label} className="bg-card p-4">
                <dt className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-1 font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <h2 className="text-2xl font-bold">Enquire about this car</h2>
            <p className="mb-4 mt-1 text-sm text-muted-foreground">
              Send us your details and we will get back to you.
            </p>
            <EnquiryForm carSlug={car.slug} carTitle={title} />
          </div>
        </div>
      </div>

      {others.length > 0 ? (
        <section className="pt-16 sm:pt-20">
          <h2 className="text-3xl font-bold">More {fuelLabel(car.fuel).toLowerCase()} cars</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <CarCard key={other.slug} car={other} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
