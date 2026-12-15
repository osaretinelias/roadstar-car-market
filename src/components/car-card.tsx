import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Zap } from "lucide-react";

import { type Car, carTitle, formatKm, formatPrice, fuelLabel } from "@/lib/cars";

export function CarCard({ car }: { car: Car }) {
  return (
    <Link
      to="/cars/$slug"
      params={{ slug: car.slug }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lift focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={car.image}
          alt={`${carTitle(car)} in ${car.colour.toLowerCase()}`}
          loading="lazy"
          width={1200}
          height={900}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-night px-3 py-1 text-xs font-semibold text-charge">
          <Zap className="size-3" aria-hidden="true" />
          {fuelLabel(car.fuel)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          {car.year} · {car.body}
        </p>
        <h3 className="mt-1 text-xl font-bold leading-tight">
          {car.make} {car.model}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {formatKm(car.mileageKm)} · {car.rangeKm ? `${car.rangeKm} km range` : car.economy}
        </p>
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-border pt-4">
          <p className="font-display text-2xl font-bold">{formatPrice(car.price)}</p>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-charge-ink">
            View car
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
