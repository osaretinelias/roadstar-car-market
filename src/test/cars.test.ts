import { describe, expect, it } from "vitest";

import { cars, filterCars, formatPrice } from "@/lib/cars";
import { enquirySchema } from "@/lib/enquiry-schema";

describe("stock", () => {
  it("lists only electric and hybrid cars", () => {
    expect(cars.length).toBeGreaterThan(0);
    for (const car of cars) expect(["electric", "hybrid"]).toContain(car.fuel);
  });

  it("has a short video for every car", () => {
    for (const car of cars) expect(car.video).toMatch(/\.mp4$/);
  });

  it("shows prices in US dollars", () => {
    expect(formatPrice(28900)).toBe("$28,900");
  });

  it("filters by type and sorts by price", () => {
    const hybrids = filterCars(cars, { fuel: "hybrid", sort: "price-asc" });
    expect(hybrids.length).toBeGreaterThan(0);
    expect(hybrids.every((car) => car.fuel === "hybrid")).toBe(true);
    expect(hybrids.map((car) => car.price)).toEqual([...hybrids.map((car) => car.price)].sort((a, b) => a - b));
  });

  it("ignores an unknown filter value instead of hiding every car", () => {
    expect(filterCars(cars, { fuel: "diesel" })).toHaveLength(cars.length);
  });
});

describe("enquiry form", () => {
  it("needs a name, a valid email and a message", () => {
    expect(enquirySchema.safeParse({ name: "Ada", email: "ada@example.com", message: "Hi" }).success).toBe(true);
    expect(enquirySchema.safeParse({ name: "Ada", email: "not-an-email", message: "Hi" }).success).toBe(false);
    expect(enquirySchema.safeParse({ name: "", email: "ada@example.com", message: "Hi" }).success).toBe(false);
  });
});
