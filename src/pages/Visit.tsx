import { MapPin, Navigation, Phone } from "lucide-react";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import HoursList from "../components/HoursList";
import { aboutCopy, business, deluxeNote } from "../data/site";

export default function Visit() {
  return (
    <>
      <Seo
        title="Visit Us | Willis Deluxe Detailing"
        description="Schedule an appointment today. Business hours, address and phone number for Willis Deluxe Detailing in Dallas, Georgia."
      />

      <section className="container-page py-16 lg:py-20">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">Schedule an appointment today</span>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Visit us
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
              {aboutCopy}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {/* ------------------------- Hours panel ------------------------- */}
          <Reveal className="lg:col-span-3">
            <div className="panel h-full p-8 sm:p-10">
              <h2 className="text-xl font-semibold">Business hours</h2>
              <div className="mt-7">
                <HoursList />
              </div>
              <p className="mt-7 border-t border-white/5 pt-6 text-xs leading-relaxed text-slate-500">
                {deluxeNote}
              </p>
            </div>
          </Reveal>

          {/* ------------------------ Contact panel ------------------------ */}
          <Reveal delay={100} className="lg:col-span-2">
            <div className="panel flex h-full flex-col gap-8 p-8 sm:p-10">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-500">
                  Call anytime
                </p>
                <a
                  href={business.phoneHref}
                  className="mt-2 inline-flex items-center gap-2.5 font-display text-2xl font-semibold text-white transition hover:text-accent"
                >
                  <Phone className="h-5 w-5 text-accent" aria-hidden="true" />
                  {business.phone}
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-slate-500">
                  Find us
                </p>
                <address className="mt-2 flex items-start gap-2.5 not-italic leading-relaxed text-slate-300">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-white">
                      {business.address.street}
                    </strong>
                    <br />
                    {business.address.city}, {business.address.state}{" "}
                    {business.address.zip}
                  </span>
                </address>
              </div>

              <div className="mt-auto flex flex-col gap-3">
                <a href={business.phoneHref} className="btn-primary w-full">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call to book
                </a>
                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost w-full"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get directions
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
