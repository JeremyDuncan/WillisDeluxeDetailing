import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import { business } from "../data/site";
import logo from "../assets/img/logo.svg";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-surface/60">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <img
            src={logo}
            alt={`${business.name} logo`}
            className="h-12 w-auto invert"
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
            {business.shortDescription}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { to: "/about", label: "About" },
              { to: "/services", label: "Services" },
              { to: "/pricing", label: "Pricing" },
              { to: "/visit", label: "Visit Us" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-slate-400 transition hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li>
              <a
                href={business.phoneHref}
                className="flex items-center gap-2.5 text-slate-400 transition hover:text-accent"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {business.phone}
              </a>
            </li>
            <li>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 text-slate-400 transition hover:text-accent"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {business.address.street}
                  <br />
                  {business.address.city}, {business.address.state} {business.address.zip}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-6">
        <p className="container-page text-center text-xs text-slate-500">
          Copyright &copy; {year} {business.legalName}.
        </p>
      </div>
    </footer>
  );
}
