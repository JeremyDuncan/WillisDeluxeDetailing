import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import { aboutCopy, business, promise } from "../data/site";
import { aboutImage } from "../data/services";

const stats = [
  { value: "100%", label: "Satisfaction guaranteed" },
  { value: "7", label: "Vehicle classes priced" },
  { value: "10+", label: "Add-on services" },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us | Willis Deluxe Detailing"
        description={aboutCopy}
      />

      <section className="container-page py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">{business.name}</span>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              About our business
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
              {aboutCopy}
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="panel p-5">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-semibold text-accent">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-slate-400">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={business.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {business.phone}
              </a>
              <Link to="/services" className="btn-ghost">
                Our services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-[2rem] bg-accent/10 blur-2xl"
                aria-hidden="true"
              />
              <img
                src={aboutImage}
                alt="Ceramic coated finish detailed by Willis Deluxe Detailing"
                className="relative w-full rounded-3xl border border-white/10 object-cover shadow-lift"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="panel mt-16 p-9 sm:p-12">
            <span className="eyebrow">Our promise</span>
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">To you</h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300">
              {promise}
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
