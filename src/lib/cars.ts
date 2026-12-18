import bmwI3 from "@/assets/cars/bmw-i3.jpg";
import konaElectric from "@/assets/cars/hyundai-kona-electric.jpg";
import kiaENiro from "@/assets/cars/kia-e-niro.jpg";
import nissanLeaf from "@/assets/cars/nissan-leaf.jpg";
import teslaModel3 from "@/assets/cars/tesla-model-3.jpg";
import toyotaPrius from "@/assets/cars/toyota-prius.jpg";
import rav4Hybrid from "@/assets/cars/toyota-rav4-hybrid.jpg";
import vwId4 from "@/assets/cars/volkswagen-id4.jpg";
import bmwI3Video from "@/assets/cars/videos/bmw-i3.mp4.asset.json";
import konaElectricVideo from "@/assets/cars/videos/hyundai-kona-electric.mp4.asset.json";
import kiaENiroVideo from "@/assets/cars/videos/kia-e-niro.mp4.asset.json";
import nissanLeafVideo from "@/assets/cars/videos/nissan-leaf.mp4.asset.json";
import teslaModel3Video from "@/assets/cars/videos/tesla-model-3.mp4.asset.json";
import toyotaPriusVideo from "@/assets/cars/videos/toyota-prius.mp4.asset.json";
import rav4HybridVideo from "@/assets/cars/videos/toyota-rav4-hybrid.mp4.asset.json";
import vwId4Video from "@/assets/cars/videos/volkswagen-id4.mp4.asset.json";

export type Fuel = "electric" | "hybrid";
export type BodyStyle = "Hatchback" | "Saloon" | "SUV";

export type Car = {
  slug: string;
  make: string;
  model: string;
  year: number;
  /** Whole US dollars. */
  price: number;
  mileageKm: number;
  fuel: Fuel;
  body: BodyStyle;
  colour: string;
  seats: number;
  /** Electric cars: range on a full charge. */
  rangeKm?: number;
  batteryKwh?: number;
  /** Hybrids: fuel use. */
  economy?: string;
  drive: string;
  summary: string;
  features: string[];
  image: string;
  /** Short clip of the car, shown with the photo as its still. */
  video: string;
};

// The stock list. Northgate Motors sells only electric and hybrid cars.
export const cars: Car[] = [
  {
    slug: "2021-tesla-model-3",
    make: "Tesla",
    model: "Model 3 Standard Range Plus",
    year: 2021,
    price: 28900,
    mileageKm: 41200,
    fuel: "electric",
    body: "Saloon",
    colour: "Pearl white",
    seats: 5,
    rangeKm: 430,
    batteryKwh: 54,
    drive: "Rear-wheel drive",
    summary:
      "A quick, quiet saloon with a long range and a cabin built around one big screen. Easy to live with on long trips.",
    features: ["Glass roof", "Heated front seats", "Fast charging", "Adaptive cruise control"],
    image: teslaModel3,
    video: teslaModel3Video.url,
  },
  {
    slug: "2022-volkswagen-id4",
    make: "Volkswagen",
    model: "ID.4 Pro",
    year: 2022,
    price: 27800,
    mileageKm: 28600,
    fuel: "electric",
    body: "SUV",
    colour: "Deep red",
    seats: 5,
    rangeKm: 500,
    batteryKwh: 77,
    drive: "Rear-wheel drive",
    summary:
      "A roomy family SUV with the longest range on our forecourt and a big, flat-floored cabin.",
    features: ["Large boot", "Reversing camera", "Fast charging", "Wireless phone mirroring"],
    image: vwId4,
    video: vwId4Video.url,
  },
  {
    slug: "2021-toyota-rav4-hybrid",
    make: "Toyota",
    model: "RAV4 Hybrid",
    year: 2021,
    price: 29500,
    mileageKm: 37400,
    fuel: "hybrid",
    body: "SUV",
    colour: "Forest green",
    seats: 5,
    economy: "5.6 L/100 km",
    drive: "All-wheel drive",
    summary:
      "A tough, practical SUV that charges its own battery as you drive. No plug needed, far fewer fuel stops.",
    features: ["All-wheel drive", "Roof rails", "Reversing camera", "Lane keeping assist"],
    image: rav4Hybrid,
    video: rav4HybridVideo.url,
  },
  {
    slug: "2021-hyundai-kona-electric",
    make: "Hyundai",
    model: "Kona Electric",
    year: 2021,
    price: 21400,
    mileageKm: 46900,
    fuel: "electric",
    body: "SUV",
    colour: "Teal",
    seats: 5,
    rangeKm: 450,
    batteryKwh: 64,
    drive: "Front-wheel drive",
    summary:
      "A compact SUV that goes a long way on a charge and is small enough to park anywhere in town.",
    features: ["Heated seats", "Reversing camera", "Fast charging", "Keyless entry"],
    image: konaElectric,
    video: konaElectricVideo.url,
  },
  {
    slug: "2020-kia-e-niro",
    make: "Kia",
    model: "e-Niro",
    year: 2020,
    price: 20900,
    mileageKm: 58300,
    fuel: "electric",
    body: "SUV",
    colour: "Graphite grey",
    seats: 5,
    rangeKm: 455,
    batteryKwh: 64,
    drive: "Front-wheel drive",
    summary:
      "A sensible, spacious crossover with a generous range and room for the whole family and their bags.",
    features: ["Large boot", "Adaptive cruise control", "Fast charging", "Parking sensors"],
    image: kiaENiro,
    video: kiaENiroVideo.url,
  },
  {
    slug: "2019-toyota-prius",
    make: "Toyota",
    model: "Prius",
    year: 2019,
    price: 16200,
    mileageKm: 72500,
    fuel: "hybrid",
    body: "Hatchback",
    colour: "Silver",
    seats: 5,
    economy: "4.1 L/100 km",
    drive: "Front-wheel drive",
    summary:
      "The hybrid that started it all. Sips fuel in traffic, never needs plugging in and is known for lasting.",
    features: ["Reversing camera", "Climate control", "Bluetooth", "Cruise control"],
    image: toyotaPrius,
    video: toyotaPriusVideo.url,
  },
  {
    slug: "2019-bmw-i3",
    make: "BMW",
    model: "i3",
    year: 2019,
    price: 15900,
    mileageKm: 49800,
    fuel: "electric",
    body: "Hatchback",
    colour: "Orange and black",
    seats: 4,
    rangeKm: 290,
    batteryKwh: 42,
    drive: "Rear-wheel drive",
    summary:
      "A small, nippy city car with a light, airy cabin and a turning circle that makes tight streets easy.",
    features: ["Navigation", "Parking sensors", "Fast charging", "Heated seats"],
    image: bmwI3,
    video: bmwI3Video.url,
  },
  {
    slug: "2020-nissan-leaf",
    make: "Nissan",
    model: "Leaf",
    year: 2020,
    price: 14500,
    mileageKm: 61700,
    fuel: "electric",
    body: "Hatchback",
    colour: "Pearl white",
    seats: 5,
    rangeKm: 270,
    batteryKwh: 40,
    drive: "Front-wheel drive",
    summary:
      "An easy first electric car: simple to drive, cheap to run and comfortable for five on the daily commute.",
    features: ["One-pedal driving", "Reversing camera", "Fast charging", "Phone mirroring"],
    image: nissanLeaf,
    video: nissanLeafVideo.url,
  },
];

export const bodyStyles: BodyStyle[] = ["Hatchback", "Saloon", "SUV"];

export type CarSort = "newest" | "price-asc" | "price-desc";

export type CarFilters = {
  fuel?: string | undefined;
  body?: string | undefined;
  sort?: string | undefined;
};

export function carTitle(car: Car): string {
  return `${car.year} ${car.make} ${car.model}`;
}

export function getCar(slug: string): Car | undefined {
  return cars.find((car) => car.slug === slug);
}

/** Unknown filter values are ignored, so a mistyped link still shows cars. */
export function filterCars(list: Car[], filters: CarFilters): Car[] {
  const fuel = filters.fuel === "electric" || filters.fuel === "hybrid" ? filters.fuel : undefined;
  const body = bodyStyles.find((b) => b.toLowerCase() === filters.body?.toLowerCase());
  const result = list.filter((car) => (!fuel || car.fuel === fuel) && (!body || car.body === body));
  if (filters.sort === "price-asc") return result.sort((a, b) => a.price - b.price);
  if (filters.sort === "price-desc") return result.sort((a, b) => b.price - a.price);
  return result.sort((a, b) => b.year - a.year || a.mileageKm - b.mileageKm);
}

function groupThousands(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** Prices are shown in whole US dollars. */
export function formatPrice(price: number): string {
  return `$${groupThousands(price)}`;
}

export function formatKm(km: number): string {
  return `${groupThousands(km)} km`;
}

export function fuelLabel(fuel: Fuel): string {
  return fuel === "electric" ? "Electric" : "Hybrid";
}
