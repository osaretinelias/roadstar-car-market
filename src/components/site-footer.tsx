import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/logo";
import { business } from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-night text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="[&_svg_rect]:fill-primary-foreground/10">
            <Logo />
          </div>
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">{business.tagline}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-charge">Visit us</h2>
          <p className="mt-4 text-sm text-primary-foreground/80">{business.address}</p>
          <ul className="mt-3 space-y-1 text-sm text-primary-foreground/70">
            {business.hours.map((row) => (
              <li key={row.days}>
                {row.days}: {row.time}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-charge">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li>
              <Link to="/cars" className="hover:text-charge">
                Our cars
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-charge">
                About us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-charge">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60">
        © {business.name}. All rights reserved.
      </div>
    </footer>
  );
}
