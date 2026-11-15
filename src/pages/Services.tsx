import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import { addOns, business } from "../data/site";
import { services } from "../data/services";

export default function Services() {
  return (
    <>
      <Seo
        title="Services | Willis Deluxe Detailing"
        description="Interior and exterior detailing, ceramic coatings and headlight restoration in Dallas, Georgia."
      />

      <section className="container-page py-16 lg:py-20">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">Services</span>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Detailing done properly
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
              From a quick hand wash to full ceramic protection, every service is
              performed by hand with attention to detail.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-16">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={60}>
              <article
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                  i % 2 === 1 ? "lg:[&>figure]:order-last" : ""
                }`}
              >
                <figure className="relative m-0">
                  <div
                    className="absolute -inset-3 rounded-[1.75rem] bg-accent/10 blur-2xl"
                    aria-hidden="true"
                  />
                  <img
                    src={service.image}
                    alt={`${service.eyebrow} - ${service.title}`}
                    className="relative aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover shadow-lift"
                    loading="lazy"
                  />
                </figure>
                <div>
                  <span className="eyebrow">{service.eyebrow}</span>
                  <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-slate-400">
                    {service.copy}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ----------------------------- Add-ons ------------------------------ */}
      <section className="container-page pb-20">
        <Reveal>
          <div className="panel p-9 sm:p-12">
            <span className="eyebrow">Additional services</span>
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
              Add any of these to your detail
            </h2>

            <ul className="mt-9 grid gap-x-10 gap-y-1 sm:grid-cols-2">
              {addOns.map((addOn) => (
                <li
                  key={addOn.name}
                  className="border-b border-white/5 py-4 last:border-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-medium text-white">{addOn.name}</span>
                    {addOn.price && (
                      <span className="font-display font-semibold text-accent">
                        {addOn.price}
                      </span>
                    )}
                  </div>
                  {addOn.note && (
                    <p className="mt-1 text-xs text-slate-500">{addOn.note}</p>
                  )}
                  {addOn.variants && (
                    <ul className="mt-2.5 space-y-1.5">
                      {addOn.variants.map((variant) => (
                        <li
                          key={variant.label}
                          className="flex items-baseline justify-between gap-4 text-sm"
                        >
                          <span className="text-slate-400">{variant.label}</span>
                          <span className="font-display font-semibold text-accent">
                            {variant.price}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={business.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {business.phone}
              </a>
              <Link to="/pricing" className="btn-ghost">
                Full price list
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
