import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

import { CarCard } from "@/components/car-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { bodyStyles, cars, filterCars } from "@/lib/cars";
import { cn } from "@/lib/utils";

const description =
  "Browse every electric and hybrid car for sale at Northgate Motors. Filter by type and body style, then send an enquiry.";

const searchSchema = z.object({
  fuel: z.string().optional(),
  body: z.string().optional(),
  sort: z.string().optional(),
});

export const Route = createFileRoute("/cars/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Cars for sale — Northgate Motors" },
      { name: "description", content: description },
      { property: "og:title", content: "Cars for sale — Northgate Motors" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CarsPage,
});

const pill =
  "rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";
const pillOn = "border-night bg-night text-primary-foreground";
const pillOff = "border-border bg-card text-foreground hover:border-night";

const fuelOptions = [
  { value: undefined, label: "All" },
  { value: "electric", label: "Electric" },
  { value: "hybrid", label: "Hybrid" },
] as const;

function CarsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = filterCars(cars, search);
  const body = bodyStyles.find((b) => b.toLowerCase() === search.body?.toLowerCase());
  const sort = search.sort === "price-asc" || search.sort === "price-desc" ? search.sort : "newest";

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
      <p className="text-sm font-semibold uppercase tracking-widest text-charge-ink">Our cars</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Electric and hybrid cars for sale</h1>

      <div className="mt-8 space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Type">
          <span className="w-full text-xs font-semibold uppercase tracking-widest text-muted-foreground sm:w-16">
            Type
          </span>
          {fuelOptions.map((option) => (
            <Link
              key={option.label}
              from={Route.fullPath}
              to="."
              search={(prev) => {
                const { fuel: _fuel, ...rest } = prev;
                return option.value ? { ...rest, fuel: option.value } : rest;
              }}
              aria-current={search.fuel === option.value ? "true" : undefined}
              className={cn(pill, search.fuel === option.value ? pillOn : pillOff)}
            >
              {option.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Body style">
          <span className="w-full text-xs font-semibold uppercase tracking-widest text-muted-foreground sm:w-16">
            Body
          </span>
          {[undefined, ...bodyStyles].map((option) => (
            <Link
              key={option ?? "any"}
              from={Route.fullPath}
              to="."
              search={(prev) => {
                const { body: _body, ...rest } = prev;
                return option ? { ...rest, body: option.toLowerCase() } : rest;
              }}
              aria-current={body === option ? "true" : undefined}
              className={cn(pill, body === option ? pillOn : pillOff)}
            >
              {option ?? "Any"}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <p className="min-w-0 text-sm text-muted-foreground" aria-live="polite">
          {results.length} {results.length === 1 ? "car" : "cars"} found
        </p>
        <Select
          value={sort}
          onValueChange={(value) =>
            navigate({
              to: ".",
              search: (prev) => {
                const { sort: _sort, ...rest } = prev;
                return value === "newest" ? rest : { ...rest, sort: value };
              },
            })
          }
        >
          <SelectTrigger className="w-44 bg-card" aria-label="Sort cars">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest first</SelectItem>
            <SelectItem value="price-asc">Price: low to high</SelectItem>
            <SelectItem value="price-desc">Price: high to low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {results.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((car) => (
            <CarCard key={car.slug} car={car} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-border p-10 text-center">
          <h2 className="text-xl font-bold">No cars match right now</h2>
          <p className="mt-2 text-muted-foreground">Try a different type or body style.</p>
          <Link to="/cars" className="mt-4 inline-block font-semibold text-charge-ink hover:underline">
            Show all cars
          </Link>
        </div>
      )}
    </div>
  );
}
