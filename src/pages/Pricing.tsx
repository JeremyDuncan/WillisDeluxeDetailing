import { Info, Phone } from "lucide-react";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import {
  addOns,
  business,
  deluxeNote,
  pricing,
  pricingNote,
  serviceTiers,
} from "../data/site";

export default function Pricing() {
  return (
    <>
      <Seo
        title="Prices | Willis Deluxe Detailing"
        description="Detailing prices by vehicle type for hand wash, exterior detail, interior detail and our full Deluxe Detail."
      />

      <section className="container-page py-16 lg:py-20">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">Services offered</span>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Prices
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
              Straightforward pricing by vehicle type. Call us if your vehicle is
              not listed and we will get you a quote.
            </p>
          </div>
        </Reveal>

        {/* ------------------------- Desktop table ------------------------- */}
        <Reveal delay={80}>
          <div className="panel mt-12 hidden overflow-hidden md:block">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Detailing prices by vehicle type and service level
              </caption>
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th scope="col" className="px-6 py-5 font-semibold text-white">
                    Vehicle
                  </th>
                  {serviceTiers.map((tier) => (
                    <th
                      key={tier}
                      scope="col"
                      className="px-6 py-5 text-center font-semibold text-white"
                    >
                      {tier}
                      {tier === "Deluxe Detail" && (
                        <span className="text-accent" aria-hidden="true">
                          **
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pricing.map((row) => (
                  <tr
                    key={row.vehicle}
                    className="border-b border-white/5 transition last:border-0 hover:bg-accent/[0.06]"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-slate-200"
                    >
                      {row.vehicle}
                    </th>
                    {row.prices.map((price, i) => (
                      <td
                        key={serviceTiers[i]}
                        className={`px-6 py-4 text-center font-display text-base ${
                          i === 3 ? "font-semibold text-accent" : "text-slate-300"
                        }`}
                      >
                        ${price}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* -------------------------- Mobile cards -------------------------- */}
        <div className="mt-12 space-y-4 md:hidden">
          {pricing.map((row, i) => (
            <Reveal key={row.vehicle} delay={i * 50}>
              <div className="panel p-5">
                <h2 className="text-base font-semibold text-white">{row.vehicle}</h2>
                <dl className="mt-4 space-y-2.5">
                  {row.prices.map((price, idx) => (
                    <div
                      key={serviceTiers[idx]}
                      className="flex items-baseline justify-between gap-4 text-sm"
                    >
                      <dt className="text-slate-400">
                        {serviceTiers[idx]}
                        {idx === 3 && (
                          <span className="text-accent" aria-hidden="true">
                            **
                          </span>
                        )}
                      </dt>
                      <dd
                        className={`font-display ${
                          idx === 3
                            ? "font-semibold text-accent"
                            : "text-slate-200"
                        }`}
                      >
                        ${price}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-6 flex items-start gap-2.5 text-sm text-slate-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <span className="text-accent" aria-hidden="true">
                **
              </span>{" "}
              {deluxeNote}
            </span>
          </p>
        </Reveal>

        {/* --------------------------- Add-on list -------------------------- */}
        <Reveal>
          <div className="panel mt-14 p-9 sm:p-12">
            <span className="eyebrow">Additional services</span>
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">Add-ons</h2>

            <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
              {addOns.map((addOn) => (
                <li
                  key={addOn.name}
                  className="border-b border-white/5 py-4 last:border-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-medium text-white">
                      {addOn.name}
                      {addOn.name === "Clay Bar" && (
                        <span className="text-accent" aria-hidden="true">
                          *
                        </span>
                      )}
                    </span>
                    {addOn.price && (
                      <span className="font-display font-semibold text-accent">
                        {addOn.price}
                      </span>
                    )}
                  </div>
                  {addOn.note && addOn.name !== "Clay Bar" && (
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

            <p className="mt-7 text-xs text-slate-500">
              <span className="text-accent" aria-hidden="true">
                *
              </span>{" "}
              {pricingNote}
            </p>

            <div className="mt-9 border-t border-white/5 pt-8">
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
          </div>
        </Reveal>
      </section>
    </>
  );
}
