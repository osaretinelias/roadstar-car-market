import { useState } from "react";
import { Play } from "lucide-react";

import { type Car, carTitle } from "@/lib/cars";
import { cn } from "@/lib/utils";

/** A car's photo with a play button; the short clip loads only once it is pressed. */
export function CarVideo({
  car,
  priority = false,
  className,
}: {
  car: Car;
  /** True for the first picture a visitor sees on the page. */
  priority?: boolean;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const title = carTitle(car);

  return (
    <div className={cn("relative aspect-[4/3] overflow-hidden bg-muted", className)}>
      {playing ? (
        <video
          src={car.video}
          poster={car.image}
          aria-label={`Video of the ${title}`}
          autoPlay
          muted
          loop
          playsInline
          controls
          className="size-full object-cover"
        />
      ) : (
        <>
          <img
            src={car.image}
            alt={`${title} in ${car.colour.toLowerCase()}`}
            {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
            width={1200}
            height={900}
            className="size-full object-cover"
          />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex items-end p-4 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-night px-4 py-2.5 text-sm font-semibold text-charge shadow-lift transition-transform group-hover:scale-105">
              <Play className="size-4 fill-current" aria-hidden="true" />
              Play video
              <span className="sr-only"> of the {title}</span>
            </span>
          </button>
        </>
      )}
    </div>
  );
}
